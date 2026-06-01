import { getWhatsAppUrl, whatsappConfig } from "@/lib/whatsapp";

type WhatsAppLinkVariant =
  | "inline"
  | "button"
  | "button-outline"
  | "button-hero"
  | "card"
  | "compact";

interface WhatsAppLinkProps {
  variant?: WhatsAppLinkVariant;
  className?: string;
  message?: string;
  showNumber?: boolean;
}

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-whatsapp)]";

export function WhatsAppLink({
  variant = "inline",
  className = "",
  message,
  showNumber = true,
}: WhatsAppLinkProps) {
  const href = getWhatsAppUrl(message);
  const label = `Conversar no WhatsApp com ${whatsappConfig.contactName}`;

  if (variant === "card") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block overflow-hidden rounded-2xl border border-[var(--color-whatsapp)]/40 bg-gradient-to-br from-[var(--color-whatsapp)]/12 via-[var(--color-surface)] to-[var(--color-surface)] p-5 shadow-sm transition hover:border-[var(--color-whatsapp)]/70 hover:shadow-md sm:p-8 ${className}`}
        aria-label={label}
      >
        <span
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--color-whatsapp)]/10 transition group-hover:bg-[var(--color-whatsapp)]/15"
          aria-hidden="true"
        />
        <span className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-whatsapp)] text-white shadow-md">
              <WhatsAppIcon className="h-8 w-8" />
            </span>
            <span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-whatsapp-dark)]">
                Atendimento mais rápido
              </span>
              <span className="mt-1 block font-serif text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
                {whatsappConfig.contactName}
              </span>
              {showNumber && (
                <span className="mt-1 block text-lg font-medium tracking-tight text-[var(--color-foreground)]">
                  {whatsappConfig.display}
                </span>
              )}
              <span className="mt-2 block max-w-md text-sm text-[var(--color-muted)]">
                {whatsappConfig.responseHint} A mensagem abre pronta no seu WhatsApp — é só
                enviar.
              </span>
            </span>
          </span>
          <span className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--color-whatsapp)] px-6 py-3.5 text-base font-semibold text-white shadow-md transition group-hover:bg-[var(--color-whatsapp-hover)] sm:w-auto sm:min-w-[11rem]">
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </span>
        </span>
        <span className="relative mt-5 block rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-4 py-3 text-sm text-[var(--color-muted)]">
          <span className="font-medium text-[var(--color-foreground)]">Mensagem sugerida: </span>
          &ldquo;{message ?? whatsappConfig.defaultMessage}&rdquo;
        </span>
      </a>
    );
  }

  if (variant === "compact") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonBase} bg-[var(--color-whatsapp)] px-4 py-2 text-sm text-white hover:bg-[var(--color-whatsapp-hover)] ${className}`}
        aria-label={label}
      >
        <WhatsAppIcon className="h-4 w-4" />
        {whatsappConfig.shortLabel}
      </a>
    );
  }

  if (variant === "button-hero") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonBase} bg-[var(--color-whatsapp)] px-6 py-3 text-base text-white shadow-lg hover:bg-[var(--color-whatsapp-hover)] hover:shadow-xl ${className}`}
        aria-label={label}
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="text-left">
          <span className="block">{whatsappConfig.shortLabel}</span>
          {showNumber && (
            <span className="block text-xs font-normal opacity-90">{whatsappConfig.display}</span>
          )}
        </span>
      </a>
    );
  }

  if (variant === "button" || variant === "button-outline") {
    const styles =
      variant === "button"
        ? "bg-[var(--color-whatsapp)] text-white hover:bg-[var(--color-whatsapp-hover)] shadow-sm"
        : "border-2 border-[var(--color-whatsapp)] bg-transparent text-[var(--color-whatsapp-dark)] hover:bg-[var(--color-whatsapp)]/10";
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonBase} px-5 py-3 text-base ${styles} ${className}`}
        aria-label={label}
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>
          WhatsApp
          {showNumber && (
            <span className="ml-1 hidden font-normal opacity-90 sm:inline">
              · {whatsappConfig.display}
            </span>
          )}
        </span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-medium text-[var(--color-whatsapp-dark)] underline-offset-2 hover:text-[var(--color-whatsapp)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-whatsapp)] ${className}`}
      aria-label={label}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-[var(--color-whatsapp)]" />
      <span>
        {whatsappConfig.display}
        <span className="sr-only"> — {whatsappConfig.contactName}</span>
      </span>
    </a>
  );
}

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
