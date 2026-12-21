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
import { AYKA_ENGITECH_PROFILE } from '../data/aykaEngitech';

const PROJECT_CATEGORIES = [
  'Solar and Renewable EPC',
  'Electrical Switchboards',
  'High Mast and Highway Lighting',
  'Heavy Cable Management',
  'Smart Grid, IoT and EMS',
  'Defense and Ruggedized Systems',
  'Turnkey Substation EPC',
];

interface ProjectInquiryForm {
  fullName: string;
  designation: string;
  workEmail: string;
  phone: string;
  organization: string;
  projectCategory: string;
  siteAddress: string;
  city: string;
  state: string;
  estimatedCapacity: string;
  timeline: string;
  preferredChannel: string;
  description: string;
}

const INITIAL_FORM: ProjectInquiryForm = {
  fullName: '',
  designation: '',
  workEmail: '',
  phone: '',
  organization: '',
  projectCategory: '',
  siteAddress: '',
  city: '',
  state: '',
  estimatedCapacity: '',
  timeline: '',
  preferredChannel: 'Email',
  description: '',
};

export const EngitechContact: React.FC = () => {
  const { contact } = AYKA_ENGITECH_PROFILE;
  const [form, setForm] = useState<ProjectInquiryForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectInquiryForm, string>>>({});
  const [validatedLocally, setValidatedLocally] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof ProjectInquiryForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.designation.trim()) next.designation = 'Designation is required.';
    if (!form.workEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      next.workEmail = 'Valid Official Work Email is required.';
    }
    if (!form.phone.trim() || !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Valid Phone Number is required.';
    }
    if (!form.organization.trim()) next.organization = 'Company/Organization is required.';
    if (!form.projectCategory) next.projectCategory = 'Please select a Project Category.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!form.description.trim() || form.description.trim().length < 10) {
      next.description = 'Project Description must be at least 10 characters.';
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
      {/* Verified Contact Information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {contact.company}
        </h3>
        <div className="mt-3 space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <p className="text-slate-600 dark:text-slate-300">{contact.address}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-emerald-600" />
            <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="font-medium text-emerald-700 hover:underline dark:text-emerald-300">
              {contact.phone}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-emerald-600" />
            <a href={`mailto:${contact.email}`} className="font-medium text-emerald-700 hover:underline dark:text-emerald-300">
              {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-emerald-600" />
            <span className="text-slate-600 dark:text-slate-300">{contact.businessHours}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-emerald-600" />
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

        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={`tel:${contact.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <Phone className="h-3.5 w-3.5" /> Call Now
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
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
            <MapPin className="h-3.5 w-3.5" /> View on Google Maps
          </a>
        </div>
      </div>

      {/* Project Inquiry Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Project Inquiry Form
        </h3>
        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
          Complete the project details below. Ready for backend API integration.
        </p>

        {validatedLocally && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <div>
              <p className="font-semibold">Form validated locally!</p>
              <p className="mt-0.5 text-[11px]">
                No backend API is connected yet, so this inquiry has not been transmitted. Please email{' '}
                <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>{' '}
                or call {contact.phone}.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-2.5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Full Name *</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.fullName && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Designation *</label>
              <input
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.designation && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.designation}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Official Work Email *</label>
              <input
                type="email"
                value={form.workEmail}
                onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.workEmail && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.workEmail}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Phone Number *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.phone && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Company/Organization *</label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.organization && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.organization}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Project Category *</label>
              <select
                value={form.projectCategory}
                onChange={(e) => setForm({ ...form, projectCategory: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="">Select category...</option>
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.projectCategory && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.projectCategory}</p>}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Project Site Address</label>
            <input
              type="text"
              value={form.siteAddress}
              onChange={(e) => setForm({ ...form, siteAddress: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">City *</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.city && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.city}</p>}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">State *</label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {errors.state && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.state}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Est. Capacity</label>
              <input
                type="text"
                placeholder="e.g., 5 MW"
                value={form.estimatedCapacity}
                onChange={(e) => setForm({ ...form, estimatedCapacity: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Timeline</label>
              <input
                type="text"
                placeholder="e.g., Q3 2027"
                value={form.timeline}
                onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Preferred Channel</label>
              <select
                value={form.preferredChannel}
                onChange={(e) => setForm({ ...form, preferredChannel: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="Email">Email</option>
                <option value="Phone">Phone</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-200">Project Description *</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {errors.description && <p className="mt-0.5 flex items-center gap-1 text-[10px] text-rose-600"><AlertCircle className="h-3 w-3" />{errors.description}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Project Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};
