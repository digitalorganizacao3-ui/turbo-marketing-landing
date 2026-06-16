// Conteúdo e configuração do teste A/B do funil de diagnóstico (/diagnostico).
//
// IMPORTANTE: os `id` das perguntas e as `options` são IDÊNTICOS entre as
// variantes A e B — apenas o enunciado (frame) muda. Isso mantém os dados de
// segmentação comparáveis entre os dois braços do teste.
//
// Variante A — frame de DOR/PERDA (aversão à perda, ferida da decepção).
// Variante B — frame de CONTROLE/PREVISIBILIDADE (ganho, método, futuro).

export type VariantId = "A" | "B"

export type QuizQuestion = {
  id: string
  title: string
  options: string[]
}

export type ResultParagraph = {
  text: string
  strong?: boolean
}

export type Variant = {
  id: VariantId
  intro: {
    badge: string
    headlinePre: string
    headlineHighlight: string
    headlinePost: string
    sub: string
    cta: string
  }
  questions: QuizQuestion[]
  analyzingSteps: string[]
  result: {
    profile: string
    body: ResultParagraph[]
    ctaHeading: string
    ctaSub: string
    ctaButton: string
  }
}

// Opções compartilhadas pelas duas variantes (mesma ordem, mesmos valores).
const OPTIONS = {
  origem: ["Indicações", "Redes sociais", "Google", "Tráfego pago", "Mistura de várias fontes"],
  impacto: ["Nenhum", "Pequeno", "Moderado", "Grande", "Muito grande"],
  agencias: ["Nenhum", "1", "2", "3", "Mais de 3"],
  experiencia: [
    "Nunca investi",
    "Investi pouco",
    "Tive algum resultado",
    "Investi e não obtive retorno",
    "Gastei muito e me decepcionei",
  ],
  incomodo: [
    "Poucos contatos",
    "Contatos desqualificados",
    "Falta de previsibilidade",
    "Dependência de indicação",
    "Crescimento abaixo do potencial",
  ],
  prioridade: [
    "Atrair mais clientes",
    "Ter agenda previsível",
    "Escalar faturamento",
    "Construir autoridade",
    "Reduzir dependência de terceiros",
  ],
  objetivo: [
    "Manter como está",
    "Crescer até 20%",
    "Crescer entre 20% e 50%",
    "Dobrar resultados",
    "Crescer agressivamente",
  ],
}

const ANALYZING_STEPS = [
  "Mapeando nível de dependência de indicação...",
  "Calculando potencial de crescimento...",
  "Identificando gargalos ocultos...",
  "Gerando diagnóstico...",
]

const VARIANT_A: Variant = {
  id: "A",
  intro: {
    badge: "Diagnóstico gratuito • 2 minutos",
    headlinePre: "Advogado previdenciarista: ",
    headlineHighlight: "descubra o que está impedindo",
    headlinePost: " seu escritório de atrair mais clientes",
    sub: "Responda 7 perguntas rápidas e receba uma análise do seu potencial de crescimento.",
    cta: "Começar diagnóstico",
  },
  questions: [
    { id: "origem_clientes", title: "Atualmente, como chegam a maioria dos seus clientes?", options: OPTIONS.origem },
    {
      id: "impacto_indicacao",
      title: "Se as indicações diminuírem nos próximos 90 dias, seu escritório sentiria impacto?",
      options: OPTIONS.impacto,
    },
    {
      id: "agencias_contratadas",
      title: "Quantas agências ou profissionais de marketing você já contratou?",
      options: OPTIONS.agencias,
    },
    {
      id: "experiencia_marketing",
      title: "Qual frase mais representa sua experiência com marketing?",
      options: OPTIONS.experiencia,
    },
    { id: "maior_incomodo", title: "O que mais incomoda hoje?", options: OPTIONS.incomodo },
    {
      id: "problema_prioritario",
      title: "Se pudesse resolver apenas um problema nos próximos 6 meses, qual seria?",
      options: OPTIONS.prioridade,
    },
    {
      id: "objetivo_crescimento",
      title: "Qual é seu objetivo de crescimento para os próximos 12 meses?",
      options: OPTIONS.objetivo,
    },
  ],
  analyzingSteps: ANALYZING_STEPS,
  result: {
    profile: "Escritório em crescimento bloqueado",
    body: [
      { text: "Você possui demanda. Possui capacidade técnica. Possui autoridade." },
      {
        text: "Mas existe um gargalo: seu crescimento depende mais de fatores externos do que deveria. Isso significa que o escritório pode estar deixando oportunidades valiosas escaparem sem perceber.",
      },
      {
        text: "O dado mais preocupante: quanto maior a dependência de indicação, menor o controle sobre o crescimento futuro.",
        strong: true,
      },
      {
        text: "E quando experiências negativas com marketing criam bloqueios decisórios, o custo se torna invisível. Clientes deixam de chegar. O mercado avança. O escritório permanece no mesmo lugar.",
      },
    ],
    ctaHeading: "Receba sua análise personalizada",
    ctaSub: "A maioria dos advogados fecha esta página e continua exatamente como está. A pergunta é: quanto tempo mais você pretende permitir que erros antigos determinem seu crescimento?",
    ctaButton: "Quero minha análise no WhatsApp",
  },
}

