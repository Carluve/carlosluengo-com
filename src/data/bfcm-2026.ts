/**
 * Figures for the post «Black Friday 2026: el primer fin de semana de los agentes que compran».
 * Single source for the charts in src/components/posts/bfcm/. Every figure carries its origin.
 *
 * Cloudflare Radar's BFCM page is a live dashboard (rolling "last 7 days vs Oct 1–7",
 * updated hourly). These values come from the page's data.json with generated_at
 * 2026-12-01T06:30:04Z: the window covers roughly 24–30 Nov, so it includes Thanksgiving (26),
 * Black Friday (27) and Cyber Monday (30). Earlier versions: 28 Nov ~11:00 UTC and
 * 29 Nov 11:30 UTC (without Cyber Monday).
 */

export const RADAR_URL = 'https://radar.cloudflare.com/bfcm/2026';
export const RADAR_READ = '1 de diciembre de 2026, 06:30 UTC';

/** Personal-agent requests as a share of all requests Cloudflare sees (humans and bots). */
export const share = { baseline: 0.02, now: 0.05, change: 177 }; // exact: 0.01892 % → 0.05242 %, +177.1 %

/** Personal-agent requests allowed without a block or challenge (Radar). */
export const allowed = { now: 98.13, blockedOrChallenged: 1.87 };

export type AgentKey = 'muse' | 'gemini' | 'dots' | 'other' | 'claude' | 'instinct';

export const agents: Record<AgentKey, { name: string; owner: string; signed: boolean }> = {
  muse: { name: 'Muse', owner: 'Meta', signed: true },
  gemini: { name: 'Gemini Tasks', owner: 'Google', signed: true },
  dots: { name: 'dots', owner: 'OpenAI', signed: true },
  other: { name: 'Otros', owner: 'Cloudsurf, DuckAssistbot, ZipchatBot', signed: true },
  claude: { name: 'Claude Duet', owner: 'Anthropic', signed: false },
  instinct: { name: 'Instinct', owner: 'Instinct', signed: false },
};

/** Growth, last 7 days vs 1–7 Oct 2026 (%). `null` = Radar cannot measure it (unsigned requests). */
export const growth: { key: AgentKey | 'all'; traffic: number | null; purchases: number | null }[] = [
  { key: 'all', traffic: 205, purchases: 507 },
  { key: 'muse', traffic: 543, purchases: 886 },
  { key: 'gemini', traffic: 458, purchases: 571 },
  { key: 'other', traffic: 92, purchases: 226 },
  { key: 'dots', traffic: 11, purchases: 126 },
  { key: 'claude', traffic: null, purchases: null },
  { key: 'instinct', traffic: null, purchases: null },
];

/** Where personal-agent requests come from (% of the global total). */
export const countries: { name: string; pct: number; rank: number }[] = [
  { name: 'Estados Unidos', pct: 75.15, rank: 1 },
  { name: 'Japón', pct: 5.92, rank: 2 },
  { name: 'Canadá', pct: 4.58, rank: 3 },
  { name: 'Indonesia', pct: 1.21, rank: 4 },
  { name: 'Reino Unido', pct: 1.14, rank: 5 },
  { name: 'Singapur', pct: 1.07, rank: 6 },
  { name: 'India', pct: 1.03, rank: 7 },
  { name: 'México', pct: 0.86, rank: 8 },
  { name: 'España', pct: 0.26, rank: 20 },
];

/** Personal-agent requests from the US, by agent (%). */
export const usByAgent: { key: AgentKey; pct: number }[] = [
  { key: 'muse', pct: 69.86 },
  { key: 'dots', pct: 19.57 },
  { key: 'other', pct: 6.49 },
  { key: 'gemini', pct: 4.08 },
];

/** Share of agentic orders, week ending 22 Nov 2026 — Forter Intelligence, as reported by CNBC. */
export const ORDERS_URL = 'https://www.cnbc.com/2026/11/24/meta-instagram-muse-ad-revenue.html';
export const orders: { name: string; pct: number }[] = [
  { name: 'Muse (Meta)', pct: 51 },
  { name: 'Grok (xAI)', pct: 24 },
  { name: 'ChatGPT (OpenAI)', pct: 22 },
  { name: 'Google e Instinct', pct: 3 },
];

