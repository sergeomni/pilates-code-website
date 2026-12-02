"use client";

import { useState } from "react";
import { Gift, Mail, PackageCheck, Send, Sparkles } from "lucide-react";

const TELEGRAM_USERNAME = "pilatescode_spb"; // при необходимости замените на актуальный аккаунт администратора

type DeliveryFormat = "electronic" | "printed";

const PRESETS = [
  {
    id: "start-code",
    title: "START CODE — 3 персональные сессии",
    subtitle: "Знакомство со студией, диагностика и подбор программы",
    tag: "Хит подарков",
  },
  {
    id: "mini-group",
    title: "Абонемент в мини-группы",
    subtitle: "Тренировки на реформерах в камерной группе до 4 человек",
    tag: "Регулярная практика",
  },
  {
    id: "custom",
    title: "Свободный номинал",
    subtitle: "Любая комфортная сумма на услуги студии",
    tag: "Универсально",
  },
] as const;

export function CertificateSection() {
  const [format, setFormat] = useState<DeliveryFormat>("electronic");
  const [selectedPreset, setSelectedPreset] = useState<string>("start-code");
  const [customAmount, setCustomAmount] = useState<string>("10 000");
  const [recipientName, setRecipientName] = useState<string>("");
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "courier">("pickup");

  const activePreset = PRESETS.find((p) => p.id === selectedPreset) ?? PRESETS[0];

  const buildTelegramUrl = () => {
    const formatLine =
      format === "electronic"
        ? "Электронный сертификат (на e-mail)"
        : `Печатный сертификат в фирменном конверте (${
            deliveryMethod === "pickup"
              ? "самовывоз из студии"
              : "доставка по Санкт-Петербургу"
          })`;

    const optionLine =
      selectedPreset === "custom"
        ? `Свободный номинал: ${customAmount.trim() || "уточнить"} ₽`
        : activePreset.title;

    const lines = [
      "Здравствуйте! Хочу оформить подарочный сертификат PILATES CODE 🤍",
      `• Формат: ${formatLine}`,
      `• Наполнение: ${optionLine}`,
      recipientName.trim() ? `• Для кого (имя на сертификате): ${recipientName.trim()}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    return `https://t.me/${TELEGRAM_USERNAME}?text=${text}`;
  };

  return (
    <section id="certificate" className="py-16 md:py-24 border-t border-border/60">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground mb-4">
            <Gift className="h-3.5 w-3.5" />
            Подарочный сертификат
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Подарок ресурса и заботы о теле, который не останется лежать на полке
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Оформите электронный сертификат за 60 секунд или закажите печатный в фирменном конверте с доставкой по Санкт-Петербургу.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Левая колонка: настройки */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            {/* 1. Формат */}
            <div>
              <label className="block text-sm font-medium mb-3">
                1. Выберите формат сертификата
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormat("electronic")}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    format === "electronic"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <Mail className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                  <div>
                    <div className="font-medium text-sm">Электронный</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Оформляется за 60 секунд и сразу приходит на почту
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormat("printed")}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    format === "printed"
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <PackageCheck className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                  <div>
                    <div className="font-medium text-sm">В фирменном конверте</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Самовывоз из студии или доставка по Санкт-Петербургу
                    </div>
                  </div>
                </button>
              </div>

              {format === "printed" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("pickup")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                      deliveryMethod === "pickup"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Забрать в студии (ул. Кораблестроителей, 30)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod("courier")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                      deliveryMethod === "courier"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Доставка по Санкт-Петербургу
                  </button>
                </div>
              )}
            </div>

            {/* 2. Наполнение */}
            <div>
              <label className="block text-sm font-medium mb-3">
                2. Выберите формат занятий или номинал
              </label>
              <div className="space-y-2.5">
                {PRESETS.map((preset) => {
                  const isSelected = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div>
                        <div className="font-medium text-sm">{preset.title}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {preset.subtitle}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {preset.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedPreset === "custom" && (
                <div className="mt-3">
                  <label className="block text-xs text-muted-foreground mb-1.5">
                    Укажите желаемый номинал (₽)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Например, 10 000"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              )}
            </div>

            {/* 3. Имя получателя (опционально) */}
            <div>
              <label className="block text-sm font-medium mb-1.5">
                3. Имя получателя <span className="text-muted-foreground font-normal">(необязательно)</span>
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Кого указать на сертификате?"
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Правая колонка: превью и кнопка */}
          <div className="lg:col-span-5 rounded-2xl border border-border bg-muted/30 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground mb-4">
                <span>PILATES CODE · GIFT</span>
                <Sparkles className="h-4 w-4 text-primary" />
              </div>

              <div className="rounded-xl border border-border/80 bg-background p-5 space-y-3">
                <div className="text-xs text-muted-foreground">Выбранный вариант</div>
                <div className="text-lg font-semibold leading-snug">
                  {selectedPreset === "custom"
                    ? `Сертификат на ${customAmount.trim() || "—"} ₽`
                    : activePreset.title}
                </div>
                <div className="text-xs text-muted-foreground">
                  {format === "electronic"
                    ? "Электронный формат · отправка на e-mail"
                    : deliveryMethod === "pickup"
                    ? "Фирменный конверт · самовывоз из студии"
                    : "Фирменный конверт · доставка по СПб"}
                </div>
                {recipientName.trim() && (
                  <div className="pt-2 border-t border-border/60 text-xs">
                    Для: <span className="font-medium">{recipientName.trim()}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={buildTelegramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90 transition"
              >
                <Send className="h-4 w-4" />
                Оформить в Telegram за 1 клик
              </a>
              <p className="text-[11px] leading-relaxed text-muted-foreground text-center">
                Откроется чат с администратором студии с уже заполненным текстом заявки — останется только нажать «Отправить».
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}