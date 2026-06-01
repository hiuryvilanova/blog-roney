import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Política de Privacidade",
  description: "Política de privacidade e tratamento de dados pessoais conforme a LGPD.",
  path: "/privacidade",
});

export default function PrivacidadePage() {
  return (
    <>
      <PageHeader
        title="Política de Privacidade"
        description="Transparência sobre coleta, uso e proteção de dados pessoais neste site."
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Privacidade" }]} />
        <div className="prose-content text-sm">
          <p>Última atualização: 1 de junho de 2026.</p>
          <h2>1. Controlador dos dados</h2>
          <p>
            O controlador dos dados pessoais coletados neste site é {siteConfig.organization.name}, contato:{" "}
            {siteConfig.organization.email}.
          </p>
          <h2>2. Dados coletados</h2>
          <p>
            Coletamos dados fornecidos voluntariamente em formulários (nome, e-mail, mensagem) e dados de
            navegação por cookies, conforme seu consentimento.
          </p>
          <h2>3. Finalidade</h2>
          <p>
            Os dados são utilizados para responder contatos, enviar newsletter (com consentimento), melhorar o
            site e cumprir obrigações legais.
          </p>
          <h2>4. Base legal (LGPD)</h2>
          <p>
            O tratamento baseia-se no consentimento do titular, execução de procedimentos preliminares a pedido
            do titular e legítimo interesse para segurança e métricas agregadas.
          </p>
          <h2>5. Seus direitos</h2>
          <p>
            Você pode solicitar acesso, correção, exclusão, portabilidade e revogação do consentimento pelo
            e-mail {siteConfig.organization.email}.
          </p>
          <h2>6. Cookies</h2>
          <p>
            Cookies essenciais são necessários para o funcionamento. Cookies analíticos só são ativados após
            consentimento no banner exibido na primeira visita.
          </p>
          <h2>7. Segurança</h2>
          <p>
            Adotamos HTTPS, headers de segurança e boas práticas de hospedagem. Dados não são vendidos a
            terceiros.
          </p>
        </div>
      </div>
    </>
  );
}
