import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";
import { WhatsAppLink } from "./WhatsAppLink";

export function Footer() {
  const { organization, nav } = siteConfig;

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-primary-dark)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 md:gap-8 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <p className="text-lg font-bold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-white/80">
            Trabalho, transparência e participação pelo Distrito Federal.
          </p>
          <address className="mt-4 not-italic text-sm text-white/80">
            <p>{organization.address.street}</p>
            <p>
              {organization.address.city} — {organization.address.region}
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${organization.email}`}
                className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                {organization.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${organization.phone.replace(/\s/g, "")}`}
                className="underline-offset-2 hover:underline"
              >
                {organization.phone}
              </a>
            </p>
            <p className="mt-3">
              <WhatsAppLink
                variant="inline"
                className="!text-[#a8f5c8] hover:!text-white [&_svg]:!text-[#25d366]"
              />
            </p>
          </address>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/85 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Transparência
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            <li>
              <Link href="/sobre" className="hover:text-white">
                Sobre e mandato participativo
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-white">
                Política de privacidade
              </Link>
            </li>
            <li>
              <a
                href={organization.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={organization.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            Newsletter
          </h2>
          <p className="mt-4 text-sm text-white/80">
            Receba novidades sobre projetos, votações e ações no DF.
          </p>
          <NewsletterForm variant="footer" />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>
            Pré-candidatura — conteúdo informativo.{" "}
            <Link href="/privacidade" className="underline hover:text-white/80">
              LGPD
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
