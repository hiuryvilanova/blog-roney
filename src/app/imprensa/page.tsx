import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { PressForm } from "@/components/PressForm";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Imprensa",
  description:
    "Assessoria de imprensa de Rôney Nemer: entrevistas, credenciamento, releases e materiais para veículos de comunicação.",
  path: "/imprensa",
});

export default function ImprensaPage() {
  const { organization } = siteConfig;

  return (
    <>
      <PageHeader
        title="Imprensa"
        description="Canal para jornalistas, blogueiros e veículos de comunicação. Envie pedidos de entrevista, credenciamento ou materiais pelo formulário."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Início", href: "/" }, { label: "Imprensa" }]}
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-[var(--color-primary)]">
              Assessoria de comunicação
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Atendemos pedidos de entrevistas, coberturas de eventos, dados sobre mandatos e
              projetos, além de imagens para publicação.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="font-semibold text-[var(--color-primary)]">E-mail</p>
                <a
                  href={`mailto:${organization.email}`}
                  className="mt-1 block text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:underline"
                >
                  {organization.email}
                </a>
              </li>
              <li className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                <p className="font-semibold text-[var(--color-primary)]">Telefone CLDF</p>
                <a
                  href={`tel:${organization.phone.replace(/\D/g, "")}`}
                  className="mt-1 block text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:underline"
                >
                  {organization.phone}
                </a>
              </li>
            </ul>

            <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-[var(--color-accent-foreground)]">
              Materiais
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
              <li>
                <a href="/galeria" className="text-[var(--color-primary)] hover:underline">
                  Galeria de fotos
                </a>
              </li>
              <li>
                <a href="/sobre" className="text-[var(--color-primary)] hover:underline">
                  Biografia e trajetória
                </a>
              </li>
              <li>
                <a href="/agenda" className="text-[var(--color-primary)] hover:underline">
                  Agenda de eventos
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[var(--color-primary)]">
                Formulário para imprensa
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Preencha os campos abaixo. Resposta em até 48 horas úteis em dias de expediente.
              </p>
              <div className="mt-6">
                <PressForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
