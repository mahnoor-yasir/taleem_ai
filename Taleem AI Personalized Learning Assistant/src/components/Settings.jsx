import { LEVELS } from '../api.js';

export default function Settings({ language, setLanguage, level, setLevel }) {
  return (
    <div className="settings" role="group" aria-label="Learning preferences">
      <div className="field">
        <span className="label" id="lang-label">Language</span>
        <div className="segmented" role="radiogroup" aria-labelledby="lang-label">
          {[
            ['english', 'English'],
            ['roman_urdu', 'Roman Urdu']
          ].map(([value, text]) => (
            <label key={value} className={language === value ? 'seg active' : 'seg'}>
              <input type="radio" name="language" value={value} checked={language === value} onChange={() => setLanguage(value)} />
              {text}
            </label>
          ))}
        </div>
      </div>
      <div className="field">
        <label className="label" htmlFor="level">Your level</label>
        <select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
          {LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
