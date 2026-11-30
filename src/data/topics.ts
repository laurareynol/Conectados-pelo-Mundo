import type { Localized, PostCategory } from "./types";

/**
 * Tópicos da Comunidade. Cada um corresponde a uma categoria de publicação e tem
 * página própria em /comunidade/[slug]. As capas são GIFs do GIPHY ou do Tenor, carregados
 * do CDN de cada um; para quem desativa animações, usamos o quadro parado.
 */
export interface Topic {
  slug: string;
  category: PostCategory;
  description: Localized;
  rules: Localized[];
  cover: { id: string; alt: string; page: string; position?: string; source?: "giphy" | "tenor"; slug?: string;
    /** "contain" mostra o GIF inteiro, com fundo desfocado (útil para GIF em pé). */
    fullFit?: "contain"; fullPosition?: string };
}

export const giphy = {
  /** Animação completa (capa grande). */
  full: (id: string) => `https://media.giphy.com/media/${id}/giphy.webp`,
  /** Animação leve, 200 px de largura (miniaturas). */
  small: (id: string) => `https://media.giphy.com/media/${id}/200w.webp`,
  /** Quadro parado, para prefers-reduced-motion. */
  still: (id: string) => `https://media.giphy.com/media/${id}/giphy_s.gif`,
};

/** Tenor: o id é o prefixo do arquivo e o sufixo escolhe o formato. */
export const tenor = {
  /** GIF 320 px (capa grande). */
  full: (id: string, slug: string) => `https://media.tenor.com/${id}AAAAC/${slug}.gif`,
  /** WebP leve, 200 px (miniaturas). */
  small: (id: string, slug: string) => `https://media.tenor.com/${id}AAAA1/${slug}.webp`,
  /** Quadro parado, para prefers-reduced-motion. */
  still: (id: string, slug: string) => `https://media.tenor.com/${id}AAAAe/${slug}.png`,
};

