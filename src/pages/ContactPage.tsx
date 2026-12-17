import React, { useEffect, useState } from 'react';
import { Camera, Check, CheckCircle2, Copy, Mail, MessageSquare, Phone } from 'lucide-react';
import { useRouter } from '../lib/router';
import { copyToClipboard } from '../lib/clipboard';
import {
  buildWhatsAppEnquiryMessage,
  CONTACT_FAQS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '../data/catalogue';

const CATEGORY_OPTIONS = [
  'Watches',
  'Wallets',
  'Eyewear & Glasses',
  'Perfumes',
  'Beauty & Personal Care',
  'General Question',
];

interface SubmittedEnquiry {
  id: string;
  name: string;
  contact: string;
  category: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'miracle_store_enquiries_v1';

export function ContactPage() {
  const { location } = useRouter();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('Watches');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [whatsappReady, setWhatsappReady] = useState(false);
  const [copiedConcierge, setCopiedConcierge] = useState(false);

  // Pre-populate form when arriving from a Product Detail or Category page
  useEffect(() => {
    const paramCategory = location.params.get('category');
    const paramItem = location.params.get('item');
    const paramVariant = location.params.get('variant') || undefined;

    if (paramCategory && CATEGORY_OPTIONS.includes(paramCategory)) {
      setCategory(paramCategory);
    }
    if (paramItem) {
      setMessage(buildWhatsAppEnquiryMessage(paramItem, paramVariant));
    }
  }, [location.search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record: SubmittedEnquiry = {
      id: `MS-${String(Math.floor(1000 + Math.random() * 9000))}`,
      name: name.trim(),
      contact: contact.trim(),
      category,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: SubmittedEnquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota / privacy mode errors
    }

    setSubmitted(record);
    setName('');
    setContact('');
    setMessage('');
  };

  const conciergeGreeting =
    'Hello Miracle Store, I would like to enquire about current availability and pricing.';

  const handleCopyConcierge = async () => {
    const ok = await copyToClipboard(conciergeGreeting);
    if (ok) {
      setCopiedConcierge(true);
      window.setTimeout(() => setCopiedConcierge(false), 2000);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-outline bg-surface-container-low py-gutter-xl lg:py-section-sm">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Get In Touch
          </span>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-on-surface">
            Contact &amp; Enquiries
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Connect directly with Miracle Store for product availability, pricing enquiries, and
            personalised assistance.
          </p>
        </div>
      </section>

      {/* Contact Channels + Enquiry Form */}
      <section className="py-section-sm lg:py-section border-b border-outline">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Left: Direct Channels & Placeholders */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface-container border border-outline p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                Primary Channel
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                WhatsApp Concierge
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Message us on WhatsApp to confirm product availability, request real-time photos, or
                place an order.
              </p>
              <button
                type="button"
                onClick={() => setWhatsappReady(true)}
                className="min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-md rounded-sm hover:bg-on-surface-variant transition-colors duration-state-change cursor-pointer"
              >
                <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg uppercase">Message on WhatsApp</span>
              </button>

              {whatsappReady && (
                <div
                  role="status"
                  className="bg-surface-container-low border border-success p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="w-[18px] h-[18px] text-success shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-sm text-on-surface">
                      WhatsApp concierge is ready. Once the official store number is added, this
                      button will launch a direct WhatsApp chat.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyConcierge}
                    className="self-start ml-6 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-container border border-outline-variant rounded-xs font-label text-label-sm uppercase text-on-surface hover:border-primary transition-colors duration-state-change cursor-pointer"
                  >
                    {copiedConcierge ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" strokeWidth={2} aria-hidden="true" />
                        <span>Greeting Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                        <span>Copy Greeting</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-surface-container border border-outline p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <h3 className="font-headline text-headline-sm text-on-surface">Store Channels</h3>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start gap-gutter-sm pb-gutter-sm border-b border-outline">
                  <Camera
                    className="w-[18px] h-[18px] text-on-surface-variant shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      Instagram
                    </span>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-body-md text-on-surface hover:text-accent transition-colors duration-state-change"
                    >
                      {INSTAGRAM_HANDLE}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm pb-gutter-sm border-b border-outline">
                  <Phone
                    className="w-[18px] h-[18px] text-on-surface-variant shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      WhatsApp / Phone
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      Official number to be added
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-sm">
                  <Mail
                    className="w-[18px] h-[18px] text-on-surface-variant shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      Email
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant">
                      Official email to be added
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Customer Enquiry Form */}
          <div className="lg:col-span-7 bg-surface-container border border-outline p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">Send an Enquiry</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Share which product or category you are interested in and how you would like to be
                reached.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[42px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    WhatsApp or Email
                  </span>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Your preferred contact handle"
                    className="w-full min-h-[42px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Category of Interest
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="miracle-select w-full min-h-[42px] bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-0 focus:outline-none cursor-pointer"
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-on-surface">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are looking for..."
                  className="w-full bg-surface-container border border-outline-variant rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-0 focus:outline-none resize-y"
                />
              </label>

              <button
                type="submit"
                className="self-start min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm hover:bg-on-surface-variant transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg uppercase">Submit Enquiry</span>
              </button>

              {submitted && (
                <div
                  role="status"
                  className="bg-surface-container-low border border-success p-gutter-md flex items-start gap-gutter-sm"
                >
                  <CheckCircle2
                    className="w-[18px] h-[18px] text-success shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <p className="font-body text-body-sm text-on-surface">
                      Enquiry preview submitted (Ref{' '}
                      <span className="tabular-nums font-medium">{submitted.id}</span>). In the live
                      store, this message routes directly to Miracle Store&apos;s WhatsApp or email
                      inbox.
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {submitted.name} · {submitted.category} · {submitted.contact}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-section-sm lg:py-section bg-surface-container-low">
        <div className="max-w-[1320px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Helpful Answers
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
            {CONTACT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <h3 className="font-headline text-headline-sm text-on-surface">{faq.question}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
