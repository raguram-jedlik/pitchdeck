"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { feedbackCopy } from "@/data/jedlikData";
import { getSessionId, getState, updateState, postCapture, EMAIL_RE, shouldShowClosingState } from "@/lib/visitor";
import KnowMoreCta from "@/components/KnowMoreCta";

/**
 * Section 11: the only place the deck asks the investor for anything.
 *
 * Two steps on purpose. The vote is one click with no typing, so nearly
 * everyone answers it; the email is asked only after a positive vote, when
 * intent is already demonstrated. Asking for an address upfront would suppress
 * both numbers.
 *
 * Nothing here can break the deck: every network call is fire-and-forget and
 * the UI advances on failure exactly as it does on success. An investor must
 * never see an error because our database is down.
 *
 * Identity lives in src/lib/visitor.ts, shared with the header Invest button so
 * one person's actions join into a single story.
 */

type Step = "vote" | "email" | "done";
type Vote = "up" | "down";

/**
 * Props.
 *
 * `showKnowMore` controls the closing "Know more" link to the detailed
 * deck. The brief deck keeps it; the standalone bridge deck (/bridge)
 * drops it, because that deck is read on its own and must not send the
 * reader off to /detail at the last screen.
 */
export default function Feedback({ showKnowMore = true }: { showKnowMore?: boolean }) {
  const [step, setStep] = useState<Step>("vote");
  const [vote, setVote] = useState<Vote | null>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [ready, setReady] = useState(false);

  // Read localStorage after mount only: touching it during render would break
  // hydration, since the server has no idea whether this visitor has voted.
  useEffect(() => {
    setSessionId(getSessionId());
    const stored = getState();
    // A vote only keeps the closing state on screen for as long as it is
    // fresh. A visitor returning later gets the question asked again rather
    // than a dead thank-you panel.
    if (shouldShowClosingState(stored)) {
      setVote(stored.vote ?? null);
      setStep("done");
    } else if (stored.vote) {
      // Stale vote: clear it so the stored record matches what is on screen.
      updateState({ vote: undefined, votedAt: undefined });
    }
    setReady(true);
  }, []);

  function handleVote(v: Vote) {
    setVote(v);
    updateState({ vote: v, votedAt: Date.now() });
    void postCapture({ intent: "verdict", vote: v, sessionId, honeypot });
    // A negative voter is never asked for anything further.
    setStep(v === "up" ? "email": "done");
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError(feedbackCopy.invalidEmail);
      return;
    }
    setError(null);
    setSubmitting(true);
    await postCapture({
      intent: "verdict",
      vote: "up",
      email: trimmed,
      sessionId,
      honeypot,
    });
    updateState({ vote: "up", emailGiven: true });
    setSubmitting(false);
    setStep("done");
  }

  // `email` is empty for a returning visitor, so fall back to the stored flag:
  // otherwise someone who gave an address last visit would be thanked as though
  // they had skipped it.
  const gaveEmail = email !== "" || (ready && Boolean(getState().emailGiven));

  const thanksMessage =
    vote === "down"
      ? feedbackCopy.thanksDown
      : gaveEmail
        ? feedbackCopy.thanksEmail
        : feedbackCopy.thanksUp;

  return (
    <section className="snap-fit-center relative px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-deck">
        <p className="eyebrow">{feedbackCopy.eyebrow}</p>

        {/* min-height holds the layout steady as steps swap, so the page
            never jumps under the reader mid-interaction. */}
        <div className="mt-4 min-h-[13rem]">
          <AnimatePresence mode="wait">
            {!ready ? null: step === "vote" ? (
              <motion.div
                key="vote"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="display-lg max-w-[26ch] text-ink">
                  {feedbackCopy.heading}
                </h2>
                <p className="mt-4 max-w-xl text-[17px] text-muted md:text-[19px]">
                  {feedbackCopy.sub}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleVote("up")}
                    className="border border-ink bg-ink px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper transition-colors md:text-base hover:bg-red hover:border-red"
                  >
                    {feedbackCopy.voteUp}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote("down")}
                    className="border border-rule px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-muted md:text-base transition-colors hover:border-ink hover:text-ink"
                  >
                    {feedbackCopy.voteDown}
                  </button>
                </div>
              </motion.div>
            ): step === "email" ? (
              <motion.div
                key="email"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="display-lg max-w-[16ch] text-ink">
                  {feedbackCopy.emailPrompt}
                </h2>
                <p className="mt-4 max-w-xl text-[17px] text-muted md:text-[19px]">
                  {feedbackCopy.emailSub}
                </p>

                <form
                  onSubmit={handleEmail}
                  className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
                >
                  {/* Honeypot: hidden from humans and from assistive tech,
                      visible to naive bots. */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                  />
                  <label htmlFor="feedback-email" className="sr-only">
                    {feedbackCopy.emailPrompt}
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={feedbackCopy.emailPlaceholder}
                    aria-invalid={error ? "true": undefined}
                    aria-describedby={error ? "feedback-email-error": undefined}
                    className="flex-1 border border-rule bg-paper px-4 py-4 text-[17px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="border border-ink bg-ink px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-paper transition-colors md:text-base hover:border-red hover:bg-red disabled:opacity-50"
                  >
                    {feedbackCopy.emailSubmit}
                  </button>
                </form>

                {error && (
                  <p
                    id="feedback-email-error"
                    role="alert"
                    className="mt-3 text-[15px] text-red md:text-base"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setStep("done")}
                  className="mt-4 text-[15px] text-muted underline-offset-4 hover:text-ink hover:underline md:text-base"
                >
                  {feedbackCopy.emailSkip}
                </button>

                <p className="mt-6 max-w-xl text-[14px] text-muted/70">
                  {feedbackCopy.privacy}
                </p>
              </motion.div>
            ): (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                aria-live="polite"
              >
                <h2 className="display-lg max-w-[18ch] text-ink">
                  {thanksMessage}
                </h2>
                {/* The dot reads as a bullet for the line beside it, so it
                    sits inline with the copy rather than alone on a row. */}
                <p className="mt-5 flex max-w-xl items-start gap-3 text-[17px] text-muted md:text-[19px]">
                  <span className="dot mt-2 shrink-0" aria-hidden="true" />
                  <span>{feedbackCopy.doneSub}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* The "Know more" link closes the deck from inside this
            section, so the reader votes and then follows the link
            onward without an empty screen in between. */}
        {showKnowMore && <KnowMoreCta />}
      </div>
    </section>
  );
}