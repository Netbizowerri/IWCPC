import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Mail, Phone, Trash2 } from 'lucide-react';
import { DEPARTMENTS, INSTITUTE } from '../data/instituteData';
import { useSavedDepartments } from '../hooks/useSavedDepartments';

export function AccountPage() {
  const { savedIds, toggleSaved } = useSavedDepartments();
  const savedDepartments = DEPARTMENTS.filter((dept) => savedIds.includes(dept.id));

  return (
    <main className="animate-page-enter">
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.14em] text-[#C4E0FF]">
            Student &amp; Member Workspace
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            My Account
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#E3F0FF] sm:text-base">
            Access your bookmarked IWCPC departments and direct registration
            contacts stored right on this device.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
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
                <div className="py-12 text-center">
                  <p className="font-display text-lg font-bold text-[#14263C]">
                    No departments saved yet
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[#42546A]">
                    Tap the bookmark icon on any department card to build your
                    personal shortlist here.
                  </p>
                  <Link
                    to="/departments"
                    className="tactile mt-6 inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#D45912]"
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
                          to={`/departments/${dept.slug}`}
                          className="tactile rounded-lg bg-[#0065A8] px-4 py-2 text-xs font-bold text-white hover:bg-[#004E85]"
                        >
                          Open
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
