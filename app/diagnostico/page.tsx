"use client"

import { useEffect, useMemo, useState } from "react"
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
import { trackEvent } from "@/lib/analytics"
import { assignVariant, VARIANTS, type Variant, type QuizQuestion } from "@/lib/diagnostico-variants"

// WhatsApp do escritório (mesmo número usado na landing principal)
const WHATSAPP_NUMBER = "553131814712"

// Mensagem-base que o lead leva ao WhatsApp ao final do diagnóstico
const WHATSAPP_BASE_MESSAGE =
  "Olá. Acabei de concluir o diagnóstico do meu escritório previdenciário. " +
  "Gostaria de receber minha análise personalizada e entender quais gargalos estão limitando meu crescimento atualmente."

type Stage = "intro" | "quiz" | "analyzing" | "result"

export default function DiagnosticoPage() {
  const [variant, setVariant] = useState<Variant | null>(null)
  const [stage, setStage] = useState<Stage>("intro")
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  // Atribui a variante A/B no cliente (evita mismatch de hidratação).
  useEffect(() => {
    const id = assignVariant()
    setVariant(VARIANTS[id])
    trackEvent("diagnostico_view", { variant: id })
  }, [])

  const questions = variant?.questions ?? []

  function start() {
    if (!variant) return
    trackEvent("diagnostico_start", { variant: variant.id })
    setStage("quiz")
  }

  function selectOption(option: string) {
    if (!variant) return
    const q = questions[current]
    setAnswers((prev) => ({ ...prev, [q.id]: option }))
    trackEvent("diagnostico_resposta", {
      variant: variant.id,
      pergunta: q.id,
      indice: current + 1,
      opcao: option,
    })

    if (current < questions.length - 1) {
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
  const whatsappHref = useMemo(() => {
    const resumo = questions
      .map((q) => (answers[q.id] ? `• ${q.title} ${answers[q.id]}` : null))
      .filter(Boolean)
      .join("\n")
    const variantTag = variant ? `\n\n(ref: ${variant.id})` : ""
    const full = resumo
      ? `${WHATSAPP_BASE_MESSAGE}\n\nMinhas respostas:\n${resumo}${variantTag}`
      : `${WHATSAPP_BASE_MESSAGE}${variantTag}`
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(full)}`
  }, [answers, questions, variant])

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
          {!variant ? (
            <div className="flex justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#0EA5E9]" />
            </div>
          ) : (
            <>
              {stage === "intro" && <Intro variant={variant} onStart={start} />}
              {stage === "quiz" && (
                <Quiz
                  question={questions[current]}
                  index={current}
                  total={questions.length}
                  selected={answers[questions[current].id]}
                  onSelect={selectOption}
                  onBack={goBack}
                />
              )}
              {stage === "analyzing" && (
                <Analyzing steps={variant.analyzingSteps} onDone={() => setStage("result")} />
              )}
              {stage === "result" && (
                <Result variant={variant} whatsappHref={whatsappHref} />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  )
}

function Intro({ variant, onStart }: { variant: Variant; onStart: () => void }) {
  const { intro } = variant
  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
        <Sparkles className="h-4 w-4 text-[#A3E635]" /> {intro.badge}
      </span>
      <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        {intro.headlinePre}
        <span className="text-[#A3E635]">{intro.headlineHighlight}</span>
        {intro.headlinePost}
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-white/80">{intro.sub}</p>
      <button
        onClick={onStart}
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-3 text-base font-semibold text-[#0B1220] shadow transition hover:opacity-90"
      >
        {intro.cta} <ArrowRight className="h-5 w-5" />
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
  question: QuizQuestion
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

function Analyzing({ steps, onDone }: { steps: string[]; onDone: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= steps.length) {
      const t = setTimeout(onDone, 600)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStep((s) => s + 1), 700)
    return () => clearTimeout(t)
  }, [step, steps.length, onDone])

  return (
    <div className="text-center">
      <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#0EA5E9]" />
      <h2 className="mt-6 text-2xl font-bold tracking-tight">Analisando respostas...</h2>
      <div className="mx-auto mt-6 max-w-sm space-y-3 text-left">
        {steps.map((label, i) => (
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

function Result({ variant, whatsappHref }: { variant: Variant; whatsappHref: string }) {
  const { result } = variant

  useEffect(() => {
    trackEvent("diagnostico_concluido", { variant: variant.id })
    // Dispara o evento de conversão do Google Ads ao concluir o diagnóstico
    if (typeof window !== "undefined" && typeof (window as unknown as { gtag?: unknown }).gtag === "function") {
      ;(window as unknown as { gtag: (...a: unknown[]) => void }).gtag("event", "conversion", {
        send_to: "AW-17673336111/gJDFCOyyzbUkEK_qputB",
        value: 1.0,
        currency: "BRL",
      })
    }
  }, [variant.id])

  return (
    <div>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3 py-1 text-xs font-semibold text-[#A3E635]">
        <CheckCircle2 className="h-4 w-4" /> Diagnóstico concluído
      </span>

      <h1 className="mt-5 text-sm font-semibold uppercase tracking-widest text-white/60">Seu resultado</h1>
      <div className="mt-2 flex items-start gap-3">
        <ShieldAlert className="mt-1 h-7 w-7 shrink-0 text-[#0EA5E9]" />
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          Perfil: {result.profile}
        </h2>
      </div>

      <div className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-white/85">
        {result.body.map((p, i) => (
          <p key={i} className={p.strong ? "font-semibold text-white" : undefined}>
            {p.text}
          </p>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-6">
        <h3 className="text-lg font-bold">{result.ctaHeading}</h3>
        <p className="mt-2 text-white/80">{result.ctaSub}</p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("diagnostico_whatsapp_click", { variant: variant.id })}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-4 text-base font-semibold text-[#0B1220] shadow transition hover:opacity-90"
        >
          {result.ctaButton} <MessageCircle className="h-5 w-5" />
        </a>
        <p className="mt-3 text-center text-xs text-white/50">
          Conversa direta com um especialista — sem compromisso.
        </p>
      </div>
    </div>
  )
}
