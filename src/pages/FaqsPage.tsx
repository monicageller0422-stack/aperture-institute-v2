import {Minus, Plus} from 'lucide-react';
import {useState} from 'react';
import {CtaBand} from '../components/ActionLink';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {Reveal} from '../components/Reveal';
import {FAQ_GROUPS} from '../data/siteContent';

export function FaqsPage() {
  const [openKey, setOpenKey] = useState<string | null>('0-0');

  const toggleItem = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-16 pb-20 text-white md:pt-22 md:pb-24">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
              <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              Clear answers for
              <br />
              <em className="font-semibold italic text-lime">your next step.</em>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-offwhite/85">
              Find helpful details about APERTURE Institute, our programs, online learning
              arrangements, and how enrollment works.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] space-y-16 px-6 md:px-10">
          {FAQ_GROUPS.map((group, groupIdx) => (
            <Reveal key={group.title} delayMs={groupIdx * 40}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="text-[12px] font-bold tracking-[0.08em] text-violet-deep tabular-nums">
                    {String(groupIdx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-2 font-serif text-[32px] font-bold leading-[1.12] text-navy">
                    {group.title}
                  </h2>
                </div>

                <div className="divide-y divide-rule border-y-2 border-navy bg-white px-6 lg:col-span-8 md:px-8">
                  {group.items.map((item, itemIdx) => {
                    const key = `${groupIdx}-${itemIdx}`;
                    const isOpen = openKey === key;
                    const panelId = `faq-panel-${key}`;
                    const triggerId = `faq-trigger-${key}`;

                    return (
                      <div key={item.question}>
                        <h3>
                          <button
                            id={triggerId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleItem(key)}
                            className="group flex min-h-[66px] w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-violet-deep"
                          >
                            <span className="font-sans text-[17px] font-semibold leading-[1.42] text-navy transition-colors duration-200 group-hover:text-violet-deep">
                              {item.question}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`flex h-8 w-8 items-center justify-center shrink-0 transition-colors duration-200 ${
                                isOpen
                                  ? 'bg-navy text-lime'
                                  : 'bg-offwhite text-navy group-hover:bg-violet-btn group-hover:text-white'
                              }`}
                            >
                              {isOpen ? (
                                <Minus className="h-4 w-4" strokeWidth={2.2} />
                              ) : (
                                <Plus className="h-4 w-4" strokeWidth={2.2} />
                              )}
                            </span>
                          </button>
                        </h3>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          hidden={!isOpen}
                          className="pb-6 pr-10"
                        >
                          <p className="max-w-[62ch] text-[15px] leading-[1.72] text-navy-muted">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Have another question in mind?"
        description="Send us a message and we will be glad to help you explore your options."
        buttonLabel="Contact us"
        to="/contact.html"
      />
    </>
  );
}
