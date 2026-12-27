import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  FileText,
  Mail,
  Phone,
  Trash2,
} from 'lucide-react';
import { DEPARTMENTS, INSTITUTE } from '../data/instituteData';
import { useApplications } from '../hooks/useApplications';
import { useSavedDepartments } from '../hooks/useSavedDepartments';

export function AccountPage() {
  const { savedIds, toggleSaved } = useSavedDepartments();
  const { applications, deleteApplication } = useApplications();
  const savedDepartments = DEPARTMENTS.filter((dept) => savedIds.includes(dept.id));

  return (
    <main className="animate-page-enter">
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-14 text-white lg:py-16">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-6 sm:flex-row sm:items-end lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#C4E0FF]">
              Student &amp; Member Workspace
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              My Account
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#E3F0FF] sm:text-base">
              Review your prepared department applications and saved programs
              stored on this device.
            </p>
          </div>
          <Link
            to="/apply"
            className="tactile inline-flex items-center justify-center gap-2 rounded-lg bg-[#EC6A1E] px-5 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 hover:bg-[#D45912]"
          >
            New Application
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Submitted Applications */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#0065A8]/12 pb-5">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-[#EC6A1E]" />
                  <h2 className="font-display text-xl font-extrabold text-[#0065A8]">
                    My Applications
                  </h2>
                </div>
                <span className="text-xs font-bold tabular-nums text-[#42546A]">
                  {applications.length} prepared
                </span>
              </div>

              {applications.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-lg font-bold text-[#14263C]">
                    No applications yet
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[#42546A]">
                    Apply to any of the six IWCPC departments using our dynamic
                    application form.
                  </p>
                  <Link
                    to="/apply"
                    className="tactile mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0065A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#004E85]"
                  >
                    Start Application
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="mt-6 space-y-4">
                  {applications.map((app) => (
                    <li
                      key={app.referenceId}
                      className="rounded-2xl border border-white/85 bg-white/80 p-5"
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <p className="text-xs font-bold text-[#EC6A1E] tabular-nums">
                            {app.referenceId} · {app.programLevel}
                          </p>
                          <h3 className="mt-1 font-display text-base font-bold text-[#0065A8]">
                            {app.departmentTitle}
                          </h3>
                          <p className="mt-1 text-xs text-[#42546A]">
                            Track: {app.track} · {app.studyMode} · {app.intake}
                          </p>
                          <p className="mt-1 text-xs text-[#42546A]">
                            Applicant: <strong className="text-[#14263C]">{app.fullName}</strong>{' '}
                            ({app.email})
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteApplication(app.referenceId)}
                          aria-label={`Delete application ${app.referenceId}`}
                          className="tactile inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCEBFF]/70 text-[#42546A] hover:bg-red-50 hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Saved Departments */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#0065A8]/12 pb-5">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="h-5 w-5 text-[#EC6A1E]" />
                  <h2 className="font-display text-xl font-extrabold text-[#0065A8]">
                    Saved Departments
                  </h2>
                </div>
                <span className="text-xs font-bold tabular-nums text-[#42546A]">
                  {savedDepartments.length} saved
                </span>
              </div>

              {savedDepartments.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-lg font-bold text-[#14263C]">
                    No departments saved yet
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[#42546A]">
                    Tap the bookmark icon on any department card to build your
                    personal shortlist here.
                  </p>
                  <Link
                    to="/departments"
                    className="tactile mt-5 inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#D45912]"
                  >
                    Browse Departments
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="mt-6 space-y-4">
                  {savedDepartments.map((dept) => (
                    <li
                      key={dept.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-white/85 bg-white/75 p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#0065A8]">
                          Department {dept.code} · {dept.category}
                        </p>
                        <Link
                          to={`/departments/${dept.slug}`}
                          className="mt-1 block font-display text-base font-bold text-[#14263C] hover:text-[#0065A8]"
                        >
                          {dept.title}
                        </Link>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/apply/${dept.slug}`}
                          className="tactile rounded-lg bg-[#EC6A1E] px-4 py-2 text-xs font-bold text-white hover:bg-[#D45912]"
                        >
                          Apply
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleSaved(dept.id)}
                          aria-label={`Remove ${dept.shortTitle} from saved`}
                          className="tactile inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCEBFF]/70 text-[#42546A] hover:bg-red-50 hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="glass-sky-card rounded-3xl p-6 sm:p-7">
              <h2 className="font-display text-lg font-extrabold text-[#14263C]">
                Membership Registration
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#253A52]">
                Electronic membership forms are issued by the Office of the
                International General Secretary or the Global Director:
                Membership, Partnership and Affiliations.
              </p>
              <Link
                to="/about"
                className="tactile mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0065A8] hover:text-[#EC6A1E]"
              >
                View 7 Requirements &amp; 25 Benefits
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-sm font-bold text-[#0065A8]">
                Direct Support Desk
              </h2>
              <div className="mt-4 space-y-3 text-sm text-[#14263C]">
                <a
                  href={INSTITUTE.contact.phoneHref}
                  className="flex items-center gap-2.5 font-medium hover:text-[#0065A8]"
                >
                  <Phone className="h-4 w-4 text-[#EC6A1E]" />
                  <span className="tabular-nums">{INSTITUTE.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="flex items-center gap-2.5 break-all font-medium hover:text-[#0065A8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#EC6A1E]" />
                  <span>{INSTITUTE.contact.email}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
