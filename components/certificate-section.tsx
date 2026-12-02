"use client";

import { useState } from "react";
import { Check, Gift, Mail, PackageCheck, Send, Sparkles } from "lucide-react";

const TELEGRAM_USERNAME = "pilatescode_spb";

type DeliveryFormat = "electronic" | "printed";

const PRESETS = [
  {
    id: "start-code",
    title: "Первый КОД — 3 персональные сессии",
    shortTitle: "Первый КОД (3 сессии)",
    price: "10 000 ₽",
    subtitle: "Диагностика осанки, постановка дыхания и вход в систему",
    tag: "Хит подарков",
  },
  {
    id: "mini-group",
    title: "Абонемент на 4 мини-группы",
    shortTitle: "4 тренировки в мини-группе",
    price: "8 000 ₽",
    subtitle: "Камерные занятия на реформерах в группе до 4 человек",
    tag: "Регулярная практика",
  },
  {
    id: "custom",
    title: "Свободный номинал",
    shortTitle: "Свободный номинал",
    price: "",
    subtitle: "Любая комфортная сумма на любые услуги студии",
    tag: "Универсально",
  },
] as const;

const QUICK_AMOUNTS = ["5 000", "10 000", "15 000", "25 000"];

export function CertificateSection() {
  const [format, setFormat] = useState<DeliveryFormat>("printed");
  const [selectedPreset, setSelectedPreset] = useState<string>("start-code");
  const [customAmount, setCustomAmount] = useState<string>("10 000");
  const [recipientName, setRecipientName] = useState<string>("");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "courier">("pickup");

  const activePreset = PRESETS.find((p) => p.id === selectedPreset) ?? PRESETS[0];

  const displayValue =
    selectedPreset === "custom"
      ? `${customAmount.trim() || "10 000"} ₽`
      : activePreset.price;

  const displayTitle =
    selectedPreset === "custom"
      ? "Подарочный сертификат на услуги студии"
      : activePreset.title;

  const buildTelegramUrl = () => {
    const formatLine =
      format === "electronic"
        ? "Электронный сертификат (на e-mail)"
        : `Печатный сертификат в фирменном конверте (${
            deliveryMethod === "pickup"
              ? "самовывоз из студии (ул. Кораблестроителей, 30)"
              : "доставка курьером по Санкт-Петербургу"
          })`;

    const optionLine =
      selectedPreset === "custom"
        ? `Свободный номинал: ${customAmount.trim() || "уточнить"} ₽`
        : `${activePreset.title} (${activePreset.price})`;

    const lines = [
      "Здравствуйте! Хочу оформить подарочный сертификат PILATES CODE 🤍",
      `• Формат: ${formatLine}`,
      `• Наполнение: ${optionLine}`,
      recipientName.trim() ? `• Для кого (имя на карте): ${recipientName.trim()}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    return `https://t.me/${TELEGRAM_USERNAME}?text=${text}`;
  };

  return (
    <section
      id="certificate"
      className="scroll-mt-24 py-20 md:py-28 bg-stone-50/80 border-y border-stone-200/70"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Шапка секции */}
        <div className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-900/5 border border-teal-800/15 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-teal-900 mb-4">
              <Gift className="h-3.5 w-3.5 text-teal-700" />
              Подарочный сертификат
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-medium tracking-tight text-stone-900 leading-[1.15]">
              Подарок ресурса и лёгкости в теле, который не останется на полке
            </h2>
          </div>
          <p className="text-stone-600 text-sm md:text-base max-w-sm leading-relaxed">
            Оформите электронную карту за минуту или закажите тактильный сертификат в фирменном конверте с доставкой по Санкт-Петербургу.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Левая колонка: конструктор */}
          <div className="lg:col-span-7 space-y-7 rounded-3xl border border-stone-200/80 bg-white p-6 md:p-9 shadow-sm">
            {/* 1. Формат */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
                01. Формат вручения
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormat("printed")}
                  className={`group relative flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    format === "printed"
                      ? "border-teal-700 bg-teal-50/40 shadow-sm"
                      : "border-stone-200 hover:border-stone-300 bg-white"
                  }`}
                >
                  <div
                    className={`rounded-xl p-2 transition-colors ${
                      format === "printed"
                        ? "bg-teal-700 text-white"
                        : "bg-stone-100 text-stone-600 group-hover:bg-stone-200/70"
                    }`}
                  >
                    <PackageCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-sm text-stone-900">В фирменном конверте</div>
                    <div className="text-xs text-stone-500 mt-1 leading-relaxed">
                      Самовывоз из студии или доставка по СПб
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormat("electronic")}
                  className={`group relative flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    format === "electronic"
                      ? "border-teal-700 bg-teal-50/40 shadow-sm"
                      : "border-stone-200 hover:border-stone-300 bg-white"
                  }`}
                >
                  <div
                    className={`rounded-xl p-2 transition-colors ${
                      format === "electronic"
                        ? "bg-teal-700 text-white"
                        : "bg-stone-100 text-stone-600 group-hover:bg-stone-200/70"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-sm text-stone-900">Электронный</div>
                    <div className="text-xs text-stone-500 mt-1 leading-relaxed">
                      Именная карта на e-mail за 60 секунд
                    </div>
                  </div>
                </button>
              </div>

              {format === "printed" && (
                <div className="mt-3 flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      deliveryMethod === "pickup"
                        ? "bg-stone-900 text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                    }`}
                  >
                    {deliveryMethod === "pickup" && <Check className="h-3 w-3" />}
                    Забрать в студии (Кораблестроителей, 30)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("courier")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      deliveryMethod === "courier"
                        ? "bg-stone-900 text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                    }`}
                  >
                    {deliveryMethod === "courier" && <Check className="h-3 w-3" />}
                    Доставка по Санкт-Петербургу
                  </button>
                </div>
              )}
            </div>

            {/* 2. Наполнение */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
                02. Программа или номинал
              </label>
              <div className="space-y-2.5">
                {PRESETS.map((preset) => {
                  const isSelected = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`w-full flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-teal-700 bg-teal-50/40 shadow-sm"
                          : "border-stone-200 hover:border-stone-300 bg-white"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-sm text-stone-900">
                            {preset.title}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                              isSelected
                                ? "bg-teal-700 text-white"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {preset.tag}
                          </span>
                        </div>
                        <div className="text-xs text-stone-500 mt-1">
                          {preset.subtitle}
                        </div>
                      </div>
                      {preset.price && (
                        <div className="shrink-0 text-sm font-semibold text-stone-900">
                          {preset.price}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedPreset === "custom" && (
                <div className="mt-3 rounded-2xl bg-stone-50 p-4 border border-stone-200/80 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setCustomAmount(amt)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          customAmount === amt
                            ? "bg-teal-700 text-white"
                            : "bg-white border border-stone-200 text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        {amt} ₽
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs text-stone-500 mb-1">
                      Или введите свою сумму (₽)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="10 000"
                      className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-teal-700"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Имя получателя */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                03. Персонализация <span className="font-normal lowercase text-stone-400">(необязательно)</span>
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Имя получателя, например: Мария"
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-teal-700 transition"
              />
            </div>
          </div>

          {/* Правая колонка: визуальная карта + кнопка */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Сама подарочная карта */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-teal-950 to-stone-900 p-7 md:p-8 text-white shadow-xl flex flex-col justify-between min-h-[300px]">
              {/* Декоративные световые блики */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-teal-400/20 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-amber-200/10 blur-2xl" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-teal-200/80">
                    PILATES CODE · SAINT PETERSBURG
                  </div>
                  <div className="mt-1 text-xs text-stone-400">
                    Студия пилатеса на большом оборудовании
                  </div>
                </div>
                <div className="rounded-full border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 text-teal-200" />
                </div>
              </div>

              <div className="relative my-8 space-y-2">
                <div className="text-xs uppercase tracking-widest text-stone-400">
                  Подарочный сертификат
                </div>
                <div className="text-3xl md:text-4xl font-medium tracking-tight text-white">
                  {displayValue}
                </div>
                <div className="text-sm text-teal-100/90 leading-snug">
                  {displayTitle}
                </div>
              </div>

              <div className="relative flex items-end justify-between border-t border-white/15 pt-4 text-xs">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-stone-400">
                    Для кого
                  </span>
                  <span className="font-medium text-white">
                    {recipientName.trim() || "Для особенного человека"}
                  </span>
                </div>
                <div className="text-right text-stone-300">
                  {format === "electronic"
                    ? "Электронный · e-mail"
                    : deliveryMethod === "pickup"
                    ? "Конверт · самовывоз"
                    : "Конверт · доставка СПб"}
                </div>
              </div>
            </div>

            {/* Кнопка оформления */}
            <div className="rounded-3xl border border-stone-200/80 bg-white p-6 space-y-3 shadow-sm">
              <a
                href={buildTelegramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && window.ym) {
                    window.ym(114829390, "reachGoal", "certificate_telegram_click");
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-teal-700 px-6 py-4 text-sm font-medium text-white shadow-sm hover:bg-teal-800 transition-all"
              >
                <Send className="h-4 w-4" />
                Оформить в Telegram за 1 клик
              </a>
              <p className="text-xs leading-relaxed text-stone-500 text-center">
                Откроется чат с <span className="font-medium text-stone-700">@pilatescode_spb</span> с готовым текстом заказа — останется только нажать «Отправить».
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}