export const timeline: { date: string; label: string; detail: string; href: string; source: string }[] = [
  {
    date: '8 sep',
    label: 'Meta lanza Muse',
    detail: 'En una semana es la app gratuita número 1 de la App Store en EE. UU.',
    href: 'https://www.geekwire.com/2026/amazon-blocks-metas-muse-ai-assistant-in-new-standoff-over-agentic-shopping/',
    source: 'GeekWire',
  },
  {
    date: '20 sep',
    label: 'Amazon bloquea a Muse',
    detail: 'Amazon alega que no se le avisó, que Muse no se identifica al navegar y que parece guardar credenciales.',
    href: 'https://www.geekwire.com/2026/amazon-blocks-metas-muse-ai-assistant-in-new-standoff-over-agentic-shopping/',
    source: 'GeekWire',
  },
  {
    date: 'oct',
    label: 'Walmart abre su Agent Gateway',
    detail: 'Una puerta de entrada pensada para que los agentes compren en Walmart.com.',
    href: 'https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/',
    source: 'TechCrunch',
  },
  {
    date: '4 nov',
    label: 'Cloudflare: categoría «agentes personales»',
    detail: 'Analítica por agente y políticas Allow, Block on pages with ads o Block.',
    href: 'https://blog.cloudflare.com/personal-agents-visibility-control/',
    source: 'Blog de Cloudflare',
  },
  {
    date: '5 nov',
    label: 'Coalición Trusted Agent Delegation',
    detail: 'Web Bot Auth como método preferido para que los agentes firmen sus peticiones.',
    href: 'https://blog.cloudflare.com/trusted-agent-delegation/',
    source: 'Blog de Cloudflare',
  },
  {
    date: '23 nov',
    label: 'Muse llega al Reino Unido',
    detail: 'Con M&S, ASOS, Currys, Argos, JD Sports y Sainsbury’s, entre otros.',
    href: 'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/',
    source: 'Meta',
  },
  {
    date: '24 nov',
    label: 'Muse compra en Walmart',
    detail: 'Las ofertas del Black Friday, con perfil de agente, límite de gasto y aprobación de compras.',
    href: 'https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse',
    source: 'Walmart',
  },
  {
    date: '25 nov',
    label: 'Cloudflare Radar publica el panel BFCM',
    detail: 'Primera medición pública de agentes personales navegando y comprando.',
    href: 'https://radar.cloudflare.com/bfcm/2026',
    source: 'Cloudflare Radar',
  },
  {
    date: '27 nov',
    label: 'Black Friday',
    detail: 'Gasto online en EE. UU.: 13.100 M$ (+11,1 %), por encima de la previsión de 12.900 M$. Es el día con más peticiones de agentes a carrito, pago y compra en Radar.',
    href: 'https://business.adobe.com/resources/holiday-shopping-report.html',
    source: 'Adobe',
  },
  {
    date: '30 nov',
    label: 'Cyber Monday',
    detail: 'Día récord de tráfico de agentes en Radar: 3,36 veces la media de octubre. Pero sus peticiones de compra caen un 32 % frente al Black Friday.',
    href: 'https://radar.cloudflare.com/bfcm/2026',
    source: 'Cloudflare Radar',
  },
];

/**
 * Daily series, 8–30 Nov 2026, all personal agents (Radar data.json, timeline_daily).
 * Both are "times the early-October average day of all personal-agent requests":
 * `requests` = all activity; `shopping` = requests to cart, payment and purchase pages.
 */
export const daily: { day: number; requests: number; shopping: number }[] = [
  { day: 8, requests: 1.577, shopping: 0.00597 },
  { day: 9, requests: 1.799, shopping: 0.006223 },
  { day: 10, requests: 1.914, shopping: 0.005452 },
  { day: 11, requests: 2.113, shopping: 0.005742 },
  { day: 12, requests: 1.86, shopping: 0.005298 },
  { day: 13, requests: 2.086, shopping: 0.009504 },
  { day: 14, requests: 2.315, shopping: 0.01008 },
  { day: 15, requests: 2.42, shopping: 0.008154 },
  { day: 16, requests: 2.565, shopping: 0.009128 },
  { day: 17, requests: 2.586, shopping: 0.009196 },
  { day: 18, requests: 2.676, shopping: 0.009948 },
  { day: 19, requests: 2.667, shopping: 0.01213 },
  { day: 20, requests: 2.717, shopping: 0.0107 },
  { day: 21, requests: 2.547, shopping: 0.009967 },
  { day: 22, requests: 2.545, shopping: 0.012 },
  { day: 23, requests: 2.941, shopping: 0.01311 },
  { day: 24, requests: 2.969, shopping: 0.01423 },
  { day: 25, requests: 2.981, shopping: 0.01053 },
  { day: 26, requests: 2.947, shopping: 0.01319 },
  { day: 27, requests: 3.197, shopping: 0.01431 },
  { day: 28, requests: 2.955, shopping: 0.01013 },
  { day: 29, requests: 2.936, shopping: 0.009813 },
  { day: 30, requests: 3.364, shopping: 0.009683 },
];
