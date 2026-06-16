"use client"

import { useEffect, useState } from "react"
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  Clock,
  Sparkles,
} from "lucide-react"

// WhatsApp do escritório (mesmo número usado na landing principal)
const WHATSAPP_NUMBER = "553131814712"

// Mensagem-base que o lead leva ao WhatsApp ao final do diagnóstico
const WHATSAPP_BASE_MESSAGE =
  "Olá. Acabei de concluir o diagnóstico do meu escritório previdenciário. " +
  "Gostaria de receber minha análise personalizada e entender quais gargalos estão limitando meu crescimento atualmente."

type Question = {
  id: string
  title: string
  options: string[]
}

const QUESTIONS: Question[] = [
  {
    id: "origem_clientes",
    title: "Atualmente, como chegam a maioria dos seus clientes?",
    options: ["Indicações", "Redes sociais", "Google", "Tráfego pago", "Mistura de várias fontes"],
  },
  {
    id: "impacto_indicacao",
    title: "Se as indicações diminuírem nos próximos 90 dias, seu escritório sentiria impacto?",
    options: ["Nenhum", "Pequeno", "Moderado", "Grande", "Muito grande"],
  },
  {
    id: "agencias_contratadas",
    title: "Quantas agências ou profissionais de marketing você já contratou?",
    options: ["Nenhum", "1", "2", "3", "Mais de 3"],
  },
  {
    id: "experiencia_marketing",
    title: "Qual frase mais representa sua experiência com marketing?",
    options: [
      "Nunca investi",
      "Investi pouco",
      "Tive algum resultado",
      "Investi e não obtive retorno",
      "Gastei muito e me decepcionei",
    ],
  },
  {
    id: "maior_incomodo",
    title: "O que mais incomoda hoje?",
    options: [
      "Poucos contatos",
      "Contatos desqualificados",
      "Falta de previsibilidade",
      "Dependência de indicação",
      "Crescimento abaixo do potencial",
    ],
  },
  {
    id: "problema_prioritario",
    title: "Se pudesse resolver apenas um problema nos próximos 6 meses, qual seria?",
    options: [
      "Atrair mais clientes",
      "Ter agenda previsível",
      "Escalar faturamento",
      "Construir autoridade",
      "Reduzir dependência de terceiros",
    ],
  },
  {
    id: "objetivo_crescimento",
    title: "Qual é seu objetivo de crescimento para os próximos 12 meses?",
    options: [
      "Manter como está",
      "Crescer até 20%",
      "Crescer entre 20% e 50%",
      "Dobrar resultados",
      "Crescer agressivamente",
    ],
  },
]

const ANALYZING_STEPS = [
  "Mapeando nível de dependência de indicação...",
  "Calculando potencial de crescimento...",
  "Identificando gargalos ocultos...",
  "Gerando diagnóstico...",
]

type Stage = "intro" | "quiz" | "analyzing" | "result"

