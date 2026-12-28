import {ActionLink} from '../components/ActionLink';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {EditorialImage} from '../components/EditorialImage';
import {Reveal} from '../components/Reveal';
import {EXAM_OFFERINGS, PROGRAMS} from '../data/siteContent';

interface ProgramDetailPageProps {
  programSlug:
    | '/programs/english.html'
    | '/programs/examination-preparation.html'
    | '/programs/professional.html';
}

export function ProgramDetailPage({programSlug}: ProgramDetailPageProps) {
  const program = PROGRAMS.find((item) => item.slug === programSlug) ?? PROGRAMS[0];
  const inquirySearch = `program=${encodeURIComponent(program.name)}`;

  if (programSlug === '/programs/english.html') {
    return <EnglishLayout program={program} inquirySearch={inquirySearch} />;
  }

  if (programSlug === '/programs/examination-preparation.html') {
    return <ExamLayout program={program} inquirySearch={inquirySearch} />;
  }

  return <ProfessionalLayout program={program} inquirySearch={inquirySearch} />;
}

type DetailLayoutProps = {
  program: (typeof PROGRAMS)[number];
  inquirySearch: string;
};

/* APERTURE English — Bold Deep Navy split header with sharp studio study photography */
function EnglishLayout({program, inquirySearch}: DetailLayoutProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-22">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[13px] font-semibold text-lime">
                <ActionLink to="/programs.html" variant="text" darkSurface className="text-[13px]">
                  Programs
                </ActionLink>
                <span aria-hidden="true" className="text-offwhite/40">
                  /
                </span>
                <span className="tracking-[0.06em]">Program {program.number}</span>
              </div>
              <h1 className="mt-6 font-serif text-[clamp(3rem,5.4vw,4.7rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
                {program.name}
              </h1>
              <p className="mt-4 font-serif text-[clamp(1.4rem,2.5vw,1.95rem)] font-medium italic leading-[1.3] text-lime">
                {program.tagline}
              </p>
              <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.7] text-offwhite/85">
                {program.programDescription}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-offwhite/25 p-2">
                <EditorialImage
                  src={program.image}
                  alt={program.imageAlt}
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
              <p className="mt-3 text-[13px] text-offwhite/75">{program.imageCaption}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Program Description
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3rem)] font-bold leading-[1.08] text-navy">
                Purposeful skill development.
              </h2>
              <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.72] text-navy-muted">
                {program.programDescription}
              </p>

              <dl className="mt-10 divide-y divide-rule border-y-2 border-navy">
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">Intended Learners</dt>
                  <dd className="mt-2 max-w-[58ch] text-[15px] leading-[1.7] text-navy-muted">
                    {program.intendedLearners}
                  </dd>
                </div>
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">
                    Course Content Areas
                  </dt>
                  <dd className="mt-2 max-w-[58ch] text-[15px] leading-[1.7] text-navy-muted">
                    {program.contentAreasDetail}
                  </dd>
                </div>
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">
                    Delivery Information
                  </dt>
                  <dd className="mt-2 max-w-[58ch] text-[15px] leading-[1.7] text-navy-muted">
                    {program.deliveryInfo}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-5">
              <div className="border-2 border-navy bg-white p-8 md:p-10">
                <div className="mb-4 h-[4px] w-12 bg-violet" aria-hidden="true" />
                <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                  Learning Objectives
                </p>
                <h3 className="mt-3 font-serif text-[29px] font-bold leading-[1.15] text-navy">
                  What you will develop
                </h3>
                <ol className="mt-6 divide-y divide-rule border-t border-rule">
                  {program.objectives.map((objective, idx) => (
                    <li key={objective} className="flex items-baseline gap-4 py-5">
                      <span className="font-serif text-[22px] font-bold text-violet-deep tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] leading-[1.68] text-navy-muted">
                        {objective}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-8">
                  <ActionLink
                    to="/contact.html"
                    search={inquirySearch}
                    variant="primary"
                    icon="up-right"
                    className="w-full"
                  >
                    {program.inquiryLabel}
                  </ActionLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* Examination Preparation — High-contrast Navy header + 4-skill precision bar */
function ExamLayout({program, inquirySearch}: DetailLayoutProps) {
  const skills = ['Reading', 'Listening', 'Speaking', 'Writing'];

  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-16 pb-16 text-white md:pt-22 md:pb-20">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="flex items-center gap-3 text-[13px] font-semibold text-lime">
            <ActionLink to="/programs.html" variant="text" darkSurface className="text-[13px]">
              Programs
            </ActionLink>
            <span aria-hidden="true" className="text-offwhite/40">
              /
            </span>
            <span className="tracking-[0.06em]">Program {program.number}</span>
          </div>

          <div className="mt-6 max-w-3xl">
            <h1 className="font-serif text-[clamp(3rem,5.4vw,4.7rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              {program.name}
            </h1>
            <p className="mt-4 font-serif text-[clamp(1.4rem,2.5vw,1.95rem)] font-medium italic leading-[1.3] text-lime">
              {program.tagline}
            </p>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.7] text-offwhite/85">
              {program.programDescription}
            </p>
          </div>
        </div>
      </section>

      <div className="border-b border-navy/15 bg-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-2 divide-x divide-rule px-6 sm:grid-cols-4 md:px-10">
          {skills.map((skill, idx) => (
            <div key={skill} className="py-5 px-4 first:pl-0 last:pr-0">
              <span className="block text-[12px] font-bold tracking-[0.08em] text-violet-deep tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="mt-1 block font-serif text-[23px] font-bold text-navy">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="border-2 border-navy p-2">
                <EditorialImage
                  src={program.image}
                  alt={program.imageAlt}
                  aspectClass="aspect-[4/3]"
                  caption={program.imageCaption}
                  priority
                />
              </div>
              <div className="mt-8 bg-navy p-8 text-white">
                <div className="mb-4 h-[3px] w-10 bg-lime" aria-hidden="true" />
                <p className="text-[13px] font-bold tracking-[0.08em] text-lime">
                  Learning Objectives
                </p>
                <h3 className="mt-3 font-serif text-[27px] font-bold leading-[1.15] text-white">
                  What you will develop
                </h3>
                <ul className="mt-6 divide-y divide-offwhite/15 border-t border-offwhite/15">
                  {program.objectives.map((objective, idx) => (
                    <li key={objective} className="flex items-baseline gap-4 py-4">
                      <span className="font-serif text-[21px] font-bold text-violet tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] leading-[1.66] text-offwhite/85">
                        {objective}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-7">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Program Description
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3rem)] font-bold leading-[1.08] text-navy">
                Purposeful skill development.
              </h2>
              <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.72] text-navy-muted">
                {program.programDescription}
              </p>

              <dl className="mt-10 divide-y divide-rule border-y-2 border-navy">
                <div className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                  <dt className="font-serif text-[23px] font-bold text-navy sm:col-span-4">
                    Intended Learners
                  </dt>
                  <dd className="text-[15px] leading-[1.7] text-navy-muted sm:col-span-8">
                    {program.intendedLearners}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                  <dt className="font-serif text-[23px] font-bold text-navy sm:col-span-4">
                    Course Content Areas
                  </dt>
                  <dd className="text-[15px] leading-[1.7] text-navy-muted sm:col-span-8">
                    {program.contentAreasDetail}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                  <dt className="font-serif text-[23px] font-bold text-navy sm:col-span-4">
                    Delivery Information
                  </dt>
                  <dd className="text-[15px] leading-[1.7] text-navy-muted sm:col-span-8">
                    {program.deliveryInfo}
                  </dd>
                </div>
              </dl>

              <div className="mt-10">
                <ActionLink
                  to="/contact.html"
                  search={inquirySearch}
                  variant="primary"
                  icon="up-right"
                >
                  {program.inquiryLabel}
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-white py-18 md:py-22">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                <span className="h-[2px] w-6 bg-violet" aria-hidden="true" />
                <span>Examination Offerings</span>
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.08] text-navy">
                Assessments we prepare you for.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXAM_OFFERINGS.map((exam, idx) => (
              <Reveal key={exam.code} delayMs={idx * 55} className="h-full">
                <article
                  className={`flex h-full flex-col border p-7 ${
                    exam.code === 'TOEIC'
                      ? 'border-violet/60 bg-violet-soft/35'
                      : 'border-rule bg-offwhite/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[30px] font-bold leading-none text-navy">
                      {exam.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[4px] w-10 ${
                        idx === 1 ? 'bg-violet-btn' : idx === 2 ? 'bg-lime' : 'bg-navy'
                      }`}
                    />
                  </div>
                  <p className="mt-3 text-[13px] font-semibold tracking-[0.02em] text-violet-deep">
                    {exam.fullName}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.68] text-navy-muted">
                    {exam.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* APERTURE Professional — Dramatic wide seminar frame on Deep Navy */
function ProfessionalLayout({program, inquirySearch}: DetailLayoutProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-16 pb-16 text-white md:pt-22 md:pb-20">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="flex items-center gap-3 text-[13px] font-semibold text-lime">
            <ActionLink to="/programs.html" variant="text" darkSurface className="text-[13px]">
              Programs
            </ActionLink>
            <span aria-hidden="true" className="text-offwhite/40">
              /
            </span>
            <span className="tracking-[0.06em]">Program {program.number}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-[clamp(3rem,5.4vw,4.7rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
                {program.name}
              </h1>
              <p className="mt-4 font-serif text-[clamp(1.4rem,2.5vw,1.95rem)] font-medium italic leading-[1.3] text-lime">
                {program.tagline}
              </p>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-[16px] leading-[1.68] text-offwhite/85">
                {program.programDescription}
              </p>
            </div>
          </div>

          <div className="mt-12 border border-offwhite/20 p-2">
            <EditorialImage
              src={program.image}
              alt={program.imageAlt}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
          <p className="mt-3 text-[13px] text-offwhite/75">{program.imageCaption}</p>
        </div>
      </section>

      <section className="bg-white py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Program Description
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3rem)] font-bold leading-[1.08] text-navy">
                Purposeful skill development.
              </h2>
              <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.72] text-navy-muted">
                {program.programDescription}
              </p>

              <div className="mt-10">
                <ActionLink
                  to="/contact.html"
                  search={inquirySearch}
                  variant="primary"
                  icon="up-right"
                >
                  {program.inquiryLabel}
                </ActionLink>
              </div>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-6">
              <dl className="divide-y divide-rule border-y-2 border-navy">
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">Intended Learners</dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-navy-muted">
                    {program.intendedLearners}
                  </dd>
                </div>
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">
                    Course Content Areas
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-navy-muted">
                    {program.contentAreasDetail}
                  </dd>
                </div>
                <div className="py-6">
                  <dt className="font-serif text-[23px] font-bold text-navy">
                    Delivery Information
                  </dt>
                  <dd className="mt-2 text-[15px] leading-[1.7] text-navy-muted">
                    {program.deliveryInfo}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="mt-16 border-t border-rule pt-14">
            <Reveal>
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Learning Objectives
              </p>
              <h3 className="mt-3 font-serif text-[32px] font-bold leading-[1.15] text-navy">
                What you will develop
              </h3>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {program.objectives.map((objective, idx) => (
                  <div
                    key={objective}
                    className={`border p-7 ${
                      idx === 0 ? 'border-navy bg-offwhite' : 'border-rule bg-offwhite/60'
                    }`}
                  >
                    <span className="font-serif text-[28px] font-bold text-violet-deep tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-3 text-[15px] leading-[1.68] text-navy-muted">{objective}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
