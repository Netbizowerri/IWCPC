import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DEPARTMENTS, INSTITUTE } from '../data/instituteData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('department') ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [departmentSlug, setDepartmentSlug] = useState(
    DEPARTMENTS.some((d) => d.slug === initialDept) ? initialDept : ''
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    departmentTitle: string;
    message: string;
  } | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const selectedDept = DEPARTMENTS.find((d) => d.slug === departmentSlug);
    setErrors({});
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      departmentTitle: selectedDept ? selectedDept.title : 'General Inquiry',
      message: message.trim(),
    });
  }

  function handleReset() {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setDepartmentSlug('');
    setMessage('');
    setErrors({});
  }

  const mailtoHref = submittedData
    ? `mailto:${INSTITUTE.contact.email}?subject=${encodeURIComponent(
        `IWCPC Inquiry — ${submittedData.departmentTitle}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nDepartment: ${submittedData.departmentTitle}\n\n${submittedData.message}`
      )}`
    : `mailto:${INSTITUTE.contact.email}`;

  return (
    <main className="animate-page-enter">
      {/* Azure Header */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] pb-20 pt-16 text-white lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Get in Touch with Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
            Connect with the Independent World Council of Pentecostal Communion
            (IWCPC) International Peace &amp; Development Research Institute.
          </p>
        </div>
      </section>

      {/* Overlapping Glass Contact Channel Cards */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <a
            href={INSTITUTE.contact.phoneHref}
            className="glass-dark-card tactile rounded-2xl p-6 text-center hover:-translate-y-1"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#0065A8]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-sm font-bold text-[#EC6A1E]">
              Call Us 24x7
            </h2>
            <p className="mt-1 font-display text-lg font-extrabold tabular-nums text-[#0065A8]">
              {INSTITUTE.contact.phoneDisplay}
            </p>
          </a>

          <a
            href={`mailto:${INSTITUTE.contact.email}`}
            className="glass-dark-card tactile rounded-2xl p-6 text-center hover:-translate-y-1"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#0065A8]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-sm font-bold text-[#EC6A1E]">
              Write Us
            </h2>
            <p className="mt-1 break-all font-display text-lg font-extrabold text-[#0065A8]">
              {INSTITUTE.contact.email}
            </p>
          </a>

          <div className="glass-dark-card rounded-2xl p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCEBFF] text-[#0065A8]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-sm font-bold text-[#EC6A1E]">
              Main Office
            </h2>
            <p className="mt-1 font-display text-lg font-extrabold text-[#0065A8]">
              {INSTITUTE.contact.office}
            </p>
          </div>
        </div>
      </section>

      {/* Send Us a Message Glass Panel */}
      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="glass-panel rounded-3xl p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#0065A8]/12 pb-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0065A8] sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-[#42546A]">
                We welcome academic, partnership, and membership inquiries.
              </p>
            </div>
            <a
              href={INSTITUTE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>

          {submittedData ? (
            <div className="py-8 text-center" role="status" aria-live="polite">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#14532D]" />
              <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0065A8]">
                Message Ready to Send
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#42546A]">
                Thank you, <strong className="text-[#14263C]">{submittedData.name}</strong>.
                Your inquiry regarding{' '}
                <strong className="text-[#14263C]">
                  {submittedData.departmentTitle}
                </strong>{' '}
                is prepared. Click below to dispatch it directly via your email
                app.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="tactile rounded-lg bg-[#EC6A1E] px-6 py-3 text-sm font-bold text-white hover:bg-[#D45912]"
                >
                  Open Email Client
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="tactile rounded-lg bg-white/85 px-5 py-3 text-sm font-bold text-[#0065A8] hover:bg-white"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-bold text-[#14263C]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Name"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] placeholder:text-[#42546A]/70 focus:bg-white focus:outline-none ${
                      errors.name
                        ? 'border-[#B91C1C]'
                        : 'border-white/90 focus:border-[#0065A8]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-bold text-[#14263C]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="Email"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] placeholder:text-[#42546A]/70 focus:bg-white focus:outline-none ${
                      errors.email
                        ? 'border-[#B91C1C]'
                        : 'border-white/90 focus:border-[#0065A8]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-department"
                  className="block text-sm font-bold text-[#14263C]"
                >
                  Department <span className="font-normal text-[#42546A]">(optional)</span>
                </label>
                <select
                  id="contact-department"
                  name="department"
                  value={departmentSlug}
                  onChange={(e) => setDepartmentSlug(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/90 bg-white/85 px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:bg-white focus:outline-none"
                >
                  <option value="">General Inquiry</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.slug}>
                      {dept.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-bold text-[#14263C]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((p) => ({ ...p, message: undefined }));
                    }
                  }}
                  placeholder="Message"
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] placeholder:text-[#42546A]/70 focus:bg-white focus:outline-none ${
                    errors.message
                      ? 'border-[#B91C1C]'
                      : 'border-white/90 focus:border-[#0065A8]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="tactile inline-flex w-full items-center justify-center rounded-lg bg-[#EC6A1E] px-8 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912] sm:w-auto"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
