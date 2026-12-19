import { useState } from 'react';
import { post, LIMITS } from '../api.js';
import { Disclaimer, ErrorBox, Loading, SampleBadge, OutOfScope } from './Notices.jsx';
import { toText, CopyButton } from './CopyButton.jsx';

export default function SummarizeTab({ language, level }) {
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    if (notes.trim().length < 40) return setError('Please paste a few lines of notes (at least 40 characters).');
    setBusy(true);
    try {
      setResult(await post('summarize', { notes, language, level }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const r = result;
  return (
    <section aria-labelledby="sum-h">
      <h2 id="sum-h">Summarize your notes</h2>
      <p className="lead">Paste your class notes and get a short revision summary with key terms.</p>
      <form onSubmit={submit} className="form">
        <label className="label" htmlFor="notes">Your notes</label>
        <textarea
          id="notes"
          rows={9}
          value={notes}
          maxLength={LIMITS.notes}
          placeholder="Paste text from your notes here. Please do not include personal information such as phone numbers or addresses."
          onChange={(e) => setNotes(e.target.value)}
        />
        <div className="row-between">
          <span className="count" aria-live="off">{notes.length} / {LIMITS.notes}</span>
          <button className="primary" type="submit" disabled={busy}>
            {busy ? 'Working...' : 'Summarize'}
          </button>
        </div>
      </form>
      <Loading show={busy} text="Reading your notes..." />
      <ErrorBox message={error} />

      {r?.status === 'out_of_scope' && <OutOfScope message={r.message} />}
      {r?.status === 'ok' && (
        <article className="card result" aria-label="Summary">
          <SampleBadge show={r.mock} />
          <div className="card-head">
            <h3>{r.title}</h3>
            <CopyButton text={toText(r.title, [r.summary, ['Key points', r.key_points], ['Key terms', r.key_terms]])} />
          </div>
          {r.summary.split(/\n{2,}/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <h4>Key points</h4>
          <ul>{r.key_points.map((k, i) => <li key={i}>{k}</li>)}</ul>
          {r.key_terms.length > 0 && (
            <>
              <h4>Key terms</h4>
              <dl>
                {r.key_terms.map((t, i) => (
                  <div key={i} className="term">
                    <dt>{t.term}</dt>
                    <dd>{t.meaning}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {r.caveat && <p className="caveat"><strong>Note:</strong> {r.caveat}</p>}
        </article>
      )}
      <Disclaimer />
    </section>
  );
}
