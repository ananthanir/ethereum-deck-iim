import type { ReactElement } from "react";
import { Slide } from "../components/Slide";
import { Card, DataTable, LinkPill, SlideTitle } from "../components/ui";

const LAYER_ACCENT = {
  cyan: { tint: "tint-cyan", text: "text-accent-cyan" },
  indigo: { tint: "tint-indigo", text: "text-accent-indigo" },
  fuchsia: { tint: "tint-fuchsia", text: "text-accent-fuchsia" },
  emerald: { tint: "tint-emerald", text: "text-accent-emerald" },
} as const;

function LayerRow({
  idx,
  name,
  desc,
  accent = "cyan",
}: {
  idx: string;
  name: string;
  desc: string;
  accent?: keyof typeof LAYER_ACCENT;
}) {
  const { tint, text } = LAYER_ACCENT[accent];
  return (
    <div className={`${tint} flex flex-col gap-1 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:gap-4 md:px-5 md:py-3.5`}>
      <span className={`shrink-0 font-mono text-xs ${text} sm:w-16`}>{idx}</span>
      <span className="shrink-0 text-sm font-semibold text-heading sm:w-48 md:text-base">
        {name}
      </span>
      <span className="text-sm text-muted md:text-base">{desc}</span>
    </div>
  );
}

type LandscapeItem = { name: string; href: string };

function LandscapeBlock({
  icon,
  label,
  items,
}: {
  icon: string;
  label: string;
  items: LandscapeItem[];
}) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface-weak p-3 md:p-3.5">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-accent-cyan md:text-xs">
        <span className="text-sm md:text-base" aria-hidden>
          {icon}
        </span>
        {label}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="chip rounded-full px-2.5 py-1 text-xs text-body transition hover:text-accent-cyan md:text-sm"
          >
            {item.name}
          </a>
        ))}
      </div>
    </div>
  );
}

