import { login } from './actions';

const ERRORS: Record<string, string> = {
  cle: 'Clé incorrecte.',
  trop: 'Trop d’essais. Réessayez dans un quart d’heure.',
};

export default function Login({ error }: { error?: string }) {
  const message = error ? ERRORS[error] : null;

  return (
    <main className="min-h-screen bg-paper flex items-center">
      <div className="mx-auto w-full max-w-md px-4 sm:px-6 py-20">
        <h1 className="heading text-[clamp(2rem,6vw,3rem)]">Espace admin</h1>
        <form action={login} className="mt-8 flex flex-col gap-4">
          <label htmlFor="key" className="text-base font-semibold">
            Clé d’accès
          </label>
          <input
            id="key"
            name="key"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            aria-invalid={Boolean(message)}
            aria-describedby={message ? 'key-error' : undefined}
            className="rounded-xl border-[1.5px] border-line bg-white px-4 py-3 text-base focus:border-violette focus:outline-none"
          />
          {message && (
            <p id="key-error" role="alert" className="text-base text-violette">
              {message}
            </p>
          )}
          <button type="submit" className="btn btn-ink mt-2">
            Entrer
          </button>
        </form>
      </div>
    </main>
  );
}
