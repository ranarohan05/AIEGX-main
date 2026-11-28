import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ContactRound,
  House,
  Info,
  Layers,
  PanelTop,
  RefreshCw,
  Settings,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { navigateTo } from '../utils/navigation';

const policySections = [
  {
    title: 'Introduction',
    Icon: Info,
    content: (
      <p>
        At AIEGX, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use and handle information when you visit our website, submit an enquiry or communicate with our team.
      </p>
    ),
  },
  {
    title: 'Information We Collect',
    Icon: Layers,
    content: (
      <p>
        When you submit an enquiry through our website, we may collect your full name, company name, business email address, phone number, country and project details or requirements. We may also receive basic technical information, such as your browser type and IP address, through our website hosting services.
      </p>
    ),
  },
  {
    title: 'How We Use Your Information',
    Icon: Settings,
    content: (
      <p>
        We use your information to respond to enquiries, discuss product specifications and project requirements, provide quotations and technical assistance, communicate regarding relevant products, services and ongoing projects, and maintain and improve our website and services.
      </p>
    ),
  },
  {
    title: 'Information Sharing',
    Icon: Users,
    content: (
      <p>
        AIEGX does not sell or trade your personal information. We may share information with trusted service providers who help us operate our website and deliver requested services, or when required by applicable law.
      </p>
    ),
  },
  {
    title: 'Cookies and Website Data',
    Icon: PanelTop,
    content: (
      <p>
        Our website may use essential cookies or similar technologies to support website functionality. Basic website information may also be processed by our hosting services for website operation and security. You can manage cookies through your browser settings.
      </p>
    ),
  },
  {
    title: 'Data Security and Retention',
    Icon: Shield,
    content: (
      <p>
        We take reasonable measures to protect your information against unauthorized access, misuse and disclosure. We retain information only for as long as necessary to respond to enquiries, maintain business communications and meet applicable legal requirements.
      </p>
    ),
  },
  {
    title: 'Your Privacy Rights',
    Icon: ContactRound,
    content: (
      <p>
        Subject to applicable laws, you may request access to, correction of or deletion of your personal information. To submit a privacy-related request, please contact us at{' '}
        <a
          href="mailto:contact@aiegx.com"
          className="font-semibold text-[#1672E8] hover:underline dark:text-[#2DD4F0]"
        >
          contact@aiegx.com
        </a>.
      </p>
    ),
  },
  {
    title: 'Changes to This Privacy Policy',
    Icon: RefreshCw,
    content: (
      <p>
        AIEGX may update this Privacy Policy when necessary to reflect changes in our website, services or applicable legal requirements. Any updates will be published on this page with a revised “Last Updated” date.
      </p>
    ),
  },
];

function HomeLink({ children, className = '' }) {
  return (
    <a
      href="/"
      onClick={(event) => navigateTo('/', event)}
      className={className}
    >
      {children}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = 'Privacy Policy | AIEGX - Embedded & Edge AI Hardware';
  }, []);

  return (
    <div className="w-full bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      <section className="relative overflow-hidden border-b border-[var(--border-color)] px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 lg:pb-12">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4 sm:mb-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] sm:gap-2 sm:text-sm">
                <li>
                  <HomeLink className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-[var(--accent-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]">
                    <House className="h-3.5 w-3.5 text-[var(--accent-color)]" aria-hidden="true" />
                    <span>Home</span>
                  </HomeLink>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                </li>
                <li aria-current="page" className="font-semibold text-[var(--accent-color)]">
                  Privacy Policy
                </li>
              </ol>
            </nav>

            <HomeLink className="group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)] sm:text-sm">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>Back to Home</span>
            </HomeLink>
          </div>

          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent-color)]/40 bg-[var(--surface-bg)] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-color)] sm:text-xs">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Legal &amp; Compliance</span>
            </div>
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Privacy Policy
            </h1>
            <p className="mb-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              This Privacy Policy explains how AIEGX collects, uses, protects, and handles your personal information when you visit our website, request quotes, or communicate with our engineering and support teams.
            </p>
            <p className="text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              <span className="font-semibold text-[var(--text-primary)]">Last Updated: </span>
              <time dateTime="2026-11-27">November 27, 2026</time>
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <article
          aria-label="Privacy Policy sections"
          className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface-bg)] px-5 shadow-sm sm:px-8 lg:px-10"
        >
          {policySections.map(({ title, Icon, content }, index) => (
            <React.Fragment key={title}>
              {index > 0 && <hr className="border-0 border-t border-[var(--border-color)]" />}
              <section className="grid grid-cols-[3rem_1px_minmax(0,1fr)] items-start gap-4 py-5 sm:grid-cols-[3.75rem_1px_minmax(0,1fr)] sm:gap-5 sm:py-6 lg:gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--accent-color)] sm:h-14 sm:w-14">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <div className="my-0.5 h-full min-h-12 w-px bg-[var(--accent-color)]/70" aria-hidden="true" />
                <div className="min-w-0">
                  <h2 className="mb-1 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                    {index + 1}. {title}
                  </h2>
                  <div className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                    {content}
                  </div>
                </div>
              </section>
            </React.Fragment>
          ))}
        </article>
      </main>
    </div>
  );
}
