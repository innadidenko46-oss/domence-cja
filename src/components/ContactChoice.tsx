import React from 'react';
import { Phone, Mail } from 'lucide-react';
import type { ContactBy } from '../lib/enquiryDraft.ts';

// Lets the visitor ask for e-mail only: some people would rather not talk on the phone.
export const contactByLine = (by: ContactBy) => (by === 'email' ? 'TYLKO E-MAIL (proszę nie dzwonić)' : 'telefon');

const OPTIONS: { value: ContactBy; label: string; icon: typeof Phone }[] = [
  { value: 'phone', label: 'Zadzwońcie', icon: Phone },
  { value: 'email', label: 'Tylko e-mail', icon: Mail },
];

export const ContactChoice: React.FC<{
  value: ContactBy;
  onChange: (v: ContactBy) => void;
  idPrefix: string;
}> = ({ value, onChange, idPrefix }) => (
  <fieldset>
    <legend className="block text-sm font-semibold mb-2 text-graphite-950">Wolisz telefon czy e-mail?</legend>
    <div className="grid grid-cols-2 gap-2.5">
      {OPTIONS.map(({ value: v, label, icon: Icon }) => {
        const checked = value === v;
        return (
          <label
            key={v}
            className={`flex items-center gap-2.5 min-h-11 px-3.5 py-2.5 cursor-pointer text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-graphite-950 has-[:focus-visible]:ring-offset-2 ${
              checked ? 'choice-card-active text-graphite-950 font-semibold' : 'choice-card text-gray-700'
            }`}
          >
            <input
              type="radio"
              id={`${idPrefix}-contact-${v}`}
              name={`${idPrefix}-contact-by`}
              value={v}
              checked={checked}
              onChange={() => onChange(v)}
              className="accent-graphite-950 w-4 h-4 shrink-0"
            />
            <Icon className="w-4 h-4 text-graphite-950 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </label>
        );
      })}
    </div>
    {/* Always in the page, so screen readers announce the text when it appears */}
    <p className="mt-2 text-sm text-gray-700 empty:mt-0" aria-live="polite">
      {value === 'email' ? 'Nie zadzwonimy. Pytania i\u00A0propozycję wyślemy wyłącznie na e-mail.' : ''}
    </p>
  </fieldset>
);
