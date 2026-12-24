export const X_URL = "https://x.com/AkiraRyukyu";
export const X_DM_URL = "https://x.com/messages/compose?recipient_id=1415236671986012160";
export const GITHUB_URL = "https://github.com/AkiraRyukyuu";
export const TELEGRAM_URL = "https://t.me/ryukyu113";

export const FOLLOWERS = 66434;
export const FOLLOWERS_AS_OF = "Dec 24, 2026";

export type Campaign = {
  name: string;
  handle: string;
  kind: string;
  desc: string;
  image?: string;
  video?: string;
  poster?: string;
  xUrl?: string;
};

export const campaigns: Campaign[] = [
  {
    name: "Teneo Protocol",
    handle: "@teneo_protocol",
    kind: "Explainer posts + visuals",
    desc: "A series of first-person posts on residential connections, Beacon and live web data for AI, each with a custom visual.",
    image: "/work/teneo.webp",
  },
  {
    name: "Primus Labs",
    handle: "@primus_labs",
    kind: "Educational posts + product videos",
    desc: "Posts on confidential finance for institutions (zkTLS + FHE), paired with smooth 60fps explainer videos.",
    image: "/work/primus.webp",
    xUrl: "https://x.com/AkiraRyukyu/status/2134875254556426553",
  },
  {
    name: "RNT Lend",
    handle: "@rntprotocol",
    kind: "Quote posts + product video",
    desc: "Quote posts on stablecoin yield, plus a clean product-style video with animated UI, odometer numbers and voiceover.",
    image: "/work/rnt.webp",
  },
  {
    name: "EVEDEX",
    handle: "@EVEDEX",
    kind: "Quote posts + visuals",
    desc: "Quote posts on Points rounds, fee cashback and the trader relief airdrop, with bold campaign visuals.",
    image: "/work/evedex.webp",
    xUrl: "https://x.com/AkiraRyukyu/status/2132792071303970838",
  },
  {
    name: "MMIX",
    handle: "@MMIX_io",
    kind: "Creator kit posts",
    desc: "Chill, conversational posts on why MMIX built a chain for real-world assets, with branded visuals.",
    image: "/work/mmix.webp",
    xUrl: "https://x.com/AkiraRyukyu/status/2135956508911546710",
  },
  {
    name: "Globe",
    handle: "@globemkts",
    kind: "Launch posts + visuals",
    desc: "Launch-window posts on social, multiplayer trading and onchain reputation, with a custom image.",
    image: "/work/globe.webp",
  },
  {
    name: "Bagel",
    handle: "@bagel_win",
    kind: "Campaign posts + infographics",
    desc: "Posts on mobile-first social trading, the Rewards Center and AI Insights, with infographic-style visuals.",
    image: "/work/bagel.webp",
  },
  {
    name: "Canborsa DEX",
    handle: "@Canborsa_DEX",
    kind: "Explain Like I'm Five posts",
    desc: "Beginner-friendly explainers on gold perps and CC as collateral, with simple visuals of the key points.",
    image: "/work/canborsa.webp",
  },
  {
    name: "Atoma",
    handle: "@atoma_fi",
    kind: "Campaign posts + videos",
    desc: "Posts on the Atoma Index and RWA vaults, with reference-matched motion videos.",
    video: "/media/atoma.mp4",
    poster: "/media/atoma-poster.jpg",
  },
  {
    name: "RealFi",
    handle: "@realfi_co",
    kind: "Ethereum launch posts",
    desc: "A first-person quote post on staking USDrf for the Ethereum launch, using my own staked position as the visual.",
    image: "/work/realfi.webp",
    xUrl: "https://x.com/AkiraRyukyu/status/2132884809689260179",
  },
  {
    name: "CoinGecko",
    handle: "@coingecko",
    kind: "Creator campaign + hackathon build",
    desc: "Build-in-public posts about Gecko Sentinel for the CoinGecko x Superteam Long Tail hackathon.",
    image: "/work/coingecko.webp",
  },
  {
    name: "Emergent",
    handle: "@EmergentLabs",
    kind: "AI Video Fest entry",
    desc: "A Dark Fantasy Xianxia Cultivator video made with Emergent's Video Agent, entered in the AI Video Fest.",
    image: "/work/emergent.webp",
    xUrl: "https://x.com/AkiraRyukyu/status/2133134481959854471",
  },
];

