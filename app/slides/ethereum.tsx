import Image from "next/image";
import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Bullet, Card, FactChip, PropertyCard, SlideTitle } from "../components/ui";

export const ethereumSlides: ReactElement[] = [
  // 6 — Enter Ethereum
  <Slide key="enter-ethereum" section="Ethereum">
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
      <div>
        <SlideTitle
          kicker="The Protagonist"
          title="Enter Ethereum"
          sub={
            <>
              The <span className="font-semibold text-heading">first of its kind</span>:
              a general-purpose, <span className="font-semibold text-heading">programmable</span>{" "}
              blockchain. Not just a ledger of payments — a platform where anyone
              can deploy code that the whole world can run and trust.
            </>
          }
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
          <FactChip label="Launched" value="30 July 2015" />
          <FactChip label="Purpose" value="Smart Contracts & dApps" />
          <FactChip label="Consensus" value="Proof of Stake (PoS)" />
          <FactChip label="Block Time" value="12 seconds" />
        </div>
      </div>
      <Image
        src="/eth-logo.svg"
        alt="Ethereum"
        width={200}
        height={200}
        className="mx-auto hidden h-80 w-auto drop-shadow-[0_0_60px_rgba(98,126,234,0.5)] lg:block"
      />
    </div>
  </Slide>,

  // 7 — What Ethereum enables
  <Slide key="ethereum-enables" section="Ethereum">
    <SlideTitle kicker="The Promise" title="What Ethereum Enables" />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <PropertyCard
        icon="🏦"
        title="Universal Access to Banking"
        desc="Financial services for anyone with a phone — no account approvals."
      />
      <PropertyCard
        icon="🌐"
        title="An Open Internet"
        desc="Apps and money anyone can build on, without platform permission."
      />
      <PropertyCard
        icon="🤝"
        title="A Peer-to-Peer Network"
        desc="Value moves directly between people — no middlemen in between."
      />
      <PropertyCard
        icon="📜"
        title="Commerce Guarantees"
        desc="Agreements enforced by code — the contract executes itself."
      />
      <PropertyCard
        icon="🧩"
        title="Composable Products"
        desc="Every app is a building block others can plug into — money legos."
      />
      <PropertyCard
        icon="🛡️"
        title="Censorship-Resistant"
        desc="No government or company can block your transactions."
      />
    </div>
  </Slide>,

  // 8 — The World Computer
  <Slide key="world-computer" section="Ethereum">
    <SlideTitle
      kicker="The Big Idea"
      title="Ethereum: The World Computer"
      sub="One global, shared computer — owned by no one, runnable by everyone, whose programs execute exactly as written."
    />
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
      <PropertyCard
        icon="🎯"
        title="Deterministic"
        desc="The same input always produces the same output — on every node, everywhere."
      />
      <PropertyCard
        icon="⏱️"
        title="Terminable"
        desc="Every program is guaranteed to halt — nothing can run forever."
      />
      <PropertyCard
        icon="📦"
        title="Isolated"
        desc="Code runs inside a sandbox — it cannot touch the network, files or other programs."
      />
    </div>
  </Slide>,

  // 9 — EVM
  <Slide key="evm" section="Ethereum">
    <SlideTitle
      kicker="The Engine"
      title="EVM — Ethereum Virtual Machine"
      sub="The implementation of the world computer: the runtime environment where every smart contract executes."
    />
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-8">
      <div className="flex flex-col gap-2.5 md:gap-3">
        <Card className="tint-cyan">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan md:text-sm">
            You write
          </div>
          <div className="mt-1 text-lg font-semibold text-heading md:text-xl">
            Smart Contract — Solidity / Vyper
          </div>
        </Card>
        <div className="pl-5 text-xl text-faint md:pl-6 md:text-2xl">↓ compiles to</div>
        <Card className="tint-indigo">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo md:text-sm">
            The network stores
          </div>
          <div className="mt-1 text-lg font-semibold text-heading md:text-xl">
            EVM Bytecode — on-chain
          </div>
        </Card>
        <div className="pl-5 text-xl text-faint md:pl-6 md:text-2xl">↓ executed by</div>
        <Card className="tint-fuchsia">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia md:text-sm">
            Every node runs
          </div>
          <div className="mt-1 text-lg font-semibold text-heading md:text-xl">
            The EVM — identical result everywhere
          </div>
        </Card>
      </div>
      <ul className="flex flex-col gap-4">
        <Bullet>
          A <span className="font-semibold text-heading">sandboxed, stack-based</span>{" "}
          virtual machine replicated on thousands of nodes.
        </Bullet>
        <Bullet>
          Executes contract bytecode instruction by instruction — every
          instruction is metered.
        </Bullet>
        <Bullet>
          One shared global state: the EVM is the single place where all of
          Ethereum’s accounts and contracts live.
        </Bullet>
      </ul>
    </div>
  </Slide>,

  // 10 — Ether & Gas
  <Slide key="ether-gas" section="Ethereum">
    <SlideTitle
      kicker="The Fuel"
      title="Ether & Gas"
      sub="How a decentralized computer charges for computation — and guarantees every program stops."
    />
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6">
      <Card>
        <div className="text-2xl md:text-3xl">💎</div>
        <div className="mt-2 text-xl font-semibold text-heading md:text-2xl">Ether (ETH)</div>
        <p className="mt-2 text-base leading-relaxed text-muted md:text-lg">
          The native currency of Ethereum. It pays for computation, secures the
          network through staking, and settles value across the ecosystem.
        </p>
      </Card>
      <Card>
        <div className="text-2xl md:text-3xl">⛽</div>
        <div className="mt-2 text-xl font-semibold text-heading md:text-2xl">Gas</div>
        <p className="mt-2 text-base leading-relaxed text-muted md:text-lg">
          Every instruction in a program is given a fee. You attach a{" "}
          <span className="font-semibold text-heading">gas limit</span> to each
          transaction — when the fuel runs out, execution stops.
        </p>
      </Card>
    </div>
    <Card className="mt-3 tint-cyan md:mt-6">
      <p className="text-base text-body md:text-lg">
        💡 Gas is how Ethereum <span className="font-semibold text-heading">enforces
        terminability</span> — an economic answer to the halting problem: no
        infinite loops, because infinite loops cost infinite money.
      </p>
    </Card>
  </Slide>,
];
