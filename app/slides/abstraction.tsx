import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Card, LinkPill, SlideTitle, StatCard } from "../components/ui";

function FlowStep({
  n,
  title,
  desc,
}: {
  n: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="glass-panel flex-1 min-w-[8rem] rounded-2xl p-3 backdrop-blur md:p-4">
      <div className="text-xs font-semibold text-accent-fuchsia">{n}</div>
      <div className="mt-1 text-sm font-semibold text-heading md:text-base">{title}</div>
      <div className="mt-1 text-xs text-muted md:text-sm">{desc}</div>
    </div>
  );
}

export const abstractionSlides: ReactElement[] = [
  // Account abstraction — EIP-4337
  <Slide key="account-abstraction" section="Account Abstraction">
    <SlideTitle
      kicker="EIP-4337"
      title="Accounts Without Protocol Changes"
      sub="EOAs are rigid — one key, ETH required for gas, no batching, no recovery. 4337 moves account logic into contracts using a parallel mempool, with no hard fork needed."
    />
    <div className="mb-4 flex flex-wrap gap-2 md:mb-6 md:gap-3">
      <FlowStep n="01" title="UserOperation" desc="Intent object, not a transaction" />
      <FlowStep n="02" title="Alt mempool" desc="Separate from the main tx pool" />
      <FlowStep n="03" title="Bundler" desc="Packs many UserOps into one tx" />
      <FlowStep n="04" title="EntryPoint" desc="Singleton contract: validate then execute" />
      <FlowStep n="05" title="Smart account" desc="Runs your own validation logic" />
    </div>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Paymaster
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Someone else pays gas
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Sponsored transactions, or gas paid in USDC — removes the &ldquo;buy ETH
          first&rdquo; onboarding wall.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Validation
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Any signature scheme
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Passkeys, multisig, session keys, social recovery — signature
          verification is application code now.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Batching
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Approve + swap in one
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Atomic multi-call removes the two-popup pattern users hate.
        </p>
      </Card>
    </div>
    <Card className="mt-3 tint-indigo md:mt-6">
      <p className="text-base text-body md:text-lg">
        🔗 Related: <span className="font-semibold text-heading">EIP-7702</span>{" "}
        (live since Pectra, May 2025) lets an EOA delegate to smart-account
        code via a signed authorization — batching, sponsorship and passkeys,
        without migrating funds to a new address.
      </p>
    </Card>
  </Slide>,

  // Scaling — EIP-4844 blobs
  <Slide key="blob-scaling" section="Scaling Ethereum">
    <SlideTitle
      kicker="EIP-4844"
      title="Blobs and the Cost Collapse"
      sub="Rollups post data to L1 for verifiability. Before Dencun they paid for it as calldata — permanent, expensive, competing with regular transactions."
    />
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-6">
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-rose md:text-sm">
          Before — Calldata
        </div>
        <ul className="mt-3 flex flex-col gap-2 text-base md:text-lg">
          <li className="text-accent-rose">❌ Stored in history forever</li>
          <li className="text-accent-rose">❌ Same fee market as every other tx</li>
          <li className="text-accent-rose">❌ L2 fees tracked L1 congestion directly</li>
        </ul>
      </Card>
      <Card className="tint-emerald">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-emerald md:text-sm">
          After — Blob-Carrying Transactions
        </div>
        <ul className="mt-3 flex flex-col gap-2 text-base md:text-lg">
          <li className="text-accent-emerald">✅ Type-3 tx carries large blobs of data</li>
          <li className="text-accent-emerald">✅ Pruned after ~18 days (4096 epochs)</li>
          <li className="text-accent-emerald">✅ Separate fee market with its own base fee</li>
          <li className="text-accent-emerald">✅ EVM sees only a KZG commitment, not the data</li>
        </ul>
      </Card>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 md:mt-6 md:gap-5">
      <StatCard value="128 KiB" label="Per blob" />
      <StatCard value="3 → 6" label="Target blobs / block" />
      <StatCard value="6 → 9" label="Max blobs / block" />
      <StatCard value="Dencun → Pectra" label="Mar 2024 → May 2025" />
    </div>
  </Slide>,

  // Scaling — EIP-4844 mechanics
  <Slide key="blob-mechanics" section="Scaling Ethereum">
    <SlideTitle
      kicker="EIP-4844"
      title="How Blobs Actually Work"
      sub="The mechanism behind the cost collapse, and where it's headed next."
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Mechanism
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          KZG commitments
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Blobs are committed to via a polynomial commitment — contracts
          verify the commitment without reading the blob.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Design intent
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Availability, not storage
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Data only needs to be available long enough to be challenged or
          reconstructed — permanence is unnecessary.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Trajectory
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          PeerDAS and beyond
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Data availability sampling raises blob throughput without forcing
          every node to download everything.
        </p>
      </Card>
    </div>
    <Card className="mt-3 tint-indigo md:mt-6">
      <p className="text-base text-body md:text-lg">
        💡 Effect: L2 transaction costs dropped by orders of magnitude — what
        made consumer-scale L2 apps viable.
      </p>
    </Card>
  </Slide>,

  // The L1 Strawmap
  <Slide key="strawmap" section="Scaling Ethereum">
    <SlideTitle
      kicker="L1 Roadmap"
      title="The Strawmap — Where L1 Is Headed"
      sub="A working proposal from the Ethereum Foundation's Architecture team — deliberately not 'official,' since a roadmap reflecting every stakeholder is impossible in a decentralized ecosystem. Revised quarterly, open to feedback."
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          North Star
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Fast L1</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Transaction inclusion and chain finality in seconds.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          North Star
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Gigagas L1</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          1 gigagas/sec (~10K TPS) at L1, via zkEVMs and real-time proving.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          North Star
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Teragas L2</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          1 gigabyte/sec (~10M TPS) at L2, via data availability sampling.
        </p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          North Star
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Post-Quantum L1</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Centuries-long cryptographic security, via hash-based schemes.
        </p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          North Star
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Private L1</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Privacy as a first-class citizen, via L1 shielded transfers.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Cadence
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          ~7 forks through 2029
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Roughly one every six months — Altair → Bellatrix → Capella →
          Deneb → Electra → Fulu → Glamsterdam → Hegotá → beyond.
        </p>
      </Card>
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-6 md:gap-3">
      <span className="text-sm text-faint md:text-base">Explore the roadmap:</span>
      <LinkPill href="https://strawmap.org/">strawmap.org</LinkPill>
    </div>
  </Slide>,
];