export const builds = [
  {
    name: "VeilDrop",
    tag: "BNB Chain Privacy Hackathon · AnomaPay track",
    desc: "Private giveaway claim links on BNB Chain. Creators shield USDT and generate one-time private claim links, so winners don't have to drop their wallet in the replies and get doxxed on BscScan.",
    stack: ["Next.js", "AnomaPay SDK", "BNB Chain", "Vercel"],
    live: "https://veildrop-pi.vercel.app",
    code: "https://github.com/AkiraRyukyuu/veildrop",
    image: "/work/veildrop.webp",
    accent: "#5ef2c4",
  },
  {
    name: "Gecko Sentinel",
    tag: "CoinGecko x Superteam Long Tail · AI Agents track",
    desc: "An AI agent that watches the tokens in your Solana wallet using CoinGecko onchain data, and tells you in plain language what changed and what needs attention. Read-only, no private keys.",
    stack: ["AI agent", "CoinGecko API", "Solana", "Vercel"],
    live: "https://gecko-sentinel.vercel.app",
    code: "https://github.com/AkiraRyukyuu/gecko-sentinel",
    image: "/work/gecko.webp",
    accent: "#a895ff",
  },
];

export const posts = [
  {
    id: "2133134481959854471",
    label: "Emergent AI Video Fest",
    text: "Dark Fantasy Xianxia Cultivator. I made this with Video Agent on Emergent, and it's in the running at the AI Video Fest.",
    media: "Video",
    views: "60K",
    likes: 320,
    replies: 100,
  },
  {
    id: "2134875254556426553",
    label: "Primus Labs",
    text: "Ever moved funds and realized anyone can see the amount? I keep thinking about that, especially for a fund.",
    media: "Image",
    views: "43K",
    likes: 320,
    replies: 142,
  },
  {
    id: "2132398475149033804",
    label: "Teneo Protocol",
    text: "Giving an AI agent a real phone is cool, but it still needs to see the web the way a local person does.",
    media: "Image",
    views: "45K",
    likes: 235,
    replies: 121,
  },
  {
    id: "2133902532263150020",
    label: "VeilDrop launch",
    text: "Every time I see a crypto giveaway on X, winners drop their 0x wallets in the replies and suddenly BscScan doxxes everyone who won.",
    media: "Video",
    views: "18K",
    likes: 117,
    replies: 37,
  },
  {
    id: "2132884809689260179",
    label: "RealFi",
    text: "Followed this exact guide and staked my first USDrf on RealFi today, and honestly easier than I expected.",
    media: "Image",
    views: "37K",
    likes: 85,
    replies: 36,
  },
  {
    id: "2135956508911546710",
    label: "MMIX",
    text: "Been looking into MMIX lately, and I kinda like how they're thinking about real world assets.",
    media: "Image",
    views: "2.7K",
    likes: 136,
    replies: 120,
  },
];

export const videos = [
  {
    title: "RNT Lend product video",
    sub: "Clean product-video style: minimal dark UI, odometer numbers, beat-synced cuts, female voiceover.",
    src: "/media/rnt-lend.mp4",
    poster: "/media/rnt-poster.jpg",
  },
  {
    title: "Primus: pluggable privacy layer",
    sub: "60fps reference-matched explainer on zkTLS + FHE for confidential finance.",
    src: "/media/primus-layer.mp4",
    poster: "/media/primus-poster.jpg",
  },
  {
    title: "Atoma campaign video",
    sub: "Smooth motion video for the Atoma Index and RWA vaults.",
    src: "/media/atoma.mp4",
    poster: "/media/atoma-poster.jpg",
  },
];

export const services = [
  {
    title: "Project explainers",
    desc: "Threads, posts and quote posts that break down your product in plain, first-person language people actually read.",
    icon: "pen",
  },
  {
    title: "Campaign content",
    desc: "Brief-compliant creator kit posts with custom visuals, written in a casual tone that sounds like a real person.",
    icon: "spark",
  },
  {
    title: "Short product videos",
    desc: "Smooth 60fps videos with animated UI, beat-synced cuts, voiceover and branded visuals for launches and features.",
    icon: "play",
  },
  {
    title: "Building onchain tools",
    desc: "I also ship: web apps and AI agents like VeilDrop and Gecko Sentinel, vibe coded with an AI assistant.",
    icon: "code",
  },
];
