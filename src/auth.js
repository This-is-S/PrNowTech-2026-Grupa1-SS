import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';


export const { handlers, signIn, signOut, auth } = NextAuth({
  session: { strategy: 'jwt' },
  pages: { signIn: '/logowanie' },
  callbacks: {
    // przy logowaniu kopiujemy id i rolę użytkownika do tokenu JWT...
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.rola = user.rola;
      }
      return token;
    },
    // ...a z tokenu do obiektu sesji dostępnego w aplikacji
    session({ session, token }) {
      session.user.id = token.id;
      session.user.rola = token.rola;
      return session;
    },
  },
  providers: [
    Credentials({
      name: 'Email i hasło',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Hasło', type: 'password' },
      },
      async authorize(credentials) {
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user || !user.passwordHash) return null;

        const poprawneHaslo = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        );

        if (!poprawneHaslo) return null;

        // Zwrócony obiekt trafia do tokenu sesji
        return { id: String(user.id), name: user.name, email: user.email, rola: user.rola };
      },
    }),
  ],
});