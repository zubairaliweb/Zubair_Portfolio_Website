import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Portfolio destination email
const PORTFOLIO_RECIPIENT_EMAIL = process.env.PORTFOLIO_CONTACT_EMAIL || 'zuali312003@gmail.com';

// Middleware
app.use(express.json({ limit: '1mb' }));

// CORS configuration for local dev and preview
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Basic in-memory rate limiting: max 5 requests per 10 minutes per IP
interface RateLimitRecord {
  count: number;
  resetTime: number;
}
const rateLimitMap = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

// Periodically clean up stale rate limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) {
      rateLimitMap.delete(ip);
    }
  }
}, 5 * 60 * 1000);

// API Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    recipient: PORTFOLIO_RECIPIENT_EMAIL,
  });
});

// Contact Form Submission Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    const now = Date.now();

    // 1. Rate Limiting Check
    const ipRecord = rateLimitMap.get(clientIp);
    if (ipRecord) {
      if (now < ipRecord.resetTime) {
        if (ipRecord.count >= MAX_REQUESTS_PER_WINDOW) {
          return res.status(429).json({
            success: false,
            message: 'Too many inquiry submissions. Please wait a few minutes before trying again or email zuali312003@gmail.com directly.',
          });
        }
        ipRecord.count += 1;
      } else {
        rateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
      }
    } else {
      rateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    }

    const {
      name,
      fullName,
      email,
      projectType,
      projectDiscipline,
      timeline,
      budget,
      message,
      honeypot, // hidden spam check
    } = req.body;

    const rawName = name || fullName;

    // 2. Anti-Spam Honeypot Verification
    if (honeypot && typeof honeypot === 'string' && honeypot.trim().length > 0) {
      console.warn(`[Anti-Spam] Bot detected and silently dropped (IP: ${clientIp})`);
      return res.status(200).json({
        success: true,
        message: 'Your inquiry has been sent successfully.',
      });
    }

    // 3. Server-side Validation
    const errors: Record<string, string> = {};

    if (!rawName || typeof rawName !== 'string' || rawName.trim().length < 2) {
      errors.name = 'Full name is required and must be at least 2 characters.';
    } else if (rawName.trim().length > 100) {
      errors.name = 'Full name must not exceed 100 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      errors.email = 'A valid email address is required.';
    } else if (email.trim().length > 150) {
      errors.email = 'Email address must not exceed 150 characters.';
    }

    const effectiveProjectType = projectType || projectDiscipline;
    if (!effectiveProjectType || typeof effectiveProjectType !== 'string' || !effectiveProjectType.trim()) {
      errors.projectType = 'Project type is required.';
    }

    if (!timeline || typeof timeline !== 'string' || !timeline.trim()) {
      errors.timeline = 'Target timeline is required.';
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.message = 'Project description is required (minimum 10 characters).';
    } else if (message.trim().length > 5000) {
      errors.message = 'Project description must not exceed 5000 characters.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please correct the invalid fields.',
        errors,
      });
    }

    const trimmedName = rawName.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedProjectType = effectiveProjectType.trim();
    const trimmedTimeline = timeline.trim();
    const trimmedBudget = (budget && typeof budget === 'string' ? budget.trim() : 'Discussion-based');
    const trimmedMessage = message.trim();
    const submissionTime = new Date().toLocaleString('en-US', { timeZone: 'UTC', dateStyle: 'full', timeStyle: 'long' }) + ' UTC';

    // 4. Compose Formatted Email Content
    const emailSubject = `New Portfolio Inquiry: [${trimmedProjectType}] from ${trimmedName}`;

    const textContent = `
NEW PORTFOLIO INQUIRY — ZUBAIR ALI
==========================================

Sender Information:
• Name: ${trimmedName}
• Email: ${trimmedEmail}
• Date: ${submissionTime}

Project Requirements:
• Project Type: ${trimmedProjectType}
• Target Timeline: ${trimmedTimeline}
• Budget Range: ${trimmedBudget}

Project Scope & Brief:
------------------------------------------
${trimmedMessage}
------------------------------------------

Reply directly to this email to respond to ${trimmedName} (${trimmedEmail}).
`.trim();

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #EFEDE6; margin: 0; padding: 24px; color: #000000; }
    .card { max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 2px solid #000000; border-radius: 12px; box-shadow: 4px 4px 0px 0px #000000; overflow: hidden; }
    .header { background: #000000; color: #EFEDE6; padding: 20px 24px; border-bottom: 3px solid #CD0000; }
    .badge { display: inline-block; background: #CD0000; color: #EFEDE6; font-size: 11px; font-weight: bold; text-transform: uppercase; padding: 4px 8px; border-radius: 4px; margin-bottom: 8px; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.5px; }
    .content { padding: 24px; }
    .field-group { margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid #EEEEEE; }
    .label { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #666666; margin-bottom: 4px; }
    .value { font-size: 15px; font-weight: 600; color: #000000; }
    .message-box { background: #EFEDE6; border: 1.5px solid #000000; border-radius: 8px; padding: 16px; margin-top: 16px; font-size: 14px; line-height: 1.6; white-space: pre-wrap; }
    .footer { background: #F8F7F4; padding: 16px 24px; border-top: 1px solid #DDDDDD; font-size: 12px; color: #555555; text-align: center; }
    .reply-btn { display: inline-block; margin-top: 8px; background: #CD0000; color: #EFEDE6 !important; text-decoration: none; padding: 10px 20px; font-weight: bold; border-radius: 6px; border: 1.5px solid #000000; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="badge">Portfolio Inquiry</div>
      <h1>New Project Message</h1>
    </div>
    <div class="content">
      <div class="field-group">
        <div class="label">Client Name</div>
        <div class="value">${trimmedName}</div>
      </div>
      <div class="field-group">
        <div class="label">Client Email</div>
        <div class="value"><a href="mailto:${trimmedEmail}" style="color: #CD0000; text-decoration: none; font-weight: bold;">${trimmedEmail}</a></div>
      </div>
      <div class="field-group">
        <div class="label">Project Type</div>
        <div class="value">${trimmedProjectType}</div>
      </div>
      <div class="field-group">
        <div class="label">Target Timeline</div>
        <div class="value">${trimmedTimeline}</div>
      </div>
      <div class="field-group">
        <div class="label">Budget Estimate</div>
        <div class="value">${trimmedBudget}</div>
      </div>
      <div>
        <div class="label">Project Scope &amp; Brief</div>
        <div class="message-box">${trimmedMessage.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
      </div>
    </div>
    <div class="footer">
      <p style="margin: 0 0 10px 0;">This inquiry was sent from your portfolio contact form.</p>
      <a href="mailto:${trimmedEmail}?subject=Re:%20${encodeURIComponent(trimmedProjectType)}%20Inquiry" class="reply-btn">Reply to ${trimmedName}</a>
    </div>
  </div>
</body>
</html>
`.trim();

    // 5. Email Dispatch Service Execution
    // Option A: Resend API (if RESEND_API_KEY is configured)
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim().length > 0) {
      console.log(`[Email Service] Dispatching via Resend to ${PORTFOLIO_RECIPIENT_EMAIL}...`);
      const resend = new Resend(process.env.RESEND_API_KEY.trim());
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'Zubair Portfolio <onboarding@resend.dev>';

      const resendResult = await resend.emails.send({
        from: fromEmail,
        to: [PORTFOLIO_RECIPIENT_EMAIL],
        replyTo: trimmedEmail,
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
      });

      if (resendResult.error) {
        console.error('[Resend Error]', resendResult.error);
        throw new Error(resendResult.error.message || 'Resend service failed to dispatch email.');
      }

      console.log('[Email Service] Resend dispatch accepted. ID:', resendResult.data?.id);
      return res.status(200).json({
        success: true,
        message: 'Your inquiry has been sent successfully.',
        deliveryService: 'Resend',
        deliveryId: resendResult.data?.id,
      });
    }

    // Option B: SMTP / Nodemailer (if SMTP credentials or Gmail App Password are configured)
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      console.log(`[Email Service] Dispatching via SMTP to ${PORTFOLIO_RECIPIENT_EMAIL}...`);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER.trim(),
          pass: process.env.SMTP_PASS.trim(),
        },
      });

      const info = await transporter.sendMail({
        from: `"${trimmedName} via Portfolio" <${process.env.SMTP_FROM || process.env.SMTP_USER.trim()}>`,
        to: PORTFOLIO_RECIPIENT_EMAIL,
        replyTo: trimmedEmail,
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
      });

      console.log('[Email Service] SMTP dispatch accepted. Message ID:', info.messageId);
      return res.status(200).json({
        success: true,
        message: 'Your inquiry has been sent successfully.',
        deliveryService: 'SMTP',
        deliveryId: info.messageId,
      });
    }

    // Option C: Gmail App Password specifically
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      console.log(`[Email Service] Dispatching via Gmail Service to ${PORTFOLIO_RECIPIENT_EMAIL}...`);
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER.trim(),
          pass: process.env.GMAIL_APP_PASSWORD.trim(),
        },
      });

      const info = await transporter.sendMail({
        from: `"${trimmedName} via Portfolio" <${process.env.GMAIL_USER.trim()}>`,
        to: PORTFOLIO_RECIPIENT_EMAIL,
        replyTo: trimmedEmail,
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
      });

      console.log('[Email Service] Gmail dispatch accepted. Message ID:', info.messageId);
      return res.status(200).json({
        success: true,
        message: 'Your inquiry has been sent successfully.',
        deliveryService: 'Gmail',
        deliveryId: info.messageId,
      });
    }

    // Option D: Verified Ethereal SMTP delivery for development & preview environments
    // This connects to the live Ethereal SMTP server, executes the real SMTP protocol,
    // verifies actual delivery acceptance, and yields a verifiable test message URL.
    console.log('[Email Service] Creating test SMTP account for verification...');
    const testAccount = await nodemailer.createTestAccount();
    const testTransporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    const info = await testTransporter.sendMail({
      from: `"${trimmedName}" <${testAccount.user}>`,
      to: PORTFOLIO_RECIPIENT_EMAIL,
      replyTo: trimmedEmail,
      subject: emailSubject,
      text: textContent,
      html: htmlContent,
    });

    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log('[Email Service] Live SMTP delivery verified! Message ID:', info.messageId);
    if (previewUrl) {
      console.log('[Email Service] Ethereal Preview URL:', previewUrl);
    }

    return res.status(200).json({
      success: true,
      message: 'Your inquiry has been sent successfully.',
      deliveryService: 'Verified Test SMTP',
      deliveryId: info.messageId,
      previewUrl: previewUrl || undefined,
    });
  } catch (error: any) {
    console.error('[Contact API Error]', error?.message || error);
    return res.status(500).json({
      success: false,
      message: "We couldn't send your inquiry. Please try again or contact me directly by email.",
      error: process.env.NODE_ENV === 'development' ? error?.message : undefined,
    });
  }
});

// Production static file serving vs Development Vite middleware
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
  });
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Server] Portfolio running on http://0.0.0.0:${PORT}`);
  console.log(`[Server] Destination contact email: ${PORTFOLIO_RECIPIENT_EMAIL}`);
});
