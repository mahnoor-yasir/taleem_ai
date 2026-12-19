import { useState } from 'react';
import { post, LIMITS } from '../api.js';
import { Disclaimer, ErrorBox, Loading, SampleBadge, OutOfScope } from './Notices.jsx';
import { toText, CopyButton } from './CopyButton.jsx';

export default function ExplainTab({ language, level }) {
  const [topic, setTopic] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    if (!topic.trim()) return setError('Please enter a topic first.');
    setBusy(true);
    try {
      setResult(await post('explain', { topic, language, level }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const r = result;
  return (
    <section aria-labelledby="explain-h">
      <h2 id="explain-h">Explain a topic simply</h2>
      <p className="lead">Type any topic from your syllabus and get a short explanation at your level.</p>
      <form onSubmit={submit} className="form">
        <label className="label" htmlFor="topic">Topic</label>
        <input
          id="topic"
          type="text"
          value={topic}
          maxLength={LIMITS.topic}
          placeholder="For example: Newton's second law, photosynthesis, supply and demand"
          onChange={(e) => setTopic(e.target.value)}
        />
        <button className="primary" type="submit" disabled={busy}>
          {busy ? 'Working...' : 'Explain it'}
        </button>
      </form>
      <Loading show={busy} text="Preparing your explanation..." />
      <ErrorBox message={error} />

      {r?.status === 'out_of_scope' && <OutOfScope message={r.message} />}
      {r?.status === 'ok' && (
        <article className="card result" aria-label="Explanation">
          <SampleBadge show={r.mock} />
          <div className="card-head">
            <h3>{r.title}</h3>
            <CopyButton text={toText(r.title, [
              r.explanation,
              ['Key points', r.key_points],
              ['Example', r.example],
              ['Check yourself', r.check_yourself]
            ])} />
          </div>
          {r.explanation.split(/\n{2,}/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <h4>Key points</h4>
          <ul>{r.key_points.map((k, i) => <li key={i}>{k}</li>)}</ul>
          <h4>Example</h4>
          <p>{r.example}</p>
          <h4>Check yourself</h4>
          <ol>{r.check_yourself.map((k, i) => <li key={i}>{k}</li>)}</ol>
          {r.caveat && <p className="caveat"><strong>Note:</strong> {r.caveat}</p>}
        </article>
      )}
      <Disclaimer />
    </section>
  );
}
