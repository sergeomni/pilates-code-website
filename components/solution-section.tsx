import { Compass, Layers, ShieldCheck } from "lucide-react"

export function SolutionSection() {
  const pillars = [
    {
      code: "К",
      icon: Compass,
      label: "Контроль и диагностика",
      title: "Индивидуальная биомеханика",
      description:
        "Начинаем не с шаблонных упражнений, а с анализа вашей осанки, подвижности суставов и паттернов движения. Программа собирается строго под особенности вашего тела.",
    },
    {
      code: "О",
      icon: Layers,
      label: "Оборудование",
      title: "Точность большого оборудования",
      description:
        "Реформеры и профессиональные тренажёры работают с сопротивлением пружин: они одновременно поддерживают тело в сложной амплитуде и глубоко включают мышцы-стабилизаторы.",
    },
    {
      code: "Д",
      icon: ShieldCheck,
      label: "Движение и дыхание",
      title: "Осознанный и устойчивый результат",
      description:
        "Синхронизация дыхания с каждым движением снимает лишнее напряжение с шеи и поясницы. Вы не просто «отрабатываете час», а переучиваете тело двигаться легко в обычной жизни.",
    },
  ]

  return (
    <section
      id="system"
      className="scroll-mt-24 relative overflow-hidden py-20 sm:py-28 bg-stone-950 text-stone-50 architectural-grid"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[540px] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-primary font-medium mb-3">
            Система «КОД»
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-white mb-5 leading-tight">
            Бюро архитектуры вашего тела
          </h2>
          <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed">
            Вместо хаотичных нагрузок — выверенная методика на стыке классического пилатеса и современной биомеханики.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.label}
                className="group flex flex-col p-7 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-serif font-medium text-secondary/70 group-hover:text-secondary transition-colors">
                    {pillar.code}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-primary font-medium mb-2">
                  {pillar.code} — {pillar.label}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-base text-stone-300/90 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="max-w-4xl mx-auto mt-12 sm:mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-base sm:text-lg text-stone-300 font-light">
            Камерный формат студии: максимум внимания тренера,{" "}
            <span className="font-normal text-white">
              без потоковых групп и случайных нагрузок
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  )
}