export const topics: Topic[] = [
  {
    slug: "primeira-viagem",
    category: "planning",
    description: {
      pt: "Para quem ainda não saiu: orçamento do primeiro mês, roteiro de teste no Brasil e o que levar.",
      en: "For people who haven't left yet: first-month budget, a test trip in Brazil and what to pack.",
      es: "Para quien todavía no salió: presupuesto del primer mes, viaje de prueba en Brasil y qué llevar.",
    },
    rules: [
      { pt: "Conte seu ponto de partida: cidade, trabalho e prazo.", en: "Share where you're starting from: city, job and timeline.", es: "Cuenta tu punto de partida: ciudad, trabajo y plazo." },
      { pt: "Não existe pergunta básica demais aqui.", en: "No question is too basic here.", es: "Aquí ninguna pregunta es demasiado básica." },
    ],
    cover: { source: "tenor", id: "0qHvoIJTnck", slug: "cat-flying", position: "center 35%", alt: "Gato de óculos escuros voando entre as nuvens", page: "https://tenor.com/view/cat-flying-clouds-cool-shades-on-gif-16517567" },
  },
  {
    slug: "trabalho",
    category: "work",
    description: {
      pt: "Fuso horário, reuniões, contratos e como conversar com a empresa sobre trabalhar viajando.",
      en: "Time zones, meetings, contracts and how to talk to your employer about working while traveling.",
      es: "Husos horarios, reuniones, contratos y cómo hablar con la empresa sobre trabajar viajando.",
    },
    rules: [
      { pt: "Vagas só com link da empresa. Nada de indicação paga.", en: "Job posts only with the company's link. No paid referrals.", es: "Vacantes solo con el enlace de la empresa. Nada de referidos pagados." },
      { pt: "Dúvida jurídica: diga se é CLT, PJ ou outro vínculo.", en: "Legal questions: say if you're employed, contractor or other.", es: "Dudas legales: di si eres empleado, contratista u otro." },
    ],
    cover: { source: "tenor", id: "Ax7JUhhhMt4", slug: "angry-typing-kitty", position: "center 55%", alt: "Gato preto digitando rápido e bravo no notebook, na mesa da cozinha", page: "https://tenor.com/view/angry-typing-kitty-gif-224838385848627934" },
  },
  {
    slug: "moradia",
    category: "housing",
    description: {
      pt: "Coliving, aluguel por temporada, troca de trabalho por hospedagem e como avaliar anúncios.",
      en: "Coliving, monthly rentals, work exchange and how to check listings.",
      es: "Coliving, alquiler por temporada, intercambio de trabajo por alojamiento y cómo evaluar anuncios.",
    },
    rules: [
      { pt: "Indique o bairro e quanto pagou por mês.", en: "Mention the neighborhood and what you paid per month.", es: "Indica el barrio y cuánto pagaste por mes." },
      { pt: "Não compartilhe endereço exato nem contato de anfitrião.", en: "Don't share exact addresses or host contacts.", es: "No compartas direcciones exactas ni contactos de anfitriones." },
    ],
    cover: { id: "8JK7eFNZUqiu3Ki0KL", alt: "Grupo de gatos de óculos escuros dançando juntos", page: "https://giphy.com/gifs/dance-dancing-igkaipulla-8JK7eFNZUqiu3Ki0KL" },
  },
  {
    slug: "destinos",
    category: "destinations",
    description: {
      pt: "Relatos de cidade: internet, custo, coworkings e como foi a rotina por lá.",
      en: "City reports: internet, cost, coworkings and what daily life was like.",
      es: "Relatos de ciudades: internet, costo, coworkings y cómo fue la rutina allí.",
    },
    rules: [
      { pt: "Diga quando esteve lá. Preço muda rápido.", en: "Say when you were there. Prices change fast.", es: "Di cuándo estuviste. Los precios cambian rápido." },
      { pt: "Marque o destino na publicação para aparecer na página dele.", en: "Tag the destination so it shows on its page.", es: "Marca el destino para que aparezca en su página." },
    ],
    cover: { id: "lVCe4OgJuLzr4VWc4U", alt: "Gato dirigindo um carro pela cidade", page: "https://giphy.com/gifs/travel-cat-exshohruh-traffic-lVCe4OgJuLzr4VWc4U" },
  },
  {
    slug: "documentos",
    category: "documents",
    description: {
      pt: "Visto, passaporte, seguro saúde e a pasta de documentos digitais que todo mundo deveria ter.",
      en: "Visas, passports, health insurance and the digital document folder everyone should have.",
      es: "Visas, pasaporte, seguro de salud y la carpeta de documentos digitales que todos deberían tener.",
    },
    rules: [
      { pt: "Regras mudam por nacionalidade. Diga qual passaporte você usa.", en: "Rules depend on nationality. Say which passport you hold.", es: "Las reglas cambian según la nacionalidad. Di qué pasaporte usas." },
      { pt: "Cite a fonte oficial sempre que puder.", en: "Cite the official source whenever you can.", es: "Cita la fuente oficial siempre que puedas." },
    ],
    cover: { source: "tenor", id: "415n58OZ9CY", slug: "cat-reads-reading", position: "center 35%", alt: "Gato preto e branco lendo com atenção um documento na tela do computador", page: "https://tenor.com/view/cat-reads-reading-cat-reading-cat-cats-gif-17859557" },
  },
  {
    slug: "dinheiro",
    category: "money",
    description: {
      pt: "Reserva, câmbio, cartão no exterior, impostos e planilhas de orçamento que funcionam.",
      en: "Savings, currency exchange, cards abroad, taxes and budget sheets that work.",
      es: "Reserva, cambio, tarjetas en el exterior, impuestos y planillas de presupuesto que funcionan.",
    },
    rules: [
      { pt: "Nada de indicação de investimento ou link de afiliado.", en: "No investment tips or affiliate links.", es: "Nada de recomendaciones de inversión ni enlaces de afiliado." },
      { pt: "Valores com moeda e mês de referência.", en: "Amounts with currency and reference month.", es: "Valores con moneda y mes de referencia." },
    ],
    cover: { source: "tenor", id: "WLrC9Vcfwpg", slug: "cat-orange-cat", fullFit: "contain", fullPosition: "80% center", alt: "Gato laranja sentado contando um maço de notas de dinheiro", page: "https://tenor.com/view/cat-orange-cat-money-counting-money-dollar-cat-gif-6393636979990315672" },
  },
  {
    slug: "seguranca",
    category: "safety",
    description: {
      pt: "Golpes de vaga e de aluguel, viajar sozinha, rede de apoio e o que fazer numa emergência.",
      en: "Job and rental scams, traveling alone, support networks and what to do in an emergency.",
      es: "Estafas de empleo y alquiler, viajar sola, red de apoyo y qué hacer en una emergencia.",
    },
    rules: [
      { pt: "Viu um golpe? Denuncie na página Segurança.", en: "Spotted a scam? Report it on the Safety page.", es: "¿Viste una estafa? Denúnciala en la página Seguridad." },
      { pt: "Não exponha dados de outras pessoas.", en: "Don't expose other people's data.", es: "No expongas datos de otras personas." },
    ],
    cover: { id: "H3nWjkkrtE9ML7d08m", alt: "Gato com luvas de boxe em posição de guarda", page: "https://giphy.com/gifs/boxer-igkaipulla-cat-H3nWjkkrtE9ML7d08m" },
  },
  {
    slug: "bem-estar",
    category: "wellbeing",
    description: {
      pt: "Solidão, rotina, saúde e como não trabalhar mais do que em casa.",
      en: "Loneliness, routine, health and how not to work more than you did at home.",
      es: "Soledad, rutina, salud y cómo no trabajar más que en casa.",
    },
    rules: [
      { pt: "Aqui vale desabafo. Responda com cuidado.", en: "Venting is welcome here. Reply with care.", es: "Aquí vale desahogarse. Responde con cuidado." },
      { pt: "Em crise, procure ajuda profissional: CVV 188 no Brasil.", en: "In a crisis, seek professional help: CVV 188 in Brazil.", es: "En crisis, busca ayuda profesional: CVV 188 en Brasil." },
    ],
    cover: { id: "xUPGcyi4YxcZp8dWZq", alt: "Gato deitado num tapete de yoga esticando a pata", page: "https://giphy.com/gifs/xUPGcyi4YxcZp8dWZq" },
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
export const topicForCategory = (category: PostCategory) => topics.find((t) => t.category === category);
