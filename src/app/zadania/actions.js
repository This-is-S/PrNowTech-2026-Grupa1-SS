'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function dodajZadanie(formData) {
  const tytul = formData.get('tytul')?.toString().trim();

  if (!tytul) {
    return; // prosta walidacja — pusty tytuł ignorujemy
  }

  await prisma.zadanie.create({
    data: { tytul },
  });

  // odświeża dane na stronie /zadania po zapisie do bazy
  revalidatePath('/zadania');
}

export async function przelaczZrobione(id, aktualnyStan) {
  await prisma.zadanie.update({
    where: { id },
    data: { zrobione: !aktualnyStan },
  });
  revalidatePath('/zadania');
}

export async function usunZadanie(id) {
  await prisma.zadanie.delete({ where: { id } });
  revalidatePath('/zadania');
}