import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { NEXON_POWER_PROFILE } from '../data/nexonPower';

const PRODUCT_OPTIONS = [
  'VoltStream Analytics',
  'GridCore Operations',
  'MicroVerse Energy',
  'CommissionAI',
  'DataPulse Guardian',
  'IonLogic Enterprise',
  'FacilitySmart Hub',
  'PowerMatrix Suite',
];

const INQUIRY_TYPES = [
  'Product Information',
  'Software Demonstration',
  'Energy Management Consultation',
  'Technical Support',
  'Pricing Inquiry',
  'General Inquiry',
];

interface NexonFormState {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  product: string;
  inquiryType: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: NexonFormState = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  product: '',
  inquiryType: '',
  subject: '',
  message: '',
};

export const NexonContact: React.FC = () => {
  const { contact } = NEXON_POWER_PROFILE;
  const [form, setForm] = useState<NexonFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof NexonFormState, string>>>({});
  const [validatedLocally, setValidatedLocally] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof NexonFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid Email Address is required.';
    }
    if (!form.phone.trim() || !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Valid Phone Number is required.';
    }
    if (!form.companyName.trim()) next.companyName = 'Company Name is required.';
    if (!form.product) next.product = 'Please select a product.';
    if (!form.inquiryType) next.inquiryType = 'Please select an inquiry type.';
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setValidatedLocally(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="space-y-5">
      {/* Contact Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {contact.company}
        </h3>
        <p className="text-[11px] font-medium text-blue-700 dark:text-cyan-400">
          Parent Company: {contact.parentCompany}
        </p>

        <div className="mt-3 space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <p className="text-slate-600 dark:text-slate-300">{contact.address}</p>
          </div>

          <div className="flex items-start gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">Main Contact Numbers</p>
              <div className="flex flex-wrap gap-2">
                {contact.mainPhones.map((num) => (
                  <a key={num} href={`tel:${num.replace(/\s+/g, '')}`} className="font-medium text-blue-700 hover:underline dark:text-cyan-300">
                    {num}
                  </a>
                ))}
              </div>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                Footer listing (unverified as primary): {contact.footerPhone}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100">Main Email Addresses</p>
              <div className="flex flex-col gap-0.5">
                {contact.mainEmails.map((em) => (
                  <a key={em} href={`mailto:${em}`} className="font-medium text-blue-700 hover:underline dark:text-cyan-300">
                    {em}
                  </a>
                ))}
              </div>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                Footer listing: <a href={`mailto:${contact.footerEmail}`} className="underline">{contact.footerEmail}</a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <span className="text-slate-600 dark:text-slate-300">{contact.businessHours}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <a
              href={contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline dark:text-cyan-300"
            >
              {contact.website} <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={`tel:${contact.mainPhones[0].replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Phone className="h-3.5 w-3.5" /> Call Now
          </a>
          <a
            href={`mailto:${contact.mainEmails[0]}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/40 dark:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5" /> Send Email
          </a>
          <a
            href={contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Globe className="h-3.5 w-3.5" /> Visit Website
          </a>
          <a
            href={contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <MapPin className="h-3.5 w-3.5" /> View Location
          </a>
        </div>
      </div>

      {/* Inquiry Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Nexon Power Inquiry Form
        </h3>
        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
          Backend-ready form validation. No inquiry is transmitted without a connected backend.
        </p>

        {validatedLocally && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-blue-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-cyan-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" />
            <div>
              <p className="font-semibold">Inquiry validated locally!</p>
              <p className="mt-0.5 text-[11px]">
                No backend is connected yet. Please email{' '}
                <a href={`mailto:${contact.mainEmails[0]}`} className="underline">{contact.mainEmails[0]}</a>{' '}
                or call {contact.mainPhones[0]}.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-2.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Full Name *</label>
              <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
              {errors.fullName && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Email Address *</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
              {errors.email && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Phone Number *</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
              {errors.phone && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Company Name *</label>
              <input type="text" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
              {errors.companyName && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.companyName}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Product Selection *</label>
              <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <option value="">Select product...</option>
                {PRODUCT_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              {errors.product && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.product}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Inquiry Type *</label>
              <select value={form.inquiryType} onChange={(e) => setForm({ ...form, inquiryType: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <option value="">Select type...</option>
                {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.inquiryType && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.inquiryType}</p>}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Subject *</label>
            <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            {errors.subject && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.subject}</p>}
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Message *</label>
            <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            {errors.message && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.message}</p>}
          </div>

          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-800">
            <Send className="h-3.5 w-3.5" /> Submit Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};