export default function DiagnosticoPage() {
  const [stage, setStage] = useState<Stage>("intro")
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  function selectOption(option: string) {
    const q = QUESTIONS[current]
    const next = { ...answers, [q.id]: option }
    setAnswers(next)

    if (current < QUESTIONS.length - 1) {
      // pequena pausa para o usuário ver a seleção antes de avançar
      setTimeout(() => setCurrent((c) => c + 1), 180)
    } else {
      setTimeout(() => setStage("analyzing"), 180)
    }
  }

  function goBack() {
    if (current > 0) setCurrent((c) => c - 1)
    else setStage("intro")
  }

  // monta a mensagem do WhatsApp com o resumo das respostas
  const whatsappHref = (() => {
    const resumo = QUESTIONS.map((q) => {
      const a = answers[q.id]
      return a ? `• ${q.title} ${a}` : null
    })
      .filter(Boolean)
      .join("\n")
    const full = resumo ? `${WHATSAPP_BASE_MESSAGE}\n\nMinhas respostas:\n${resumo}` : WHATSAPP_BASE_MESSAGE
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(full)}`
  })()

  return (
    <main className="min-h-screen bg-[#0B1220] text-white">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-8 sm:px-6">
        {/* Marca */}
        <div className="flex items-center gap-3">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0EA5E9] font-bold text-[#0B1220]">
            TM
          </div>
          <span className="font-semibold tracking-tight">Turbo Marketing</span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-10">
          {stage === "intro" && <Intro onStart={() => setStage("quiz")} />}
          {stage === "quiz" && (
            <Quiz
              question={QUESTIONS[current]}
              index={current}
              total={QUESTIONS.length}
              selected={answers[QUESTIONS[current].id]}
              onSelect={selectOption}
              onBack={goBack}
            />
          )}
          {stage === "analyzing" && <Analyzing onDone={() => setStage("result")} />}
          {stage === "result" && <Result whatsappHref={whatsappHref} />}
        </div>
      </div>
    </main>
  )
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
        <Sparkles className="h-4 w-4 text-[#A3E635]" /> Diagnóstico gratuito • 2 minutos
      </span>
      <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        Advogado previdenciarista: <span className="text-[#A3E635]">descubra o que está impedindo</span> seu escritório
        de atrair mais clientes
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-white/80">
        Responda 7 perguntas rápidas e receba uma análise do seu potencial de crescimento.
      </p>
      <button
        onClick={onStart}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-3 text-base font-semibold text-[#0B1220] shadow transition hover:opacity-90"
      >
        Começar diagnóstico <ArrowRight className="h-5 w-5" />
      </button>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-white/50">
        <Clock className="h-4 w-4" /> Leva cerca de 2 minutos
      </p>
    </div>
  )
}

function Quiz({
  question,
  index,
  total,
  selected,
  onSelect,
  onBack,
}: {
  question: Question
  index: number
  total: number
  selected?: string
  onSelect: (option: string) => void
  onBack: () => void
}) {
  const progress = Math.round(((index + 1) / total) * 100)

  return (
    <div>
      {/* Barra de progresso */}
      <div className="mb-2 flex items-center justify-between text-xs text-white/60">
        <button onClick={onBack} className="inline-flex items-center gap-1 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </button>
        <span>
          Pergunta {index + 1} de {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-[#A3E635] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="mt-8 text-2xl font-bold tracking-tight">{question.title}</h2>

      <div className="mt-6 grid gap-3">
        {question.options.map((option) => {
          const isSelected = selected === option
          return (
            <button
              key={option}
              onClick={() => onSelect(option)}
              className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left font-medium transition ${
                isSelected
                  ? "border-[#A3E635] bg-[#A3E635]/10 text-white"
                  : "border-white/10 bg-white/5 text-white/90 hover:border-white/30 hover:bg-white/10"
              }`}
            >
              <span>{option}</span>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  isSelected ? "border-[#A3E635] bg-[#A3E635] text-[#0B1220]" : "border-white/30"
                }`}
              >
                {isSelected && <CheckCircle2 className="h-4 w-4" />}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Analyzing({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= ANALYZING_STEPS.length) {
      const t = setTimeout(onDone, 600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStep((s) => s + 1), 700)
    return () => clearTimeout(t)
  }, [step, onDone])

  return (
    <div className="text-center">
      <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#0EA5E9]" />
      <h2 className="mt-6 text-2xl font-bold tracking-tight">Analisando respostas...</h2>
      <div className="mx-auto mt-6 max-w-sm space-y-3 text-left">
        {ANALYZING_STEPS.map((label, i) => (
          <div
            key={label}
            className={`flex items-center gap-3 text-sm transition ${
              i < step ? "text-white" : i === step ? "text-white/70" : "text-white/30"
            }`}
          >
            {i < step ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A3E635]" />
            ) : i === step ? (
              <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#0EA5E9]" />
            ) : (
              <span className="h-5 w-5 shrink-0 rounded-full border border-white/20" />
            )}
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

function Result({ whatsappHref }: { whatsappHref: string }) {
  useEffect(() => {
    // Dispara o evento de conversão do Google Ads ao concluir o diagnóstico
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      ;(window as any).gtag("event", "conversion", {
        send_to: "AW-17673336111/gJDFCOyyzbUkEK_qputB",
        value: 1.0,
        currency: "BRL",
      })
    }
  }, [])

  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3 py-1 text-xs font-semibold text-[#A3E635]">
        <CheckCircle2 className="h-4 w-4" /> Diagnóstico concluído
      </span>

      <h1 className="mt-5 text-sm font-semibold uppercase tracking-widest text-white/60">Seu resultado</h1>
      <div className="mt-2 flex items-start gap-3">
        <ShieldAlert className="mt-1 h-7 w-7 shrink-0 text-[#0EA5E9]" />
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Perfil: Escritório em crescimento bloqueado
        </h2>
      </div>

      <div className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-white/85">
        <p>Você possui demanda. Possui capacidade técnica. Possui autoridade.</p>
        <p>
          Mas existe um gargalo: seu crescimento depende mais de fatores externos do que deveria. Isso significa que o
          escritório pode estar deixando oportunidades valiosas escaparem sem perceber.
        </p>
        <p className="font-semibold text-white">
          O dado mais preocupante: quanto maior a dependência de indicação, menor o controle sobre o crescimento futuro.
        </p>
        <p>
          E quando experiências negativas com marketing criam bloqueios decisórios, o custo se torna invisível. Clientes
          deixam de chegar. O mercado avança. O escritório permanece no mesmo lugar.
        </p>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-6">
        <h3 className="text-lg font-bold">Receba sua análise personalizada</h3>
        <p className="mt-2 text-white/80">
          A maioria dos advogados fecha esta página e continua exatamente como está. A pergunta é: quanto tempo mais você
          pretende permitir que erros antigos determinem seu crescimento?
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-4 text-base font-semibold text-[#0B1220] shadow transition hover:opacity-90"
        >
          Quero minha análise no WhatsApp <MessageCircle className="h-5 w-5" />
        </a>
        <p className="mt-3 text-center text-xs text-white/50">
          Conversa direta com um especialista — sem compromisso.
        </p>
      </div>
    </div>
  )
}
