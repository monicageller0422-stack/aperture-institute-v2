import {ActionLink, CtaBand} from '../components/ActionLink';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {EditorialImage} from '../components/EditorialImage';
import {Reveal} from '../components/Reveal';
import {PROGRAMS} from '../data/siteContent';

export function ProgramsPage() {
  return (
    <>
      {/* Bold Deep Navy Header */}
      <section className="relative overflow-hidden bg-navy pt-16 pb-20 text-white md:pt-22 md:pb-24">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
              <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
              <span>Programs</span>
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              Learning pathways for
              <br />
              <em className="font-semibold italic text-lime">different ambitions.</em>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-offwhite/85">
              At APERTURE Institute, learning begins with a goal. Explore three focused programs
              designed for language growth, examination readiness, and professional communication.
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Program Ledger */}
      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Three active programs
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                Focused learning. Meaningful progress.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-navy-muted">
                Each program features dedicated learning pathways, intended learners, practical
                objectives, and flexible delivery through live online classes or self-paced study.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 space-y-6">
            {PROGRAMS.map((program, idx) => (
              <Reveal key={program.slug} delayMs={idx * 55}>
                <article className="grid grid-cols-1 items-stretch border border-rule bg-white transition-colors duration-200 hover:border-navy lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="h-full">
                      <EditorialImage
                        src={program.image}
                        alt={program.imageAlt}
                        aspectClass="aspect-[4/3] lg:h-full"
                        className="h-full [&_div]:h-full [&_div]:border-0"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-7">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-serif text-[32px] font-bold leading-none text-violet-deep tabular-nums">
                          {program.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-[4px] w-12 ${idx === 1 ? 'bg-lime' : 'bg-navy'}`}
                        />
                      </div>

                      <h3 className="mt-4 font-serif text-[clamp(2rem,3vw,2.6rem)] font-bold leading-[1.1] text-navy">
                        {program.name}
                      </h3>

                      <p className="mt-2 font-serif text-[21px] font-medium italic leading-[1.35] text-navy-soft">
                        {program.tagline}
                      </p>

                      <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.7] text-navy-muted">
                        {program.programDescription}
                      </p>

                      <div className="mt-6 border-t border-rule pt-4">
                        <p className="text-[14px] leading-[1.65] text-navy-muted">
                          <span className="font-bold text-navy">Areas: </span>
                          {program.areas}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7">
                      <ActionLink to={program.slug} variant="text" icon="right">
                        {program.programLinkLabel}
                      </ActionLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Future Pathway */}
      <section className="border-t border-rule bg-white py-18 md:py-22">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 border-2 border-navy bg-offwhite p-8 md:grid-cols-12 md:items-center md:p-10">
              <div className="md:col-span-4">
                <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                  Future pathway
                </p>
                <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.1] text-navy">
                  Educator Development
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="max-w-[62ch] text-[15px] leading-[1.72] text-navy-muted">
                  APERTURE is considering a future educator-development pathway focused on teaching
                  methodology, lesson design, and reflective professional practice. This is not
                  currently one of our active programs.
                </p>
                <p className="mt-4 inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[0.04em] text-navy">
                  <span className="h-2.5 w-2.5 bg-violet" aria-hidden="true" />
                  <span>Planned for a future phase</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Not sure which program fits your goal?"
        description="Tell us what you want to achieve and we will help identify a suitable pathway."
        buttonLabel="Make an inquiry"
        to="/contact.html"
      />
    </>
  );
}