export const ecosystemSlides: ReactElement[] = [
  // Why build on Ethereum / EVM
  <Slide key="why-build-ethereum" section="Ecosystem">
    <SlideTitle
      kicker="The Evidence"
      title="Why Build on Ethereum / the EVM Stack"
      sub="Not a promise — a track record. Four live dashboards to check the numbers yourself, any time."
    />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5">
      <Card className="tint-cyan">
        <div className="text-2xl md:text-3xl">💰</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Capital — TVL dominance
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Ethereum L1 + its rollups still hold the largest share of value
          locked in DeFi of any ecosystem — the deepest liquidity to build
          against.
        </p>
        <div className="mt-3">
          <LinkPill small href="https://defillama.com/chain/Ethereum">
            defillama.com/chain/Ethereum
          </LinkPill>
        </div>
      </Card>
      <Card className="tint-indigo">
        <div className="text-2xl md:text-3xl">📱</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Usage — dApp activity
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Rankings of active users, transactions and volume across every
          dApp category — DeFi, gaming, NFTs — on Ethereum and its L2s.
        </p>
        <div className="mt-3">
          <LinkPill small href="https://dappradar.com/">dappradar.com</LinkPill>
        </div>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-2xl md:text-3xl">🧑‍💻</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Builders — developer activity
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Electric Capital&rsquo;s annual report tracks monthly active developers
          by ecosystem — the closest thing crypto has to a builder census.
        </p>
        <div className="mt-3">
          <LinkPill small href="https://www.developerreport.com/">
            developerreport.com
          </LinkPill>
        </div>
      </Card>
      <Card className="tint-emerald">
        <div className="text-2xl md:text-3xl">📈</div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Chain health — on-chain usage
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Daily transactions, active addresses, gas prices, network growth —
          the raw telemetry of the base layer itself.
        </p>
        <div className="mt-3">
          <LinkPill small href="https://etherscan.io/charts">
            etherscan.io/charts
          </LinkPill>
        </div>
      </Card>
    </div>
  </Slide>,

  // Ecosystem map
  <Slide key="ecosystem-map" section="Ecosystem">
    <SlideTitle
      kicker="The Full Stack"
      title="Where the Value Actually Sits"
      sub="From consensus at the bottom to the apps people touch at the top — every layer exists to make the one above it cheaper or safer."
    />
    <div className="flex flex-col gap-2 md:gap-2.5">
      <LayerRow
        idx="L1"
        name="Consensus & data"
        desc="Beacon chain validators, PoS finality, blob data availability"
        accent="indigo"
      />
      <LayerRow
        idx="L1"
        name="Execution"
        desc="The EVM — every node runs the same bytecode, same result"
        accent="indigo"
      />
      <LayerRow
        idx="L2"
        name="Scaling"
        desc="Optimistic & ZK rollups post proofs back to L1 (EIP-4844 blobs)"
        accent="cyan"
      />
      <LayerRow
        idx="Acct"
        name="Account layer"
        desc="EOAs, ERC-4337 smart accounts, paymasters, bundlers, EIP-7702"
        accent="cyan"
      />
      <LayerRow
        idx="App"
        name="Applications"
        desc="DeFi, NFTs & identity, DAOs, real-world assets"
        accent="fuchsia"
      />
      <LayerRow
        idx="Infra"
        name="Infrastructure"
        desc="Oracles, indexers, wallets, RPC providers, bridges"
        accent="emerald"
      />
    </div>
  </Slide>,

  // The landscape at a glance
  <Slide key="landscape" section="Ecosystem">
    <SlideTitle
      kicker="Who's Building What"
      title="The Landscape at a Glance"
      sub="Leaders rotate constantly — treat these as categories to recognize, not a permanent ranking."
    />
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
      <LandscapeBlock
        icon="🧱"
        label="L2 Rollups"
        items={[
          { name: "Arbitrum", href: "https://arbitrum.io" },
          { name: "Base", href: "https://base.org" },
          { name: "OP Mainnet", href: "https://optimism.io" },
          { name: "zkSync Era", href: "https://zksync.io" },
          { name: "Starknet", href: "https://starknet.io" },
        ]}
      />
      <LandscapeBlock
        icon="💱"
        label="DEX / Lending"
        items={[
          { name: "Uniswap", href: "https://uniswap.org" },
          { name: "Aave", href: "https://aave.com" },
          { name: "Curve", href: "https://curve.fi" },
          { name: "Morpho", href: "https://morpho.org" },
          { name: "dYdX", href: "https://dydx.exchange" },
        ]}
      />
      <LandscapeBlock
        icon="💵"
        label="Stablecoins"
        items={[
          { name: "USDC", href: "https://www.circle.com/usdc" },
          { name: "USDT", href: "https://tether.to" },
          { name: "USDS (ex-DAI)", href: "https://sky.money" },
          { name: "crvUSD", href: "https://curve.fi/crvusd" },
        ]}
      />
      <LandscapeBlock
        icon="🥩"
        label="Staking / Restaking"
        items={[
          { name: "Lido", href: "https://lido.fi" },
          { name: "EigenLayer", href: "https://www.eigenlayer.xyz" },
          { name: "Rocket Pool", href: "https://rocketpool.net" },
        ]}
      />
      <LandscapeBlock
        icon="🏦"
        label="CeFi / Exchanges"
        items={[
          { name: "Coinbase", href: "https://www.coinbase.com" },
          { name: "Binance", href: "https://www.binance.com" },
          { name: "Kraken", href: "https://www.kraken.com" },
          { name: "OKX", href: "https://www.okx.com" },
          { name: "KuCoin", href: "https://www.kucoin.com" },
        ]}
      />
      <LandscapeBlock
        icon="👛"
        label="Wallets"
        items={[
          { name: "MetaMask", href: "https://metamask.io" },
          { name: "Rabby", href: "https://rabby.io" },
          { name: "Safe", href: "https://safe.global" },
          { name: "Coinbase Wallet", href: "https://www.coinbase.com/wallet" },
        ]}
      />
      <LandscapeBlock
        icon="🔮"
        label="Oracles"
        items={[
          { name: "Chainlink", href: "https://chain.link" },
          { name: "Pyth", href: "https://www.pyth.network" },
          { name: "RedStone", href: "https://www.redstone.finance" },
        ]}
      />
      <LandscapeBlock
        icon="🛰️"
        label="RPC / Indexing"
        items={[
          { name: "Alchemy", href: "https://www.alchemy.com" },
          { name: "Infura", href: "https://www.infura.io" },
          { name: "The Graph", href: "https://thegraph.com" },
          { name: "QuickNode", href: "https://www.quicknode.com" },
        ]}
      />
      <LandscapeBlock
        icon="🖼️"
        label="NFT / Identity"
        items={[
          { name: "OpenSea", href: "https://opensea.io" },
          { name: "Blur", href: "https://blur.io" },
          { name: "ENS", href: "https://ens.domains" },
        ]}
      />
      <LandscapeBlock
        icon="🛠️"
        label="Dev Tooling & Security"
        items={[
          { name: "Foundry", href: "https://getfoundry.sh" },
          { name: "Hardhat", href: "https://hardhat.org" },
          { name: "OpenZeppelin", href: "https://www.openzeppelin.com" },
          { name: "Tenderly", href: "https://tenderly.co" },
        ]}
      />
    </div>
  </Slide>,

  // Major DeFi protocols
  <Slide key="defi-protocols" section="Ecosystem">
    <SlideTitle
      kicker="Application Layer"
      title="Major DeFi Protocols"
      sub="Categories stay stable even as the leaders inside them rotate."
    />
    <DataTable
      dense
      head={["Category", "Representative Protocols", "What the Contract Does"]}
      rows={[
        ["DEX / AMM", "Uniswap, Curve, Balancer", "Prices swaps from a pool invariant instead of an order book"],
        ["Lending", "Aave, Compound, Morpho, Spark", "Overcollateralized loans with algorithmic rates and liquidation"],
        ["Stablecoins", "USDS (ex-DAI), USDC, USDT, crvUSD", "Peg maintenance via collateral, redemption or reserves"],
        ["Liquid staking", "Lido, Rocket Pool", "Issues a transferable receipt token against staked ETH"],
        ["Restaking", "EigenLayer, Symbiotic", "Reuses staked capital as security for other services"],
        ["Perpetuals", "Hyperliquid, GMX, dYdX", "Funding-rate-based synthetic leverage"],
        ["Yield / vaults", "Yearn, Pendle", "Strategy routing; Pendle splits principal from yield"],
        ["RWA", "Ondo, Centrifuge, Maple", "Tokenized off-chain claims with permissioned transfer logic"],
      ]}
    />
    <Card className="mt-3 tint-indigo md:mt-6">
      <p className="text-base text-body md:text-lg">
        💡 Teaching angle: for each row, name the failure mode — oracle lag,
        peg break, liquidation cascade, validator slashing.
      </p>
    </Card>
  </Slide>,

  // NFT protocols & standards
  <Slide key="nft-protocols" section="Ecosystem">
    <SlideTitle kicker="Application Layer" title="NFT Standards, Markets & What They Became" />
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Standard
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">ERC-721</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          One token, one owner — the base non-fungible interface.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Standard
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">ERC-1155</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Multi-token contract — fungible and non-fungible IDs in one
          deployment, used heavily in games.
        </p>
      </Card>
      <Card className="tint-cyan">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
          Standard
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">ERC-6551</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Token-bound accounts — an NFT gets its own smart account and can
          hold assets itself.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Market
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          Seaport / OpenSea
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Order protocol supporting arbitrary consideration, offers and
          criteria-based bids.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Market
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">Blur</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Trader-focused: bidding pools, aggregated liquidity, lending
          against collections.
        </p>
      </Card>
      <Card>
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-indigo">
          Royalties
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">ERC-2981</div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Signals a royalty amount — enforcement is marketplace policy, not
          protocol law. The core tension.
        </p>
      </Card>
    </div>
    <div className="mt-3 grid grid-cols-1 gap-3 md:mt-6 md:grid-cols-2 md:gap-5">
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          Where it moved
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          From collectibles to credentials
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Ticketing, ENS names, attestations, on-chain identity and
          proof-of-participation — non-transferable and soulbound patterns
          matter more than art floors now.
        </p>
      </Card>
      <Card className="tint-fuchsia">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent-fuchsia">
          Where it moved
        </div>
        <div className="mt-2 text-lg font-semibold text-heading md:text-xl">
          NFTs as position receipts
        </div>
        <p className="mt-1.5 text-sm text-muted md:text-base">
          Uniswap v3 LP positions, vesting claims and RWA deeds are all
          NFTs — the standard outlived the market cycle it was famous for.
        </p>
      </Card>
    </div>
  </Slide>,
];
