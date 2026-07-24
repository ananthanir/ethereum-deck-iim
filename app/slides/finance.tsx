import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Bullet, Card, SlideTitle } from "../components/ui";

function ChipRow({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((c) => (
        <span
          key={c}
          className="chip rounded-full px-3 py-1 text-sm text-body md:px-4 md:py-1.5 md:text-base"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

export const financeSlides: ReactElement[] = [
  // 18 — DEXs & trading
  <Slide key="dexs" section="Innovations in Blockchain Finance">
    <SlideTitle
      kicker="Innovation 1"
      title="DEXs & Innovations in Trading"
      sub="Transparent, permissionless trading — no central custodian, the user holds the keys."
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      <div className="flex flex-col gap-4 md:gap-5">
        <ChipRow items={["Uniswap", "SushiSwap", "Curve", "GMX", "Raydium"]} />
        <ul className="flex flex-col gap-3">
          <Bullet>AMMs → intent-based trading</Bullet>
          <Bullet>Cross-chain swaps via bridges and L2s</Bullet>
          <Bullet>On-chain order books</Bullet>
          <Bullet>Constant innovation in liquidity, fees &amp; MEV resistance</Bullet>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {[
          ["🏦", "Lending & Borrowing"],
          ["🌾", "Yield Aggregators"],
          ["📈", "Derivatives & Synthetic Assets"],
          ["☂️", "Decentralized Insurance"],
        ].map(([icon, label]) => (
          <Card key={label} className="flex flex-col justify-center">
            <div className="text-xl md:text-2xl">{icon}</div>
            <div className="mt-2 text-base font-semibold text-heading md:text-lg">
              {label}
            </div>
          </Card>
        ))}
      </div>
    </div>
  </Slide>,

  // 19 — Stablecoins
  <Slide key="stablecoins" section="Innovations in Blockchain Finance">
    <SlideTitle
      kicker="Innovation 2"
      title="Stablecoins — Blockchain’s Killer App"
      sub="Dollar-backed tokens for remittances, trading, payroll and DeFi."
    />
    <div className="mb-5 flex flex-wrap gap-3 md:mb-6 md:gap-4">
      {["USDC", "USDT", "DAI"].map((s) => (
        <span
          key={s}
          className="tint-emerald rounded-2xl border px-5 py-2 text-xl font-bold text-accent-emerald md:px-8 md:py-3 md:text-2xl"
        >
          {s}
        </span>
      ))}
    </div>
    <ul className="flex max-w-4xl flex-col gap-3 md:gap-4">
      <Bullet>Offers dollar utility on-chain — a stable unit in a volatile world</Bullet>
      <Bullet>
        Cross-border payments that are faster and cheaper than SWIFT
      </Bullet>
      <Bullet>
        The backbone of DeFi — collateral, liquidity pools and flash loans
      </Bullet>
      <Bullet>Used by traders as a safe harbour between positions</Bullet>
    </ul>
  </Slide>,

  // 20 — ETFs
  <Slide key="etfs" section="Innovations in Blockchain Finance">
    <SlideTitle
      kicker="Innovation 3"
      title="Bitcoin & Ethereum ETFs"
      sub="Institutional onboarding: crypto inside traditional portfolios — legitimization, liquidity inflow, regulatory clarity."
    />
    <div className="mb-5 md:mb-6">
      <ChipRow items={["BlackRock", "Fidelity", "VanEck", "ARK / 21Shares"]} />
    </div>
    <ul className="flex max-w-4xl flex-col gap-3 md:gap-4">
      <Bullet>Lowers the barrier for traditional investors — buy through a broker</Bullet>
      <Bullet>Opens crypto to retirement funds and pension schemes</Bullet>
      <Bullet>Tracks the spot price, not just futures</Bullet>
      <Bullet>
        Spot Bitcoin ETFs approved Jan 2024; spot Ethereum ETFs followed in
        July 2024
      </Bullet>
    </ul>
  </Slide>,

  // 21 — Crypto cards
  <Slide key="crypto-cards" section="Innovations in Blockchain Finance">
    <SlideTitle
      kicker="Innovation 4"
      title="Crypto Credit & Debit Cards"
      sub="Merging DeFi wallets with daily finance, on the payment rails you already use."
    />
    <div className="mb-5 md:mb-6">
      <ChipRow
        items={["Coinbase Card", "Binance Card", "Crypto.com × Visa", "Mastercard rails"]}
      />
    </div>
    <div className="grid max-w-5xl grid-cols-1 gap-3 md:grid-cols-3 md:gap-5">
      <Card>
        <div className="text-2xl">💳</div>
        <div className="mt-2 text-lg font-semibold text-heading">Spend crypto like fiat</div>
        <p className="mt-1 text-sm text-muted md:text-base">At any merchant that takes cards.</p>
      </Card>
      <Card>
        <div className="text-2xl">🔄</div>
        <div className="mt-2 text-lg font-semibold text-heading">Real-time conversion</div>
        <p className="mt-1 text-sm text-muted md:text-base">Crypto → fiat at the moment of purchase.</p>
      </Card>
      <Card>
        <div className="text-2xl">🎁</div>
        <div className="mt-2 text-lg font-semibold text-heading">Cashback in crypto</div>
        <p className="mt-1 text-sm text-muted md:text-base">Rewards paid straight to your wallet.</p>
      </Card>
    </div>
  </Slide>,

  // 22 — Flash loans
  <Slide key="flash-loans" section="Innovations in Blockchain Finance">
    <SlideTitle
      kicker="Innovation 5"
      title="Flash Loans — Uncollateralized Finance in Code"
      sub={
        <>
          Borrow millions for <span className="font-semibold text-heading">one transaction</span> —
          valid only if repaid within the same block, or the whole thing never
          happened.
        </>
      }
    />
    <div className="mb-5 md:mb-6">
      <ChipRow items={["Aave", "Uniswap (flash swaps)", "Balancer"]} />
    </div>
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          Use cases
        </div>
        <ul className="flex flex-col gap-3">
          <Bullet>Arbitrage across DEXs</Bullet>
          <Bullet>Debt refinancing in a single atomic step</Bullet>
          <Bullet>Liquidation avoidance</Bullet>
        </ul>
      </div>
      <Card className="tint-cyan">
        <p className="text-base text-body md:text-lg">
          💡 No bank on Earth offers instant, no-collateral loans. On Ethereum,{" "}
          <span className="font-semibold text-heading">atomicity replaces collateral</span> —
          power users, bots and DAOs use them every day.
        </p>
      </Card>
    </div>
  </Slide>,
];
