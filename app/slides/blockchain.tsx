import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { PropertyCard, SlideTitle } from "../components/ui";

export const blockchainSlides: ReactElement[] = [
  // 4 — What is a blockchain?
  <Slide key="what-is-blockchain" section="Blockchain Foundations">
    <SlideTitle
      kicker="First Principles"
      title="What is a Blockchain?"
      sub="A shared digital ledger that no single party controls — maintained and agreed upon by an open network."
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <PropertyCard
        icon="🕸️"
        title="Decentralized"
        desc="No single owner, no single point of failure or control."
      />
      <PropertyCard
        icon="🤝"
        title="Peer-to-Peer"
        desc="Nodes talk directly to each other — no intermediaries."
      />
      <PropertyCard
        icon="🌍"
        title="Anyone Can Access"
        desc="Open, permissionless — join, read and transact freely."
      />
      <PropertyCard
        icon="📖"
        title="Shared"
        desc="One ledger, replicated identically across every node."
      />
      <PropertyCard
        icon="🗳️"
        title="Consensus"
        desc="The whole network agrees on every single update."
      />
      <PropertyCard
        icon="👁️"
        title="Public"
        desc="Every transaction is visible and verifiable by all."
      />
    </div>
  </Slide>,

  // 5 — Why blockchain matters
  <Slide key="why-blockchain" section="Blockchain Foundations">
    <SlideTitle
      kicker="What These Properties Buy Us"
      title="Why Blockchain Matters"
    />
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
      <PropertyCard
        icon="🔒"
        title="Immutable Storage"
        desc="Once written, records cannot be altered or deleted. History becomes permanent and tamper-proof."
      />
      <PropertyCard
        icon="🔗"
        title="Traceability"
        desc="Every asset and transaction carries a complete, auditable trail back to its origin — provenance by design."
      />
      <PropertyCard
        icon="🌐"
        title="Accessibility"
        desc="Open, borderless infrastructure — available to anyone with an internet connection, 24 × 7, with no gatekeepers."
      />
    </div>
    <p className="mt-5 text-lg text-muted md:mt-8 md:text-xl">
      Trust moves from <span className="font-semibold text-heading">institutions</span>{" "}
      to <span className="font-semibold text-accent-cyan">mathematics and open networks</span>.
    </p>
  </Slide>,
];
