'use client';

import { useState } from 'react';
import NameGrid from './NameGrid';

const COLUMNS = 12;

/** A blank answer sheet for the visitor. Their name fills in as they type, then goes in the email subject. */
export default function SignSheet({ email }: { email: string }) {
  const [name, setName] = useState('');
  const signed = name.trim();
  const href = signed ? `mailto:${email}?subject=${encodeURIComponent(`Hi Hassan, it’s ${signed}`)}` : `mailto:${email}`;

  return (
    <div className="sign">
      <label htmlFor="sign-name">Your turn. Put your name on the sheet.</label>
      <div className="sign-row">
        <input
          id="sign-name"
          value={name}
          maxLength={COLUMNS}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z ]/g, ''))}
        />
        <a className="btn btn-solid" href={href}>
          Email me
        </a>
      </div>
      <NameGrid name={name} columns={COLUMNS} />
    </div>
  );
}
