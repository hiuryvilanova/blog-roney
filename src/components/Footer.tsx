import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";
import { WhatsAppLink } from "./WhatsAppLink";

export function Footer() {
  const { organization, nav } = siteConfig;

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 md:gap-8 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="text-lg font-bold text-[var(--color-primary)]">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Trabalho, transparência e participação pelo Distrito Federal.
          </p>
          <address className="mt-4 not-italic text-sm text-[var(--color-muted)]">
            <p>{organization.address.street}</p>
            <p>
              {organization.address.city}, {organization.address.region}
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${organization.email}`}
                className="text-[var(--color-primary)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                {organization.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${organization.phone.replace(/\s/g, "")}`}
                className="text-[var(--color-primary)] underline-offset-2 hover:underline"
              >
                {organization.phone}
              </a>
            </p>
            <p className="mt-3">
              <WhatsAppLink variant="inline" />
            </p>
          </address>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[var(--color-muted)] transition hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
            Transparência
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
            <li>
              <Link href="/sobre" className="hover:text-[var(--color-primary)]">
                Sobre e mandato participativo
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-[var(--color-primary)]">
                Política de privacidade
              </Link>
            </li>
            <li>
              <a
                href={organization.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-primary)]"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={organization.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-primary)]"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
            Newsletter
          </h2>
          <p className="mt-4 text-sm text-[var(--color-muted)]">
            Receba novidades sobre projetos, votações e ações no DF.
          </p>
          <NewsletterForm variant="footer" />
        </div>
      </div>

      <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-[var(--color-muted)] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>
            Pré-candidatura a Deputado Distrital. Conteúdo informativo.{" "}
            <Link href="/privacidade" className="text-[var(--color-primary)] hover:underline">
              LGPD
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
