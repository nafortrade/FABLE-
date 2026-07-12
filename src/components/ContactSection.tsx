import { FormEvent, useState } from 'react';
import { Building, Globe, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { contact } from '../data/company';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

type Fields = {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  consent: boolean;
};

const initial: Fields = {
  name: '',
  organisation: '',
  email: '',
  phone: '',
  enquiryType: '',
  message: '',
  consent: false,
};

const inputClass =
  'w-full rounded-lg border border-mist-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-800/40 focus:border-med-600 focus:outline-none focus:ring-2 focus:ring-med-600/20';

export default function ContactSection() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) =>
    setFields((f) => ({ ...f, [key]: value }));

  const validate = (): boolean => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = 'Please enter your name.';
    if (!fields.organisation.trim()) next.organisation = 'Please enter your organisation.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = 'Please enter a valid email address.';
    if (fields.phone.trim() && !/^[+\d][\d\s\-()]{5,}$/.test(fields.phone.trim()))
      next.phone = 'Please enter a valid phone number.';
    if (!fields.enquiryType) next.enquiryType = 'Please choose an enquiry type.';
    if (fields.message.trim().length < 10) next.message = 'Please write a short message (at least 10 characters).';
    if (!fields.consent) next.consent = 'Please confirm you agree to be contacted.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
    // NOTE: no backend / form service is connected yet. Submission is
    // validated client-side only and the success state says so honestly.
  };

  const err = (key: keyof Fields) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white">
      <div className="mx-auto w-full max-w-wrap px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          headline={contact.headline}
          intro={contact.intro}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            {contact.paths.map((path, i) => {
              const Icon = i === 0 ? Building : Globe;
              return (
                <Reveal key={path.title} delay={i * 90}>
                  <div className="rounded-xl border border-mist-200 bg-mist-50 p-7">
                    <Icon size={22} aria-hidden="true" className="text-med-600" />
                    <h3 className="mt-4 text-base font-semibold text-navy-900">{path.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{path.text}</p>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={180}>
              <address className="space-y-3 rounded-xl border border-mist-200 p-7 text-sm not-italic text-navy-800/75">
                {/* [PLACEHOLDER] values below come from src/data/company.ts —
                    replace with the official details from the corporate profile. */}
                <p className="flex items-start gap-3">
                  <MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-med-600" />
                  {contact.address}
                </p>
                <p className="flex items-start gap-3">
                  <Phone size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-med-600" />
                  {contact.phone}
                </p>
                <p className="flex items-start gap-3">
                  <Mail size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-med-600" />
                  {contact.email}
                </p>
              </address>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-3">
            {submitted ? (
              <div
                role="status"
                className="flex h-full flex-col items-start justify-center rounded-xl border border-accent-500/30 bg-accent-500/5 p-10"
              >
                <CheckCircle2 size={36} aria-hidden="true" className="text-accent-500" />
                <h3 className="mt-5 text-xl font-semibold text-navy-900">Thank you, {fields.name.split(' ')[0]}.</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-800/70">
                  Your enquiry has been prepared. This form is not yet connected to a delivery
                  service — until it is, please reach the team directly using the contact details
                  on this page.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFields(initial);
                    setSubmitted(false);
                  }}
                  className="mt-6 text-sm font-semibold text-med-600 hover:text-med-700"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Name
                  </label>
                  <input
                    id="cf-name"
                    className={inputClass}
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => set('name', e.target.value)}
                    aria-invalid={!!errors.name}
                  />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="cf-org" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Organisation
                  </label>
                  <input
                    id="cf-org"
                    className={inputClass}
                    autoComplete="organization"
                    value={fields.organisation}
                    onChange={(e) => set('organisation', e.target.value)}
                    aria-invalid={!!errors.organisation}
                  />
                  {err('organisation')}
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Email
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    className={inputClass}
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => set('email', e.target.value)}
                    aria-invalid={!!errors.email}
                  />
                  {err('email')}
                </div>
                <div>
                  <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Phone <span className="font-normal text-navy-800/50">(optional)</span>
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    className={inputClass}
                    autoComplete="tel"
                    value={fields.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    aria-invalid={!!errors.phone}
                  />
                  {err('phone')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-type" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Enquiry type
                  </label>
                  <select
                    id="cf-type"
                    className={inputClass}
                    value={fields.enquiryType}
                    onChange={(e) => set('enquiryType', e.target.value)}
                    aria-invalid={!!errors.enquiryType}
                  >
                    <option value="">Select an enquiry type…</option>
                    {contact.enquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {err('enquiryType')}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-navy-900">
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    rows={5}
                    className={inputClass}
                    value={fields.message}
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={!!errors.message}
                  />
                  {err('message')}
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-start gap-3 text-sm text-navy-800/75">
                    <input
                      type="checkbox"
                      checked={fields.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      aria-invalid={!!errors.consent}
                      className="mt-0.5 h-4 w-4 rounded border-mist-300 accent-med-600"
                    />
                    I agree that NAPMICO may contact me about this enquiry.
                  </label>
                  {err('consent')}
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-med-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-med-700"
                  >
                    Send enquiry
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
