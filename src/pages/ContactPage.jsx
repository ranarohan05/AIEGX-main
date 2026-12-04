import React, { useState, useEffect, useRef } from 'react';
import ProductBreadcrumb from '../components/products/ProductBreadcrumb';
import {
  copyEnquiryDetails,
  ENQUIRY_CONFIRMATION_MESSAGE,
  ENQUIRY_CONFIRMATION_TITLE,
  openEnquiryEmail,
  scheduleEnquiryConfirmationDismiss,
} from '../utils/openEnquiryEmail';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  CheckCircle2,
  X,
  Sparkles,
  ArrowDown
} from 'lucide-react';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = 'Contact | AIEGX - Embedded & Edge AI Hardware';
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phoneNumber: '',
    country: '',
    projectDescription: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [copyStatus, setCopyStatus] = useState('');
  const lastSubmissionRef = useRef('');
  const successVisible = submitStatus?.type === 'success';

  useEffect(() => {
    if (!successVisible) return undefined;
    return scheduleEnquiryConfirmationDismiss(() => setSubmitStatus(null));
  }, [successVisible]);

  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Contact', path: '/contact-us' }
  ];

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required.';
        if (value.trim().length < 2) return 'Full name must be at least 2 characters.';
        return '';
      case 'companyName':
        if (!value.trim()) return 'Company name is required.';
        return '';
      case 'businessEmail': {
        if (!value.trim()) return 'Business email is required.';
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid business email address.';
        return '';
      }
      case 'phoneNumber': {
        if (!value.trim()) return 'Phone number is required.';
        const phoneClean = value.replace(/[\s\-().+]/g, '');
        if (phoneClean.length < 7 || !/^\+?[0-9\s\-().]{7,25}$/.test(value.trim())) {
          return 'Please enter a valid phone number (minimum 7 digits).';
        }
        return '';
      }
      case 'country':
        if (!value.trim()) return 'Country is required.';
        return '';
      case 'projectDescription':
        if (!value.trim()) return 'Project description is required.';
        if (value.trim().length < 15) return 'Please provide at least 15 characters describing your project.';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const validateAll = () => {
    const newErrors = {};
    const fieldsToValidate = [
      'fullName',
      'companyName',
      'businessEmail',
      'phoneNumber',
      'country',
      'projectDescription'
    ];

    fieldsToValidate.forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });

    setErrors(newErrors);
    setTouched(
      fieldsToValidate.reduce((acc, curr) => ({ ...acc, [curr]: true }), {})
    );

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setCopyStatus('');

    const isValid = validateAll();
    if (!isValid) {
      const firstErrorField = document.querySelector('[data-error="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const submissionKey = JSON.stringify(formData);
    if (lastSubmissionRef.current === submissionKey) return;

    const mailtoResult = openEnquiryEmail({
      source: 'contact',
      enquiryType: 'General Enquiry',
      details: formData,
    });

    setSubmitStatus({
      type: mailtoResult.attempted ? 'success' : 'error',
      message: mailtoResult.attempted
        ? ENQUIRY_CONFIRMATION_MESSAGE
        : 'Your email application could not be opened. Your details are still in the form; use the fallback below to copy them.',
      recipient: mailtoResult.recipient,
      body: mailtoResult.body,
      mailtoUrl: mailtoResult.mailtoUrl,
    });
    setCopyStatus('');
    if (mailtoResult.attempted) lastSubmissionRef.current = submissionKey;
  };

  const handleCopyEnquiry = async () => {
    const copied = await copyEnquiryDetails(submitStatus?.body || '');
    setCopyStatus(copied ? 'Enquiry details copied.' : 'Could not copy automatically. Select and copy the details below.');
  };

  const scrollToInquiryForm = () => {
    const el = document.getElementById('inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#F3F8FD] dark:bg-[#0D1733] text-[#101B32] dark:text-[#F8FAFC] transition-colors duration-300">
      
      {/* ─── SECTION 1: HERO ──────────────────────────────────────────────── */}
      <section className="relative pt-[104px] pb-14 sm:pt-[124px] sm:pb-20 lg:pt-[136px] lg:pb-24 overflow-hidden border-b border-[#D8E5F3] dark:border-white/10 bg-gradient-to-b from-[#EAF5FF] via-[#F3F8FD] to-[#F3F8FD] dark:from-[#111F42] dark:via-[#0D1733] dark:to-[#0D1733]">
        {/* Subtle Ambient Decorative Lighting */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#089EC2]/10 dark:bg-[#2DD4F0]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#1672E8]/10 dark:bg-[#1672E8]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ProductBreadcrumb items={breadcrumbItems} />

          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            {/* Category / Page Identifier Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-[#17264A] border border-[#089EC2]/30 dark:border-[#2DD4F0]/30 text-xs font-mono font-bold tracking-wider uppercase text-[#089EC2] dark:text-[#2DD4F0] mb-5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Contact</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#101B32] dark:text-white leading-[1.18] mb-5">
              Let&apos;s Build Your Next Product
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#536987] dark:text-[#AAB6D0] font-normal leading-relaxed max-w-2xl mb-8">
              Have a project in mind or need help choosing the right hardware platform? Connect with our team to discuss your requirements and explore the right technology for your application.
            </p>

            {/* CTA Button */}
            <button
              type="button"
              onClick={scrollToInquiryForm}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#089EC2] to-[#1672E8] hover:from-[#0aa8cf] hover:to-[#1b7dfa] shadow-lg shadow-[#1672E8]/25 dark:shadow-cyan-950/40 hover:shadow-[#1672E8]/35 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer active:scale-98"
            >
              <span>Send an Inquiry</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: TECHNICAL INQUIRY FORM ────────────────────────────── */}
      <section
        id="inquiry-form"
        className="py-12 sm:py-16 lg:py-20 bg-white/50 dark:bg-[#0B132B]/50 backdrop-blur-xs scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Form Header */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101B32] dark:text-white tracking-tight mb-3">
              Tell Us About Your Project
            </h2>
            <p className="text-sm sm:text-base text-[#536987] dark:text-[#AAB6D0]">
              Share your requirements with our team, and we will get back to you.
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-white dark:bg-[#142247] rounded-3xl border border-[#D8E5F3] dark:border-[#24355A] p-6 sm:p-10 lg:p-12 shadow-xl">
            
            {/* Status Messages */}
            {submitStatus && (
              submitStatus.type === 'success' ? (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-labelledby="contact-enquiry-confirmation-title">
                  <div className="w-full max-w-lg bg-white dark:bg-[#17264A] border border-[#DBE4F0] dark:border-[#24355A] rounded-3xl p-6 sm:p-8 shadow-2xl relative text-[#14213D] dark:text-[#F8FAFC] max-h-[90vh] overflow-y-auto">
                    <button type="button" onClick={() => setSubmitStatus(null)} className="absolute top-5 right-5 p-2 text-slate-400 dark:text-white/60 hover:text-slate-800 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer" aria-label="Close confirmation">
                      <X className="w-5 h-5" />
                    </button>
                    <div className="py-6 text-center space-y-3">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E2EEFB] dark:bg-[#1A2C52] border border-[#C5DDF5] dark:border-[#244277] flex items-center justify-center text-[#089EC2] dark:text-[#2DD4F0]">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h2 id="contact-enquiry-confirmation-title" className="text-xl font-bold text-[#14213D] dark:text-[#F8FAFC]">{ENQUIRY_CONFIRMATION_TITLE}</h2>
                      <p className="text-sm text-[#52627C] dark:text-[#AAB6D0] max-w-sm mx-auto leading-relaxed">{ENQUIRY_CONFIRMATION_MESSAGE}</p>
                      <button type="button" onClick={() => setSubmitStatus(null)} className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold text-[#0D1733] bg-gradient-to-r from-[#2DD4F0] to-[#3285FF] cursor-pointer">Done</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mb-8 p-5 rounded-2xl flex items-start gap-3.5 border bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300" role="alert">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <p className="font-semibold mb-0.5">Submission Notice</p>
                    <p>{submitStatus.message}</p>
                    <details className="mt-2">
                      <summary className="cursor-pointer font-semibold">Fallback: copy enquiry details</summary>
                      <p className="mt-2">Email these details to {submitStatus.recipient}. <a href={submitStatus.mailtoUrl} className="underline">Try opening your email application again</a>.</p>
                      <button type="button" onClick={handleCopyEnquiry} className="mt-2 font-semibold underline cursor-pointer">Copy enquiry details</button>
                      {copyStatus && <p className="mt-1" role="status" aria-live="polite">{copyStatus}</p>}
                      <pre className="mt-2 whitespace-pre-wrap break-words font-sans">{submitStatus.body}</pre>
                    </details>
                  </div>
                </div>
              )
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              
              {/* Row 1: Full Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 1. Full Name */}
                <div data-error={!!errors.fullName}>
                  <label
                    htmlFor="fullName"
                    className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Alex Henderson"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none ${
                      errors.fullName && touched.fullName
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                        : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                    }`}
                  />
                  {errors.fullName && touched.fullName && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* 2. Company Name */}
                <div data-error={!!errors.companyName}>
                  <label
                    htmlFor="companyName"
                    className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                  >
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Apex Robotics Inc."
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none ${
                      errors.companyName && touched.companyName
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                        : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                    }`}
                  />
                  {errors.companyName && touched.companyName && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.companyName}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Row 2: Business Email & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 3. Business Email */}
                <div data-error={!!errors.businessEmail}>
                  <label
                    htmlFor="businessEmail"
                    className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                  >
                    Business Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="businessEmail"
                    name="businessEmail"
                    value={formData.businessEmail}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="alex@apexrobotics.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none ${
                      errors.businessEmail && touched.businessEmail
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                        : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                    }`}
                  />
                  {errors.businessEmail && touched.businessEmail && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.businessEmail}</span>
                    </p>
                  )}
                </div>

                {/* 4. Phone Number */}
                <div data-error={!!errors.phoneNumber}>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none ${
                      errors.phoneNumber && touched.phoneNumber
                        ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                        : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                    }`}
                  />
                  {errors.phoneNumber && touched.phoneNumber && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phoneNumber}</span>
                    </p>
                  )}
                </div>

              </div>

              {/* Row 3: Country */}
              <div data-error={!!errors.country}>
                <label
                  htmlFor="country"
                  className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                >
                  Country <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. India"
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none ${
                    errors.country && touched.country
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                      : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                  }`}
                />
                {errors.country && touched.country && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.country}</span>
                  </p>
                )}
              </div>

              {/* Row 4: Project Description */}
              <div data-error={!!errors.projectDescription}>
                <label
                  htmlFor="projectDescription"
                  className="block text-xs sm:text-sm font-semibold text-[#101B32] dark:text-slate-200 mb-2"
                >
                  Project Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={5}
                  value={formData.projectDescription}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell us about your target application, compute requirements, thermal envelope, production timelines, or expected volume..."
                  className={`w-full px-4 py-3 rounded-xl text-sm bg-[#F9FBFE] dark:bg-[#0D1733] border text-[#101B32] dark:text-white placeholder-[#8A9EB8] dark:placeholder-[#64748B] transition-colors focus:outline-none resize-y ${
                    errors.projectDescription && touched.projectDescription
                      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-900/30'
                      : 'border-[#D8E5F3] dark:border-[#24355A] focus:border-[#1672E8] focus:ring-2 focus:ring-[#1672E8]/20 dark:focus:ring-[#2DD4F0]/20'
                  }`}
                />
                {errors.projectDescription && touched.projectDescription && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 flex items-center gap-1 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.projectDescription}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#089EC2] to-[#1672E8] hover:from-[#0aa8cf] hover:to-[#1b7dfa] shadow-lg shadow-[#1672E8]/25 hover:shadow-[#1672E8]/35 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* ─── SECTION 3: CONTACT INFORMATION ───────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-[#D8E5F3] dark:border-white/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Email */}
          <div className="bg-white dark:bg-[#142247] rounded-2xl border border-[#D8E5F3] dark:border-[#24355A] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] dark:bg-[#1C2C55] text-[#1672E8] dark:text-[#2DD4F0] flex items-center justify-center mb-5 border border-[#D8E5F3]/60 dark:border-white/5">
                <Mail className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-[#101B32] dark:text-white tracking-tight mb-2">
                Email
              </h2>
              <p className="text-xs sm:text-sm text-[#536987] dark:text-[#AAB6D0] mb-4">
                Reach out to our engineering and technical sales teams for consultation.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D8E5F3]/70 dark:border-white/10">
              <a
                href="mailto:contact@aiegx.com"
                className="font-semibold text-sm sm:text-base text-[#1672E8] dark:text-[#2DD4F0] hover:underline break-all inline-flex items-center gap-1.5"
              >
                contact@aiegx.com
              </a>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-white dark:bg-[#142247] rounded-2xl border border-[#D8E5F3] dark:border-[#24355A] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] dark:bg-[#1C2C55] text-[#1672E8] dark:text-[#2DD4F0] flex items-center justify-center mb-5 border border-[#D8E5F3]/60 dark:border-white/5">
                <Phone className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-[#101B32] dark:text-white tracking-tight mb-2">
                Phone
              </h2>
              <p className="text-xs sm:text-sm text-[#536987] dark:text-[#AAB6D0] mb-4">
                Speak directly with our technical representatives during business hours.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D8E5F3]/70 dark:border-white/10">
              <a
                href="tel:+18005550199"
                className="font-semibold text-sm sm:text-base text-[#1672E8] dark:text-[#2DD4F0] hover:underline inline-flex items-center gap-1.5"
              >
                +1 (800) 555-0199
              </a>
            </div>
          </div>

          {/* Card 3: Location */}
          <div className="bg-white dark:bg-[#142247] rounded-2xl border border-[#D8E5F3] dark:border-[#24355A] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] dark:bg-[#1C2C55] text-[#1672E8] dark:text-[#2DD4F0] flex items-center justify-center mb-5 border border-[#D8E5F3]/60 dark:border-white/5">
                <MapPin className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-[#101B32] dark:text-white tracking-tight mb-2">
                Location
              </h2>
              <p className="text-xs sm:text-sm text-[#536987] dark:text-[#AAB6D0] mb-4">
                Global engineering laboratories and hardware design facilities.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D8E5F3]/70 dark:border-white/10">
              <span className="font-semibold text-sm text-[#101B32] dark:text-slate-200 block">
                Silicon Valley &amp; Global Engineering Centers
              </span>
            </div>
          </div>

          {/* Card 4: Business Hours */}
          <div className="bg-white dark:bg-[#142247] rounded-2xl border border-[#D8E5F3] dark:border-[#24355A] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EAF5FF] dark:bg-[#1C2C55] text-[#1672E8] dark:text-[#2DD4F0] flex items-center justify-center mb-5 border border-[#D8E5F3]/60 dark:border-white/5">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-[#101B32] dark:text-white tracking-tight mb-2">
                Business Hours
              </h2>
              <p className="text-xs sm:text-sm text-[#536987] dark:text-[#AAB6D0] mb-4">
                Our core hardware engineering and support availability schedule.
              </p>
            </div>
            <div className="pt-4 border-t border-[#D8E5F3]/70 dark:border-white/10">
              <span className="font-semibold text-sm text-[#101B32] dark:text-slate-200 block">
                Monday – Friday: 9:00 AM – 6:00 PM
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
