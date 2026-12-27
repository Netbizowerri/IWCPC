import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import {
  DEPARTMENT_CATEGORIES,
  DEPARTMENTS,
  INSTITUTE,
  type DepartmentCategory,
} from '../data/instituteData';
import { DepartmentVisual } from '../components/DepartmentVisual';
import { TestimonialSection } from '../components/TestimonialSection';
import { useSavedDepartments } from '../hooks/useSavedDepartments';

export function DepartmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<DepartmentCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { isSaved, toggleSaved } = useSavedDepartments();

  const filteredDepartments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return DEPARTMENTS.filter((dept) => {
      const matchesCategory =
        selectedCategory === 'All' || dept.category === selectedCategory;
      const matchesQuery =
        !query ||
        dept.title.toLowerCase().includes(query) ||
        dept.excerpt.toLowerCase().includes(query) ||
        dept.focusAreas.some((area) => area.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="animate-page-enter">
      {/* Azure Page Header */}
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            All Departments
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-[#E3F0FF] sm:text-base">
            {INSTITUTE.departmentsIntro}
          </p>
        </div>
      </section>

      {/* Filter & Departments Directory */}
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-[#0065A8] sm:text-2xl">
            {INSTITUTE.departmentsHeading}
          </h2>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter departments by discipline"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#DCEBFF]/80 p-1.5"
            >
              {DEPARTMENT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`tactile rounded-lg px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0065A8] text-white shadow-sm'
                        : 'text-[#14263C] hover:bg-white/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0065A8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search departments..."
                aria-label="Search departments"
                className="w-full rounded-xl border border-white/80 bg-white/85 py-2.5 pl-10 pr-4 text-sm text-[#14263C] placeholder:text-[#42546A]/75 focus:border-[#0065A8] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Departments Glass Showcase */}
        {filteredDepartments.length === 0 ? (
          <div className="glass-panel mt-10 rounded-3xl p-12 text-center">
            <p className="font-display text-xl font-bold text-[#0065A8]">
              No matching departments found
            </p>
            <p className="mt-2 text-sm text-[#42546A]">
              Try a different keyword or select another category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="tactile mt-5 rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D45912]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDepartments.map((dept) => {
              const saved = isSaved(dept.id);
              return (
                <article
                  key={dept.id}
                  className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative">
                    <Link to={`/departments/${dept.slug}`} className="block">
                      <DepartmentVisual department={dept} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved(dept.id)}
                      aria-label={saved ? `Remove ${dept.shortTitle} from saved` : `Save ${dept.shortTitle}`}
                      aria-pressed={saved}
                      className={`tactile absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md ${
                        saved
                          ? 'bg-[#EC6A1E] text-white shadow-md'
                          : 'bg-white/80 text-[#0065A8] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-6 text-center">
                    <p className="text-xs font-semibold text-[#0065A8]">
                      {dept.code} · {dept.category}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#14263C]">
                      <Link
                        to={`/departments/${dept.slug}`}
                        className="transition-colors hover:text-[#0065A8]"
                      >
                        {dept.title}
                      </Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#42546A]">
                      {dept.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2.5">
                      <Link
                        to={`/departments/${dept.slug}`}
                        className="tactile inline-flex items-center justify-center rounded-lg bg-[#EC6A1E] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_18px_-6px_rgba(236,106,30,0.65)] hover:bg-[#D45912]"
                      >
                        Learn More
                      </Link>
                      <Link
                        to={`/apply/${dept.slug}`}
                        className="tactile inline-flex items-center justify-center rounded-lg border border-[#0065A8]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#0065A8] hover:bg-[#DCEBFF]/70"
                      >
                        Apply
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <TestimonialSection heading="What Our Students Have to Say" />
    </main>
  );
}
