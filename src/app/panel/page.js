import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function PanelPage() {
  const session = await auth();

  if (!session) {
    redirect('/logowanie');
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Panel użytkownika</h1>
      <p>Witaj, {session.user.email}!</p>
    </main>
  );
}