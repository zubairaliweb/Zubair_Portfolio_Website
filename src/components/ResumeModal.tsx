import React, { useState } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Check, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import { CONTACT_INFO } from '../data/contactInfo';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  if (!isOpen) return null;

  const generateAndDownloadPDF = () => {
    setDownloadStatus('generating');
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 210;
      const margin = 16;
      const contentWidth = pageWidth - margin * 2;
      let y = 18;

      // Top Red Accent Bar
      doc.setFillColor(205, 0, 0); // #CD0000
      doc.rect(margin, y, 4, 18, 'F');

      // Name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(0, 0, 0);
      doc.text('ZUBAIR ALI', margin + 8, y + 7);

      // Title & Specialization
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(205, 0, 0);
      doc.text('COMPUTER SCIENCE GRADUATE  |  WEB DEVELOPER & DATA ANALYST', margin + 8, y + 14);

      y += 24;

      // Contact details banner
      doc.setFillColor(242, 240, 234);
      doc.rect(margin, y, contentWidth, 8, 'F');
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.3);
      doc.rect(margin, y, contentWidth, 8, 'S');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(20, 20, 20);
      doc.text('Email:', margin + 4, y + 5.5);
      doc.setFont('helvetica', 'normal');
      doc.text(CONTACT_INFO.email, margin + 15, y + 5.5);

      doc.setFont('helvetica', 'bold');
      doc.text('Phone:', margin + 68, y + 5.5);
      doc.setFont('helvetica', 'normal');
      doc.text(CONTACT_INFO.phone, margin + 80, y + 5.5);

      doc.setFont('helvetica', 'bold');
      doc.text('Location:', margin + 120, y + 5.5);
      doc.setFont('helvetica', 'normal');
      doc.text(CONTACT_INFO.location, margin + 135, y + 5.5);

      y += 14;

      const renderSectionHeader = (title: string) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(205, 0, 0);
        doc.text(title, margin, y);
        doc.setDrawColor(205, 0, 0);
        doc.setLineWidth(0.4);
        doc.line(margin, y + 1.5, pageWidth - margin, y + 1.5);
        y += 7;
      };

      // 01. Professional Summary
      renderSectionHeader('PROFESSIONAL SUMMARY');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(35, 35, 35);
      const summary =
        'Computer Science graduate with focused expertise in modern Web Development and Data Analysis. Proven competency designing and deploying responsive web applications using React.js, Tailwind CSS, and Node.js, combined with analytical modeling in Microsoft Excel, Power BI, SQL, and Python. Driven by clean architecture, data accuracy, and user-first digital experiences.';
      const summaryLines = doc.splitTextToSize(summary, contentWidth);
      doc.text(summaryLines, margin, y);
      y += summaryLines.length * 4.4 + 5;

      // 02. Education
      renderSectionHeader('EDUCATION');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(0, 0, 0);
      doc.text('Bachelor of Science in Computer Science (BSCS)', margin, y);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(205, 0, 0);
      doc.text('2022 — 2026', pageWidth - margin, y, { align: 'right' });
      y += 4.5;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(60, 60, 60);
      doc.text('Government Post Graduate College, Swabi', margin, y);
      y += 4.2;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(80, 80, 80);
      const eduNotes =
        'Relevant Coursework: Data Structures & Algorithms, Database Systems (RDBMS & SQL), Object-Oriented Programming, Web Technologies, Software Engineering, Operating Systems.';
      const eduLines = doc.splitTextToSize(eduNotes, contentWidth);
      doc.text(eduLines, margin, y);
      y += eduLines.length * 3.8 + 6;

      // 03. Technical Skills
      renderSectionHeader('TECHNICAL ARSENAL');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(0, 0, 0);
      doc.text('• Web Development:', margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(40, 40, 40);
      doc.text('React.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Node.js, Express.js, RESTful APIs, Vite', margin + 34, y);
      y += 5;

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text('• Data Analysis & BI:', margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(40, 40, 40);
      doc.text('Microsoft Excel (Formulas, Pivot Tables, Modeling), Power BI, SQL (Relational Queries), Python, Data Viz', margin + 34, y);
      y += 5;

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text('• Tools & Workflows:', margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(40, 40, 40);
      doc.text('Git, GitHub, VS Code, npm, MongoDB, Component Architecture, Responsive Design, Testing', margin + 34, y);
      y += 7;

      // 04. Selected Projects
      renderSectionHeader('SELECTED PROJECTS');

      // Project 1
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('Doctor Appointment Booking System', margin, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(205, 0, 0);
      doc.text('Full-Stack Web App  |  React, Node, Express, MongoDB, Tailwind', pageWidth - margin, y, { align: 'right' });
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(45, 45, 45);
      doc.text('- Engineered a tri-panel healthcare scheduling web portal (User, Doctor, and Admin dashboards).', margin + 3, y);
      y += 3.8;
      doc.text('- Implemented real-time doctor availability search, slot booking, and appointment status history.', margin + 3, y);
      y += 3.8;
      doc.text('- Designed fully responsive user interfaces optimized for mobile, tablet, and desktop viewports.', margin + 3, y);
      y += 6;

      // Project 2
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('Executive Business Intelligence & Data Dashboard', margin, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(205, 0, 0);
      doc.text('Data Analytics  |  Power BI, Excel, SQL, Python', pageWidth - margin, y, { align: 'right' });
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(45, 45, 45);
      doc.text('- Cleaned and normalized raw transactional datasets containing over 18,000 records.', margin + 3, y);
      y += 3.8;
      doc.text('- Developed dynamic Power BI and Excel dashboards with cross-filtering, cohort trends, and DAX KPIs.', margin + 3, y);
      y += 3.8;
      doc.text('- Wrote optimized SQL queries with relational joins and aggregation to extract key business metrics.', margin + 3, y);
      y += 6;

      // Project 3
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('Modern E-Commerce Web Platform', margin, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(205, 0, 0);
      doc.text('Web Application  |  React.js, Tailwind CSS, REST APIs', pageWidth - margin, y, { align: 'right' });
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(45, 45, 45);
      doc.text('- Built responsive storefront with real-time multi-attribute product catalog filtering and search.', margin + 3, y);
      y += 3.8;
      doc.text('- Constructed stateful cart management and complete checkout workflow.', margin + 3, y);
      y += 8;

      // Footer Line
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.2);
      doc.line(margin, y, pageWidth - margin, y);
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(110, 110, 110);
      doc.text('Official Curriculum Vitae — Zubair Ali  |  Swabi, KP, Pakistan', margin, y);
      doc.text('Verified Candidate Document', pageWidth - margin, y, { align: 'right' });

      doc.save('Zubair_Ali_CV.pdf');

      setDownloadStatus('done');
      setTimeout(() => setDownloadStatus('idle'), 3000);
    } catch (err) {
      console.error('PDF export error:', err);
      setDownloadStatus('idle');
    }
  };

  const handlePrint = () => {
    // In sandboxed iframes, window.print() can throw or be silently blocked
    try {
      window.print();
    } catch (e) {
      console.warn('Native window.print() unavailable, falling back to direct PDF download:', e);
      generateAndDownloadPDF();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#000000]/75 backdrop-blur-sm animate-fadeIn print:bg-white print:p-0 print:static print:block"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#FFFFFF] dark:bg-[#0D0D0D] border-2 border-[#000000] dark:border-[#262626] rounded-xl p-6 sm:p-10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35),8px_10px_0px_0px_#000000] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),8px_10px_0px_0px_#CD0000] max-h-[92vh] overflow-y-auto text-[#000000] dark:text-[#EFEDE6] print:border-none print:shadow-none print:p-0 print:max-h-none print:overflow-visible transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (Hidden during print) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b-2 border-[#000000] dark:border-[#262626] gap-3 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CD0000]" />
            <span className="text-xs font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6]">
              CURRICULUM VITAE // VERIFIED DOCUMENT
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* Primary 1-Click PDF Download Button */}
            <button
              onClick={generateAndDownloadPDF}
              disabled={downloadStatus === 'generating'}
              className="px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] active:scale-95 rounded transition-all flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6] disabled:opacity-75"
              title="Download verified PDF to your device"
            >
              {downloadStatus === 'generating' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : downloadStatus === 'done' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </>
              )}
            </button>

            {/* Print Button (with smart iframe fallback) */}
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#EFEDE6] bg-[#000000] dark:bg-[#1A1A1A] hover:bg-[#CD0000] active:scale-95 rounded transition-colors flex items-center gap-1.5 cursor-pointer border border-transparent dark:border-[#333333] shadow-[2px_2px_0px_0px_#CD0000]"
              title="Print document or save via system dialog"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 border border-[#000000] dark:border-[#333333] rounded hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-colors cursor-pointer text-[#000000] dark:text-[#EFEDE6]"
              aria-label="Close CV"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="space-y-8 font-sans">
          
          {/* Header */}
          <div className="border-b-2 border-[#000000] dark:border-[#262626] pb-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#000000] dark:text-[#EFEDE6]">
                Zubair Ali
              </h1>
              <span className="text-xs font-mono font-black text-[#CD0000] uppercase tracking-wider">
                COMPUTER SCIENCE GRADUATE
              </span>
            </div>
            
            <p className="text-sm font-mono font-bold text-[#000000]/80 dark:text-[#EFEDE6]/80 mt-1 uppercase">
              Web Developer &amp; Data Analyst
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>{CONTACT_INFO.email}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>{CONTACT_INFO.phone}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>{CONTACT_INFO.location}</span>
              </span>
            </div>
          </div>

          {/* Professional Statement */}
          <div>
            <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#CD0000] mb-2">
              [ 01 ] PROFESSIONAL SUMMARY
            </h2>
            <p className="text-sm text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
              Computer Science graduate with focused expertise in modern Web Development and Data Analysis. Proven competency designing and deploying responsive web applications using React.js, Tailwind CSS, and Node.js, combined with analytical modeling in Microsoft Excel, Power BI, SQL, and Python. Driven by clean architecture, data accuracy, and user-first digital experiences.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#CD0000] mb-3">
              [ 02 ] EDUCATION
            </h2>
            <div className="p-4 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000] dark:border-[#333333] space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono">
                <strong className="text-sm font-black text-[#000000] dark:text-[#EFEDE6] uppercase">
                  Bachelor of Science in Computer Science (BSCS)
                </strong>
                <span className="text-[#CD0000] font-bold">2022 — 2026</span>
              </div>
              <p className="text-xs font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80 uppercase">
                Government Post Graduate College, Swabi
              </p>
              <p className="text-xs text-[#000000]/70 dark:text-[#EFEDE6]/70 pt-1">
                Relevant Coursework: Data Structures &amp; Algorithms, Database Systems (RDBMS &amp; SQL), Object-Oriented Programming, Web Technologies, Software Engineering, Operating Systems.
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#CD0000] mb-3">
              [ 03 ] TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 border border-[#000000]/20 dark:border-[#333333] bg-[#EFEDE6]/50 dark:bg-[#161616]/70">
                <strong className="block text-[#000000] dark:text-[#EFEDE6] font-black uppercase mb-1">
                  Web Development
                </strong>
                <p className="text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  React.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Node.js, Express.js, RESTful APIs, Responsive Web Design, Vite
                </p>
              </div>

              <div className="p-3 border border-[#000000]/20 dark:border-[#333333] bg-[#EFEDE6]/50 dark:bg-[#161616]/70">
                <strong className="block text-[#000000] dark:text-[#EFEDE6] font-black uppercase mb-1">
                  Data Analysis &amp; BI
                </strong>
                <p className="text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  Microsoft Excel (Formulas, Pivot Tables, Modeling), Power BI, SQL (Relational Queries, Joins), Python (pandas), Data Cleaning, Data Visualization, Dashboard Development
                </p>
              </div>

              <div className="p-3 border border-[#000000]/20 dark:border-[#333333] bg-[#EFEDE6]/50 dark:bg-[#161616]/70 md:col-span-2">
                <strong className="block text-[#000000] dark:text-[#EFEDE6] font-black uppercase mb-1">
                  Tools &amp; Workflows
                </strong>
                <p className="text-[#000000]/80 dark:text-[#EFEDE6]/80">
                  Git, GitHub, VS Code, npm, MongoDB, Component Architecture, Cross-Browser Testing
                </p>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono font-black uppercase tracking-widest text-[#CD0000] mb-3">
              [ 04 ] SELECTED PROJECTS
            </h2>
            <div className="space-y-4">
              
              {/* Project 1 */}
              <div className="p-4 border border-[#000000] dark:border-[#333333] bg-[#FFFFFF] dark:bg-[#121212]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono mb-1">
                  <strong className="text-sm font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                    Doctor Appointment Booking System
                  </strong>
                  <span className="text-[#CD0000] font-bold">Full-Stack Web App</span>
                </div>
                <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mb-2">
                  Stack: React.js, Node.js, Express.js, MongoDB, Tailwind CSS
                </p>
                <ul className="list-disc list-inside text-xs text-[#000000]/85 dark:text-[#EFEDE6]/85 space-y-1">
                  <li>Engineered a tri-panel healthcare scheduling web portal (User, Doctor, and Admin dashboards).</li>
                  <li>Implemented real-time doctor availability search, slot booking, and appointment status history.</li>
                  <li>Designed fully responsive user interfaces optimized for mobile, tablet, and desktop viewports.</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="p-4 border border-[#000000] dark:border-[#333333] bg-[#FFFFFF] dark:bg-[#121212]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono mb-1">
                  <strong className="text-sm font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                    Executive Business Intelligence &amp; Data Dashboard
                  </strong>
                  <span className="text-[#CD0000] font-bold">Data Analytics</span>
                </div>
                <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mb-2">
                  Stack: Power BI, Microsoft Excel, SQL, Python, Data Cleaning
                </p>
                <ul className="list-disc list-inside text-xs text-[#000000]/85 dark:text-[#EFEDE6]/85 space-y-1">
                  <li>Cleaned and normalized raw transactional datasets containing over 18,000 records.</li>
                  <li>Developed dynamic Power BI and Excel dashboards with cross-filtering, cohort trends, and DAX KPIs.</li>
                  <li>Wrote optimized SQL queries with relational joins and aggregation to extract key business metrics.</li>
                </ul>
              </div>

              {/* Project 3 */}
              <div className="p-4 border border-[#000000] dark:border-[#333333] bg-[#FFFFFF] dark:bg-[#121212]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono mb-1">
                  <strong className="text-sm font-black uppercase text-[#000000] dark:text-[#EFEDE6]">
                    Modern E-Commerce Web Platform
                  </strong>
                  <span className="text-[#CD0000] font-bold">Web Application</span>
                </div>
                <p className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mb-2">
                  Stack: React.js, Tailwind CSS, Node.js, REST APIs
                </p>
                <ul className="list-disc list-inside text-xs text-[#000000]/85 dark:text-[#EFEDE6]/85 space-y-1">
                  <li>Built responsive storefront with real-time multi-attribute product catalog filtering and search.</li>
                  <li>Constructed stateful cart management and simulated checkout workflow.</li>
                </ul>
              </div>

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t-2 border-[#000000] dark:border-[#262626] flex items-center justify-between text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 print:hidden">
          <span>Official CV of Zubair Ali</span>
          <span>Updated 2026</span>
        </div>
      </div>
    </div>
  );
};
