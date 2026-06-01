import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold text-[var(--color-primary)]">Página não encontrada</h1>
      <p className="mt-4 text-[var(--color-muted)]">
        O conteúdo que você procura pode ter sido movido. Confira as notícias ou a página inicial.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/"
          className="rounded-md bg-[var(--color-primary)] px-5 py-2.5 font-semibold text-white hover:bg-[var(--color-primary-light)]"
        >
          Início
        </Link>
        <Link
          href="/noticias"
          className="rounded-md border border-[var(--color-border)] px-5 py-2.5 font-semibold hover:bg-[var(--color-primary)]/5"
        >
          Notícias
        </Link>
      </div>
    </div>
  );
}
