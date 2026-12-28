import {ArrowUpRight} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {SubpageGeometryAccent} from '../components/ApertureGeometry';
import {Reveal} from '../components/Reveal';
import {SITE_CONTACT} from '../data/siteContent';

const PROGRAM_OPTIONS = [
  'APERTURE English',
  'Examination Preparation',
  'APERTURE Professional',
  'Not sure yet',
] as const;

const FORMAT_OPTIONS = [
  'Live online learning',
  'Self-paced learning',
  'Open to either option',
] as const;

type SubmitState = 'idle' | 'pending' | 'success' | 'error';

interface ContactPageProps {
  search: string;
}

export function ContactPage({search}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [program, setProgram] = useState('');
  const [format, setFormat] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    const requested = new URLSearchParams(search).get('program');
    if (requested && PROGRAM_OPTIONS.includes(requested as (typeof PROGRAM_OPTIONS)[number])) {
      setProgram(requested);
    }
  }, [search]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setStatus('pending');
    setStatusText('Sending your inquiry…');

    try {
      const response = await fetch(SITE_CONTACT.formspreeAction, {
        method: 'POST',
        body: new FormData(form),
        headers: {Accept: 'application/json'},
      });

      if (!response.ok) {
        throw new Error('Submission was not accepted. Please try again.');
      }

      setStatus('success');
      setStatusText('Thank you. Your inquiry has been sent successfully. We will be in touch.');
      setName('');
      setEmail('');
      setCountry('');
      setProgram('');
      setFormat('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusText(
        `We could not confirm your submission. Please try again or email ${SITE_CONTACT.email}.`,
      );
    }
  };

  const inputClassName =
    'w-full border border-navy/25 bg-offwhite/45 px-4 py-3 text-[15px] text-navy placeholder:text-navy-muted/65 transition-colors duration-200 focus:border-violet-btn focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-btn';

  return (
    <>
      <section className="relative overflow-hidden bg-navy pt-16 pb-20 text-white md:pt-22 md:pb-24">
        <SubpageGeometryAccent />
        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.08em] text-lime">
              <span className="h-[3px] w-7 bg-lime" aria-hidden="true" />
              <span>Contact</span>
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.025em] text-white">
              Every new opportunity begins with
              <br />
              <em className="font-semibold italic text-lime">a conversation.</em>
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-[1.7] text-offwhite/85">
              Whether you are exploring a new learning opportunity, preparing for an examination,
              developing professionally, APERTURE is ready to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-20 md:py-26">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Contact Context */}
            <Reveal className="lg:col-span-5">
              <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
                Let&apos;s talk about your goals
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.6vw,3rem)] font-bold leading-[1.08] text-navy">
                Tell us where you want to go.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.72] text-navy-muted">
                Share your learning goals, program interest, and preferred arrangement. We will
                review your inquiry and follow up with relevant program details, schedules, and
                enrollment steps.
              </p>

              <dl className="mt-10 divide-y divide-rule border-y-2 border-navy">
                <div className="py-5">
                  <dt className="text-[13px] font-bold tracking-[0.05em] text-navy">
                    Academy format
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.65] text-navy-muted">
                    Modern online learning academy serving local and international learners
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[13px] font-bold tracking-[0.05em] text-navy">
                    Email contact
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${SITE_CONTACT.email}`}
                      className="inline-block border-b-2 border-violet pb-0.5 text-[15px] font-semibold text-navy transition-colors duration-200 hover:border-violet-deep hover:text-violet-deep"
                    >
                      {SITE_CONTACT.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            {/* Inquiry Form preserving exact Formspree endpoint */}
            <Reveal delayMs={70} className="lg:col-span-7">
              <div className="border-2 border-navy bg-white p-8 md:p-11">
                <div className="mb-4 h-[4px] w-12 bg-violet" aria-hidden="true" />
                <h3 className="font-serif text-[32px] font-bold leading-[1.15] text-navy">
                  Send an inquiry
                </h3>
                <p className="mt-2 text-[14px] text-navy-muted">Fields marked * are required.</p>

                <form
                  id="inquiry-form"
                  action={SITE_CONTACT.formspreeAction}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >
                  <input type="hidden" name="_subject" value="New APERTURE Institute inquiry" />

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                      >
                        Full name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                      >
                        Email address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="country"
                        className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                      >
                        Country *
                      </label>
                      <input
                        id="country"
                        name="country"
                        type="text"
                        required
                        placeholder="Your country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={inputClassName}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="program"
                        className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                      >
                        Program of interest *
                      </label>
                      <select
                        id="program"
                        name="program"
                        required
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        className={inputClassName}
                      >
                        <option value="">Select a program</option>
                        {PROGRAM_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="format"
                      className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                    >
                      Preferred learning arrangement
                    </label>
                    <select
                      id="format"
                      name="format"
                      value={format}
                      onChange={(e) => setFormat(e.target.value)}
                      className={inputClassName}
                    >
                      <option value="">Select an arrangement</option>
                      {FORMAT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-[13px] font-bold tracking-[0.02em] text-navy"
                    >
                      Message or inquiry *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us about your learning goals or questions."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={inputClassName}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'pending'}
                      className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-violet-btn px-8 py-3.5 text-sm font-semibold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <span>{status === 'pending' ? 'Sending…' : 'Submit inquiry'}</span>
                      {status !== 'pending' && (
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p
                    aria-live="polite"
                    role="status"
                    className={`text-[14px] leading-[1.6] ${
                      status === 'success'
                        ? 'border border-violet bg-violet-soft px-4 py-3 text-navy'
                        : status === 'error'
                          ? 'border border-navy bg-offwhite-muted px-4 py-3 text-navy'
                          : 'text-navy-muted'
                    }`}
                  >
                    {status === 'success' && <strong className="font-bold">Sent: </strong>}
                    {status === 'error' && <strong className="font-bold">Notice: </strong>}
                    {statusText}
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="border-t border-rule bg-white py-18 md:py-22">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="max-w-3xl">
            <p className="text-[13px] font-bold tracking-[0.08em] text-violet-deep">
              Privacy Notice
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.12] text-navy">
              How your inquiry information is handled.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.74] text-navy-muted">
              Information submitted through this form will be used to respond to your inquiry and
              provide relevant program information. The form is processed by Formspree, which
              receives the information you submit. Please do not include passwords, payment details,
              or other sensitive personal information. Contact APERTURE Institute if you would like
              to ask about, correct, or request deletion of information you have submitted. We will
              retain inquiry details only for as long as reasonably necessary to respond and
              maintain relevant business records. Review Formspree’s privacy information for details
              about its processing practices.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
