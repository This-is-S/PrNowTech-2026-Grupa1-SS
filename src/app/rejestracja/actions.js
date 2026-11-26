'use server';

import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  haslo: z.string().min(8),
});

export async function zarejestrujUzytkownika(prevState, formData) {
  const wynik = schema.safeParse({
    email: formData.get('email'),
    haslo: formData.get('haslo'),
  });

  if (!wynik.success) {
    return {
      message: 'Nieprawidłowe dane formularza.',
    };
  }

  const istnieje = await prisma.user.findUnique({
    where: {
      email: wynik.data.email,
    },
  });

  if (istnieje) {
    return {
      message: 'Ten email jest już zajęty.',
    };
  }

  return {
    message: 'Dane zostały zweryfikowane.',
  };
}