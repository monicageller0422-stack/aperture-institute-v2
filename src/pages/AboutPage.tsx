import {CtaBand} from '../components/ActionLink';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {EditorialImage} from '../components/EditorialImage';
import {Reveal} from '../components/Reveal';
import {APPROACH_PRINCIPLES, CORE_VALUES, SITE_MEDIA} from '../data/siteContent';

export function AboutPage() {
  return (
    <>
      {/* Bold Deep Navy Header */}
      <section className="relative overflow-hidden bg-navy pt-16 pb-20 text-white md:pt-22 md:pb-24">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
              <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
              <span>About Us</span>
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              Education opens <em className="font-semibold italic text-lime">possibilities.</em>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-offwhite/85">
              APERTURE Institute is a modern online learning academy dedicated to helping
              individuals develop the knowledge, skills, and confidence to pursue new
              opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">Who we are</p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                Purposeful learning for today&apos;s learners.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.72] text-navy-muted">
                We bring together English language development, examination preparation, and
                professional communication through purposeful learning experiences designed for
                today&apos;s learners.
              </p>
              <p className="mt-4 text-[16px] leading-[1.72] text-navy-muted">
                Whether you are improving your English, preparing for an international examination,
                or developing professionally, APERTURE provides learning opportunities to help you
                move forward.
              </p>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-6">
              <div className="border-2 border-navy p-2">
                <EditorialImage
                  src={SITE_MEDIA.aboutPerspective}
                  alt="Contemporary university library atrium with angular steel and glass skylight"
                  aspectClass="aspect-[4/3]"
                  caption="Clear direction, structured focus, and purposeful instruction."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why APERTURE, Vision & Mission */}
      <section className="border-y border-rule bg-white py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Why APERTURE?
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                An opening through which light enters.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.74] text-navy-muted">
                The word aperture refers to an opening through which light enters. We embrace this
                idea as a representation of education: an opportunity to see beyond what we already
                know, explore new perspectives, and discover what is possible.
              </p>
              <p className="mt-4 text-[16px] leading-[1.74] text-navy-muted">
                At APERTURE, we believe education should not simply deliver information. It should
                expand perspectives, develop capabilities, and empower individuals to take
                meaningful steps toward their goals.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-6 lg:col-span-6">
              <Reveal delayMs={50}>
                <article className="border border-navy bg-navy p-8 text-white">
                  <span className="font-serif text-[28px] font-bold leading-none text-lime tabular-nums">
                    01
                  </span>
                  <h3 className="mt-4 font-serif text-[28px] font-bold leading-[1.15] text-white">
                    Our vision
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-offwhite/85">
                    To become a recognized and trusted online learning academy that makes
                    meaningful education accessible to individuals across different backgrounds and
                    locations.
                  </p>
                </article>
              </Reveal>

              <Reveal delayMs={100}>
                <article className="border border-violet/50 bg-violet-soft/60 p-8">
                  <span className="font-serif text-[28px] font-bold leading-none text-violet-deep tabular-nums">
                    02
                  </span>
                  <h3 className="mt-4 font-serif text-[28px] font-bold leading-[1.15] text-navy">
                    Our mission
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-navy-muted">
                    To create purposeful, engaging, and relevant learning experiences that equip
                    individuals with the knowledge, communication skills, and confidence needed for
                    personal, academic, and professional growth.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Our core values
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                What guides every learning experience.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, idx) => (
              <Reveal key={value.title} delayMs={idx * 40}>
                <article className="h-full border border-rule bg-white p-7 transition-colors duration-200 hover:border-navy">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[12px] font-bold tracking-[0.08em] text-violet-deep tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[3px] w-7 ${idx % 2 === 0 ? 'bg-navy' : 'bg-violet'}`}
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-[27px] font-bold leading-[1.15] text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.66] text-navy-muted">
                    {value.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach to Learning — crisp white band with strong Navy rules */}
      <section className="border-t border-rule bg-white py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                <span className="h-[2px] w-6 bg-violet" aria-hidden="true" />
                <span>Our approach to learning</span>
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy">
                Learn with purpose. Develop with confidence. Apply with impact.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.7] text-navy-muted">
                Our educational philosophy centers on clarity, active involvement, and real-world
                transfer so your progress lasts beyond the classroom.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-rule border-y-2 border-navy">
                {APPROACH_PRINCIPLES.map((principle, idx) => (
                  <Reveal key={principle} delayMs={idx * 45}>
                    <li className="flex items-baseline gap-6 py-5">
                      <span className="font-serif text-[24px] font-bold text-violet-deep tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[16px] font-medium leading-[1.6] text-navy">
                        {principle}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Open up to what's possible."
        description="Explore our three programs and find the pathway built for your goals."
        buttonLabel="Explore programs"
        to="/programs.html"
      />
    </>
  );
}