const VARIANT_B: Variant = {
  id: "B",
  intro: {
    badge: "Análise de previsibilidade • 2 minutos",
    headlinePre: "Quanto seu escritório previdenciário pode crescer com ",
    headlineHighlight: "um sistema previsível de clientes",
    headlinePost: "?",
    sub: "7 perguntas rápidas revelam o seu nível de previsibilidade e onde está o seu maior potencial de crescimento.",
    cta: "Ver meu potencial",
  },
  questions: [
    { id: "origem_clientes", title: "De onde vêm hoje a maioria dos seus clientes?", options: OPTIONS.origem },
    {
      id: "impacto_indicacao",
      title: "Se as indicações parassem amanhã, qual seria o impacto no seu faturamento?",
      options: OPTIONS.impacto,
    },
    {
      id: "agencias_contratadas",
      title: "Quantas vezes você já tentou resolver isso com agências ou profissionais de marketing?",
      options: OPTIONS.agencias,
    },
    {
      id: "experiencia_marketing",
      title: "Como você descreveria o retorno das suas experiências com marketing até hoje?",
      options: OPTIONS.experiencia,
    },
    { id: "maior_incomodo", title: "Qual desses pontos mais limita seu crescimento hoje?", options: OPTIONS.incomodo },
    {
      id: "problema_prioritario",
      title: "Se você pudesse destravar apenas uma coisa nos próximos 6 meses, qual seria?",
      options: OPTIONS.prioridade,
    },
    {
      id: "objetivo_crescimento",
      title: "Até onde você quer levar o escritório nos próximos 12 meses?",
      options: OPTIONS.objetivo,
    },
  ],
  analyzingSteps: ANALYZING_STEPS,
  result: {
    profile: "Escritório com potencial travado pela imprevisibilidade",
    body: [
      { text: "Você tem demanda, autoridade e capacidade técnica — a base do crescimento já existe." },
      {
        text: "O que falta não é competência: é previsibilidade. Hoje seu crescimento depende mais do acaso (quem indica, quando indica) do que de um sistema que você controla.",
      },
      {
        text: "A boa notícia: previsibilidade é construída com método — posicionamento, captação e conversão funcionando juntos.",
        strong: true,
      },
      {
        text: "Quanto antes o escritório passa a controlar a entrada de clientes, mais cedo o crescimento deixa de ser torcida e vira plano. O potencial está aqui — falta o sistema que o destrava.",
      },
    ],
    ctaHeading: "Receba seu plano de previsibilidade",
    ctaSub: "Em poucos minutos no WhatsApp você entende onde está o seu maior potencial e quais alavancas tornam o crescimento previsível.",
    ctaButton: "Quero meu plano no WhatsApp",
  },
}

export const VARIANTS: Record<VariantId, Variant> = { A: VARIANT_A, B: VARIANT_B }

// Atribui a variante: respeita ?v=A|B (QA), senão persiste 50/50 no localStorage.
export function assignVariant(): VariantId {
  if (typeof window === "undefined") return "A"
  try {
    const forced = new URLSearchParams(window.location.search).get("v")?.toUpperCase()
    if (forced === "A" || forced === "B") {
      window.localStorage.setItem("diag_variant", forced)
      return forced
    }
    const stored = window.localStorage.getItem("diag_variant")
    if (stored === "A" || stored === "B") return stored
    const picked: VariantId = Math.random() < 0.5 ? "A" : "B"
    window.localStorage.setItem("diag_variant", picked)
    return picked
  } catch {
    return Math.random() < 0.5 ? "A" : "B"
  }
}
