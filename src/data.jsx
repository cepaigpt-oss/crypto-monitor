// Fictional ticker universe — avoids implying real forecasts for real coins
const FORECAST_DATE = "Apr 19, 2026 · 14:22 UTC";

// Generate a deterministic 24-point sparkline from a seed — trending upward
function sparkline(seed, points=24, trend=1, volatility=0.08) {
  const out = [];
  let v = 100;
  let s = seed;
  for (let i = 0; i < points; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280 - 0.5;
    v += r * volatility * 100 + trend;
    out.push(v);
  }
  return out;
}

// Each coin is fabricated. Forecasts are illustrative.
const COINS = [
  {
    sym: "PHAETON", name: "Phaeton Network", cat: "Rollup / L2",
    price: 2.147, forecast: 18.6, confidence: 0.82, vol24h: 412,
    spark: sparkline(11, 24, 0.42, 0.9),
    signals: { momentum: 88, volume: 94, social: 76, onchain: 81, whale: 68, news: 90 },
    why: "Mainnet v2 ships at 02:00 UTC tomorrow; a 14,200-address airdrop snapshot closed six hours ago and exchanges are already staging withdrawals.",
    deep: {
      headline: "A rollup upgrade, a closed snapshot, and quiet exchange wallets",
      body: "Phaeton's sequencer decentralization proposal passed governance Monday with 94% approval. Snapshot closed at 08:11 UTC today. Three top-ten exchanges have drained 41% of hot-wallet PHAETON into cold storage, historically a 72-hour precursor to listing bumps. Social mentions up 6.4× week-over-week, concentrated on technical rather than speculative accounts.",
      catalysts: [
        { when: "T−11h", what: "Mainnet v2 activation at block 9,441,200" },
        { when: "T−4h",  what: "Foundation AMA, 50k pre-registered" },
        { when: "T+18h", what: "Airdrop distribution completes" }
      ],
      risks: "Sell-the-news on airdrop claim. Historical comps see 22–34% retrace within 48h of distribution."
    }
  },
  {
    sym: "NOVARA", name: "Novara Compute", cat: "AI / DePIN",
    price: 0.634, forecast: 15.2, confidence: 0.77, vol24h: 288,
    spark: sparkline(23, 24, 0.34, 0.85),
    signals: { momentum: 81, volume: 88, social: 92, onchain: 74, whale: 72, news: 65 },
    why: "GPU supply commitment from a top-3 cloud provider leaked in a repo commit; social velocity on X has 9× its 30-day baseline.",
    deep: {
      headline: "A GitHub commit nobody was supposed to push",
      body: "A branch named 'aws-ingress-prod' appeared on Novara's monorepo at 03:47 UTC and was force-deleted 11 minutes later. Screenshots captured a config block referencing 14,000 H100-equivalent nodes. Social reach on X/Farcaster is 9.1× baseline, and wallet activity on the staking contract jumped to an all-time high in the last four hours.",
      catalysts: [
        { when: "T−20h", what: "Expected partnership announcement at token2049 side event" },
        { when: "T+6h",  what: "Quarterly burn — 2.1% of circulating supply" }
      ],
      risks: "Leak may be disavowed. Funding rates turned positive fast — short-squeeze reversal risk elevated."
    }
  },
  {
    sym: "ATLAS", name: "Atlas Stable", cat: "Stable / RWA",
    price: 11.82, forecast: 13.9, confidence: 0.69, vol24h: 164,
    spark: sparkline(47, 24, 0.3, 0.6),
    signals: { momentum: 72, volume: 64, social: 55, onchain: 89, whale: 85, news: 58 },
    why: "On-chain treasury inflow of $44M in 6 hours from three previously dormant addresses linked to a sovereign wealth allocator.",
    deep: {
      headline: "Dormant whales, awake again",
      body: "Three addresses tagged by Arkham as 'ADIA-linked' moved a combined 44.1M USD equivalent into ATLAS's RWA vault between 06:00 and 12:00 UTC. The last time these addresses were active was Q4 2024, preceding a 31% rally over 48 hours. TVL is up 8.2% intraday. Yield curve on Atlas T-bill vault flattened, suggesting accumulation rather than farming.",
      catalysts: [
        { when: "T+2h",  what: "Fed minutes release — dovish tilt expected" },
        { when: "T+14h", what: "ATLAS governance vote on U.S. Treasury tranche expansion" }
      ],
      risks: "Whale attribution is probabilistic. If addresses are market-makers, flow is neutral."
    }
  },
  {
    sym: "LUMEN", name: "Lumen Protocol", cat: "DeFi / Perps",
    price: 3.91, forecast: 12.4, confidence: 0.71, vol24h: 221,
    spark: sparkline(91, 24, 0.26, 0.7),
    signals: { momentum: 79, volume: 82, social: 61, onchain: 77, whale: 69, news: 54 },
    why: "Fee-switch governance vote closes in 18 hours with 91% Yes; token holders become direct fee beneficiaries.",
    deep: {
      headline: "The fee switch, finally",
      body: "LMN-IP-12 passes the quorum threshold at 02:14 UTC with 91.4% in favor. If enacted, 55% of perp fees route to stakers — current fee run-rate implies a 14.3% native yield. Three-day open interest up 38%; long/short ratio neutral at 1.04.",
      catalysts: [
        { when: "T+18h", what: "IP-12 execution window opens" }
      ],
      risks: "Execution requires multisig timelock (48h). Immediate price response may be muted."
    }
  },
  {
    sym: "ORION", name: "Orion Bridge", cat: "Interop",
    price: 0.212, forecast: 11.8, confidence: 0.58, vol24h: 96,
    spark: sparkline(13, 24, 0.2, 0.9),
    signals: { momentum: 68, volume: 71, social: 74, onchain: 62, whale: 54, news: 81 },
    why: "Chain integration with a top-5 L1 leaked via a Solidity verification on Etherscan 40 minutes ago.",
  },
  {
    sym: "KITE", name: "Kite Markets", cat: "DEX",
    price: 1.47, forecast: 11.2, confidence: 0.64, vol24h: 139,
    spark: sparkline(77, 24, 0.22, 0.65),
    signals: { momentum: 74, volume: 79, social: 58, onchain: 72, whale: 63, news: 49 },
    why: "Volume on KITE's Solana deployment doubled in 24h, crossing a historical continuation threshold.",
  },
  {
    sym: "HALO", name: "Halo Staking", cat: "LSD",
    price: 22.14, forecast: 10.9, confidence: 0.66, vol24h: 118,
    spark: sparkline(5, 24, 0.21, 0.55),
    signals: { momentum: 71, volume: 58, social: 47, onchain: 84, whale: 79, news: 42 },
    why: "ETH validator entry queue empty for the first time in 8 weeks — restaking rewards compressing toward HALO.",
  },
  {
    sym: "VANTA", name: "Vanta ZK", cat: "ZK / Privacy",
    price: 0.891, forecast: 10.7, confidence: 0.62, vol24h: 73,
    spark: sparkline(41, 24, 0.2, 0.8),
    signals: { momentum: 66, volume: 62, social: 81, onchain: 58, whale: 44, news: 69 },
    why: "Cited in a U.S. Treasury rulemaking draft as a 'compliant privacy reference implementation.'",
  },
  {
    sym: "MERIDIAN", name: "Meridian", cat: "L1",
    price: 6.08, forecast: 10.4, confidence: 0.59, vol24h: 202,
    spark: sparkline(31, 24, 0.18, 0.7),
    signals: { momentum: 64, volume: 68, social: 52, onchain: 71, whale: 67, news: 44 },
    why: "Active address count on Meridian is +54% week-over-week; fee revenue at all-time high.",
  },
  {
    sym: "POLARIS", name: "Polaris DAO", cat: "Governance",
    price: 0.047, forecast: 10.2, confidence: 0.54, vol24h: 41,
    spark: sparkline(19, 24, 0.16, 1.1),
    signals: { momentum: 58, volume: 72, social: 86, onchain: 49, whale: 38, news: 62 },
    why: "Community-led buyback program began depositing to exchanges with clear sell-wall reduction.",
  },
  {
    sym: "ZEPHYR", name: "Zephyr Chain", cat: "L2",
    price: 0.318, forecast: 10.1, confidence: 0.57, vol24h: 87,
    spark: sparkline(67, 24, 0.17, 0.9),
    signals: { momentum: 62, volume: 71, social: 44, onchain: 68, whale: 52, news: 39 },
    why: "TVL migrating in from two rival L2s after gas-subsidy program launched yesterday.",
  },
  {
    sym: "ARGON", name: "Argon Finance", cat: "Lending",
    price: 4.56, forecast: 10.0, confidence: 0.53, vol24h: 54,
    spark: sparkline(3, 24, 0.15, 0.6),
    signals: { momentum: 61, volume: 48, social: 41, onchain: 74, whale: 61, news: 37 },
    why: "Utilization rate on Argon's USDC pool hit 97% — borrow demand spiking.",
  },
  {
    sym: "SIGIL", name: "Sigil Games", cat: "GameFi",
    price: 0.091, forecast: 9.8, confidence: 0.49, vol24h: 38,
    spark: sparkline(53, 24, 0.14, 1.3),
    signals: { momentum: 52, volume: 64, social: 78, onchain: 39, whale: 31, news: 58 },
    why: "Flagship title crossed 100k concurrent players; in-game token sink activated yesterday.",
  },
  {
    sym: "TESSERACT", name: "Tesseract", cat: "Modular DA",
    price: 8.22, forecast: 9.6, confidence: 0.55, vol24h: 112,
    spark: sparkline(29, 24, 0.14, 0.7),
    signals: { momentum: 58, volume: 56, social: 48, onchain: 72, whale: 67, news: 41 },
    why: "Data-availability throughput benchmark published — 3.1× closest competitor.",
  },
  {
    sym: "CAIRO", name: "Cairo Labs", cat: "ZK Proving",
    price: 1.13, forecast: 9.3, confidence: 0.51, vol24h: 66,
    spark: sparkline(83, 24, 0.13, 0.8),
    signals: { momentum: 54, volume: 49, social: 62, onchain: 58, whale: 44, news: 47 },
    why: "First zkVM partnership with a non-crypto SaaS — press embargo lifts tonight.",
  },
  {
    sym: "RUNE", name: "Rune Oracle", cat: "Oracles",
    price: 13.4, forecast: 9.1, confidence: 0.48, vol24h: 82,
    spark: sparkline(37, 24, 0.12, 0.55),
    signals: { momentum: 56, volume: 44, social: 39, onchain: 68, whale: 58, news: 35 },
    why: "Feed count expanded to 1,400 pairs; usage up 22% sequentially.",
  },
  {
    sym: "WARDEN", name: "Warden Security", cat: "Restaking",
    price: 2.81, forecast: 8.9, confidence: 0.46, vol24h: 71,
    spark: sparkline(59, 24, 0.12, 0.75),
    signals: { momentum: 51, volume: 54, social: 42, onchain: 64, whale: 56, news: 33 },
    why: "Operator slashing framework goes live, unlocking institutional restaking flow.",
  },
  {
    sym: "BLOOM", name: "Bloom Social", cat: "SocialFi",
    price: 0.027, forecast: 8.7, confidence: 0.43, vol24h: 29,
    spark: sparkline(71, 24, 0.11, 1.2),
    signals: { momentum: 48, volume: 61, social: 83, onchain: 32, whale: 24, news: 51 },
    why: "DAU crossed 400k; creator-tipping volume up 4× week-over-week.",
  },
  {
    sym: "CINDER", name: "Cinder Yield", cat: "Yield",
    price: 0.412, forecast: 8.4, confidence: 0.41, vol24h: 22,
    spark: sparkline(43, 24, 0.1, 0.8),
    signals: { momentum: 44, volume: 38, social: 33, onchain: 61, whale: 49, news: 28 },
    why: "Vault APY normalized to 24% — rare for a non-incentivized product.",
  },
  {
    sym: "QUANTA", name: "Quanta Derivatives", cat: "Options",
    price: 1.84, forecast: 8.2, confidence: 0.44, vol24h: 48,
    spark: sparkline(97, 24, 0.09, 0.7),
    signals: { momentum: 47, volume: 46, social: 39, onchain: 52, whale: 41, news: 31 },
    why: "24h options volume cleared $120M; implied vol regime shift suggests large buyer.",
  }
];

window.CRYPTO_DATA = { COINS, FORECAST_DATE };
