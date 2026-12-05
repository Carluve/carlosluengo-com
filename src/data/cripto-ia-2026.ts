/**
 * Figures for the post «Criptografía e IA: qué ha pasado esta semana, paso a paso» (December 2026).
 * Single source for the components in src/components/posts/cripto/. Every entry carries its origin.
 *
 * External facts were read on the primary page on 5 December 2026. The measurements are the
 * author's own (OpenSSL offering only X25519MLKEM768, domain by domain, on 4 and 5 December 2026).
 */

export const timeline: { date: string; label: string; detail: string; href: string; source: string }[] = [
  {
    date: '2 dic',
    label: 'ONCD, NSA y CISA: «no es una amenaza inmediata», pero hay que acelerar',
    detail:
      'Declaración conjunta del Gobierno de EE. UU.: empresas de IA han comunicado descubrimientos que «impact the security of some cryptography currently in use», aunque «do not present an immediate and widespread threat». Pide a industria y Gobierno actualizar la infraestructura digital «expeditiously».',
    href: 'https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities',
    source: 'CISA',
  },
  {
    date: '2 dic',
    label: 'Nueve tecnológicas respaldan la guía del Gobierno',
    detail:
      'Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI y Oracle firman una nota de dos frases: apoyan la guía de pasar a los algoritmos de los estándares poscuánticos del NIST y ayudarán a hacerlo en todo Internet.',
    href: 'https://www.anthropic.com/news/joint-statement-post-quantum-cryptography',
    source: 'Anthropic (texto conjunto)',
  },
  {
    date: '3 dic',
    label: 'Cloudflare adelanta su objetivo de 2029 a 2027',
    detail:
      'El 73 % de las conexiones humanas a Cloudflare ya usan cifrado poscuántico, pero se autentican con certificados clásicos. Plan: certificados Merkle Tree a principios de 2027; JWT, TLS y SSH poscuánticos en el segundo trimestre; todo, a finales de 2027.',
    href: 'https://blog.cloudflare.com/project-quantum-leap/',
    source: 'Blog de Cloudflare',
  },
  {
    date: '5 dic',
    label: 'OpenAI y Anthropic explican qué encontraron',
    detail:
      'Probando modelos no publicados, sus investigadores encontraron por separado debilidades en la matemática de parte de la criptografía de Internet. No afectan a los estándares poscuánticos del NIST, no son una amenaza inmediata y no tienen relación con los papers de retículos de Anthropic. No publican los métodos.',
    href: 'https://www.anthropic.com/news/joint-statement-cryptography',
    source: 'Anthropic y OpenAI',
  },
  {
    date: '5 dic',
    label: 'El CEO de Cloudflare: «asume» que RSA y curvas elípticas pueden estar afectadas',
    detail:
      'Matthew Prince escribió en X que hay que asumir que puede estar afectado «anything that uses RSA or Elliptic Curve cryptography». En un mensaje que luego borró respondió a si se había roto RSA-2048: «There are things worse than that». Nadie ha dicho que RSA esté roto.',
    href: 'https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/',
    source: 'TechCrunch',
  },
];

/** Author's measurement, 4 December 2026: share of responding websites that accept X25519MLKEM768. */
export const MEASURED_ON = '4 de diciembre de 2026';
export const measurement: { key: string; group: string; label: string; yes: number; total: number; note?: string }[] = [
  { key: 'ibex', group: 'Panorama', label: 'IBEX 35', yes: 199, total: 273, note: 'webs de las empresas del índice' },
  { key: 'publico', group: 'Panorama', label: 'Estado y comunidades autónomas', yes: 175, total: 532 },
  {
    key: 'proveedor',
    group: 'Sector público, por cómo se sirve la web',
    label: 'Detrás de un proveedor de red',
    yes: 114,
    total: 118,
  },
  {
    key: 'propio',
    group: 'Sector público, por cómo se sirve la web',
    label: 'En servidores propios',
    yes: 61,
    total: 414,
  },
];

/** Author's spot check, 5 December 2026: public certificate key type (openssl x509 -text). */
export const certificates: { host: string; key: string }[] = [
  { host: 'www.santander.com', key: 'RSA 2048' },
  { host: 'www.bbva.com', key: 'RSA 2048' },
  { host: 'www.lamoncloa.gob.es', key: 'RSA 4096' },
  { host: 'www.iberdrola.com', key: 'ECDSA P-256' },
];
