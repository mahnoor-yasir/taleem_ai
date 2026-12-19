import { useRef, useState } from 'react';
import { post, LIMITS } from '../api.js';
import { Disclaimer, ErrorBox, Loading, SampleBadge, OutOfScope } from './Notices.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizTab({ language, level }) {
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState('medium');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [scope, setScope] = useState('');

  // play state
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const headingRef = useRef(null);

  async function build(e) {
    e.preventDefault();
    setError('');
    setScope('');
    setQuiz(null);
    if (!topic.trim() && !notes.trim()) return setError('Enter a topic or paste notes first.');
    setBusy(true);
    try {
      const data = await post('quiz', { topic, notes, count, difficulty, language, level });
      if (data.status === 'out_of_scope') setScope(data.message);
      else {
        setQuiz(data);
        setIndex(0);
        setPicked(null);
        setChecked(false);
        setAnswers([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function check() {
    if (picked === null) return;
    setChecked(true);
    setAnswers((a) => [...a, picked]);
  }

  function next() {
    setIndex((i) => i + 1);
    setPicked(null);
    setChecked(false);
    setTimeout(() => headingRef.current?.focus(), 0);
  }

  const total = quiz?.questions.length ?? 0;
  const finished = quiz && index >= total;
  const q = quiz && !finished ? quiz.questions[index] : null;
  const score = quiz ? answers.filter((a, i) => a === quiz.questions[i].answer_index).length : 0;

  return (
    <section aria-labelledby="quiz-h">
      <h2 id="quiz-h">Practice with MCQs</h2>
      <p className="lead">Build a short quiz from a topic or from your own notes. Every answer comes with an explanation.</p>

      {!q && !finished && (
        <form onSubmit={build} className="form">
          <label className="label" htmlFor="qtopic">Topic</label>
          <input id="qtopic" type="text" value={topic} maxLength={LIMITS.topic} placeholder="For example: Cell structure" onChange={(e) => setTopic(e.target.value)} />

          <label className="label" htmlFor="qnotes">Or paste notes (optional, used instead of the topic)</label>
          <textarea id="qnotes" rows={5} value={notes} maxLength={LIMITS.notes} onChange={(e) => setNotes(e.target.value)} />

          <div className="grid2">
            <div>
              <label className="label" htmlFor="qcount">Number of questions</label>
              <select id="qcount" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[3, 5, 8, 10].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="qdiff">Difficulty</label>
              <select id="qdiff" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
          <button className="primary" type="submit" disabled={busy}>{busy ? 'Working...' : 'Create quiz'}</button>
        </form>
      )}

      <Loading show={busy} text="Writing your questions..." />
      <ErrorBox message={error} />
      {scope && <OutOfScope message={scope} />}

      {q && (
        <div className="card quiz">
          <SampleBadge show={quiz.mock} />
          <div className="progress" aria-hidden="true"><span style={{ width: `${(index / total) * 100}%` }} /></div>
          <p className="meta">Question {index + 1} of {total}</p>
          <h3 tabIndex={-1} ref={headingRef}>{q.question}</h3>
          <fieldset disabled={checked}>
            <legend className="sr-only">Choose one answer</legend>
            {q.options.map((opt, i) => {
              let cls = 'option';
              if (checked && i === q.answer_index) cls += ' correct';
              else if (checked && i === picked) cls += ' wrong';
              else if (!checked && i === picked) cls += ' selected';
              return (
                <label key={i} className={cls}>
                  <input type="radio" name={`q${index}`} checked={picked === i} onChange={() => setPicked(i)} />
                  <span className="letter">{LETTERS[i]}</span>
                  <span>{opt}</span>
                  {checked && i === q.answer_index && <span className="tag">Correct answer</span>}
                  {checked && i === picked && i !== q.answer_index && <span className="tag">Your answer</span>}
                </label>
              );
            })}
          </fieldset>

          {checked && (
            <div className="explain" role="status">
              <strong>{picked === q.answer_index ? 'Correct.' : 'Not quite.'}</strong> {q.explanation}
            </div>
          )}

          <div className="row-end">
            {!checked ? (
              <button className="primary" onClick={check} disabled={picked === null}>Check answer</button>
            ) : (
              <button className="primary" onClick={next}>{index + 1 === total ? 'See results' : 'Next question'}</button>
            )}
          </div>
        </div>
      )}

      {finished && (
        <div className="card result" aria-live="polite">
          <h3>Your score: {score} out of {total}</h3>
          <p>{score === total ? 'Perfect score. Try a harder level next.' : score >= total / 2 ? 'Good work. Review the questions you missed below.' : 'Keep going. Read the explanations below and try again.'}</p>
          <ol className="review">
            {quiz.questions.map((qq, i) => {
              const right = answers[i] === qq.answer_index;
              return (
                <li key={i}>
                  <p><strong>{qq.question}</strong></p>
                  <p className={right ? 'ok' : 'bad'}>
                    {right ? 'You answered correctly: ' : `You chose "${qq.options[answers[i]]}". Correct answer: `}
                    {qq.options[qq.answer_index]}
                  </p>
                  <p className="meta">{qq.explanation}</p>
                </li>
              );
            })}
          </ol>
          {quiz.caveat && <p className="caveat"><strong>Note:</strong> {quiz.caveat}</p>}
          <div className="row-end">
            <button className="ghost" onClick={() => { setIndex(0); setPicked(null); setChecked(false); setAnswers([]); }}>Retry same quiz</button>
            <button className="primary" onClick={() => setQuiz(null)}>New quiz</button>
          </div>
        </div>
      )}
      <Disclaimer />
    </section>
  );
}
