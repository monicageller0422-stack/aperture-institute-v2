import {CtaBand} from '../components/ActionLink';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {Reveal} from '../components/Reveal';
import {LEARNING_JOURNEY, LEARNING_MODES} from '../data/siteContent';

export function LearningExperiencePage() {
  return (
    <>
      {/* Bold Deep Navy Header */}
      <section className="relative overflow-hidden bg-navy pt-16 pb-20 text-white md:pt-22 md:pb-24">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
              <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
              <span>Learning Experience</span>
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              Your goals.
              <br />
              <em className="font-semibold italic text-lime">Your learning journey.</em>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-offwhite/85">
              We understand that meaningful learning must work with real schedules,
              responsibilities, and ambitions. That&apos;s why APERTURE offers two ways to learn.
            </p>
          </div>
        </div>
      </section>

      {/* Two Ways to Learn */}
      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Two Ways to Learn
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                Flexible arrangements built around real life.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-navy-muted">
                Choose between interactive instructor-led classes or structured independent study
                depending on your schedule and learning preferences.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEARNING_MODES.map((mode, idx) => (
              <Reveal key={mode.number} delayMs={idx * 70}>
                <article
                  className={`h-full border p-9 md:p-11 ${
                    idx === 0
                      ? 'border-navy bg-navy text-white'
                      : 'border-navy/20 bg-white text-navy'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-serif text-[36px] font-bold leading-none tabular-nums ${
                        idx === 0 ? 'text-lime' : 'text-violet-deep'
                      }`}
                    >
                      {mode.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[4px] w-12 ${idx === 0 ? 'bg-violet' : 'bg-navy'}`}
                    />
                  </div>
                  <h3
                    className={`mt-5 font-serif text-[33px] font-bold leading-[1.12] ${
                      idx === 0 ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {mode.title}
                  </h3>
                  <p
                    className={`mt-3 font-serif text-[21px] font-medium italic ${
                      idx === 0 ? 'text-lime' : 'text-navy-soft'
                    }`}
                  >
                    {mode.subtitle}
                  </p>
                  <p
                    className={`mt-5 max-w-[50ch] text-[15px] leading-[1.7] ${
                      idx === 0 ? 'text-offwhite/85' : 'text-navy-muted'
                    }`}
                  >
                    {mode.fullDescription}
                  </p>

                  <ul
                    className={`mt-8 divide-y border-t ${
                      idx === 0
                        ? 'divide-offwhite/15 border-offwhite/15'
                        : 'divide-rule border-rule'
                    }`}
                  >
                    {mode.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-center gap-3 py-3.5 text-[15px] font-medium ${
                          idx === 0 ? 'text-white' : 'text-navy'
                        }`}
                      >
                        <span
                          className={`h-[3px] w-3.5 shrink-0 ${
                            idx === 0 ? 'bg-lime' : 'bg-violet'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Five-Step Editorial Timeline */}
      <section className="border-t border-rule bg-white py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                  <span className="h-[2px] w-6 bg-violet" aria-hidden="true" />
                  <span>Your Learning Journey</span>
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                  Five clear steps from discovery to growth.
                </h2>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ol className="relative space-y-0">
                <div
                  aria-hidden="true"
                  className="absolute top-6 bottom-6 left-[21px] w-[2px] bg-navy/15"
                />
                {LEARNING_JOURNEY.map((step, idx) => (
                  <Reveal key={step.number} delayMs={idx * 50}>
                    <li className="relative flex gap-8 pb-11 last:pb-0">
                      <div
                        className={`relative z-10 flex h-11 w-11 items-center justify-center font-serif text-[19px] font-bold tabular-nums shrink-0 ${
                          idx === 0
                            ? 'bg-lime text-navy-deep'
                            : idx === LEARNING_JOURNEY.length - 1
                              ? 'bg-violet-btn text-white'
                              : 'bg-navy text-white'
                        }`}
                      >
                        {step.number}
                      </div>
                      <div className="flex-1 border-b border-rule pb-9 last:border-b-0">
                        <h3 className="font-serif text-[30px] font-bold leading-[1.12] text-navy">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 max-w-[50ch] text-[16px] leading-[1.68] text-navy-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to begin step one?"
        description="Connect with APERTURE Institute to discuss your preferred learning arrangement."
        buttonLabel="Start an inquiry"
        to="/contact.html"
      />
    </>
  );
}
