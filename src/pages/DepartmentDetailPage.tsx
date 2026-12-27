import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import { DEPARTMENTS } from '../data/instituteData';
import { DepartmentVisual } from '../components/DepartmentVisual';
import { useSavedDepartments } from '../hooks/useSavedDepartments';

export function DepartmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isSaved, toggleSaved } = useSavedDepartments();
  const department = DEPARTMENTS.find((item) => item.slug === slug);

  if (!department) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
        <div className="glass-panel rounded-3xl p-10">
          <p className="text-xs font-bold tracking-[0.14em] text-[#EC6A1E]">
            Department Not Found
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0065A8]">
            We could not locate that department
          </h1>
          <Link
            to="/departments"
            className="tactile mt-7 inline-flex items-center gap-2 rounded-lg bg-[#EC6A1E] px-6 py-3 text-sm font-bold text-white hover:bg-[#D45912]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Departments
          </Link>
        </div>
      </main>
    );
  }

  const saved = isSaved(department.id);
  const related = DEPARTMENTS.filter((item) => item.id !== department.id);

  return (
    <main className="animate-page-enter">
      {/* Azure Banner */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#C4E0FF]">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/departments" className="hover:text-white">
              All Departments
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{department.shortTitle}</span>
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.14em] text-[#C4E0FF]">
                Department {department.code} · {department.category}
              </p>
              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {department.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
                {department.leadStatement}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved(department.id)}
              aria-pressed={saved}
              className={`tactile inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 ${
                saved
                  ? 'bg-[#EC6A1E] text-white'
                  : 'border border-white/45 bg-white/15 text-white backdrop-blur-md hover:bg-white/25'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved to Account' : 'Save Department'}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="glass-panel overflow-hidden rounded-3xl p-2">
              <div className="overflow-hidden rounded-2xl">
                <DepartmentVisual
                  department={department}
                  aspectClassName="aspect-[16/9]"
                />
              </div>
              <p className="px-4 py-3 text-xs font-medium text-[#42546A]">
                {department.imageCaption}
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-[#0065A8] sm:text-2xl">
                Department Overview
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#14263C]">
                {department.fullOverview}
              </p>

              <h3 className="mt-8 font-display text-lg font-bold text-[#0065A8]">
                Core Focus Areas
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {department.focusAreas.map((area, idx) => (
                  <li
                    key={area}
                    className="rounded-xl bg-white/80 px-4 py-3 text-sm font-medium text-[#14263C] shadow-xs"
                  >
                    <span className="mr-2 font-bold text-[#EC6A1E]">
                      0{idx + 1}.
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-7 sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-[#0065A8] sm:text-2xl">
                Curriculum Modules
              </h2>
              <div className="mt-5 divide-y divide-[#0065A8]/12">
                {department.curriculum.map((course) => (
                  <div
                    key={course.code}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="sm:col-span-3">
                      <span className="font-display text-xs font-bold tracking-wider text-[#EC6A1E]">
                        {course.code}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-base font-bold text-[#14263C]">
                        {course.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#42546A]">
                        {course.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="glass-sky-card rounded-3xl p-7">
              <p className="text-xs font-bold tracking-[0.14em] text-[#0065A8]">
                Admissions
              </p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-[#14263C]">
                Apply to this department
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#253A52]">
                Complete our dynamic application form tailored specifically to{' '}
                {department.shortTitle}.
              </p>
              <Link
                to={`/apply/${department.slug}`}
                className="tactile mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#EC6A1E] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_18px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={`/contact?department=${department.slug}`}
                className="mt-3 block text-center text-xs font-semibold text-[#0065A8] transition-colors hover:text-[#EC6A1E]"
              >
                Have a general question? Contact us
              </Link>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-sm font-bold text-[#0065A8]">
                Career &amp; Impact Pathways
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#14263C]">
                {department.careerPathways.map((pathway) => (
                  <li
                    key={pathway}
                    className="border-b border-[#0065A8]/10 pb-2.5 last:border-b-0"
                  >
                    {pathway}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h2 className="font-display text-sm font-bold text-[#0065A8]">
                Explore Other Departments
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {related.map((other) => (
                  <li key={other.id}>
                    <Link
                      to={`/departments/${other.slug}`}
                      className="tactile flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 font-medium text-[#253A52] hover:bg-white/75 hover:text-[#0065A8]"
                    >
                      <span>{other.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#EC6A1E]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
