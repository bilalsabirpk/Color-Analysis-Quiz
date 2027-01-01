'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';

// Shared multiple-choice quiz for the quiz-style tools (lipstick, blush,
// eyeshadow, hijab, hair, foundation, concealer, jewelry, contrast).
//
// Layout: a "stage" on the left (illustration, the tool's heading and a
// shortcut such as "Already know your season?") and a question panel on
// the right that shows one question at a time with a "2 / 6" counter.
// Picking an answer moves on to the next question; Back goes to the
// previous one. The parent owns the result; to start over it changes this
// component's `key`, which clears the answers.

export default function QuizForm({
  idBase,
  questions,
  submitLabel,
  onSubmit,
  onChange,
  heading,
  headingId,
  intro,
  icon = 'palette',
  quizLabel = 'Quiz',
  aside,
  swatches = ['#F27E63', '#D4A017', '#2E8B7A', '#D47A95', '#1B2A4A'],
}) {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const legendRef = useRef(null);
  const moved = useRef(false);
  const timer = useRef(null);
  const answered = Object.keys(answers).length;
  const total = questions.length;
  const complete = answered === total;
  const q = questions[step];
  const last = step === total - 1;

  useEffect(() => () => clearTimeout(timer.current), []);

  // After moving to another question, put focus on it so keyboard and
  // screen reader users land on the new question (not on the first load).
  useEffect(() => {
    if (moved.current) legendRef.current?.focus();
  }, [step]);

  function go(next) {
    clearTimeout(timer.current);
    moved.current = true;
    setStep(Math.max(0, Math.min(total - 1, next)));
  }

  function choose(qid, idx) {
    const first = answers[qid] === undefined;
    setAnswers((a) => ({ ...a, [qid]: idx }));
    onChange?.();
    // Move on by itself only the first time a question is answered, so
    // someone going back to change an answer is not pushed forward.
    if (first && !last) {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => go(step + 1), 260);
    }
  }

  return (
    <div className="qz">
      <div className="qz-stage">
        <span className="st-badge">No photo needed</span>
        <div className="qz-art" aria-hidden="true">
          <span className="qz-art-ring">
            <Icon name={icon} size={56} />
          </span>
          <span className="qz-art-fan">
            {swatches.slice(0, 5).map((c, i) => (
              <i key={c + i} style={{ background: c, '--i': i }} />
            ))}
          </span>
        </div>
        <div className="st-addcard qz-card">
          {heading && <h2 id={headingId}>{heading}</h2>}
          {intro && <p>{intro}</p>}
          {aside}
          <p className="qz-photo-link">
            Prefer a photo? <Link href="/#quiz">Try the free photo color analysis</Link>
          </p>
        </div>
      </div>

      <form
        className="qz-panel"
        noValidate
        aria-label={heading ? `${heading} questions` : 'Quiz questions'}
        onSubmit={(e) => {
          e.preventDefault();
          if (complete) onSubmit(answers);
        }}
      >
        <div className="st-side-head">
          <span>{quizLabel}</span>
          <span aria-hidden="true">
            {step + 1} / {total}
          </span>
        </div>

        <fieldset key={q.id} className="st-q qz-q" id={`${idBase}-q${step}`}>
          <legend ref={legendRef} tabIndex={-1}>
            <span className="visually-hidden">
              Question {step + 1} of {total}:{' '}
            </span>
            {q.q}
          </legend>
          <div className="st-opts">
            {q.options.map((opt, oi) => {
              const inputId = `${idBase}-${q.id}-${oi}`;
              const on = answers[q.id] === oi;
              return (
                <label key={oi} htmlFor={inputId} className={`st-opt qz-opt${on ? ' is-on' : ''}`}>
                  <input
                    type="radio"
                    id={inputId}
                    name={`${idBase}-${q.id}`}
                    checked={on}
                    onChange={() => choose(q.id, oi)}
                  />
                  <span className="qz-radio" aria-hidden="true" />
                  <span className="st-opt-text">
                    <strong>{opt.label}</strong>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="qz-nav">
          <button type="button" className="st-back" onClick={() => go(step - 1)} disabled={step === 0}>
            ← Back
          </button>
          {!last && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => go(step + 1)}
              disabled={answers[q.id] === undefined}
            >
              Next →
            </button>
          )}
          {last && (
            <button type="submit" className="btn btn-primary btn-sm" disabled={!complete}>
              {complete ? submitLabel : `Answer all ${total} to see result`}
            </button>
          )}
        </div>

        <div className="qz-foot">
          <div
            className="ut-progress"
            role="progressbar"
            aria-label="Questions answered"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={answered}
            aria-valuetext={`${answered} of ${total} answered`}
          >
            <span style={{ width: `${(answered / total) * 100}%` }} />
          </div>
          <p className="ut-count">
            {answered} of {total} answered
          </p>
          {complete && !last && (
            <button type="submit" className="btn btn-primary btn-sm qz-early">
              {submitLabel}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// Swatch list with name and hex code, used inside tool results.
export function ShadeList({ label, shades }) {
  return (
    <ul className="tf-shades" aria-label={label}>
      {shades.map(([name, hex]) => (
        <li key={hex + name}>
          <span className="tf-chip" style={{ background: hex }} aria-hidden="true" />
          <span className="tf-name">{name}</span>
          <code>{hex}</code>
        </li>
      ))}
    </ul>
  );
}
