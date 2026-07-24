import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Bullet, Card, DataTable, SlideTitle } from "../components/ui";

export const researchSlides: ReactElement[] = [
  // 27 — Algorithms + quantum
  <Slide key="algorithms-quantum" section="Research Frontier">
    <SlideTitle
      kicker="Under the Hood"
      title="Critical Algorithms & the Quantum Question"
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          Core algorithms in Ethereum
        </div>
        <DataTable
          dense
          head={["Category", "Critical Algorithms"]}
          rows={[
            ["Digital Signatures", "ECDSA (secp256k1), BLS (consensus layer)"],
            ["Hashing", "Keccak-256, Merkle Patricia Trie"],
            ["Randomness & Commitments", "RANDAO, VDF, KZG commitments"],
            ["Encoding & Addresses", "RLP, CREATE2"],
          ]}
        />
      </div>
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-fuchsia">
          The quantum threat ⚛️
        </div>
        <ul className="flex flex-col gap-3">
          <Bullet>
            <span className="font-semibold text-heading">Physical qubits</span> —
            real, noisy hardware we build today.{" "}
            <span className="font-semibold text-heading">Logical qubits</span> —
            error-corrected units needed to break crypto.
          </Bullet>
          <Bullet>
            Today: 1,000+ physical qubits exist, but no fault-tolerant logical
            qubits at scale.
          </Bullet>
          <Bullet>
            Breaking ECDSA needs ~2,500 logical → ~10 million physical qubits.
          </Bullet>
        </ul>
        <Card className="mt-4 tint-fuchsia">
          <p className="text-base text-body md:text-lg">
            ⏳ Optimistic estimate:{" "}
            <span className="font-semibold text-heading">15–20 years</span> to
            migrate to post-quantum cryptography — the research is happening now.
          </p>
        </Card>
      </div>
    </div>
  </Slide>,

  // 28 — Research opportunities I
  <Slide key="research-1" section="Research Frontier">
    <SlideTitle
      kicker="Open Problems · 1 of 2"
      title="Research Opportunities — Protocol & DeFi"
    />
    <DataTable
      dense
      head={["Research Area", "Focus Topics", "Why It Matters"]}
      rows={[
        [
          "Zero-Knowledge Proofs",
          "ZK-STARKs, zkEVMs, recursive proofs, private DeFi",
          "Scalable, privacy-preserving apps & compliance-friendly DeFi",
        ],
        [
          "Blockchain Scalability",
          "Danksharding, Data Availability Sampling, rollup interoperability",
          "Mass adoption without sacrificing security or decentralization",
        ],
        [
          "Smart Contract Security",
          "Formal verification, symbolic execution, audit tooling",
          "Prevents hacks and rug pulls; secure DeFi deployment",
        ],
        [
          "MEV & Consensus",
          "MEV minimization, proposer–builder separation, PBS on L2s",
          "Reduces front-running; fairer block production",
        ],
        [
          "On-Chain Finance",
          "Credit scoring, flash-loan modelling, structured products",
          "Rebuilds financial primitives on trustless infrastructure",
        ],
      ]}
    />
  </Slide>,

  // 29 — Research opportunities II
  <Slide key="research-2" section="Research Frontier">
    <SlideTitle
      kicker="Open Problems · 2 of 2"
      title="Research Opportunities — Real World"
    />
    <DataTable
      dense
      head={["Research Area", "Focus Topics", "Why It Matters"]}
      rows={[
        [
          "Tokenized RWAs",
          "Legal wrapping, fractional ownership, settlement protocols",
          "Bridges TradFi and DeFi — from bonds to IP",
        ],
        [
          "Decentralized Governance",
          "DAO voting dynamics, quorum models, reputation systems",
          "Better decisions for protocols, treasuries, public goods",
        ],
        [
          "CBDCs & Digital Money",
          "Cross-border protocols, privacy vs compliance, programmable fiat",
          "Guides central banks toward secure, ethical digital currency",
        ],
        [
          "DePIN (Crypto + IoT)",
          "Decentralized wireless, smart mobility, real-time micropayments",
          "Blockchain for smart cities, logistics, infrastructure",
        ],
        [
          "Blockchain + AI",
          "Verifiable ML (zkML), AI oracle trust, federated model audits",
          "Secures and decentralizes AI in regulated systems",
        ],
      ]}
    />
  </Slide>,

  // 30 — Emerging trends
  <Slide key="emerging-trends" section="Research Frontier">
    <SlideTitle
      kicker="What's Next"
      title="What the Next Cycle Is Building On"
      sub="Closing question: which of these six is a product problem, and which is a research problem?"
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5">
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Intents
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Declare outcome, not steps
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Users sign what they want; solvers compete to deliver it — shifts
          complexity from wallets to a solver market.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Rollup interop
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Shared sequencing, fast bridges
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Fragmentation across L2s is the current UX tax — chain abstraction
          hides it from the user entirely.
        </p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          ZK everywhere
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          From scaling to verification
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          zkML, private identity, provable off-chain compute — proof cost is
          falling fast enough to change what&rsquo;s feasible.
        </p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          RWA
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Tokenized treasuries and credit
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          The bridge to institutional balance sheets — compliance logic in
          the token itself is the hard part.
        </p>
      </Card>
      <Card className="tint-emerald">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-emerald">
          Agents
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Autonomous on-chain actors
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Smart accounts with session keys and spend limits make
          agent-executed transactions safe to authorize.
        </p>
      </Card>
      <Card className="tint-emerald">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-emerald">
          Risk tooling
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Systemic monitoring
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Restaking depth, LRT loops and cross-protocol exposure need
          contagion models nobody has built well yet.
        </p>
      </Card>
    </div>
  </Slide>,
];
