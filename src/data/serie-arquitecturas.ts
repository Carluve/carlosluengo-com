/**
 * Serie Arquitecturas: reference architectures on Cloudflare for startups, from a static
 * site to AI agents. Same rules as src/data/serie-cloudflare.ts: `slug: null` means "coming soon".
 * Content is generated from ~/cloudflare-startup-architectures (build/datos.py + build/blog.py).
 */

export const serieArquitecturas = {
  id: 'arquitecturas',
  name: 'Serie Arquitecturas',
  tag: 'serie-arquitecturas',
  path: '/serie-arquitecturas',
  total: 12,
  icon: 'tabler:topology-star-3',
  blocks: [
    { id: 'web', title: 'Presencia web y contenido', titleEn: 'Web presence and content' },
    { id: 'producto', title: 'Aplicación y producto', titleEn: 'Application and product' },
    { id: 'ia', title: 'Inteligencia artificial y seguridad', titleEn: 'AI and security' },
  ],
  partes: [
    { part: 1, title: 'Web estática o landing', block: 'web', slug: 'arquitectura-web-estatica' },
    { part: 2, title: 'Web con formularios y captación', block: 'web', slug: null },
    { part: 3, title: 'CMS nativo en Cloudflare (EmDash)', block: 'web', slug: null },
    { part: 4, title: 'WordPress con Cloudflare delante', block: 'web', slug: null },
    { part: 5, title: 'SaaS full-stack sin servidores', block: 'producto', slug: null },
    { part: 6, title: 'Backend de API para app móvil', block: 'producto', slug: null },
    { part: 7, title: 'SaaS multiinquilino con dominios de cliente', block: 'producto', slug: null },
    { part: 8, title: 'Colaboración en tiempo real', block: 'producto', slug: null },
    { part: 9, title: 'Plataforma de fotos y vídeo de usuarios', block: 'producto', slug: null },
    { part: 10, title: 'Asistente sobre tus documentos (RAG)', block: 'ia', slug: null },
    { part: 11, title: 'Agentes de IA con estado', block: 'ia', slug: null },
    { part: 12, title: 'La startup segura por dentro (Zero Trust)', block: 'ia', slug: null },
  ] as Array<{ part: number; title: string; block: string; slug: string | null }>,
  text: {
    es: {
      card: 'Arquitecturas de referencia en Cloudflare para startups, de la primera web a los agentes de IA: diagrama, flujo, piezas y por qué, coste a precio de lista y su equivalente en AWS y Azure.',
      intro:
        'Doce arquitecturas ordenadas como una escalera, de una web estática a los agentes de IA. Cada post con la misma estructura: qué resuelve, el diagrama, el flujo paso a paso, las piezas y por qué, cuánto cuesta a precio de lista en tres escalas, la equivalencia en AWS y Azure, alternativas y la documentación oficial.',
      meta: 'Las 12 arquitecturas de la Serie Arquitecturas: cómo montar en Cloudflare desde una web estática hasta agentes de IA, con diagramas y costes a precio de lista.',
    },
    en: {
      card: 'Reference architectures on Cloudflare for startups, from the first website to AI agents: diagram, flow, components and why, list-price cost and the AWS and Azure equivalents. In Spanish.',
      intro:
        'Twelve architectures ordered as a ladder, from a static site to AI agents. Every post has the same structure: what it solves, the diagram, the step-by-step flow, the components and why, list-price cost at three scales, the AWS and Azure equivalents, alternatives and the official docs. The posts are in Spanish.',
      meta: 'All 12 parts of the Serie Arquitecturas (in Spanish): how to build on Cloudflare from a static site to AI agents, with diagrams and list-price costs.',
    },
  },
};
