import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const legacyWrapMetadata: Metadata = {
  title: "404 · Wrap Closed | Fame Lady Society",
  description:
    "The Fame Lady Society wrap closed on January 1, 2027. Explore the history of the community wrap, the July 2024 $FAME airdrop snapshot, and where to go next.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "The Wrap Is Closed | Fame Lady Society",
    description:
      "Archive of the Fame Lady Society community wrap (April 2023 – January 1, 2027). Continue to Fame Lady Society home or $FAME.",
    images: [
      {
        url: "/images/reveal/fls_wrap.png",
        width: 440,
        height: 800,
        alt: "Fame Lady Society wrap archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@fameladysociety",
    title: "The Wrap Is Closed | Fame Lady Society",
    description:
      "Archive of the Fame Lady Society community wrap (April 2023 – January 1, 2027).",
    images: ["/images/reveal/fls_wrap.png"],
  },
};

const STATS = [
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

const TIMELINE = [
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

const SNAPSHOT_HIGHLIGHTS = [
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

const CONTRACTS = [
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

export function LegacyWrapPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#06060a] dark:text-slate-100">
      {/* Ambient gradient glow matching Lore & FAQ */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,77,255,0.12),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,77,255,0.14),transparent_60%)]"
      />

      {/* Minimal top nav */}
      <header className="relative z-10 border-b border-slate-200/80 bg-white/75 backdrop-blur-md dark:border-white/10 dark:bg-[#06060a]/75">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="text-sm font-bold tracking-tight text-slate-900 transition-colors hover:text-[#c44dff] dark:text-white dark:hover:text-[#ff6b9d]"
          >
            Fame Lady Society
          </Link>
          <nav
            aria-label="Primary"
            className="flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <Link
              href="/"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/fame"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              $FAME
            </Link>
            <Link
              href="/lore"
              className="hidden transition-colors hover:text-slate-950 dark:hover:text-white sm:inline"
            >
              Lore
            </Link>
            <Link
              href="/faq"
              className="hidden transition-colors hover:text-slate-950 dark:hover:text-white sm:inline"
            >
              FAQ
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        {/* Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#c44dff]/30 bg-[#c44dff]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#9b2fd6] dark:text-[#e59cff]">
              <span>404 · Legacy Page</span>
              <span aria-hidden="true">•</span>
              <span>Wrap Closed Jan 1, 2027</span>
            </p>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              The Wrap Is{" "}
              <span className="bg-gradient-to-r from-[#be185d] via-[#7e22ce] to-[#4338ca] bg-clip-text text-transparent dark:from-[#ff6b9d] dark:via-[#c44dff] dark:to-[#6b5bff]">
                Closed.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              You followed an old link to the Fame Lady Society wrap page. We
              ended wrap support on <strong>January 1, 2027</strong> (setting
              the wrap fee to <strong>69 ETH</strong>) and retired the wrap,
              Save a Lady, and unwrap frontends. This page preserves the history
              of the wrap and points you to where the Society lives today.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/fame"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#ffd700] to-[#ff8c00] px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:from-[#ffe033] hover:to-[#ffa033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
              >
                Explore $FAME →
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:border-[#c44dff] hover:text-[#9b2fd6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44dff] dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-[#c44dff] dark:hover:bg-white/10"
              >
                Back to Home
              </Link>
            </div>

            <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
              Looking for more context? Read the full{" "}
              <Link
                href="/lore"
                className="font-semibold text-[#9b2fd6] underline decoration-[#c44dff]/40 underline-offset-4 hover:decoration-[#c44dff] dark:text-[#e59cff]"
              >
                Society Lore
              </Link>{" "}
              or check the{" "}
              <Link
                href="/faq"
                className="font-semibold text-[#9b2fd6] underline decoration-[#c44dff]/40 underline-offset-4 hover:decoration-[#c44dff] dark:text-[#e59cff]"
              >
                FAQ
              </Link>
              .
            </p>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
              <Image
                src="/images/reveal/fls_wrap.png"
                alt="Fame Lady Society wrap archive artwork"
                width={320}
                height={582}
                priority
                className="h-auto w-full max-w-[260px] rounded-xl object-cover sm:max-w-[300px]"
              />
              <figcaption className="mt-3 text-center text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
                #itsawrap · April 2023 – January 2027
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Key Stats */}
        <section
          aria-label="Wrap era statistics"
          className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200/90 bg-white/90 p-5 shadow-sm shadow-slate-900/[0.03] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <p className="bg-gradient-to-r from-[#be185d] via-[#7e22ce] to-[#4338ca] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl dark:from-[#ff6b9d] dark:via-[#c44dff] dark:to-[#6b5bff]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </section>

        {/* History Timeline */}
        <section aria-labelledby="wrap-history-heading" className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b2fd6] dark:text-[#e59cff]">
              Archive Timeline
            </p>
            <h2
              id="wrap-history-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white"
            >
              History of the Wrap
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Built by the community to take control of the original collection,
              the wrap carried Fame Lady Squad into Fame Lady Society for almost
              four years.
            </p>
          </div>

          <ol className="mt-10 space-y-5 border-l-2 border-slate-200 pl-6 dark:border-white/15">
            {TIMELINE.map((entry) => (
              <li key={entry.date} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 ${
                    entry.highlight
                      ? "border-[#c44dff] bg-[#ff6b9d]"
                      : "border-slate-400 bg-white dark:border-slate-500 dark:bg-[#06060a]"
                  }`}
                />
                <div
                  className={`rounded-xl border p-5 ${
                    entry.highlight
                      ? "border-[#c44dff]/30 bg-white shadow-sm dark:border-[#c44dff]/30 dark:bg-white/[0.04]"
                      : "border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9b2fd6] dark:text-[#e59cff]">
                    {entry.date}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-950 dark:text-white">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Notable Highlights */}
        <section aria-labelledby="wrap-highlights-heading" className="mt-20">
          <h2
            id="wrap-highlights-heading"
            className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
          >
            Notable Moments &amp; Details
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SNAPSHOT_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/[0.03] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9b2fd6] dark:text-[#e59cff]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* On-chain record */}
        <section
          aria-labelledby="contracts-heading"
          className="mt-16 rounded-2xl border border-slate-200/90 bg-white/90 p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.03]"
        >
          <h2
            id="contracts-heading"
            className="text-lg font-bold text-slate-950 dark:text-white"
          >
            Preserved On-Chain Contracts
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            The contracts remain permanently on Ethereum. Already-wrapped Fame
            Lady Society NFTs continue to live on the community contract.
          </p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {CONTRACTS.map((contract) => (
              <div
                key={contract.address}
                className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-black/30"
              >
                <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {contract.label}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`https://etherscan.io/address/${contract.address}`}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all font-mono text-xs text-[#7c3aed] underline decoration-[#7c3aed]/30 underline-offset-2 hover:decoration-[#7c3aed] dark:text-[#d8b4fe]"
                  >
                    {contract.address}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Bottom CTA */}
        <section className="mt-16 rounded-2xl border border-[#c44dff]/25 bg-gradient-to-br from-[#ff6b9d]/[0.08] via-[#c44dff]/[0.08] to-[#6b5bff]/[0.08] p-8 text-center sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            Where to go next
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Fame Lady Society continues on Base with $FAME, the Society
            Marketplace, and a volunteer-run community.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/fame"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#ffd700] to-[#ff8c00] px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:from-[#ffe033] hover:to-[#ffa033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8c00]"
            >
              Explore $FAME →
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:border-[#c44dff] hover:text-[#9b2fd6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44dff] dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:border-[#c44dff] dark:hover:bg-white/15"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
