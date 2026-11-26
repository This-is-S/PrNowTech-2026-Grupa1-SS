'use client';

import { useActionState } from 'react';
import { zarejestrujUzytkownika } from './actions';

export default function RejestracjaPage() {
  const [state, formAction] = useActionState(
    zarejestrujUzytkownika,
    { message: '' }
  );

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Rejestracja</h1>

      <form action={formAction}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
        />

        <input
          name="haslo"
          type="password"
          placeholder="Hasło"
          required
          minLength={8}
        />

        <button type="submit">
          Zarejestruj się
        </button>
      </form>

      {state.message && <p>{state.message}</p>}
    </main>
  );
}