import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Mail, RefreshCw } from 'lucide-react';
import { COPPA_DATA_MATRIX, PRIVACY_SECTIONS } from '../data/gameContent';
import {
  createParentGateChallenge,
  MathChallenge,
  validateParentInquiry,
} from '../utils/parentGate';
import { PageRoute } from './Header';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const [challengeSeed, setChallengeSeed] = useState(0);
  const [challenge, setChallenge] = useState<MathChallenge>(() => createParentGateChallenge(0));
  const [gateAnswer, setGateAnswer] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [topic, setTopic] = useState('General Privacy Question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleNewChallenge = () => {
    const nextSeed = challengeSeed + 1;
    setChallengeSeed(nextSeed);
    setChallenge(createParentGateChallenge(nextSeed));
    setGateAnswer('');
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.gateAnswer;
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateParentInquiry({
      parentEmail,
      topic,
      message,
      gateAnswer,
      challenge,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedEmail(parentEmail.trim());
    setGateAnswer('');
    setMessage('');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="w-full">
      {/* Header Banner */}
      <section className="border-b border-[#2E2744] bg-[#161221]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B8AFCE] hover:text-[#F5F3FA] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Pop &amp; Hatch Home
          </button>

          <p className="mt-6 text-sm font-medium text-[#A89EC2] tracking-[0.01em]">
            Effective December 12, 2026 · Operator: SunnySprout Games · U.S. COPPA (16 C.F.R. Part 312)
          </p>

          <h1
            className="mt-3 font-display font-extrabold text-[#F5F3FA] tracking-tight leading-[1.1] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
          >
            Children’s Privacy Policy (COPPA Compliant)
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#C8C0DC] leading-relaxed max-w-[68ch] tracking-[0.005em]">
            Written in plain, transparent language for parents and legal guardians. Pop &amp; Hatch
            is designed so kids can play safely with zero personal data collection, zero third-party
            ads, and strict local-only progress storage.
          </p>
        </div>
      </section>

      {/* Main Content + Jump Navigation */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Jump Nav */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#1B1628] border border-[#2E2744] rounded-2xl p-5">
          <p className="font-display text-sm font-bold text-[#F5F3FA] pb-3 border-b border-[#2E2744]">
            Policy Contents
          </p>
          <nav aria-label="Privacy policy sections" className="mt-3 flex flex-col gap-1.5">
            <a
              href="#data-matrix"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('data-matrix');
              }}
              className="px-2.5 py-1.5 text-sm font-medium text-[#B8AFCE] hover:text-[#F5F3FA] hover:bg-[#231D34] rounded-lg transition-colors"
            >
              At-a-Glance Data Matrix
            </a>
            {PRIVACY_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(section.id);
                }}
                className="px-2.5 py-1.5 text-sm font-medium text-[#B8AFCE] hover:text-[#F5F3FA] hover:bg-[#231D34] rounded-lg transition-colors"
              >
                {section.number} {section.title}
              </a>
            ))}
            <a
              href="#parent-contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('parent-contact');
              }}
              className="px-2.5 py-1.5 text-sm font-semibold text-[#FF5278] hover:bg-[#2A1826] rounded-lg transition-colors"
            >
              Parent Gate &amp; Rights Request
            </a>
          </nav>

          <div className="mt-5 pt-4 border-t border-[#2E2744]">
            <p className="text-xs font-semibold text-[#F5F3FA]">
              Direct Privacy Contact
            </p>
            <p className="mt-1 text-xs text-[#B8AFCE]">
              SunnySprout Games Privacy Team
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#60A5FA]">
              privacy@sunnysproutgames.com
            </p>
          </div>
        </aside>

        {/* Policy Prose & Data Matrix */}
        <div className="lg:col-span-8 space-y-12">
          {/* At-a-Glance COPPA Matrix */}
          <section id="data-matrix" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-[#F5F3FA]">
              At-a-Glance Data Practices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B8AFCE]">
              A direct summary of how every category of data is handled inside Pop &amp; Hatch.
            </p>

            <div className="mt-5 overflow-x-auto rounded-2xl border border-[#2E2744] bg-[#1B1628]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#2E2744] bg-[#231D34] text-[#F5F3FA]">
                    <th className="py-3.5 px-4 font-display font-bold">Data Category</th>
                    <th className="py-3.5 px-4 font-display font-bold">Status</th>
                    <th className="py-3.5 px-4 font-display font-bold">Purpose</th>
                    <th className="py-3.5 px-4 font-display font-bold">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E2744]">
                  {COPPA_DATA_MATRIX.map((row) => (
                    <tr key={row.category} className="align-top">
                      <td className="py-3.5 px-4 font-semibold text-[#F5F3FA]">
                        {row.category}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#34D399] whitespace-nowrap">
                        {row.collected}
                      </td>
                      <td className="py-3.5 px-4 text-[#C8C0DC]">{row.purpose}</td>
                      <td className="py-3.5 px-4 text-[#A89EC2] tabular-nums">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detailed Policy Sections */}
          <div className="divide-y divide-[#2E2744] border-t border-b border-[#2E2744]">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="py-8 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3FA]">
                  <span className="text-[#FF5278] mr-2 tabular-nums">{section.number} </span>
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-base text-[#C8C0DC] leading-relaxed max-w-[68ch] tracking-[0.005em]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 pl-5 list-disc text-base text-[#C8C0DC] leading-relaxed max-w-[66ch]">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Parent Gate & Data Rights Request Form */}
          <section
            id="parent-contact"
            className="scroll-mt-24 bg-[#1B1628] border border-[#2E2744] rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#231D34] border border-[#3B3257] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3FA]">
                  Parent Gate &amp; Privacy Request Form
                </h2>
                <p className="mt-1 text-sm sm:text-base text-[#B8AFCE]">
                  Parents and guardians may submit COPPA review, deletion, or support inquiries
                  below after completing the adult math verification check.
                </p>
              </div>
            </div>

            {submittedEmail ? (
              <div
                className="mt-6 bg-[#122620] border border-[#34D399]/40 rounded-2xl p-6"
                role="status"
                data-testid="parent-inquiry-success"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F5F3FA]">
                      Parent Inquiry Received
                    </h3>
                    <p className="mt-1 text-sm text-[#D8D0EA]">
                      Thank you. Our privacy team will send a one-time response to{' '}
                      <span className="font-semibold text-[#F5F3FA]">{submittedEmail}</span> within
                      2 business days and delete this correspondence upon resolution.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedEmail(null);
                        setParentEmail('');
                      }}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-[#F5F3FA] bg-[#231D34] hover:bg-[#2D2643] border border-[#3B3257] rounded-lg cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Adult Parent Gate Math Check */}
                <div className="bg-[#151120] border border-[#2E2744] rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="parent-gate-input"
                      className="font-display text-sm font-bold text-[#F5F3FA]"
                    >
                      Adult Parent Gate: {challenge.prompt}
                    </label>
                    <button
                      type="button"
                      onClick={handleNewChallenge}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8AFCE] hover:text-[#F5F3FA] cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      New Question
                    </button>
                  </div>
                  <input
                    id="parent-gate-input"
                    type="text"
                    inputMode="numeric"
                    value={gateAnswer}
                    onChange={(e) => setGateAnswer(e.target.value)}
                    placeholder="Enter numeric answer"
                    className="mt-2.5 w-full sm:max-w-xs px-3.5 py-2.5 text-sm bg-[#110E1A] border border-[#3B3257] rounded-xl text-[#F5F3FA] placeholder:text-[#786E91] focus:outline-2 focus:outline-[#60A5FA]"
                  />
                  {errors.gateAnswer && (
                    <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                      {errors.gateAnswer}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="parent-email-input"
                      className="block text-sm font-semibold text-[#F5F3FA]"
                    >
                      Parent or Guardian Email
                    </label>
                    <input
                      id="parent-email-input"
                      type="email"
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#110E1A] border border-[#3B3257] rounded-xl text-[#F5F3FA] placeholder:text-[#786E91] focus:outline-2 focus:outline-[#60A5FA]"
                    />
                    {errors.parentEmail && (
                      <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                        {errors.parentEmail}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-topic-select"
                      className="block text-sm font-semibold text-[#F5F3FA]"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="inquiry-topic-select"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#110E1A] border border-[#3B3257] rounded-xl text-[#F5F3FA] focus:outline-2 focus:outline-[#60A5FA]"
                    >
                      <option value="General Privacy Question">General Privacy Question</option>
                      <option value="Review or Delete Information">Review or Delete Information</option>
                      <option value="COPPA Compliance Verification">COPPA Compliance Verification</option>
                      <option value="Game Support for Families">Game Support for Families</option>
                    </select>
                    {errors.topic && (
                      <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                        {errors.topic}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="parent-message-input"
                    className="block text-sm font-semibold text-[#F5F3FA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="parent-message-input"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about our COPPA safeguards, local device storage, or submit a data request..."
                    className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#110E1A] border border-[#3B3257] rounded-xl text-[#F5F3FA] placeholder:text-[#786E91] focus:outline-2 focus:outline-[#60A5FA]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#FB7185]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#A89EC2] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    Direct desk: privacy@sunnysproutgames.com
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-3 text-sm font-semibold text-white bg-[#FF3864] hover:bg-[#FF5278] active:scale-[0.98] rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Send Parent Inquiry
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};
