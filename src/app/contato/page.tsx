import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CandidatePhoto } from "@/components/CandidatePhoto";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { whatsappConfig } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Contato",
  description:
    "Fale com Rôney Nemer pelo WhatsApp (61) 9 9988-25335, e-mail ou formulário. Mensagens, indicações e imprensa.",
  path: "/contato",
});

export default function ContatoPage() {
  const { organization } = siteConfig;

  return (
    <>
      <PageHeader
        title="Contato"
        description="Prefira o WhatsApp para resposta mais rápida. Você também pode usar e-mail, telefone ou o formulário abaixo."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />

        <WhatsAppLink variant="card" className="mb-12" />

        <div className="grid gap-10 md:gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <figure className="mb-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <CandidatePhoto
                  photo="falando"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-[center_20%]"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-muted)]">
                Estou à disposição para ouvir você. Mandatos compartilhados com a população do DF.
              </figcaption>
            </figure>

            <h2 className="text-lg font-semibold text-[var(--color-primary)]">Outros canais</h2>
            <ul className="mt-6 space-y-4">
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  WhatsApp
                </p>
                <div className="mt-2">
                  <WhatsAppLink />
                </div>
              </li>
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  E-mail
                </p>
                <a
                  href={`mailto:${organization.email}`}
                  className="mt-2 block font-medium text-[var(--color-primary)] hover:underline"
                >
                  {organization.email}
                </a>
              </li>
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  Telefone CLDF
                </p>
                <a
                  href={`tel:${organization.phone.replace(/\D/g, "")}`}
                  className="mt-2 block font-medium text-[var(--color-primary)] hover:underline"
                >
                  {organization.phone}
                </a>
              </li>
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  Endereço
                </p>
                <address className="mt-2 not-italic text-[var(--color-muted)]">
                  <p>{organization.address.street}</p>
                  <p>
                    {organization.address.city}, {organization.address.region}
                  </p>
                </address>
              </li>
            </ul>

            <h3 className="mt-10 text-lg font-semibold text-[var(--color-primary)]">Redes sociais</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {(
                [
                  ["Facebook", organization.social.facebook],
                  ["Instagram", organization.social.instagram],
                  ["YouTube", organization.social.youtube],
                ] as const
              ).map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/5"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold">Formulário</h2>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    Resposta em até 48 horas úteis. Para urgências, use o WhatsApp acima.
                  </p>
                </div>
                <WhatsAppLink variant="compact" className="w-full shrink-0 sm:w-auto" />
              </div>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-[var(--color-muted)]">
          Ao enviar mensagem pelo WhatsApp, você será direcionado para o aplicativo com contato de{" "}
          <strong>{whatsappConfig.contactName}</strong> ({whatsappConfig.display}).
        </p>
      </div>
    </>
  );
}
