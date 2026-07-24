import Image from "next/image";
import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Bullet, Card, LinkPill, SlideTitle } from "../components/ui";

export const closingSlides: ReactElement[] = [
  // 33 — What's next
  <Slide key="whats-next" section="Closing">
    <SlideTitle
      kicker="Keep Going"
      title="What’s Next — Learn · Get Funded · Contribute"
    />
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-6">
      <Card>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          📖 Keep learning
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkPill small href="https://roadmap.sh/blockchain">roadmap.sh/blockchain</LinkPill>
          <LinkPill small href="https://ethresear.ch/">ethresear.ch</LinkPill>
          <LinkPill small href="https://ethereum-magicians.org/">ethereum-magicians.org</LinkPill>
          <LinkPill small href="https://speedrunethereum.com/">speedrunethereum.com</LinkPill>
          <LinkPill small href="https://defillama.com">defillama.com</LinkPill>
          <LinkPill small href="https://stablecoins.wtf/">stablecoins.wtf</LinkPill>
          <LinkPill small href="https://argot.org/">argot.org</LinkPill>
        </div>
      </Card>
      <Card>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-indigo">
          💰 Grants
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkPill small href="https://esp.ethereum.foundation/applicants">Ethereum ESP</LinkPill>
          <LinkPill small href="https://esp.ethereum.foundation/academic-grants">EF Academic Grants</LinkPill>
          <LinkPill small href="https://arbitrum.foundation/grants">Arbitrum</LinkPill>
          <LinkPill small href="https://www.bnbchain.org/en/grants">BNB Chain</LinkPill>
          <LinkPill small href="https://polygon.technology/grants">Polygon</LinkPill>
          <LinkPill small href="https://near.org/ecosystem/get-funding">NEAR</LinkPill>
          <LinkPill small href="https://solana.org/grants-funding">Solana</LinkPill>
          <LinkPill small href="https://ton.org/grants">TON</LinkPill>
          <LinkPill small href="https://new.questbook.app/">Questbook</LinkPill>
        </div>
      </Card>
      <Card>
        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-fuchsia">
          🛠️ Contribute
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkPill small href="https://app.onlydust.com/">OnlyDust</LinkPill>
          <LinkPill small href="https://web3.foundation/projects/">Web3 Foundation</LinkPill>
          <LinkPill small href="https://www.useweb3.xyz/contribute">useweb3.xyz</LinkPill>
          <LinkPill small href="https://contribute3.com/top-web3-open-source-projects">contribute3.com</LinkPill>
          <LinkPill small href="https://blog.ethereum.org/">blog.ethereum.org</LinkPill>
        </div>
      </Card>
    </div>
  </Slide>,

  // 34 — Devcon
  <Slide key="devcon" section="Closing">
    <div className="grid grid-cols-1 gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
      <div className="relative min-h-48 overflow-hidden rounded-2xl border border-hairline sm:min-h-56 lg:h-full lg:min-h-0">
        <Image
          src="/devcon.webp"
          alt="Devcon 2026 — Gateway of India, Mumbai"
          fill
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 md:p-5">
          <div className="flex flex-wrap gap-2">
            <span className="chip rounded-full px-3 py-1 text-xs font-semibold text-white md:px-4 md:py-1.5 md:text-sm">
              📍 Mumbai, India
            </span>
            <span className="chip rounded-full px-3 py-1 text-xs font-semibold text-white md:px-4 md:py-1.5 md:text-sm">
              🗓️ 3–6 November 2026
            </span>
          </div>
        </div>
      </div>
      <div>
        <SlideTitle kicker="One More Thing" title="Devcon" />
        <p className="text-lg font-medium italic text-body md:text-xl">
          “An open door for explorers, a common ground for builders.”
        </p>
        <ul className="mt-5 flex flex-col gap-3">
          <Bullet>
            A gathering for Ethereum and the global movement building free,
            open, private and verifiable systems.
          </Bullet>
          <Bullet>
            Where the people behind decentralized systems come together to
            learn, build and connect.
          </Bullet>
          <Bullet>
            An annual global event organized by the Ethereum Foundation — dive
            into open-source technology, meet the communities behind it, and
            explore the ideas defining the future of open technology.
          </Bullet>
        </ul>
        <div className="mt-6">
          <LinkPill href="https://devcon.org/en/">devcon.org</LinkPill>
        </div>
      </div>
    </div>
  </Slide>,

  // 35 — This is us
  <Slide key="this-is-us" section="Closing" center>
    <Image
      src="/eth-logo.svg"
      alt="Ethereum"
      width={200}
      height={200}
      className="mb-6 h-16 w-auto opacity-80 drop-shadow-[0_0_45px_rgba(98,126,234,0.5)] md:h-20"
    />
    <h2 className="mt-2 text-3xl font-bold tracking-tight text-heading sm:text-4xl md:text-5xl">
      This Is Us — Kerala Blockchain Academy
    </h2>
    <p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">
      Let’s connect — the journey begins here.
    </p>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10 md:gap-4">
      <LinkPill href="https://kba.ai/">🌐 kba.ai</LinkPill>
      <LinkPill href="https://linktr.ee/kba_duk">🔗 linktr.ee/kba_duk</LinkPill>
    </div>
  </Slide>,

  // 36 — Thanks
  <Slide key="thanks" center>
    <Image
      src="/eth-logo.svg"
      alt="Ethereum"
      width={200}
      height={200}
      className="mb-6 h-20 w-auto opacity-80 drop-shadow-[0_0_45px_rgba(98,126,234,0.5)] md:mb-8 md:h-28"
    />
    <h2 className="grad-text text-6xl font-bold tracking-tight md:text-8xl">Thanks!</h2>
    <p className="mt-5 text-2xl text-body md:mt-6 md:text-3xl">Any questions? 😇</p>
    <p className="mt-8 text-base text-faint md:mt-10 md:text-lg">
      Kerala Blockchain Academy
    </p>
    <Card className="mt-8 flex w-fit items-center gap-4 text-left md:mt-10">
      <div className="relative size-36 shrink-0 md:size-44">
        <Image
          src="/eth-dc8-deck-fb.png"
          alt="QR code to share your thoughts on Ethereum"
          fill
          className="object-contain"
        />
      </div>
      <div className="max-w-xs">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia md:text-sm">
          Share Your Voice
        </div>
        <div className="mt-1 text-sm text-body md:text-base">
          Write about Devcon, Ethereum, your goals or dreams — or leave
          feedback on this session.
        </div>
        <div className="mt-3">
          <LinkPill small href="https://ethereum.kba.ai/">
            ethereum.kba.ai
          </LinkPill>
        </div>
      </div>
    </Card>
  </Slide>,
];
