import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function InteractiveQuiz({
  chapterId,
  questions,
  savedResult,
  onSaveResult,
  heading,
}) {
  const { language } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedCurrent, setSubmittedCurrent] = useState({});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setSubmittedCurrent({});
    setFinished(false);
  }, [chapterId]);

  if (!questions || questions.length === 0) return null;

  const q = questions[currentIdx];
  const chosenIdx = selectedAnswers[currentIdx];
  const isSubmitted = Boolean(submittedCurrent[currentIdx]);

  const computeScore = () =>
    questions.reduce(
      (sum, item, idx) =>
        selectedAnswers[idx] === item.correctIndex ? sum + 1 : sum,
      0
    );

  const handleSubmitAnswer = () => {
    if (chosenIdx === undefined) return;
    setSubmittedCurrent((prev) => ({ ...prev, [currentIdx]: true }));
  };

  const handleNextOrFinish = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      const score = computeScore();
      onSaveResult(chapterId, score, questions.length);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setSubmittedCurrent({});
    setFinished(false);
  };

  if (finished) {
    const score = computeScore();
    return (
      <section className="mm-section-block" id="sec-quiz">
        <h3 className="mm-section-heading">
          {language === 'te' ? 'క్విజ్ ఫలితం' : 'Quiz Result'}
        </h3>
        <div className="mm-callout mm-callout--teal" style={{ marginBottom: '18px' }}>
          <p style={{ margin: '0 0 6px', fontSize: '1.1rem', fontWeight: 800 }}>
            {language === 'te'
              ? `మీ స్కోర్: ${score} / ${questions.length}`
              : `Your Score: ${score} / ${questions.length}`}
          </p>
          <p style={{ margin: 0, fontSize: '0.94rem' }}>
            {language === 'te'
              ? 'ఈ క్విజ్ మీ అవగాహనను బలపరచడానికి మాత్రమే. ప్రతి సమాధానం నుండి ఏదో ఒక కొత్త విషయం నేర్చుకోవడమే అసలైన విజయం!'
              : 'This quiz is purely for learning and reflection. Noticing what made sense—and reviewing what surprised you—is real progress!'}
          </p>
        </div>

        <h4 style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>
          {language === 'te' ? 'సమాధానాల సమీక్ష:' : 'Review Your Answers:'}
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {questions.map((item, idx) => {
            const userChoice = selectedAnswers[idx];
            const isCorrect = userChoice === item.correctIndex;
            return (
              <div
                key={item.question}
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-surface-alt)',
                  border: `1px solid ${isCorrect ? 'var(--accent-teal)' : '#f59e0b'}`,
                }}
              >
                <p style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {idx + 1}. {item.question}
                </p>
                <p style={{ margin: '0 0 4px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {language === 'te' ? 'మీ సమాధానం: ' : 'Your answer: '}
                  {item.options[userChoice] || '-'}
                </p>
                <p style={{ margin: '0 0 4px', fontSize: '0.88rem', color: 'var(--accent-teal)', fontWeight: 700 }}>
                  {language === 'te' ? 'సరైన సమాధానం: ' : 'Correct answer: '}
                  {item.options[item.correctIndex]}
                </p>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  {item.explanation}
                </p>
              </div>
            );
          })}
        </div>

        <button type="button" className="btn btn-primary" onClick={handleRetry}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>{language === 'te' ? 'మళ్ళీ ప్రయత్నించండి' : 'Retry Quiz'}</span>
        </button>
      </section>
    );
  }

  const isCorrectCurrent = chosenIdx === q.correctIndex;

  return (
    <section className="mm-section-block" id="sec-quiz">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <h3 className="mm-section-heading" style={{ margin: 0 }}>
          <HelpCircle size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '8px' }} aria-hidden="true" />
          {heading ?? (language === 'te' ? 'ఇంటరాక్టివ్ క్విజ్ (10 ప్రశ్నలు)' : 'Interactive Quiz (10 Questions)')}
        </h3>
        <span className="mm-tag">
          {language === 'te'
            ? `ప్రశ్న ${currentIdx + 1} / ${questions.length}`
            : `Question ${currentIdx + 1} of ${questions.length}`}
        </span>
      </div>

      {savedResult && (
        <p style={{ fontSize: '0.84rem', color: 'var(--accent-teal)', fontWeight: 600, marginBottom: '10px' }}>
          {language === 'te'
            ? `గత సేవ్ చేసిన స్కోర్: ${savedResult.score} / ${savedResult.total}`
            : `Previously saved score: ${savedResult.score} / ${savedResult.total}`}
        </p>
      )}

      <div className="d2-progress-track" style={{ marginBottom: '18px' }} aria-hidden="true">
        <div
          className="d2-progress-fill"
          style={{ width: `${Math.round(((currentIdx + 1) / questions.length) * 100)}%` }}
        />
      </div>

      <p style={{ fontSize: '1.04rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '14px' }}>
        {currentIdx + 1}. {q.question}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
        {q.options.map((opt, idx) => {
          let cls = 'mm-quiz-option';
          if (isSubmitted) {
            if (idx === q.correctIndex) cls += ' is-correct';
            else if (idx === chosenIdx) cls += ' is-wrong';
          } else if (idx === chosenIdx) {
            cls += ' is-selected';
          }

          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={isSubmitted}
              onClick={() =>
                setSelectedAnswers((prev) => ({ ...prev, [currentIdx]: idx }))
              }
            >
              {opt}
            </button>
          );
        })}
      </div>

      {isSubmitted && (
        <div
          className={`mm-callout ${isCorrectCurrent ? 'mm-callout--teal' : 'mm-callout--purple'}`}
          style={{ marginBottom: '16px' }}
        >
          <p style={{ margin: '0 0 6px', fontWeight: 700 }}>
            {isCorrectCurrent
              ? language === 'te'
                ? 'సరైన సమాధానం! చాలా బాగుంది.'
                : 'Great job — that is correct!'
              : language === 'te'
                ? 'మంచి ప్రయత్నం! సరైన భావనను ఇక్కడ చూడండి:'
                : 'Good try! Here is the helpful takeaway:'}
          </p>
          <p style={{ margin: 0, fontSize: '0.92rem' }}>{q.explanation}</p>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'flex-end' }}>
        {!isSubmitted ? (
          <button
            type="button"
            className="btn btn-primary"
            disabled={chosenIdx === undefined}
            onClick={handleSubmitAnswer}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{language === 'te' ? 'సమాధానం తనిఖీ చేయండి' : 'Submit Answer'}</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNextOrFinish}
          >
            <span>
              {currentIdx < questions.length - 1
                ? language === 'te'
                  ? 'తదుపరి ప్రశ్న'
                  : 'Next Question'
                : language === 'te'
                  ? 'ఫలితం చూడండి'
                  : 'View Final Score'}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
