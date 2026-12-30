const DOMAIN_COLORS: Partial<Record<string, string>> = {
  fury: 'bg-fury',
  calm: 'bg-calm',
  mind: 'bg-mind',
  body: 'bg-body',
  chaos: 'bg-chaos',
  order: 'bg-order',
};

/** Classe di sfondo per un dominio; il testo sopra deve usare `text-mat`. */
export function domainColor(domain: string | null): string {
  return (domain && DOMAIN_COLORS[domain]) || 'bg-ink';
}
