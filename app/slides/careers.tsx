import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import {
  Card,
  DataTable,
  LinkPill,
  PropertyCard,
  SlideTitle,
} from "../components/ui";

export const careersSlides: ReactElement[] = [
  // 23 — Why learn Ethereum
  <Slide key="why-learn" section="Why Learn Ethereum">
    <SlideTitle
      kicker="The Payoff"
      title="Why Learn Ethereum?"
      sub="What you can build and do once you know it:"
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <PropertyCard
        icon="🏠"
        title="Real-World Asset Tokenisation"
        desc="Bring property, bonds and IP on-chain as tradable tokens."
      />
      <PropertyCard
        icon="🔍"
        title="Traceability & Provenance"
        desc="Track goods and assets from origin to owner."
      />
      <PropertyCard
        icon="🔬"
        title="Research"
        desc="Cryptography, consensus, mechanism design — an open frontier."
      />
      <PropertyCard
        icon="📊"
        title="Data Analytics"
        desc="Every transaction is public — on-chain data is a goldmine."
      />
      <PropertyCard
        icon="💹"
        title="Crypto Trading"
        desc="Trade a 24×7 global market with full transparency."
      />
      <PropertyCard
        icon="🤖"
        title="Algorithmic Trading"
        desc="Build bots and strategies directly against on-chain liquidity."
      />
    </div>
  </Slide>,

  // 24 — Career paths
  <Slide key="career-paths" section="Why Learn Ethereum">
    <SlideTitle kicker="Where You Fit" title="Career Paths" />
    <DataTable
      dense
      head={["Domain", "Role Examples", "Required Skills"]}
      rows={[
        [
          "Core Protocol",
          "Blockchain Developer, Protocol Researcher, Infra Engineer",
          "Go/Rust, consensus design, networking, cryptography",
        ],
        [
          "DeFi & L2 Ecosystem",
          "Smart Contract Engineer, dApp Dev, Security Auditor",
          "Solidity, ZK, security patterns, MEV awareness",
        ],
        [
          "Finance & Legal",
          "Crypto Compliance Analyst, Token Economist, Digital Asset PM",
          "TradFi + crypto knowledge, regulations, governance",
        ],
        [
          "Data & Analytics",
          "Blockchain Analyst, On-chain Forensics, MEV Researcher",
          "SQL, Python, The Graph, Dune, DeFi patterns",
        ],
        [
          "Product & UX",
          "Frontend/Backend Dev, Web3 Product Manager, Wallet UX Designer",
          "Blockchain UX, custody models, L2s, user flows",
        ],
        [
          "Research & Academia",
          "PhD Student, ZK Researcher, Cryptography Scientist",
          "Formal methods, SNARKs, game theory, distributed systems",
        ],
      ]}
    />
  </Slide>,

  // 24b — Six roles that get hired
  <Slide key="hired-tracks" section="Why Learn Ethereum">
    <SlideTitle
      kicker="Get Specific"
      title="Six Roles That Actually Get Hired"
      sub="Common thread: every track is hired on public artifacts, not credentials."
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Track 01
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Protocol / Smart Contract Engineer
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Solidity, Foundry, gas optimization, upgrade patterns.
        </p>
        <p className="mt-2 text-xs text-faint">
          Prove it: audited contracts on a testnet, public repo
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Track 02
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Security Researcher / Auditor
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Invariant thinking, fuzzing with Echidna or Medusa, formal methods.
        </p>
        <p className="mt-2 text-xs text-faint">Prove it: contest findings, writeups</p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          Track 03
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          ZK Engineer
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Circom, Noir, Halo2 — proving systems and circuit constraints.
        </p>
        <p className="mt-2 text-xs text-faint">Prove it: a working circuit with benchmarks</p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          Track 04
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Infrastructure / Node
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Client internals, RPC scaling, bundlers, rollup deployment.
        </p>
        <p className="mt-2 text-xs text-faint">Prove it: run a validator, deploy an L2 stack</p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Track 05
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          On-Chain Data Analyst
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          SQL over indexed chain data, MEV and flow analysis, risk dashboards.
        </p>
        <p className="mt-2 text-xs text-faint">Prove it: public dashboards, a published dataset</p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Track 06
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Integration / Product
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Wallet SDKs, account abstraction UX, compliance-aware token design.
        </p>
        <p className="mt-2 text-xs text-faint">Prove it: a shipped app with real users</p>
      </Card>
    </div>
  </Slide>,

  // 24c — Tracks mapped to the stack
  <Slide key="tracks-by-layer" section="Why Learn Ethereum">
    <SlideTitle
      kicker="Connect the Dots"
      title="Where Each Track Sits in the Stack"
      sub="Every role from the previous slide plugs into a specific layer of the ecosystem map."
    />
    <DataTable
      dense
      head={["Ecosystem Layer", "Track", "What They Ship"]}
      rows={[
        ["L1 / L2 infra", "Infrastructure / Node", "Client software, RPC endpoints, rollup deployments"],
        ["L1 execution & scaling", "Protocol / Smart Contract Engineer", "Audited contracts, gas-optimized bytecode"],
        ["Scaling & verification", "ZK Engineer", "Circuits, proving pipelines, zkEVM tooling"],
        ["Every layer", "Security Researcher / Auditor", "Invariant checks, fuzzing, formal proofs"],
        ["Applications", "On-Chain Data Analyst", "Dashboards, risk models, MEV research"],
        ["Account layer & apps", "Integration / Product", "Wallet SDKs, 4337 UX, compliant token design"],
      ]}
    />
  </Slide>,

  // 25 — Where the jobs are
  <Slide key="jobs" section="Why Learn Ethereum">
    <SlideTitle
      kicker="Go Get Hired"
      title="Where the Jobs Are"
      sub="Web3-native job boards, freelance markets and the classics:"
    />
    <div className="flex max-w-5xl flex-wrap gap-2 md:gap-3">
      <LinkPill href="https://web3.career/">web3.career</LinkPill>
      <LinkPill href="https://remote3.co/">remote3.co</LinkPill>
      <LinkPill href="https://cryptocurrencyjobs.co/web3/">cryptocurrencyjobs.co</LinkPill>
      <LinkPill href="https://cryptojobslist.com/web3">cryptojobslist.com</LinkPill>
      <LinkPill href="https://www.cryptojobs.com/">cryptojobs.com</LinkPill>
      <LinkPill href="https://remoteok.com/remote-web3-jobs">remoteok.com</LinkPill>
      <LinkPill href="https://builtin.com/jobs/web3">builtin.com</LinkPill>
      <LinkPill href="https://aworker.io/">aworker.io</LinkPill>
      <LinkPill href="https://pallet.com/">pallet.com</LinkPill>
      <LinkPill href="https://authenticjobs.com/">authenticjobs.com</LinkPill>
      <LinkPill href="https://www.linkedin.com/jobs/web3-job-jobs-worldwide">LinkedIn · Web3</LinkPill>
      <LinkPill href="https://in.linkedin.com/jobs/blockchain-jobs">LinkedIn · Blockchain (IN)</LinkPill>
      <LinkPill href="https://www.upwork.com/freelance-jobs/blockchain/">Upwork</LinkPill>
      <LinkPill href="https://www.fiverr.com/">Fiverr</LinkPill>
      <LinkPill href="https://in.indeed.com/q-blockchain-jobs.html">Indeed (IN)</LinkPill>
      <LinkPill href="https://www.naukri.com/blockchain-developer-jobs">Naukri</LinkPill>
      <LinkPill href="https://www.simplyhired.co.in/search?q=blockchain">SimplyHired (IN)</LinkPill>
    </div>
    <Card className="mt-5 max-w-5xl tint-indigo md:mt-8">
      <p className="text-base text-body md:text-lg">
        🗞️ Stay plugged in:{" "}
        <a className="font-semibold text-accent-indigo underline-offset-4 hover:underline" href="https://weekinethereum.substack.com/" target="_blank" rel="noreferrer">
          Week in Ethereum News
        </a>{" "}
        ·{" "}
        <a className="font-semibold text-accent-indigo underline-offset-4 hover:underline" href="https://discord.com/invite/ethereum-org" target="_blank" rel="noreferrer">
          ethereum.org Discord
        </a>
      </p>
    </Card>
  </Slide>,

  // 26 — Tech stack
  <Slide key="tech-stack" section="Why Learn Ethereum">
    <SlideTitle
      kicker="Your Toolbox"
      title="The Developer Tech Stack"
      sub="Four layers take you from zero to shipping dApps:"
    />
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5">
      <Card>
        <div className="text-2xl">🦊</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Wallet — MetaMask
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Your identity and key manager — how users (and you) sign transactions
          and talk to dApps.
        </p>
      </Card>
      <Card>
        <div className="text-2xl">📜</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Smart Contracts — Solidity / Vyper
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          The languages of the EVM. Solidity is the industry default; Vyper is
          the Pythonic alternative.
        </p>
      </Card>
      <Card>
        <div className="text-2xl">🧰</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Clients — JavaScript + viem / ethers.js
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Libraries that connect your frontend to the chain — read state, send
          transactions, listen to events.
        </p>
      </Card>
      <Card>
        <div className="text-2xl">⚙️</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Frameworks, Tools & Libraries
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Hardhat &amp; Foundry for build/test/deploy, Remix for quick starts,
          OpenZeppelin for audited building blocks.
        </p>
      </Card>
    </div>
  </Slide>,
];
