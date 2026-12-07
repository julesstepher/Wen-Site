// Mockups provisórios das telas dos apps. Trocar por capturas reais quando existirem.

export function Phone({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="w-[280px] shrink-0 rounded-[44px] bg-graphite p-2.5 shadow-[0_30px_60px_-30px_rgba(15,61,46,0.45)]"
    >
      <div className="h-[580px] overflow-hidden rounded-[34px] bg-white text-graphite">{children}</div>
    </div>
  );
}

export function FoodScreen() {
  return (
    <div aria-hidden="true">
      <div className="space-y-3 bg-food px-5 pb-5 pt-9">
        <p className="text-[15px] font-semibold text-white">Boa noite, Rose</p>
        <div className="rounded-full bg-white px-4 py-2.5 text-xs text-stone">Buscar restaurantes ou pratos</div>
      </div>
      <div className="space-y-3 px-5 pt-4">
        <div className="flex gap-2">
          {["Fritay", "Pizza", "Mercado"].map((c) => (
            <span key={c} className="rounded-full bg-food/10 px-3 py-1.5 text-xs font-medium text-food">
              {c}
            </span>
          ))}
        </div>
        <p className="pt-1 text-sm font-semibold">Perto de você</p>
        {[
          ["Lakay Kitchen", "25–35 min · Pétion-Ville"],
          ["Bon Gou Fritay", "20–30 min · Delmas"],
        ].map(([n, m]) => (
          <div key={n} className="space-y-2">
            <div className="h-[92px] rounded-2xl bg-food/15" />
            <div>
              <p className="text-[13px] font-semibold">{n}</p>
              <p className="text-xs text-stone">{m}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MoveScreen() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <svg viewBox="0 0 260 300" className="h-[300px] w-full bg-mint" preserveAspectRatio="xMidYMid slice">
        <path d="M0 80H260M0 200H260M70 0V300M180 0V300" stroke="#fff" strokeWidth="10" />
        <path d="M60 240C60 180 115 185 125 140C135 95 185 100 195 62" stroke="#2457F5" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="60" cy="242" r="9" fill="#2457F5" />
        <circle cx="195" cy="60" r="10" fill="#fff" stroke="#2457F5" strokeWidth="5" />
      </svg>
      <div className="space-y-3 px-5 pt-5">
        <p className="font-display text-xl font-semibold">Para onde?</p>
        {[
          ["Moto", "HTG 250 · 4 min", true],
          ["Carro", "HTG 600 · 6 min", false],
        ].map(([n, p, on]) => (
          <div
            key={n as string}
            className={`flex items-center justify-between rounded-2xl px-4 py-3 ${on ? "bg-move/10" : "bg-mist"}`}
          >
            <span className="text-sm font-semibold">{n}</span>
            <span className="text-xs text-stone">{p}</span>
          </div>
        ))}
        <div className="rounded-full bg-move py-3 text-center text-sm font-semibold text-white">Confirmar corrida</div>
      </div>
    </div>
  );
}

export function PayScreen() {
  return (
    <div aria-hidden="true">
      <div className="bg-pay px-5 pb-6 pt-9 text-white">
        <p className="text-xs text-mint">Saldo disponível</p>
        <p className="mt-1 font-display text-[26px] font-semibold">HTG 12.450,00</p>
      </div>
      <div className="grid grid-cols-4 gap-2 px-4 pt-5">
        {["Pagar", "Enviar", "Receber", "Recarregar"].map((a) => (
          <div key={a} className="flex flex-col items-center gap-1.5">
            <span className="size-11 rounded-full bg-pay/12" />
            <span className="text-[10px]">{a}</span>
          </div>
        ))}
      </div>
      <div className="px-5 pt-5">
        <p className="text-sm font-semibold">Atividade recente</p>
        {[
          ["Lakay Kitchen", "– HTG 850", false],
          ["De Jean (Miami)", "+ HTG 6.500", true],
          ["Mercado Delmas", "– HTG 1.200", false],
        ].map(([n, v, plus]) => (
          <div key={n as string} className="flex justify-between border-b border-mist py-3 text-[13px] last:border-0">
            <span>{n}</span>
            <span className={`font-semibold ${plus ? "text-pay" : ""}`}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const screens = { food: FoodScreen, move: MoveScreen, pay: PayScreen };
