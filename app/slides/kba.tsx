import Image from "next/image";
import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Bullet, Card, LinkPill, SlideTitle } from "../components/ui";

export const kbaSlides: ReactElement[] = [
  // 30 — Our course
  <Slide key="course" section="Learn With KBA">
    <SlideTitle
      kicker="Your Next Step"
      title="Ethereum Developer Program"
      sub="KBA’s 60-hour free and open source course — from Ethereum fundamentals to shipping audited dApps."
    />
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
      <div>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          The journey
        </div>
        <div className="flex flex-wrap gap-2 md:gap-2.5">
          {[
            "Ethereum fundamentals",
            "Solidity — basics → advanced",
            "Hardhat & testing",
            "ERC-20 · ERC-721 · ERC-1155",
            "dApps & Web3 tooling",
            "Oracles · L2s · DAOs · DeFi",
            "Security & auditing",
          ].map((m, i) => (
            <span
              key={m}
              className="tint-indigo rounded-full border px-3 py-1.5 text-sm text-body md:px-4 md:py-2 md:text-base"
            >
              <span className="mr-1.5 font-bold text-accent-cyan">{i + 1}</span>
              {m}
            </span>
          ))}
        </div>
        <ul className="mt-5 flex flex-col gap-3 md:mt-6">
          <Bullet>Hands-on: build a dApp from the ground up</Bullet>
          <Bullet>Active Telegram community for peer support</Bullet>
        </ul>
      </div>
      <Card className="tint-cyan flex flex-col justify-center gap-3 md:gap-4">
        <div className="text-4xl md:text-5xl">🎓</div>
        <div className="text-xl font-semibold text-heading md:text-2xl">Start learning</div>
        <div className="flex flex-col items-start gap-3">
          <LinkPill href="https://learn.kba.ai/">learn.kba.ai</LinkPill>
          <LinkPill href="https://github.com/Kerala-Blockchain-Academy/ethereum-developer-program/wiki">
            Course wiki on GitHub
          </LinkPill>
        </div>
      </Card>
    </div>
  </Slide>,

  // 31 — Our books
  <Slide key="books" section="Learn With KBA">
    <SlideTitle kicker="Go Deeper" title="Our Books" />
    <div className="grid grid-cols-1 gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-2 lg:gap-8">
      {/* Below lg the grid rows are auto-height, so h-full on the covers has nothing
          to resolve against — give them fixed heights there instead. */}
      <div className="flex min-h-0 items-center gap-4 md:gap-6">
        <Image
          src="/book1.jpg"
          alt="Blockchain Technology: Algorithms and Applications — book cover"
          width={577}
          height={750}
          className="h-44 w-auto rounded-xl shadow-2xl shadow-indigo-900/50 sm:h-56 lg:h-full lg:min-h-0"
        />
        <div className="min-w-0">
          <div className="text-lg font-semibold leading-snug text-heading md:text-xl">
            Blockchain Technology: Algorithms and Applications
          </div>
          <p className="mt-2 text-sm text-faint md:text-base">
            Asharaf S · Sivadas Neelima · Adarsh S · Franklin John — Wiley
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
            📚 Primary reference book of the Blockchain elective course for all
            engineering colleges in Kerala under APJ Abdul Kalam Technological
            University.
          </p>
          <div className="mt-4">
            <LinkPill small href="https://amzn.in/d/e9IWAqD">Amazon</LinkPill>
          </div>
        </div>
      </div>
      <div className="flex min-h-0 items-center gap-4 md:gap-6">
        <Image
          src="/book2.jpg"
          alt="Advanced Blockchain Technologies — book cover"
          width={549}
          height={750}
          className="h-44 w-auto rounded-xl shadow-2xl shadow-indigo-900/50 sm:h-56 lg:h-full lg:min-h-0"
        />
        <div className="min-w-0">
          <div className="text-lg font-semibold leading-snug text-heading md:text-xl">
            Advanced Blockchain Technologies
          </div>
          <p className="mt-2 text-sm text-muted md:text-base">
            A comprehensive textbook on Ethereum smart contracts to
            decentralised applications.
          </p>
          <p className="mt-2 text-sm text-faint md:text-base">
            Asharaf S · Sivadas Neelima · Sumi Maria Abraham · Adarsh S — Wiley
          </p>
          <div className="mt-4">
            <LinkPill small href="https://amzn.in/d/0ixj5DGE">Amazon</LinkPill>
          </div>
        </div>
      </div>
    </div>
  </Slide>,

  // 32 — AetherGuild
  <Slide key="aetherguild" section="Learn With KBA">
    <SlideTitle
      kicker="Built by KBA"
      title="AetherGuild ⚔️"
      sub="A comprehensive Ethereum development suite, written in Go."
    />
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-6">
      <Card>
        <div className="text-3xl md:text-4xl">🧙</div>
        <div className="mt-3 text-xl font-semibold text-heading md:text-2xl">Cleric</div>
        <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
          Deployment toolkit — in-browser contract editing &amp; deployment,
          RPC/WebSocket monitoring, built-in block explorer.
        </p>
      </Card>
      <Card>
        <div className="text-3xl md:text-4xl">🧝‍♀️</div>
        <div className="mt-3 text-xl font-semibold text-heading md:text-2xl">Druid</div>
        <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
          Blockchain simulator built on Geth — full node parity, mainnet
          forking, account impersonation, rapid mining.
        </p>
      </Card>
      <Card>
        <div className="text-3xl md:text-4xl">🧙🏼‍♂️</div>
        <div className="mt-3 text-xl font-semibold text-heading md:text-2xl">Wizard</div>
        <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
          Blockchain data analysis — turn raw chain data into insight.
        </p>
      </Card>
    </div>
    <div className="mt-5 md:mt-8">
      <LinkPill href="http://aetherguild.xyz/">aetherguild.xyz</LinkPill>
    </div>
  </Slide>,
];
