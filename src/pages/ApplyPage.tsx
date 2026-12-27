import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  Printer,
} from 'lucide-react';
import { DEPARTMENTS, INSTITUTE } from '../data/instituteData';
import {
  getDepartmentSpec,
  INTAKE_PERIODS,
  PROGRAM_LEVELS,
  QUALIFICATIONS,
  STUDY_MODES,
  type DepartmentDynamicField,
} from '../data/applicationConfig';
import {
  useApplications,
  type SubmittedApplication,
} from '../hooks/useApplications';

type Step = 1 | 2 | 3;

const STEPS: { number: Step; label: string }[] = [
  { number: 1, label: 'Department' },
  { number: 2, label: 'Applicant Details' },
  { number: 3, label: 'Program Profile' },
];

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `IWCPC-${year}-${suffix}`;
}

export function ApplyPage() {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const querySlug = searchParams.get('department') ?? '';
  const initialSlug = useMemo(() => {
    const candidate = routeSlug || querySlug;
    return DEPARTMENTS.some((d) => d.slug === candidate)
      ? candidate
      : DEPARTMENTS[0].slug;
  }, [routeSlug, querySlug]);

  const { saveApplication } = useApplications();

  const [step, setStep] = useState<Step>(1);
  const [departmentSlug, setDepartmentSlug] = useState(initialSlug);
  const selectedDept = useMemo(
    () =>
      DEPARTMENTS.find((d) => d.slug === departmentSlug) ?? DEPARTMENTS[0],
    [departmentSlug]
  );
  const spec = useMemo(() => getDepartmentSpec(selectedDept.slug), [selectedDept.slug]);

  const [track, setTrack] = useState(spec.tracks[0]);
  const [programLevel, setProgramLevel] = useState<string>(PROGRAM_LEVELS[0]);
  const [studyMode, setStudyMode] = useState<string>(STUDY_MODES[0]);
  const [intake, setIntake] = useState<string>(INTAKE_PERIODS[0]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCity, setCountryCity] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [qualification, setQualification] = useState<string>(QUALIFICATIONS[2]);
  const [organization, setOrganization] = useState('');

  const [dynamicAnswers, setDynamicAnswers] = useState<Record<string, string | string[]>>({});
  const [statement, setStatement] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedApp, setSubmittedApp] = useState<SubmittedApplication | null>(null);

  // Sync department track & clear stale department-specific answers when switching departments
  useEffect(() => {
    setTrack(spec.tracks[0]);
    setDynamicAnswers({});
    setErrors({});
  }, [selectedDept.slug, spec.tracks]);

  function setFieldValue(id: string, value: string | string[]) {
    setDynamicAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  }

  function toggleCheckboxOption(fieldId: string, option: string) {
    const current = Array.isArray(dynamicAnswers[fieldId])
      ? (dynamicAnswers[fieldId] as string[])
      : [];
    const next = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
    setFieldValue(fieldId, next);
  }

  function validateStep(targetStep: Step): Record<string, string> {
    const next: Record<string, string> = {};
    if (targetStep === 1) {
      if (!departmentSlug) next.departmentSlug = 'Please choose a department.';
      if (!track) next.track = 'Please select a specialization track.';
    }
    if (targetStep === 2) {
      if (!fullName.trim()) next.fullName = 'Full name is required.';
      if (!email.trim()) {
        next.email = 'Email address is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        next.email = 'Enter a valid email address.';
      }
      if (!phone.trim() || phone.trim().length < 7) {
        next.phone = 'Enter a valid phone or WhatsApp number.';
      }
      if (!countryCity.trim()) {
        next.countryCity = 'Please enter your city and country.';
      }
    }
    if (targetStep === 3) {
      for (const field of spec.fields) {
        if (field.required) {
          const val = dynamicAnswers[field.id];
          if (
            val === undefined ||
            (typeof val === 'string' && !val.trim()) ||
            (Array.isArray(val) && val.length === 0)
          ) {
            next[field.id] = `Please complete "${field.label}".`;
          }
        }
      }
      if (statement.trim().length < 40) {
        next.statement = 'Please write at least 40 characters for your statement of purpose.';
      }
      if (!agreed) {
        next.agreed = 'Please confirm that the information provided is accurate.';
      }
    }
    return next;
  }

  function handleNext() {
    const validation = validateStep(step);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setStep((prev) => (prev < 3 ? ((prev + 1) as Step) : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBack() {
    setErrors({});
    setStep((prev) => (prev > 1 ? ((prev - 1) as Step) : prev));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateStep(3);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const record: SubmittedApplication = {
      referenceId: generateReferenceId(),
      submittedAt: new Date().toISOString(),
      departmentSlug: selectedDept.slug,
      departmentTitle: selectedDept.title,
      departmentShortTitle: selectedDept.shortTitle,
      track,
      programLevel,
      studyMode,
      intake,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      countryCity: countryCity.trim(),
      dateOfBirth: dateOfBirth.trim(),
      qualification,
      organization: organization.trim(),
      dynamicAnswers,
      statement: statement.trim(),
    };

    saveApplication(record);
    setSubmittedApp(record);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleStartAnother() {
    setSubmittedApp(null);
    setStep(1);
    setFullName('');
    setEmail('');
    setPhone('');
    setCountryCity('');
    setDateOfBirth('');
    setOrganization('');
    setDynamicAnswers({});
    setStatement('');
    setAgreed(false);
    setErrors({});
  }

  function renderDynamicField(field: DepartmentDynamicField) {
    const value = dynamicAnswers[field.id];
    const hasError = Boolean(errors[field.id]);

    if (field.type === 'select' && field.options) {
      return (
        <div key={field.id}>
          <label
            htmlFor={`dyn-${field.id}`}
            className="block text-sm font-bold text-[#14263C]"
          >
            {field.label}
            {field.required && <span className="ml-1 text-[#EC6A1E]">*</span>}
          </label>
          <select
            id={`dyn-${field.id}`}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => setFieldValue(field.id, e.target.value)}
            aria-invalid={hasError}
            className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] focus:bg-white focus:outline-none ${
              hasError ? 'border-[#B91C1C]' : 'border-white/90 focus:border-[#0065A8]'
            }`}
          >
            <option value="">Select an option...</option>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {hasError && (
            <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
              {errors[field.id]}
            </p>
          )}
        </div>
      );
    }

    if (field.type === 'checkbox-group' && field.options) {
      const selected = Array.isArray(value) ? value : [];
      return (
        <fieldset key={field.id}>
          <legend className="block text-sm font-bold text-[#14263C]">
            {field.label}
            {field.required && <span className="ml-1 text-[#EC6A1E]">*</span>}
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {field.options.map((opt) => {
              const checked = selected.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleCheckboxOption(field.id, opt)}
                  aria-pressed={checked}
                  className={`tactile inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    checked
                      ? 'border-[#0065A8] bg-[#0065A8] text-white shadow-sm'
                      : 'border-white/90 bg-white/75 text-[#14263C] hover:bg-white'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" />}
                  {opt}
                </button>
              );
            })}
          </div>
          {hasError && (
            <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
              {errors[field.id]}
            </p>
          )}
        </fieldset>
      );
    }

    if (field.type === 'textarea') {
      return (
        <div key={field.id}>
          <label
            htmlFor={`dyn-${field.id}`}
            className="block text-sm font-bold text-[#14263C]"
          >
            {field.label}
            {field.required && <span className="ml-1 text-[#EC6A1E]">*</span>}
          </label>
          <textarea
            id={`dyn-${field.id}`}
            rows={3}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => setFieldValue(field.id, e.target.value)}
            placeholder={field.placeholder}
            aria-invalid={hasError}
            className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] placeholder:text-[#42546A]/70 focus:bg-white focus:outline-none ${
              hasError ? 'border-[#B91C1C]' : 'border-white/90 focus:border-[#0065A8]'
            }`}
          />
          {hasError && (
            <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
              {errors[field.id]}
            </p>
          )}
        </div>
      );
    }

    return (
      <div key={field.id}>
        <label
          htmlFor={`dyn-${field.id}`}
          className="block text-sm font-bold text-[#14263C]"
        >
          {field.label}
          {field.required && <span className="ml-1 text-[#EC6A1E]">*</span>}
        </label>
        <input
          id={`dyn-${field.id}`}
          type="text"
          value={typeof value === 'string' ? value : ''}
          onChange={(e) => setFieldValue(field.id, e.target.value)}
          placeholder={field.placeholder}
          aria-invalid={hasError}
          className={`mt-2 w-full rounded-xl border bg-white/85 px-4 py-3 text-sm text-[#14263C] placeholder:text-[#42546A]/70 focus:bg-white focus:outline-none ${
            hasError ? 'border-[#B91C1C]' : 'border-white/90 focus:border-[#0065A8]'
          }`}
        />
        {hasError && (
          <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
            {errors[field.id]}
          </p>
        )}
      </div>
    );
  }

  function buildApplicationMailto(app: SubmittedApplication): string {
    const dynamicLines = getDepartmentSpec(app.departmentSlug)
      .fields.map((f) => {
        const v = app.dynamicAnswers[f.id];
        if (!v || (Array.isArray(v) && v.length === 0)) return null;
        return `${f.label}: ${Array.isArray(v) ? v.join(', ') : v}`;
      })
      .filter(Boolean)
      .join('\n');

    const body = [
      `Reference ID: ${app.referenceId}`,
      `Department: ${app.departmentTitle}`,
      `Specialization Track: ${app.track}`,
      `Program Level: ${app.programLevel}`,
      `Study Mode: ${app.studyMode}`,
      `Preferred Intake: ${app.intake}`,
      '',
      `Full Name: ${app.fullName}`,
      `Email: ${app.email}`,
      `Phone / WhatsApp: ${app.phone}`,
      `City & Country: ${app.countryCity}`,
      `Highest Qualification: ${app.qualification}`,
      app.organization ? `Organization / Ministry: ${app.organization}` : '',
      app.dateOfBirth ? `Date of Birth: ${app.dateOfBirth}` : '',
      '',
      dynamicLines,
      '',
      'Statement of Purpose:',
      app.statement,
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    return `mailto:${INSTITUTE.contact.email}?subject=${encodeURIComponent(
      `Program Application [${app.referenceId}] — ${app.departmentShortTitle}`
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="animate-page-enter">
      {/* Azure Banner */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] pb-20 pt-14 text-white lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <p className="font-display text-xs font-bold tracking-[0.16em] text-[#C4E0FF]">
            Admissions &amp; Training Portal
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Department Application Form
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
            Apply directly to any of the six IWCPC departments. Form fields adapt
            automatically to the specialization you choose. For general inquiries,
            please use our{' '}
            <Link to="/contact" className="font-bold text-white underline underline-offset-4 hover:text-[#C4E0FF]">
              Contact Page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 max-w-5xl px-6 pb-20 lg:px-8">
        {submittedApp ? (
          /* Confirmation Receipt */
          <div className="glass-dark-card rounded-3xl p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-[#0065A8]/15 pb-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <CheckCircle2 className="h-10 w-10 shrink-0 text-[#14532D]" />
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#0065A8]">
                    Application Prepared
                  </h2>
                  <p className="text-sm text-[#42546A]">
                    Saved locally in My Account · Reference{' '}
                    <strong className="tabular-nums text-[#14263C]">
                      {submittedApp.referenceId}
                    </strong>
                  </p>
                </div>
              </div>
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#EC6A1E]">
                Ready to Dispatch
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-[#EBF3FF]/80 p-5 text-sm">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0065A8]">
                  Program Selection
                </h3>
                <dl className="mt-3 space-y-2 text-[#14263C]">
                  <div>
                    <dt className="text-xs text-[#42546A]">Department</dt>
                    <dd className="font-semibold">{submittedApp.departmentTitle}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#42546A]">Specialization Track</dt>
                    <dd className="font-medium">{submittedApp.track}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#42546A]">Level / Mode / Intake</dt>
                    <dd className="font-medium">
                      {submittedApp.programLevel} · {submittedApp.studyMode} ·{' '}
                      {submittedApp.intake}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-[#EBF3FF]/80 p-5 text-sm">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0065A8]">
                  Applicant Summary
                </h3>
                <dl className="mt-3 space-y-2 text-[#14263C]">
                  <div>
                    <dt className="text-xs text-[#42546A]">Full Name</dt>
                    <dd className="font-semibold">{submittedApp.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#42546A]">Email / Phone</dt>
                    <dd className="font-medium">
                      {submittedApp.email} ·{' '}
                      <span className="tabular-nums">{submittedApp.phone}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#42546A]">Location &amp; Qualification</dt>
                    <dd className="font-medium">
                      {submittedApp.countryCity} · {submittedApp.qualification}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#0065A8]/12 bg-white/75 p-5 text-sm">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#0065A8]">
                Statement of Purpose
              </h3>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-[#253A52]">
                {submittedApp.statement}
              </p>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#42546A]">
              To officially submit this record to the IWCPC admissions desk, use the
              button below to open your email client pre-addressed to{' '}
              <strong className="text-[#14263C]">{INSTITUTE.contact.email}</strong>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
              <a
                href={buildApplicationMailto(submittedApp)}
                className="tactile inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
              >
                <Mail className="h-4 w-4" />
                Submit via Email Client
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="tactile inline-flex items-center gap-2 rounded-lg bg-[#0065A8] px-5 py-3 text-sm font-bold text-white hover:bg-[#004E85]"
              >
                <Printer className="h-4 w-4" />
                Print Summary
              </button>
              <Link
                to="/account"
                className="tactile inline-flex items-center gap-2 rounded-lg border border-[#0065A8]/25 bg-white px-5 py-3 text-sm font-bold text-[#0065A8] hover:bg-[#DCEBFF]/60"
              >
                View in My Account
              </Link>
              <button
                type="button"
                onClick={handleStartAnother}
                className="tactile px-3 py-2 text-sm font-semibold text-[#42546A] hover:text-[#0065A8]"
              >
                New Application
              </button>
            </div>
          </div>
        ) : (
          /* Multi-Step Glass Form */
          <div className="glass-dark-card rounded-3xl p-6 sm:p-10">
            {/* Stepper */}
            <ol
              aria-label="Application steps"
              className="grid grid-cols-3 gap-2 border-b border-[#0065A8]/12 pb-6 sm:gap-4"
            >
              {STEPS.map((item) => {
                const isActive = step === item.number;
                const isComplete = step > item.number;
                return (
                  <li key={item.number} className="flex items-center gap-2.5 sm:gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${
                        isComplete
                          ? 'bg-[#14532D] text-white'
                          : isActive
                          ? 'bg-[#EC6A1E] text-white shadow-sm'
                          : 'bg-[#DCEBFF] text-[#0065A8]'
                      }`}
                    >
                      {isComplete ? <Check className="h-4 w-4" /> : item.number}
                    </span>
                    <span
                      className={`text-xs font-bold sm:text-sm ${
                        isActive ? 'text-[#0065A8]' : 'text-[#42546A]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            <form onSubmit={handleSubmit} noValidate className="mt-8">
              {/* STEP 1: Department & Program */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="app-department"
                      className="block text-sm font-bold text-[#14263C]"
                    >
                      Select Department <span className="text-[#EC6A1E]">*</span>
                    </label>
                    <select
                      id="app-department"
                      value={departmentSlug}
                      onChange={(e) => setDepartmentSlug(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm font-semibold text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.slug}>
                          {dept.code}. {dept.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Live Dynamic Department Context Card */}
                  <div className="rounded-2xl border border-[#0065A8]/15 bg-[#EBF3FF]/75 p-5">
                    <p className="text-xs font-bold text-[#EC6A1E]">
                      {selectedDept.category} · Department {selectedDept.code}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-[#0065A8]">
                      {selectedDept.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#253A52]">
                      {selectedDept.excerpt}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#42546A]">
                      Includes tailored questions in Step 3 for this department.
                    </p>
                  </div>

                  <fieldset>
                    <legend className="block text-sm font-bold text-[#14263C]">
                      Specialization Track <span className="text-[#EC6A1E]">*</span>
                    </legend>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {spec.tracks.map((item) => {
                        const active = track === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTrack(item)}
                            aria-pressed={active}
                            className={`tactile rounded-xl border p-3.5 text-left text-xs font-semibold leading-snug ${
                              active
                                ? 'border-[#0065A8] bg-[#0065A8] text-white shadow-sm'
                                : 'border-[#0065A8]/15 bg-white text-[#14263C] hover:border-[#0065A8]/45'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="app-level"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Program Level
                      </label>
                      <select
                        id="app-level"
                        value={programLevel}
                        onChange={(e) => setProgramLevel(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      >
                        {PROGRAM_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="app-mode"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Study Mode
                      </label>
                      <select
                        id="app-mode"
                        value={studyMode}
                        onChange={(e) => setStudyMode(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      >
                        {STUDY_MODES.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="app-intake"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Preferred Intake
                      </label>
                      <select
                        id="app-intake"
                        value={intake}
                        onChange={(e) => setIntake(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      >
                        {INTAKE_PERIODS.map((period) => (
                          <option key={period} value={period}>
                            {period}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Applicant Details */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="app-fullname"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Full Name <span className="text-[#EC6A1E]">*</span>
                      </label>
                      <input
                        id="app-fullname"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="e.g., Daniel Adeyemi"
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#14263C] focus:outline-none ${
                          errors.fullName
                            ? 'border-[#B91C1C]'
                            : 'border-[#0065A8]/20 focus:border-[#0065A8]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-email"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Email Address <span className="text-[#EC6A1E]">*</span>
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="you@example.com"
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#14263C] focus:outline-none ${
                          errors.email
                            ? 'border-[#B91C1C]'
                            : 'border-[#0065A8]/20 focus:border-[#0065A8]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Phone / WhatsApp Number{' '}
                        <span className="text-[#EC6A1E]">*</span>
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="+234 ..."
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm tabular-nums text-[#14263C] focus:outline-none ${
                          errors.phone
                            ? 'border-[#B91C1C]'
                            : 'border-[#0065A8]/20 focus:border-[#0065A8]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="app-location"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        City &amp; Country <span className="text-[#EC6A1E]">*</span>
                      </label>
                      <input
                        id="app-location"
                        type="text"
                        value={countryCity}
                        onChange={(e) => {
                          setCountryCity(e.target.value);
                          if (errors.countryCity) {
                            setErrors((p) => ({ ...p, countryCity: '' }));
                          }
                        }}
                        placeholder="e.g., Lagos, Nigeria"
                        className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#14263C] focus:outline-none ${
                          errors.countryCity
                            ? 'border-[#B91C1C]'
                            : 'border-[#0065A8]/20 focus:border-[#0065A8]'
                        }`}
                      />
                      {errors.countryCity && (
                        <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                          {errors.countryCity}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="app-dob"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Date of Birth{' '}
                        <span className="font-normal text-[#42546A]">(optional)</span>
                      </label>
                      <input
                        id="app-dob"
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="app-qual"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Highest Qualification
                      </label>
                      <select
                        id="app-qual"
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      >
                        {QUALIFICATIONS.map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="app-org"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Organization / Ministry{' '}
                        <span className="font-normal text-[#42546A]">(optional)</span>
                      </label>
                      <input
                        id="app-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Institution or assembly"
                        className="mt-2 w-full rounded-xl border border-[#0065A8]/20 bg-white px-4 py-3 text-sm text-[#14263C] focus:border-[#0065A8] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Department-Specific Questions & Statement */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0065A8]/15 bg-[#EBF3FF]/75 px-5 py-4 text-sm">
                    <p className="text-xs font-bold text-[#EC6A1E]">
                      Tailored Questions for {selectedDept.shortTitle}
                    </p>
                    <p className="mt-0.5 font-semibold text-[#0065A8]">
                      Track: {track} · {programLevel}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {spec.fields.map((field) => renderDynamicField(field))}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="app-statement"
                        className="block text-sm font-bold text-[#14263C]"
                      >
                        Statement of Purpose{' '}
                        <span className="text-[#EC6A1E]">*</span>
                      </label>
                      <span className="text-xs tabular-nums text-[#42546A]">
                        {statement.trim().length} / 40 min
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#42546A]">
                      {spec.statementPrompt}
                    </p>
                    <textarea
                      id="app-statement"
                      rows={5}
                      value={statement}
                      onChange={(e) => {
                        setStatement(e.target.value);
                        if (errors.statement) {
                          setErrors((p) => ({ ...p, statement: '' }));
                        }
                      }}
                      placeholder="Write your statement of purpose..."
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#14263C] focus:outline-none ${
                        errors.statement
                          ? 'border-[#B91C1C]'
                          : 'border-[#0065A8]/20 focus:border-[#0065A8]'
                      }`}
                    />
                    {errors.statement && (
                      <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">
                        {errors.statement}
                      </p>
                    )}
                  </div>

                  <label className="flex items-start gap-3 rounded-xl border border-[#0065A8]/12 bg-white/75 p-4 text-sm text-[#253A52]">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => {
                        setAgreed(e.target.checked);
                        if (errors.agreed) setErrors((p) => ({ ...p, agreed: '' }));
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-[#0065A8] text-[#0065A8] focus:ring-[#0065A8]"
                    />
                    <span>
                      I confirm that the details entered in this application are
                      accurate and understand official enrollment is confirmed by the
                      IWCPC Admissions Office.
                    </span>
                  </label>
                  {errors.agreed && (
                    <p className="text-xs font-semibold text-[#B91C1C]">
                      {errors.agreed}
                    </p>
                  )}
                </div>
              )}

              {/* Navigation Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0065A8]/12 pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="tactile inline-flex items-center gap-2 rounded-lg border border-[#0065A8]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#0065A8] hover:bg-[#DCEBFF]/60"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <Link
                    to="/departments"
                    className="text-sm font-semibold text-[#42546A] hover:text-[#0065A8]"
                  >
                    Browse Departments
                  </Link>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="tactile inline-flex items-center gap-2 rounded-lg bg-[#0065A8] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_18px_-6px_rgba(0,101,168,0.55)] hover:bg-[#004E85]"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="tactile inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
                  >
                    Submit Application
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}
