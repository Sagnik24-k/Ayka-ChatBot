import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { AYKA_GREEN_PROFILE } from '../data/aykaGreen';

interface InquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export const CompanyContact: React.FC = () => {
  const { contact } = AYKA_GREEN_PROFILE;
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<InquiryFormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<InquiryFormState> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="space-y-5">
      {/* Contact Details Card */}
      <div className="rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Contact Ayka Green Energy
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Reach out for solar EPC, O&amp;M, engineering, or consulting inquiries.
        </p>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Office Address
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                {contact.officeAddress}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Email Address
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="font-medium text-emerald-700 underline decoration-emerald-400/60 underline-offset-2 hover:text-emerald-800 dark:text-emerald-300"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Toll-Free Number
              </p>
              <a
                href={`tel:${contact.tollFree.replace(/\s+/g, '')}`}
                className="font-medium text-emerald-700 hover:underline dark:text-emerald-300"
              >
                {contact.tollFree}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                Official Website
              </p>
              <a
                href={contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:underline dark:text-emerald-300"
              >
                {contact.website}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={`tel:${contact.tollFree.replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Phone className="h-3.5 w-3.5" />
            Call Now
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <Mail className="h-3.5 w-3.5" />
            Send Email
          </a>
          <a
            href={contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit Website
          </a>
          <a
            href={contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <MapPin className="h-3.5 w-3.5" />
            View Location
          </a>
        </div>
      </div>

      {/* Contact Inquiry Form */}
      <div className="rounded-2xl border border-emerald-200/80 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Send an Inquiry
        </h3>
        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
          Fill out the form below to prepare your solar project inquiry.
        </p>

        {submitted && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold">Inquiry validated locally!</p>
              <p className="mt-0.5 text-[11px]">
                Note: Backend submission is not connected yet. For immediate assistance, please email{' '}
                <a href={`mailto:${contact.email}`} className="underline">
                  {contact.email}
                </a>{' '}
                or call {contact.tollFree}.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              Full Name *
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Enter your full name"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600">
                <AlertCircle className="h-3 w-3" /> {errors.fullName}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.email && (
                <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600">
                  <AlertCircle className="h-3 w-3" /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                Phone Number *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.phone && (
                <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600">
                  <AlertCircle className="h-3 w-3" /> {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              Subject *
            </label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="e.g., Rooftop Solar EPC Inquiry"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {errors.subject && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600">
                <AlertCircle className="h-3 w-3" /> {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              Message *
            </label>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Describe your solar plant or engineering requirements..."
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {errors.message && (
              <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600">
                <AlertCircle className="h-3 w-3" /> {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};
