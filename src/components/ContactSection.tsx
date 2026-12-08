import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  CheckCircle, 
  CheckCircle2,
  ShieldCheck,
  Github, 
  Linkedin, 
  Copy, 
  Check, 
  ExternalLink, 
  Phone, 
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
  AlertCircle,
  RefreshCw,
  Sparkles,
  MessageCircle,
  FileText,
  RotateCcw,
  Calendar,
  CheckCheck,
  User,
  ArrowRight
} from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';
import { CONTACT_INFO } from '../data/contactInfo';

interface ContactSectionProps {
  prefilledProjectType?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  projectDiscipline?: string;
  timeline?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledProjectType }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectDiscipline: prefilledProjectType || 'Web Development',
    timeline: '2–4 Weeks',
    budget: 'Not sure yet / Discussion-based',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryInfo, setDeliveryInfo] = useState<{
    service?: string;
    id?: string;
    previewUrl?: string;
  }>({});
  const [honeypot, setHoneypot] = useState('');
  const [copiedId, setCopiedId] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submittedAt, setSubmittedAt] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    email: string;
    projectDiscipline: string;
    timeline: string;
    budget: string;
    message: string;
  } | null>(null);

  // Sync when prop updates (e.g. from Services section click)
  useEffect(() => {
    if (prefilledProjectType) {
      setFormData(prev => ({ ...prev, projectDiscipline: prefilledProjectType }));
    }
  }, [prefilledProjectType]);

  const emailAddress = CONTACT_INFO.email;
  const whatsappNumber = CONTACT_INFO.phone;
  const whatsappUrl = CONTACT_INFO.whatsappUrl;

  const validateField = (field: string, value: string): string | undefined => {
    switch (field) {
      case 'name':
        if (!value.trim()) return 'Your name is required.';
        if (value.trim().length < 2) return 'Please enter at least 2 characters.';
        return undefined;
      case 'email':
        if (!value.trim()) return 'Your email address is required.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        return undefined;
      case 'projectDiscipline':
        if (!value) return 'Please select a project discipline.';
        return undefined;
      case 'timeline':
        if (!value) return 'Please select a target timeline.';
        return undefined;
      case 'message':
        if (!value.trim()) return 'Project scope & brief is required.';
        if (value.trim().length < 15) return 'Please provide a brief outline (minimum 15 characters).';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field as keyof typeof formData] || '');
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const copyEmail = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = emailAddress;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Validate all fields
    const newErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      projectDiscipline: validateField('projectDiscipline', formData.projectDiscipline),
      timeline: validateField('timeline', formData.timeline),
      message: validateField('message', formData.message),
    };

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      projectDiscipline: true,
      timeline: true,
      message: true,
    });

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.projectDiscipline,
          projectDiscipline: formData.projectDiscipline,
          timeline: formData.timeline,
          budget: formData.budget,
          message: formData.message,
          honeypot: honeypot,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "We couldn't send your inquiry. Please try again or contact me directly by email."
        );
      }

      const now = new Date();
      const formattedDate = now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const formattedTime = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const fullTimestamp = `${formattedDate} • ${formattedTime}`;

      setSubmittedAt(fullTimestamp);
      setSubmittedSnapshot({
        name: formData.name,
        email: formData.email,
        projectDiscipline: formData.projectDiscipline,
        timeline: formData.timeline,
        budget: formData.budget,
        message: formData.message,
      });
      setDeliveryInfo({
        service: data.deliveryService || 'Secure Direct Dispatch',
        id: data.deliveryId || `ZA-${Date.now().toString(36).toUpperCase()}`,
        previewUrl: data.previewUrl,
      });
      setSubmitting(false);
      setSubmitted(true);
    } catch (err: any) {
      setSubmitting(false);
      setSubmitError(
        err?.message || "We couldn't send your inquiry. Please try again or contact me directly by email."
      );
    }
  };

  const currentSummary = submittedSnapshot || formData;

  const copyTrackingId = async () => {
    const idToCopy = deliveryInfo.id || 'ZA-INQ-DISPATCH';
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(idToCopy);
      }
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2200);
    } catch {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2200);
    }
  };

  const copyManifestSummary = async () => {
    const trackingId = deliveryInfo.id || 'ZA-INQ-DISPATCH';
    const text = [
      `=============================================`,
      `ZUBAIR ALI — PROJECT INQUIRY RECEIPT`,
      `=============================================`,
      `Reference ID : ${trackingId}`,
      `Date/Time    : ${submittedAt || 'Today'}`,
      `Client Name  : ${currentSummary.name}`,
      `Email        : ${currentSummary.email}`,
      `Discipline   : ${currentSummary.projectDiscipline}`,
      `Timeline     : ${currentSummary.timeline}`,
      `Budget Range : ${currentSummary.budget}`,
      `Destination  : zuali312003@gmail.com`,
      `---------------------------------------------`,
      `Project Brief:`,
      `${currentSummary.message}`,
      `=============================================`,
      `Zubair Ali — Web Developer & Data Analyst`,
      `WhatsApp: +92 314 9601807 | Swabi, Pakistan`,
      `=============================================`,
    ].join('\n');

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      projectDiscipline: 'Web Development',
      timeline: '2–4 Weeks',
      budget: 'Not sure yet / Discussion-based',
      message: '',
    });
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setDeliveryInfo({});
    setSubmittedSnapshot(null);
    setCopiedId(false);
    setCopiedSummary(false);
  };

  const openMailClientFallback = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${currentSummary.projectDiscipline} - ${currentSummary.name}`);
    const body = encodeURIComponent(
      `Hi Zubair,\n\nName: ${currentSummary.name}\nEmail: ${currentSummary.email}\nProject Type: ${currentSummary.projectDiscipline}\nTarget Timeline: ${currentSummary.timeline}\nBudget Range: ${currentSummary.budget}\n\nProject Scope & Brief:\n${currentSummary.message}\n\n---\nSent directly to Zubair Ali (${emailAddress})`
    );
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  const whatsappInquiryUrl = `https://wa.me/923149601807?text=${encodeURIComponent(
    `Hi Zubair! I just submitted a project inquiry on your portfolio.\n\nName: ${currentSummary.name}\nDiscipline: ${currentSummary.projectDiscipline}\nTimeline: ${currentSummary.timeline}\nTracking ID: ${deliveryInfo.id || 'ZA-INQ'}\n\nLooking forward to speaking with you!`
  )}`;

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-28 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] bg-editorial-grid text-[#000000] dark:text-[#EFEDE6] border-t-2 border-[#000000] dark:border-[#222222] transition-colors duration-300"
      aria-label="Contact and project inquiry"
    >
      {/* 3D Animated Section Background - Matching Hero Section Grid, Particles & Wireframe Geometry */}
      <SectionBackground variant="contact" />

      {/* Subtle Restrained Ambient Cherry Red Glows matching Hero */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-[#CD0000]/[0.035] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-[#000000]/[0.025] dark:bg-[#FFFFFF]/[0.02] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =================================================================
            PREMIUM CONTACT HERO HEADER (MATCHES HERO SECTION STYLING)
           ================================================================= */}
        <div className="max-w-3xl mb-14 lg:mb-18">
          {/* Status Stamp with Color Animation matching Hero */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EFEDE6] dark:bg-[#121212] border-[1.5px] border-[#000000] dark:border-[#2A2A2A] hover:border-[#CD0000] rounded-lg text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] tracking-wider uppercase shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-300 group cursor-default mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD0000]"></span>
            </span>
            <span className="group-hover:text-[#CD0000] transition-colors duration-300">
              DIRECT TRANSMISSION CHANNEL &bull; OPEN FOR WORK
            </span>
          </div>

          {/* Main Editorial Heading with Hero Highlight Underline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.06]">
            LET'S BUILD <br className="hidden sm:inline" />
            <span className="text-[#000000] dark:text-[#EFEDE6] relative inline-block group">
              SOMETHING GREAT.
              <span className="absolute bottom-1 left-0 right-0 h-2 bg-[#CD0000]/25 group-hover:bg-[#CD0000] transition-colors duration-300 -z-10" />
            </span>
          </h2>

          {/* Supporting Paragraph with Hero Left Cherry Border */}
          <p className="mt-4 text-base sm:text-lg text-[#000000]/85 dark:text-[#EFEDE6]/85 font-medium leading-relaxed max-w-2xl border-l-2 border-[#CD0000] pl-4">
            Have a website, web application, or data project in mind? Tell me about your goals, and let's explore how we can turn your idea into a professional digital solution.
          </p>

          {/* 3 Interactive Highlight Mini Cards matching Hero Section */}
          <div className="grid grid-cols-3 gap-3 pt-6 max-w-xl">
            <Card3D accent="cherry" lift={4} maxTilt={2.5} className="p-3 text-left bg-[#FFFFFF] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-1.5 mb-1">
                <Clock className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300" />
                <span className="text-xs sm:text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">&lt; 24 HRS</span>
              </div>
              <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Response SLA</p>
            </Card3D>

            <Card3D accent="cherry" lift={4} maxTilt={2.5} className="p-3 text-left bg-[#FFFFFF] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-1.5 mb-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#CD0000]" />
                <span className="text-xs sm:text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">100%</span>
              </div>
              <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Direct Access</p>
            </Card3D>

            <Card3D accent="cherry" lift={4} maxTilt={2.5} className="p-3 text-left bg-[#FFFFFF] dark:bg-[#0E0E0E]">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300" />
                <span className="text-xs sm:text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">FREE</span>
              </div>
              <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Scope Review</p>
            </Card3D>
          </div>
        </div>

        {/* =================================================================
            TWO-COLUMN LAYOUT (LEFT: CARDS, RIGHT: FORM)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* LEFT COLUMN: CONTACT INFORMATION & CHANNELS */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* CARD 1 — DIRECT EMAIL */}
            <Card3D 
              accent="cherry" 
              lift={5} 
              maxTilt={3} 
              className="p-6 bg-[#FFFFFF] dark:bg-[#0E0E0E] border-[1.5px] border-[#000000] dark:border-[#262626] rounded-xl text-[#000000] dark:text-[#EFEDE6] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_6px_0px_0px_#000000] transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#CD0000] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>DIRECT INBOX</span>
                </span>
                <span className="text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase font-semibold">
                  PRIMARY ROUTE
                </span>
              </div>

              <div className="p-3 bg-[#EFEDE6]/70 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] rounded-lg flex items-center justify-between gap-3">
                <a 
                  href={`mailto:${emailAddress}`}
                  className="flex items-center gap-2.5 overflow-hidden hover:text-[#CD0000] transition-colors group"
                  title="Click to compose email"
                >
                  <Mail className="w-4 h-4 text-[#CD0000] shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#000000] dark:text-[#EFEDE6] truncate">
                    {emailAddress}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#EFEDE6] dark:bg-[#222222] hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all flex items-center gap-1.5 shrink-0 rounded cursor-pointer border border-[#000000] dark:border-[#333333] shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-current" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-2.5 text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
                Click to compose directly or copy for your preferred email client.
              </div>
            </Card3D>

            {/* CARD 2 — COMMUNICATION & LOCATION */}
            <Card3D 
              accent="cherry" 
              lift={5} 
              maxTilt={3} 
              className="p-6 bg-[#FFFFFF] dark:bg-[#0E0E0E] border-[1.5px] border-[#000000] dark:border-[#262626] rounded-xl font-mono text-xs text-[#000000] dark:text-[#EFEDE6] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_6px_0px_0px_#000000] transition-all"
            >
              <div className="flex items-center justify-between mb-3 border-b border-[#000000]/15 dark:border-[#222222] pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#CD0000]">
                  COMMUNICATION DISPATCH
                </span>
                <span className="text-[10px] text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase font-semibold">
                  VERIFIED CHANNELS
                </span>
              </div>

              {/* WhatsApp Row */}
              <div className="flex items-center justify-between py-2.5 border-b border-[#000000]/10 dark:border-[#222222]">
                <span className="flex items-center gap-2 text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  <Phone className="w-4 h-4 text-[#CD0000]" />
                  <span>WhatsApp / Direct</span>
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] transition-colors"
                    title="Open WhatsApp chat"
                  >
                    {whatsappNumber}
                  </a>
                  <a
                    href="tel:+923149601807"
                    className="text-[10px] uppercase font-bold text-[#000000] dark:text-[#EFEDE6] bg-[#EFEDE6] dark:bg-[#1A1A1A] hover:bg-[#000000] hover:text-[#EFEDE6] border border-[#000000] dark:border-[#333333] px-2 py-0.5 rounded transition-colors shadow-[1px_1px_0px_0px_#000000]"
                    title="Call directly"
                  >
                    CALL
                  </a>
                </div>
              </div>

              {/* Base Location Row */}
              <div className="flex items-center justify-between py-2.5 border-b border-[#000000]/10 dark:border-[#222222]">
                <span className="flex items-center gap-2 text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  <MapPin className="w-4 h-4 text-[#CD0000]" />
                  <span>Base Location</span>
                </span>
                <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">
                  Swabi, KP, Pakistan
                </span>
              </div>

              {/* Typical Response Row */}
              <div className="flex items-center justify-between py-2.5">
                <span className="flex items-center gap-2 text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  <Clock className="w-4 h-4 text-[#CD0000]" />
                  <span>Typical Response</span>
                </span>
                <span className="font-bold text-[#CD0000] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CD0000] animate-pulse"></span>
                  <span>&lt; 24 Hours</span>
                </span>
              </div>
            </Card3D>

            {/* CARD 3 — EXTERNAL CHANNELS */}
            <Card3D 
              accent="cherry" 
              lift={5} 
              maxTilt={3} 
              className="p-6 bg-[#FFFFFF] dark:bg-[#0E0E0E] border-[1.5px] border-[#000000] dark:border-[#262626] rounded-xl text-[#000000] dark:text-[#EFEDE6] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_6px_0px_0px_#000000] transition-all"
            >
              <div className="flex items-center justify-between mb-3 border-b border-[#000000]/15 dark:border-[#222222] pb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#CD0000]">
                  EXTERNAL CHANNELS
                </span>
                <span className="text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase font-semibold">
                  VERIFIED PROFILES
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono font-bold">
                <a
                  href={CONTACT_INFO.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#EFEDE6]/70 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] rounded-lg transition-all flex items-center justify-between group shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                  aria-label="GitHub Profile"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#EFEDE6] transition-colors" />
                    <span>GITHUB</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#CD0000] group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={CONTACT_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#EFEDE6]/70 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] rounded-lg transition-all flex items-center justify-between group shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                  aria-label="LinkedIn Profile"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#EFEDE6] transition-colors" />
                    <span>LINKEDIN</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#CD0000] group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={CONTACT_INFO.socialLinks.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#EFEDE6]/70 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] rounded-lg transition-all flex items-center justify-between group shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                  aria-label="Fiverr Freelance Profile"
                >
                  <span className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#EFEDE6] transition-colors" />
                    <span>FIVERR</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#CD0000] group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </Card3D>

          </div>

          {/* RIGHT COLUMN: PROJECT INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] dark:bg-[#0D0D0D] border-2 border-[#000000] dark:border-[#262626] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0px_0px_#000000] dark:shadow-[6px_6px_0px_0px_#CD0000] relative text-[#000000] dark:text-[#EFEDE6]">
              
              {/* Form Title & Label */}
              <div className="border-b-2 border-[#000000]/15 dark:border-[#222222] pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono font-black text-[#CD0000] uppercase tracking-wider flex items-center gap-1.5">
                    {submitted ? (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5 text-[#CD0000]" />
                        <span>DISPATCH LOGGED & CONFIRMED</span>
                      </>
                    ) : (
                      'TELL ME ABOUT YOUR PROJECT'
                    )}
                  </span>
                  <h3 className="text-2xl font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-tight mt-0.5">
                    {submitted ? 'Transmission Receipt' : 'Project Dispatch Form'}
                  </h3>
                </div>

                <div className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 flex items-center gap-1.5 font-semibold">
                  <span className={`w-2 h-2 rounded-full ${submitted ? 'bg-emerald-500 animate-pulse' : 'bg-[#CD0000] animate-pulse'}`}></span>
                  <span>{submitted ? 'Status: 200 OK • Delivered' : 'Direct to Zubair Ali'}</span>
                </div>
              </div>

              {submitted ? (
                /* Confirmed Success State */
                <div 
                  className="py-4 space-y-6 animate-fadeIn"
                  role="region"
                  aria-live="polite"
                  aria-label="Inquiry submission confirmation"
                >
                  {/* Top Status & 3D Hero Shield Badge */}
                  <div className="text-center space-y-4">
                    <div className="relative inline-block">
                      {/* Ambient Halo & Pulse Rings */}
                      <div className="absolute -inset-2 bg-[#CD0000]/15 dark:bg-[#CD0000]/25 rounded-3xl blur-md animate-pulse pointer-events-none"></div>
                      
                      {/* 3D Offset Hero Badge */}
                      <div className="relative w-20 h-20 bg-[#CD0000] text-[#EFEDE6] mx-auto flex items-center justify-center rounded-2xl border-2 border-[#000000] dark:border-[#EFEDE6] shadow-[5px_5px_0px_0px_#000000] dark:shadow-[5px_5px_0px_0px_#EFEDE6] transform hover:-translate-y-0.5 transition-transform duration-200">
                        <CheckCheck className="w-10 h-10 stroke-[2.5]" />
                      </div>
                    </div>

                    <div className="space-y-1.5 max-w-lg mx-auto">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>Verified Direct Inbox Delivery</span>
                      </div>
                      
                      <h4 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#000000] dark:text-[#EFEDE6]">
                        Inquiry Received, {currentSummary.name ? currentSummary.name.split(' ')[0] : 'Partner'}!
                      </h4>
                      
                      <p className="text-xs sm:text-sm font-medium text-[#000000]/75 dark:text-[#EFEDE6]/75 leading-relaxed">
                        Your project brief has been securely routed to <strong className="text-[#000000] dark:text-[#EFEDE6] font-bold">zuali312003@gmail.com</strong>. A personal confirmation has been logged for Zubair Ali.
                      </p>
                    </div>
                  </div>

                  {/* =========================================================
                      TRANSMISSION MANIFEST & CLIENT SPECIFICATION DOCKET
                     ========================================================= */}
                  <div className="bg-[#EFEDE6]/60 dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] text-left space-y-4">
                    {/* Docket Header Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#000000]/15 dark:border-[#262626] pb-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#CD0000]" />
                        <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6]">
                          INQUIRY MANIFEST
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] rounded font-bold">
                          {deliveryInfo.id || 'ZA-INQ-CONFIRMED'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={copyTrackingId}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#FFFFFF] dark:bg-[#1C1C1C] text-[#000000] dark:text-[#EFEDE6] border border-[#000000]/30 dark:border-[#444444] rounded hover:border-[#CD0000] hover:text-[#CD0000] transition-colors cursor-pointer shadow-xs"
                          title="Copy inquiry tracking reference ID"
                        >
                          {copiedId ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400 stroke-[3]" />
                              <span className="text-emerald-600 dark:text-emerald-400">ID Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-[#CD0000]" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>

                        <span className="text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 flex items-center gap-1">
                          <Clock className="w-3 h-3 opacity-60" />
                          <span>{submittedAt || 'Today'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                      {/* Name & Email */}
                      <div className="p-3 bg-[#FFFFFF] dark:bg-[#1A1A1A] border border-[#000000]/15 dark:border-[#2C2C2C] rounded-lg space-y-1">
                        <div className="text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#EFEDE6]/50 flex items-center gap-1.5">
                          <User className="w-3 h-3 text-[#CD0000]" />
                          <span>Client Contact</span>
                        </div>
                        <div className="font-bold text-[#000000] dark:text-[#EFEDE6] truncate">
                          {currentSummary.name || 'Anonymous Client'}
                        </div>
                        <div className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 truncate flex items-center gap-1">
                          <Mail className="w-3 h-3 opacity-60" />
                          <span>{currentSummary.email || 'No email specified'}</span>
                        </div>
                      </div>

                      {/* Discipline & Schedule */}
                      <div className="p-3 bg-[#FFFFFF] dark:bg-[#1A1A1A] border border-[#000000]/15 dark:border-[#2C2C2C] rounded-lg space-y-1">
                        <div className="text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#EFEDE6]/50 flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-[#CD0000]" />
                          <span>Scope & Timeline</span>
                        </div>
                        <div className="font-bold text-[#000000] dark:text-[#EFEDE6] flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 bg-[#CD0000]/10 text-[#CD0000] rounded text-[10px] font-black uppercase">
                            {currentSummary.projectDiscipline}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 flex items-center gap-1">
                          <Clock className="w-3 h-3 opacity-60" />
                          <span>Timeline: {currentSummary.timeline} • Budget: {currentSummary.budget}</span>
                        </div>
                      </div>
                    </div>

                    {/* Scope Brief Quotation */}
                    <div className="p-3.5 bg-[#FFFFFF] dark:bg-[#1A1A1A] border-l-4 border-l-[#CD0000] border-t border-r border-b border-[#000000]/15 dark:border-[#2C2C2C] rounded-r-lg space-y-1">
                      <div className="text-[10px] font-mono uppercase font-bold text-[#000000]/50 dark:text-[#EFEDE6]/50">
                        Project Scope Brief
                      </div>
                      <p className="text-xs font-mono text-[#000000]/85 dark:text-[#EFEDE6]/85 line-clamp-3 italic leading-relaxed">
                        &ldquo;{currentSummary.message}&rdquo;
                      </p>
                    </div>

                    {/* Server Route & SLA Footnote */}
                    <div className="pt-1 flex flex-wrap items-center justify-between text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 gap-2">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Route: Secure API Dispatch &rarr; zuali312003@gmail.com</span>
                      </div>
                      <div className="font-semibold text-[#CD0000]">
                        Standard Response SLA: &lt; 24 Hours
                      </div>
                    </div>
                  </div>

                  {/* =========================================================
                      WHAT HAPPENS NEXT? — 3-STEP TRANSPARENCY PIPELINE
                     ========================================================= */}
                  <div className="bg-[#FFFFFF] dark:bg-[#161616] border border-[#000000]/20 dark:border-[#2D2D2D] rounded-xl p-4 sm:p-5 text-left space-y-3">
                    <div className="text-[11px] font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#CD0000]"></span>
                      <span>Next Steps in Our Workflow</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 bg-[#EFEDE6]/40 dark:bg-[#1A1A1A] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#CD0000]">01 // DISPATCH</span>
                          <span className="text-[9px] font-mono font-black px-1.5 py-0.5 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded">DONE</span>
                        </div>
                        <div className="text-xs font-bold text-[#000000] dark:text-[#EFEDE6]">Receipt Verified</div>
                        <p className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 leading-snug">
                          Your message is recorded in Zubair's inbox.
                        </p>
                      </div>

                      <div className="p-3 bg-[#EFEDE6]/40 dark:bg-[#1A1A1A] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#CD0000]">02 // REVIEW</span>
                          <span className="text-[9px] font-mono font-black px-1.5 py-0.5 bg-[#CD0000]/10 text-[#CD0000] rounded">IN QUEUE</span>
                        </div>
                        <div className="text-xs font-bold text-[#000000] dark:text-[#EFEDE6]">Scope Assessment</div>
                        <p className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 leading-snug">
                          Zubair personally evaluates tech requirements & deliverables.
                        </p>
                      </div>

                      <div className="p-3 bg-[#EFEDE6]/40 dark:bg-[#1A1A1A] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#CD0000]">03 // RESPONSE</span>
                          <span className="text-[9px] font-mono font-black px-1.5 py-0.5 bg-[#000000]/10 dark:bg-[#333333] text-[#000000]/60 dark:text-[#EFEDE6]/60 rounded">&lt; 24H</span>
                        </div>
                        <div className="text-xs font-bold text-[#000000] dark:text-[#EFEDE6]">Action Plan</div>
                        <p className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 leading-snug">
                          You receive timeline options, proposal, or a discovery invite.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* =========================================================
                      ACTION CENTER — WHATSAPP, EMAIL, COPY & RESET BUTTONS
                     ========================================================= */}
                  <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                    {/* Primary WhatsApp Direct Follow-up */}
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#FFFFFF] bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-all flex items-center justify-center gap-2 border-2 border-[#000000] dark:border-[#141414] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#EFEDE6] hover:shadow-[1px_1px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-current stroke-1" />
                      <span>Quick WhatsApp Follow-Up</span>
                    </a>

                    {/* Secondary Email Client Fallback */}
                    <button
                      type="button"
                      onClick={openMailClientFallback}
                      className="w-full sm:w-auto px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#FFFFFF] dark:bg-[#1A1A1A] border-2 border-[#000000] dark:border-[#333333] hover:border-[#CD0000] hover:text-[#CD0000] dark:hover:text-[#CD0000] rounded-lg transition-all flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[1px_1px_0px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-[#CD0000]" />
                      <span>Open in Email App</span>
                    </button>

                    {/* Copy Full Receipt */}
                    <button
                      type="button"
                      onClick={copyManifestSummary}
                      className="w-full sm:w-auto px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#EFEDE6] dark:bg-[#1C1C1C] border border-[#000000]/30 dark:border-[#444444] hover:bg-[#000000] hover:text-[#EFEDE6] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                      title="Copy full inquiry details to your clipboard"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
                          <span>Receipt Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#CD0000]" />
                          <span>Copy Receipt</span>
                        </>
                      )}
                    </button>

                    {/* Submit Another Inquiry (Reset) */}
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="w-full sm:w-auto px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#000000]/80 dark:text-[#EFEDE6]/80 hover:text-[#CD0000] dark:hover:text-[#CD0000] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Form Fields */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Anti-spam honeypot */}
                  <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                    <input
                      type="text"
                      name="honeypot"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  
                  {submitError && (
                    <div className="p-4 bg-[#CD0000]/10 border-2 border-[#CD0000] rounded-lg flex items-start gap-3 text-xs font-mono">
                      <AlertCircle className="w-4 h-4 text-[#CD0000] shrink-0 mt-0.5" />
                      <div className="space-y-2 flex-1">
                        <div className="text-[#000000] dark:text-[#EFEDE6] font-bold">
                          We couldn't send your inquiry. Please try again or contact me directly by email.
                        </div>
                        {submitError !== "We couldn't send your inquiry. Please try again or contact me directly by email." && (
                          <div className="text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70">
                            {submitError}
                          </div>
                        )}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="px-3.5 py-1.5 bg-[#CD0000] text-[#EFEDE6] rounded-md font-bold uppercase text-[10px] hover:bg-[#000000] cursor-pointer disabled:opacity-50 transition-colors shadow-sm"
                          >
                            Retry Submission
                          </button>
                          <button
                            type="button"
                            onClick={openMailClientFallback}
                            className="px-3.5 py-1.5 bg-[#FFFFFF] dark:bg-[#161616] text-[#000000] dark:text-[#EFEDE6] border border-[#000000] dark:border-[#333333] rounded-md font-bold uppercase text-[10px] hover:border-[#CD0000] cursor-pointer flex items-center gap-1.5 transition-colors shadow-sm"
                          >
                            <Mail className="w-3 h-3 text-[#CD0000]" />
                            <span>Open Direct Email Draft</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Your Name */}
                    <div className="space-y-1.5">
                      <label 
                        htmlFor="contact-name"
                        className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]"
                      >
                        Your Name <span className="text-[#CD0000]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        placeholder="e.g. John Doe"
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        className={`w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border text-xs font-mono text-[#000000] dark:text-[#EFEDE6] placeholder-[#000000]/40 dark:placeholder-[#EFEDE6]/40 rounded-lg focus:outline-none transition-colors ${
                          errors.name && touched.name 
                            ? 'border-[#CD0000] ring-1 ring-[#CD0000]' 
                            : 'border-[#000000]/30 dark:border-[#333333] focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]'
                        }`}
                      />
                      {errors.name && touched.name && (
                        <p className="text-[11px] font-mono font-bold text-[#CD0000] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Your Email */}
                    <div className="space-y-1.5">
                      <label 
                        htmlFor="contact-email"
                        className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]"
                      >
                        Your Email <span className="text-[#CD0000]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        placeholder="e.g. john@company.com"
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        className={`w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border text-xs font-mono text-[#000000] dark:text-[#EFEDE6] placeholder-[#000000]/40 dark:placeholder-[#EFEDE6]/40 rounded-lg focus:outline-none transition-colors ${
                          errors.email && touched.email 
                            ? 'border-[#CD0000] ring-1 ring-[#CD0000]' 
                            : 'border-[#000000]/30 dark:border-[#333333] focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]'
                        }`}
                      />
                      {errors.email && touched.email && (
                        <p className="text-[11px] font-mono font-bold text-[#CD0000] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Project Discipline and Target Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Project Discipline */}
                    <div className="space-y-1.5">
                      <label 
                        htmlFor="contact-discipline"
                        className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]"
                      >
                        Project Discipline <span className="text-[#CD0000]">*</span>
                      </label>
                      <select
                        id="contact-discipline"
                        value={formData.projectDiscipline}
                        onChange={(e) => handleChange('projectDiscipline', e.target.value)}
                        onBlur={() => handleBlur('projectDiscipline')}
                        className="w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] text-xs font-mono text-[#000000] dark:text-[#EFEDE6] rounded-lg focus:outline-none focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]"
                      >
                        <option value="Web Development" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Web Development</option>
                        <option value="React.js Frontend" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">React.js Frontend</option>
                        <option value="Full-Stack Development" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Full-Stack Development</option>
                        <option value="Data Analysis" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Data Analysis</option>
                        <option value="Excel Dashboard" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Excel Dashboard</option>
                        <option value="Power BI Dashboard" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Power BI Dashboard</option>
                        <option value="Other" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Other</option>
                      </select>
                    </div>

                    {/* Target Timeline */}
                    <div className="space-y-1.5">
                      <label 
                        htmlFor="contact-timeline"
                        className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]"
                      >
                        Target Timeline <span className="text-[#CD0000]">*</span>
                      </label>
                      <select
                        id="contact-timeline"
                        value={formData.timeline}
                        onChange={(e) => handleChange('timeline', e.target.value)}
                        onBlur={() => handleBlur('timeline')}
                        className="w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] text-xs font-mono text-[#000000] dark:text-[#EFEDE6] rounded-lg focus:outline-none focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]"
                      >
                        <option value="Flexible" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Flexible</option>
                        <option value="Within 1 Week" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Within 1 Week</option>
                        <option value="2–4 Weeks" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">2–4 Weeks</option>
                        <option value="More Than 1 Month" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">More Than 1 Month</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Optional Budget Range */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="contact-budget"
                      className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6] flex items-center justify-between"
                    >
                      <span>Budget Range</span>
                      <span className="text-[10px] text-[#000000]/50 dark:text-[#EFEDE6]/50 uppercase font-normal">(Optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border border-[#000000]/30 dark:border-[#333333] text-xs font-mono text-[#000000] dark:text-[#EFEDE6] rounded-lg focus:outline-none focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]"
                    >
                      <option value="Not sure yet / Discussion-based" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Not sure yet / Discussion-based</option>
                      <option value="Under $500" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">Under $500</option>
                      <option value="$500 – $1,500" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">$500 – $1,500</option>
                      <option value="$1,500 – $3,000" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">$1,500 – $3,000</option>
                      <option value="$3,000+" className="bg-[#FFFFFF] dark:bg-[#121212] text-[#000000] dark:text-[#EFEDE6]">$3,000+</option>
                    </select>
                  </div>

                  {/* Row 4: Project Scope & Brief */}
                  <div className="space-y-1.5">
                    <label 
                      htmlFor="contact-message"
                      className="block text-xs font-mono font-bold uppercase text-[#000000] dark:text-[#EFEDE6]"
                    >
                      Project Scope &amp; Brief <span className="text-[#CD0000]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      placeholder="Outline your project goals, required tech, specific questions or deliverables..."
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      className={`w-full px-3.5 py-2.5 bg-[#EFEDE6]/40 dark:bg-[#161616] border text-xs font-mono text-[#000000] dark:text-[#EFEDE6] placeholder-[#000000]/40 dark:placeholder-[#EFEDE6]/40 rounded-lg focus:outline-none transition-colors ${
                        errors.message && touched.message 
                          ? 'border-[#CD0000] ring-1 ring-[#CD0000]' 
                          : 'border-[#000000]/30 dark:border-[#333333] focus:border-[#CD0000] focus:ring-1 focus:ring-[#CD0000]'
                      }`}
                    />
                    {errors.message && touched.message && (
                      <p className="text-[11px] font-mono font-bold text-[#CD0000] mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 5: Premium Dispatch Button matching Hero primary CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-all duration-300 rounded-xl flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#EFEDE6] hover:shadow-[4px_5px_0px_0px_#CD0000] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000]"
                    >
                      {submitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#EFEDE6]" />
                          <span>SENDING INQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <span>SEND PROJECT INQUIRY</span>
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy & Anti-Spam Note */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 pt-2 border-t border-[#000000]/15 dark:border-[#222222]">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#CD0000]" />
                      <span>Zero Spam · Encrypted Client Dispatch</span>
                    </span>
                    <span>Direct SLA: &lt; 24h</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
