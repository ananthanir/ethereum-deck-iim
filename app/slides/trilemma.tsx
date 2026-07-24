import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import {
  Bullet,
  Card,
  DataTable,
  LinkPill,
  SlideTitle,
  TrilemmaTriangle,
} from "../components/ui";

export const trilemmaSlides: ReactElement[] = [
  // 11 — The trilemma
  <Slide key="trilemma" section="Security · Scalability · Decentralization">
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
      <div>
        <SlideTitle
          kicker="The Core Tension"
          title="The Blockchain Trilemma"
          sub={
            <>
              It is difficult for a blockchain to optimize all three properties —{" "}
              <span className="font-semibold text-accent-cyan">Scalability</span>,{" "}
              <span className="font-semibold text-accent-indigo">Security</span> and{" "}
              <span className="font-semibold text-accent-fuchsia">Decentralization</span> —
              at the same time.
            </>
          }
        />
        <Card className="tint-indigo">
          <p className="text-lg text-body md:text-xl">
            Typically, improving <span className="font-semibold text-heading">two</span>{" "}
            comes at the cost of the <span className="font-semibold text-heading">third</span>.
          </p>
        </Card>
      </div>
      <TrilemmaTriangle className="mx-auto w-full max-w-xl" />
    </div>
  </Slide>,

  // 12 — Scalability
  <Slide key="scalability" section="Trilemma · Pillar 1">
    <SlideTitle
      kicker="Pillar 1"
      title="Scalability"
      sub="Handling a growing number of users and transactions without bottlenecks — critical for global financial applications."
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          How it’s measured
        </div>
        <ul className="flex flex-col gap-3">
          <Bullet>Transactions per second (TPS)</Bullet>
          <Bullet>Block time and block size</Bullet>
          <Bullet>Finality time</Bullet>
          <Bullet>Gas efficiency / throughput (EVM chains)</Bullet>
        </ul>
      </div>
      <DataTable
        head={["Blockchain", "Theoretical TPS", "Real-World TPS"]}
        rows={[
          ["Bitcoin", "~7", "~4–5"],
          ["Ethereum (L1)", "~15–30", "~12–15"],
          ["BNB Chain", "~300", "~55–150"],
          ["Solana", "~65,000", "~1,500–5,000"],
          ["TON", "~100,000 (claimed)", "~3,000–10,000 (est.)"],
        ]}
      />
    </div>
  </Slide>,

  // 13 — Security
  <Slide key="security" section="Trilemma · Pillar 2">
    <SlideTitle
      kicker="Pillar 2"
      title="Security"
      sub="Integrity of transactions, resistance to attacks, no double-spending — non-negotiable in financial ecosystems."
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          How it’s measured
        </div>
        <ul className="flex flex-col gap-3">
          <Bullet>Consensus robustness — finality, 51% &amp; Sybil resistance</Bullet>
          <Bullet>Cost of attacking the network</Bullet>
          <Bullet>Protocol auditability &amp; vulnerability resistance</Bullet>
        </ul>
      </div>
      <DataTable
        dense
        head={["System", "Consensus", "Attack Resistance"]}
        rows={[
          ["Bitcoin", "Proof of Work (PoW)", "Very high — 51% attack needs massive hashpower"],
          ["Ethereum", "Proof of Stake (PoS)", "High — slashing & economic penalties"],
          ["Solana / Sui / TON", "PoS / custom consensus", "Moderate–high — depends on validator configuration"],
          ["BNB Chain", "Delegated PoS (45 validators)", "Lower — vulnerable to cartel collusion"],
        ]}
      />
    </div>
  </Slide>,

  // 14 — Decentralization
  <Slide key="decentralization" section="Trilemma · Pillar 3">
    <SlideTitle
      kicker="Pillar 3"
      title="Decentralization"
      sub="Prevents central control and censorship, increases transparency, builds trust — the core ethos of blockchain."
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          How it’s measured
        </div>
        <ul className="flex flex-col gap-3">
          <Bullet>Number &amp; geographic distribution of nodes</Bullet>
          <Bullet>Validator / node participation thresholds</Bullet>
          <Bullet>
            Nakamoto coefficient — minimum entities needed to compromise
            consensus
          </Bullet>
        </ul>
      </div>
      <div>
        <DataTable
          dense
          head={["Blockchain", "Nodes", "Miners / Validators"]}
          rows={[
            ["Bitcoin", "~22,800 reachable", "~10–15 major mining pools"],
            ["Ethereum (L1)", "~12,400", "~900K validators (post-Pectra)"],
            ["BNB Chain", "264", "45"],
            ["Solana", "~5,700", "~1,000"],
            ["TON", "369", "~400"],
          ]}
        />
        <p className="mt-3 text-sm text-faint">
          Ethereum peaked above 1M validators; EIP-7251 (Pectra, 2025) lets
          validators consolidate up to 2,048 ETH — fewer keys, same ~39M ETH
          (~32% of supply) staked.
        </p>
      </div>
    </div>
  </Slide>,

  // 15 — Trade-offs
  <Slide key="tradeoffs" section="Trilemma">
    <SlideTitle kicker="Picking Two of Three" title="Trilemma Trade-Offs" />
    <DataTable
      head={["Optimized For", "Example Blockchains", "Compromised Pillar"]}
      rows={[
        [
          "Security + Decentralization",
          "Bitcoin, Ethereum (L1), Tezos",
          <span key="s" className="font-semibold text-accent-cyan">Scalability</span>,
        ],
        [
          "Scalability + Security",
          "Solana, Sui, TON, Tron, Aptos, BNB Chain",
          <span key="d" className="font-semibold text-accent-fuchsia">Decentralization</span>,
        ],
      ]}
    />
    <Card className="mt-5 tint-indigo md:mt-8">
      <p className="text-lg text-body md:text-xl">
        <span className="font-semibold text-heading">Ethereum’s answer:</span>{" "}
        transition from trilemma-<em>bound</em> to trilemma-<em>aware</em> — keep
        L1 maximally secure and decentralized, and scale through a{" "}
        <span className="font-semibold text-accent-cyan">modular Layer 2 ecosystem</span>.
      </p>
    </Card>
  </Slide>,

  // 16 — L1 vs L2
  <Slide key="l1-vs-l2" section="Scaling Ethereum">
    <SlideTitle kicker="The Modular Stack" title="Layer 1 vs Layer 2" />
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-6">
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo md:text-sm">
          Layer 1 — The Base Chain
        </div>
        <p className="mt-2 text-base text-muted md:text-lg">
          The core protocol: consensus, data availability and execution.
        </p>
        <p className="mt-2 text-sm text-faint md:text-base">
          Ethereum · Bitcoin · Solana · TON · Cardano
        </p>
        <ul className="mt-4 flex flex-col gap-2 text-base md:text-lg">
          <li className="text-accent-emerald">✅ High security &amp; decentralization</li>
          <li className="text-accent-emerald">✅ Final settlement layer</li>
          <li className="text-accent-rose">❌ Limited scalability</li>
          <li className="text-accent-rose">❌ High gas fees under congestion</li>
        </ul>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan md:text-sm">
          Layer 2 — Built on Top of L1
        </div>
        <p className="mt-2 text-base text-muted md:text-lg">
          Executes transactions off-chain, inherits L1 security: bundle →
          execute off-chain → settle on L1.
        </p>
        <p className="mt-2 text-sm text-faint md:text-base">
          Rollups: Arbitrum · Optimism · zkSync · Starknet — Validiums: zkPorter
        </p>
        <ul className="mt-4 flex flex-col gap-2 text-base md:text-lg">
          <li className="text-accent-emerald">✅ 1000s of TPS, low gas fees</li>
          <li className="text-accent-emerald">✅ Secured via L1 settlement</li>
          <li className="text-accent-rose">❌ Bridging &amp; UX complexity</li>
          <li className="text-accent-rose">❌ Data-availability delays (optimistic rollups)</li>
        </ul>
      </Card>
    </div>
  </Slide>,

  // 17 — True L2s vs sidechains
  <Slide key="l2-vs-sidechains" section="Scaling Ethereum">
    <SlideTitle kicker="Not All Chains Are L2s" title="True L2s vs Sidechains" />
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-6">
      <Card className="tint-cyan">
        <div className="text-lg font-semibold text-heading md:text-xl">
          A true L2 inherits Ethereum security
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          <Bullet>Executes transactions off-chain or in a separate environment</Bullet>
          <Bullet>Posts proofs of correctness or state changes to Ethereum</Bullet>
          <Bullet>Secured by Ethereum’s validators — not its own</Bullet>
        </ul>
        <div className="mt-5 grid grid-cols-1 gap-2 text-base md:text-lg">
          <p className="text-muted">
            <span className="font-semibold text-heading">Optimism, Arbitrum</span> —
            fraud proofs (optimistic rollups)
          </p>
          <p className="text-muted">
            <span className="font-semibold text-heading">zkSync, Starknet</span> —
            validity proofs (ZK rollups)
          </p>
        </div>
      </Card>
      <Card>
        <div className="text-lg font-semibold text-heading md:text-xl">
          Sidechains — a different trade-off
        </div>
        <ul className="mt-4 flex flex-col gap-3">
          <Bullet>Independent chains running in parallel to L1</Bullet>
          <Bullet>Very fast and cheap, flexible customization</Bullet>
          <Bullet>
            But you must trust <em>their</em> validators — security ≠ Ethereum
            mainnet
          </Bullet>
        </ul>
        <p className="mt-5 text-base text-faint md:text-lg">
          Polygon PoS · Gnosis (xDai) · BNB Chain · Avalanche subnets
        </p>
      </Card>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-6 md:gap-3">
      <span className="text-base text-faint">Explore the L2 landscape:</span>
      <LinkPill href="https://l2beat.com">l2beat.com</LinkPill>
      <LinkPill href="https://rollup.wtf">rollup.wtf</LinkPill>
      <LinkPill href="https://defillama.com">defillama.com</LinkPill>
    </div>
  </Slide>,
];
