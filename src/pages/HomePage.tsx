import {ActionLink, CtaBand} from '../components/ActionLink';
import {HeroApertureComposition} from '../components/ApertureGeometry';
import {EditorialImage} from '../components/EditorialImage';
import {Reveal} from '../components/Reveal';
import {LEARNING_MODES, PROGRAMS, SITE_MEDIA} from '../data/siteContent';

export function HomePage() {
  return (
    <>
      {/* Bold Deep Navy Hero Section */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
                <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
                <span>A new perspective on learning</span>
              </p>

              <h1 className="mt-6 font-serif text-[clamp(3.3rem,6.2vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.025em] text-white">
                Open up to
                <br />
                <em className="font-semibold italic text-lime">what’s possible.</em>
              </h1>

              <p className="mt-7 max-w-[52ch] text-[17px] leading-[1.68] text-offwhite/85 md:text-[18px]">
                Build the language, knowledge, and confidence to move forward. Learn with APERTURE
                through purposeful instruction and flexible online learning.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <ActionLink to="/programs.html" variant="primary" icon="up-right" darkSurface>
                  Explore our programs
                </ActionLink>
                <ActionLink to="/about.html" variant="text" icon="right" darkSurface>
                  Discover APERTURE
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroApertureComposition />
            </div>
          </div>
        </div>
      </section>

      {/* High-Contrast Institutional Strip */}
      <div className="border-b border-navy/15 bg-white">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
          <span className="text-[14px] font-medium text-navy-muted">
            Learning designed for your next step
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-bold tracking-[0.05em] text-navy">
            <span>Local &amp; international</span>
            <span aria-hidden="true" className="text-violet">
              /
            </span>
            <span>Live online classes</span>
            <span aria-hidden="true" className="text-violet">
              /
            </span>
            <span>Self-paced learning</span>
          </div>
        </div>
      </div>

      {/* Three Program Categories — Sharp Architectural Grid */}
      <section className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                <span className="h-[2px] w-6 bg-violet" aria-hidden="true" />
                <span>Our programs</span>
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.4vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.02em] text-navy">
                Find the direction.
                <br />
                Build the capability.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-navy-muted">
                Three focused programs bring together language development, examination readiness,
                and professional communication. Each is designed around practical goals and
                meaningful progress.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROGRAMS.map((program, idx) => {
              const barColor =
                idx === 0 ? 'bg-navy' : idx === 1 ? 'bg-violet-btn' : 'bg-navy-soft';
              const numColor =
                idx === 1 ? 'text-violet-deep' : 'text-navy';
              return (
                <Reveal key={program.slug} delayMs={idx * 65} className="h-full">
                  <article className="flex h-full flex-col justify-between border border-rule bg-white transition-colors duration-200 hover:border-navy">
                    <div>
                      <div className={`h-[4px] w-full ${barColor}`} aria-hidden="true" />
                      <div className="p-8">
                        <span
                          className={`font-serif text-[36px] font-bold leading-none tabular-nums ${numColor}`}
                        >
                          {program.number}
                        </span>
                        <h3 className="mt-5 font-serif text-[28px] font-bold leading-[1.15] text-navy">
                          {program.name}
                        </h3>
                        <p className="mt-4 text-[15px] leading-[1.68] text-navy-muted">
                          {program.homeDescription}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-rule/80 px-8 py-5">
                      <ActionLink to={program.slug} variant="text" icon="right">
                        {program.homeLinkLabel}
                      </ActionLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep Navy Institutional Perspective Band */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-full w-2 bg-violet"
        />
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="border border-offwhite/20 p-2">
                <EditorialImage
                  src={SITE_MEDIA.aboutPerspective}
                  alt="Modern university library atrium with angular skylight casting crisp beams across deep navy walls"
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-6">
              <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
                <span className="h-[3px] w-6 bg-lime" aria-hidden="true" />
                <span>The APERTURE perspective</span>
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.3rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.02em] text-white">
                Learning should open doors—not add barriers.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-offwhite/85">
                We believe meaningful education gives people more than information. It develops the
                ability to think clearly, communicate effectively, and take on new opportunities
                with confidence.
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-offwhite/85">
                Our approach combines purposeful instruction, relevant learning experiences, and
                flexible ways to study—so progress can fit real lives and ambitions.
              </p>
              <div className="mt-9">
                <ActionLink to="/about.html" variant="text" icon="right" darkSurface>
                  Get to know us
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Crisp White Learning Experience Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                  <span className="h-[2px] w-6 bg-violet" aria-hidden="true" />
                  <span>A way of learning that works for you</span>
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.2vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-navy">
                  Expert guidance.
                  <br />
                  Your pace. Your progress.
                </h2>
                <p className="mt-5 text-[16px] leading-[1.68] text-navy-muted">
                  Choose the learning arrangement that fits your goals, schedule, and preferred way
                  of learning.
                </p>
              </div>
              <ActionLink to="/learning-experience.html" variant="secondary" icon="right">
                Explore the learning experience
              </ActionLink>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEARNING_MODES.map((mode, idx) => (
              <Reveal key={mode.number} delayMs={idx * 70}>
                <article
                  className={`h-full border p-9 md:p-10 ${
                    idx === 0
                      ? 'border-navy bg-offwhite'
                      : 'border-violet/45 bg-violet-soft/45'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif text-[36px] font-bold leading-none tabular-nums ${
                        idx === 0 ? 'text-navy' : 'text-violet-deep'
                      }`}
                    >
                      {mode.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[4px] w-12 ${idx === 0 ? 'bg-lime' : 'bg-violet-btn'}`}
                    />
                  </div>
                  <h3 className="mt-6 font-serif text-[30px] font-bold leading-[1.15] text-navy">
                    {mode.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-navy-muted">
                    {mode.homeDescription}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Deep Navy Closing CTA */}
      <CtaBand
        heading="Ready to see where learning can take you?"
        description="Tell us what you want to achieve. We’ll help you find a suitable learning path."
        buttonLabel="Start an inquiry"
        to="/contact.html"
      />
    </>
  );
}
