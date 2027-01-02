export const WRAP_ARCHIVE_STATS = [
  {
    value: "~25%",
    label: "Collection wrapped",
    detail: "Over nearly 4 years",
  },
  {
    value: "8,888",
    label: "Original Squad NFTs",
    detail: "Launched July 12, 2021",
  },
  {
    value: "Jul 12–13, 2024",
    label: "$FAME snapshot & airdrop",
    detail: "23.5% pool for snapshot holders",
  },
  {
    value: "69 ETH",
    label: "Wrap fee set Jan 1, 2027",
    detail: "Effectively ending new wraps",
  },
] as const;

export const WRAP_ARCHIVE_TIMELINE = [
  {
    date: "July 12, 2021",
    title: "Fame Lady Squad Launches",
    body: "8,888 NFTs launched on Ethereum as the first all-female generative PFP collection.",
    highlight: false,
  },
  {
    date: "August 11, 2021",
    title: "The Historic Community Takeover",
    body: "After the original founders were exposed, control of the collection was handed to an elected community steward—making FLS one of the first community-taken-over NFT projects in Web3.",
    highlight: true,
  },
  {
    date: "Late 2022 – April 20, 2023",
    title: "Fame Lady Society & The Wrap Go Live",
    body: "When sole stewardship of the original contract became stalemated, the community (led by developer 0xflick) built a modern, multi-sig-stewarded wrapper contract so holders could reclaim control while keeping their exact artwork and token ID. Token #614 became the very first wrap on April 20, 2023 (Ethereum block 17,087,773).",
    highlight: true,
  },
  {
    date: "April 27, 2023",
    title: "Public Launch Day Surge",
    body: "500 Ladies were wrapped in a single day after the launch countdown ended at 17:20 UTC—the busiest day in the wrap's history.",
    highlight: false,
  },
  {
    date: "July 8, 2023",
    title: "1,000th Wrap",
    body: "Token #2464 marked the 1,000th Lady wrapped onto the community contract, less than three months after launch.",
    highlight: false,
  },
  {
    date: "November 30, 2023",
    title: "Second-Busiest Wrap Day",
    body: "Momentum surged again with 202 Ladies wrapped in a single day.",
    highlight: false,
  },
  {
    date: "January 1, 2024",
    title: "1,500th Wrap",
    body: "Token #483 kicked off 2024 by crossing 1,500 wrapped Ladies.",
    highlight: false,
  },
  {
    date: "July 12–13, 2024",
    title: "$FAME Launches & Airdrop Snapshot",
    body: "On the 3rd anniversary of the original launch, $FAME debuted on Base as a DN404 token (888M supply backing 888 Society NFTs). Eligibility for the $FAME airdrop was based on holding a wrapped Lady in the July 12, 2024 snapshot ahead of the July 13 distribution.",
    highlight: true,
  },
  {
    date: "January 1, 2027",
    title: "The Wrap Closes",
    body: "After supporting the transition for nearly four years, Fame Lady Society raised the wrap fee to 69 ETH and retired the wrap, Save a Lady, and unwrap frontends. This legacy page stays up so old links land on our history instead of a dead end.",
    highlight: true,
  },
] as const;

export const WRAP_MILESTONES = [
  {
    date: "April 20, 2023",
    stat: "Token #614",
    label: "First wrap ever",
    detail: "Ethereum block 17,087,773",
  },
  {
    date: "April 27, 2023",
    stat: "500 wrapped",
    label: "Busiest single day",
    detail: "Public launch surge after 17:20 UTC",
  },
  {
    date: "July 8, 2023",
    stat: "1,000th wrap",
    label: "Token #2464",
    detail: "Under 3 months after launch",
  },
  {
    date: "November 30, 2023",
    stat: "202 wrapped",
    label: "Second-busiest day",
    detail: "Largest single-day surge after launch",
  },
  {
    date: "January 1, 2024",
    stat: "1,500th wrap",
    label: "Token #483",
    detail: "Crossed to start 2024",
  },
  {
    date: "July 12, 2024",
    stat: "1,759 wrapped",
    label: "Pre-launch snapshot",
    detail: "209 unique wallets (2 unwrapped by then)",
  },
] as const;

export const WRAP_SNAPSHOT_HIGHLIGHTS = [
  {
    eyebrow: "$FAME Airdrop",
    title: "Rewarding early wrappers & rarity",
    body: "The July 2024 airdrop set aside 23.5% of the 888,000,000 $FAME supply for FLS holders (plus 1.5% for sister collections Hunnys, Mermaids, and MetaVixens). Allocation weights boosted both rarer Ladies (OG Rank 3x) and earlier wraps (OG Age 2x).",
  },
  {
    eyebrow: "Collector Snapshot",
    title: "Grails joined early",
    body: "In the July 12, 2024 pre-launch snapshot, 1,759 Ladies had been wrapped across 209 unique wallets—with only 2 unwrapped by that point. Even OG Rank #1 (Token #3703) and #2 (Token #8028), plus #4 (#2519), #5 (#2236), and #7 (#4534), were wrapped.",
  },
  {
    eyebrow: "Wrap-Era Ecosystem",
    title: "More than just a wrapper",
    body: "Over the years the community shipped Save a Lady (one-click sweep and wrap), a Wrap & Donate community vault, and FLS Profiles—on-chain commit/reveal identity records gated by wrapped Society ownership.",
  },
] as const;

export const WRAP_CONTRACTS = [
  {
    label: "Original Fame Lady Squad (Ethereum)",
    address: "0xf3E6DbBE461C6fa492CeA7Cb1f5C5eA660EB1B47",
  },
  {
    label: "Wrapped Fame Lady Society (Ethereum)",
    address: "0x6cf4328f1ea83b5d592474f9fcdc714faafd1574",
  },
  {
    label: "Wrap & Donate Vault (Ethereum)",
    address: "0x582097Da47E57FD6DBBc5261560CC087631f4FcD",
  },
  {
    label: "Save a Lady (Ethereum)",
    address: "0xf16ef5C8f8BAcb7E682356D2eb80374E493BbFb4",
  },
] as const;
