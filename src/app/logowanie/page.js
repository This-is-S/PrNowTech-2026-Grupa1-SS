'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export default function LogowaniePage() {
  const [blad, setBlad] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const wynik = await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('haslo'),
      redirect: false,
    });

    if (wynik?.error) {
      setBlad('Nieprawidłowy email lub hasło.');
    } else {
      window.location.href = '/panel';
    }
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Logowanie</h1>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="haslo" type="password" placeholder="Hasło" required />
        <button type="submit">Zaloguj się</button>
      </form>
      {blad && <p style={{ color: 'red' }}>{blad}</p>}
    </main>
  );
}