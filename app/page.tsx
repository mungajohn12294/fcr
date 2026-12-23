"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownRight, ArrowLeftRight, ArrowRight, ArrowUpRight, Check, ChevronDown, ChartCandlestick, Copy, ExternalLink, Eye, Flame, Menu, ShieldCheck, Wallet, X } from "lucide-react";

const MINT = process.env.NEXT_PUBLIC_FCR_MINT?.trim() || "";
const X_URL = process.env.NEXT_PUBLIC_FCR_X_URL || "#community";
const TG_URL = process.env.NEXT_PUBLIC_FCR_TELEGRAM_URL || "#community";
const TARGET = new Date("2027-01-03T17:00:00Z"); // Noon US Eastern (EST) on Jan 3, 2027.

function fmt(value?: string | number, digits = 6) {
  if (value === undefined || value === null || value === "") return "—";
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  return n < 1 ? `$${n.toFixed(digits)}` : `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export default function Home() {
  const [now, setNow] = useState(Date.now());
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [market, setMarket] = useState<{ priceUsd?: string; fdv?: number; volume?: number; liquidity?: number; change?: number; pairUrl?: string } | null>(null);
  const [marketStatus, setMarketStatus] = useState(MINT ? "Loading market data" : "Configure a verified mint address");

  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  useEffect(() => {
    if (!MINT) return;
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${MINT}`, { cache: "no-store" });
        if (!res.ok) throw new Error("Market feed unavailable");
        const data = await res.json();
        const pairs = (data.pairs || []).filter((p: any) => p.chainId === "solana");
        pairs.sort((a: any, b: any) => Number(b.liquidity?.usd || 0) - Number(a.liquidity?.usd || 0));
        const p = pairs[0];
        if (!alive) return;
        if (!p) { setMarketStatus("No indexed Solana market found yet"); return; }
        setMarket({ priceUsd: p.priceUsd, fdv: p.fdv, volume: p.volume?.h24, liquidity: p.liquidity?.usd, change: p.priceChange?.h24, pairUrl: p.url });
        setMarketStatus("Live data · DexScreener");
      } catch { if (alive) setMarketStatus("Live market feed temporarily unavailable"); }
    };
    load(); const id = setInterval(load, 60000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const countdown = useMemo(() => {
    const diff = Math.max(0, TARGET.getTime() - now);
    return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, mins: Math.floor(diff / 60000) % 60, secs: Math.floor(diff / 1000) % 60, passed: diff === 0 };
  }, [now]);

  async function copyMint() {
    if (!MINT) return;
    try { await navigator.clipboard.writeText(MINT); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  }

  const nav = [{ href: "#countdown", label: "Countdown" }, { href: "#thesis", label: "Thesis" }, { href: "#watchlist", label: "Watchlist" }, { href: "#buy", label: "How to buy" }, { href: "#token", label: "Token" }, { href: "#faq", label: "FAQ" }];
  const tradingLinks = MINT ? [
    { label: "Buy on Pump.fun", href: `https://pump.fun/coin/${MINT}`, icon: <Flame size={18} aria-hidden="true"/> },
    { label: "DexScreener chart", href: market?.pairUrl || `https://dexscreener.com/solana/${MINT}`, icon: <ChartCandlestick size={18} aria-hidden="true"/> },
    { label: "Birdeye chart", href: `https://birdeye.so/token/${MINT}?chain=solana`, icon: <Eye size={18} aria-hidden="true"/> },
    { label: "Swap on Jupiter", href: `https://jup.ag/swap/SOL-${MINT}`, icon: <ArrowLeftRight size={18} aria-hidden="true"/> },
  ] : [];
  const faqs = [
    ["Is FCR an official government token?", "No. FCR is an independent community token and is not affiliated with, endorsed by, or operated by the United States Government, Congress, the Treasury, or the Federal Reserve."],
    ["Does FCR have government backing or a price floor?", "No. No government allocation, backing, redemption right, or price floor exists. Any reserve-allocation scenario discussed by the community is hypothetical and is not a promise or forecast."],
    ["What does holding FCR give me?", "FCR is a community token. Holding it does not give you equity, ownership of a fund, a claim on public money, Bitcoin reserves, profits, or any government asset."],
    ["Where can I verify the token?", "Use the published mint address to inspect the token on Solana Explorer and verify supply, authorities, holders, liquidity, and market pairs independently."],
    ["Can I lose my money?", "Yes. Crypto assets are volatile and speculative. You may lose some or all of the amount you spend. Only interact with the verified mint address and never share your wallet recovery phrase."],
    ["Why January 3, 2027?", "It is the expected start date of the 120th US Congress under the constitutional schedule, absent a law setting a different date. It is a narrative milestone, not a confirmed FCR event or funding date."]
  ];

  return <main>
    <div className="topline"><span className="pulse" /> COMMUNITY PROJECT <span className="top-divider">/</span> SOLANA TOKEN <span className="top-divider">/</span> JAN 03, 2027 WATCH</div>
    <header className="header wrap">
      <a href="#top" className="brand"><span className="brand-coin">FCR</span><span className="brand-name">FEDERAL CRYPTO<br/><b>RESERVE</b></span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>{nav.map(n => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}</nav>
      <div className="header-actions"><a className="button button-small button-gold" href="#token">Token details <ArrowUpRight size={14}/></a><button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>
    {tradingLinks.length > 0 && <div className="top-buy-bar wrap" aria-label="Buy or view FCR">
      <div className="top-buy-heading"><span className="live-dot"/> BUY FCR <small>LIVE</small></div>
      <div className="top-buy-links">{tradingLinks.map(link => <a className="top-buy-link" key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"><span className="platform-icon">{link.icon}</span><span>{link.label}</span><ArrowUpRight size={13} aria-hidden="true"/></a>)}</div>
    </div>}

    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> INDEPENDENT SOLANA COMMUNITY TOKEN</div>
        <h1>THE NEXT CHAPTER<br/>IS <em>UNWRITTEN.</em></h1>
        <p className="hero-lede">Federal Crypto Reserve is a community token built around the public conversation on digital assets, reserve policy, and the future of crypto.</p>
        <div className="hero-buttons"><a className="button button-gold" href="#thesis">Explore the thesis <ArrowRight size={16}/></a><a className="button button-outline" href="#token">Verify the token <ShieldCheck size={16}/></a>{MINT && <a className="button button-outline" href={`https://dexscreener.com/solana/${MINT}`} target="_blank" rel="noopener noreferrer">Open token chart <ArrowUpRight size={16}/></a>}</div>
        <div className="hero-meta"><span><i/> SOLANA NETWORK</span><span>FIXED-SUPPLY TARGET: 1B</span><span>NO GOVERNMENT AFFILIATION</span></div>
      </div>
      <div className="hero-art" aria-label="FCR gold coin illustration"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="coin-shadow"/><div className="coin"><div className="coin-inner"><div className="coin-stars">✦　✧　✦</div><div className="coin-letters">FCR</div><div className="coin-rule"/><div className="coin-caption">FEDERAL CRYPTO RESERVE</div><div className="coin-stars bottom-stars">✧　✦　✧</div></div></div><div className="art-label">FIG. 001 <span>THE FCR TOKEN</span></div></div>
    </section>

    <section className="ticker-strip"><div className="wrap ticker-inner"><span>FCR / SOLANA</span><b>INDEPENDENT BY DESIGN</b><span>VERIFY ON-CHAIN</span><b>COMMUNITY-LED</b><span>FCR / SOLANA</span><b>INDEPENDENT BY DESIGN</b></div></section>

    <section className="section wrap" id="countdown">
      <div className="section-head"><div><div className="eyebrow">01 / THE DATE</div><h2>A DATE TO <em>WATCH.</em></h2></div><p>January 3, 2027 is the expected opening date of the 120th US Congress. For FCR, it is a community watchpoint—not a promised catalyst, allocation, or price event.</p></div>
      <div className="countdown-panel"><div className="countdown-label"><span className="live-dot"/> COUNTDOWN TO JANUARY 03, 2027 · 12:00 PM ET</div><div className="count-grid">{[[countdown.days,"DAYS"],[countdown.hours,"HOURS"],[countdown.mins,"MINUTES"],[countdown.secs,"SECONDS"]].map(([v,l])=><div className="count-cell" key={l}><strong>{String(v).padStart(2,"0")}</strong><span>{l}</span></div>)}</div><div className="count-foot"><span>{countdown.passed ? "The watch date has arrived." : "A calendar marker, not a funding deadline."}</span><span>03 JAN 2027 <ArrowUpRight size={13}/></span></div></div>
    </section>

    <section className="section section-dark" id="thesis"><div className="wrap"><div className="section-head"><div><div className="eyebrow">02 / THE THESIS</div><h2>BUILT AROUND THE<br/><em>CONVERSATION.</em></h2></div><p>Digital-asset reserve policy is a real topic of public debate. FCR uses that conversation as its cultural and community theme. It does not represent a government instrument or a claim on reserve assets.</p></div>
      <div className="thesis-grid"><article className="thesis-card"><span className="card-index">01</span><h3>PUBLIC RECORD</h3><p>Policy proposals, legislation, and official announcements should be checked against primary public sources—not social posts or token marketing.</p><a href="https://www.congress.gov/" target="_blank" rel="noreferrer">Explore Congress.gov <ArrowUpRight size={14}/></a></article><article className="thesis-card"><span className="card-index">02</span><h3>ON-CHAIN FACTS</h3><p>Token supply, authorities, holders, liquidity, and trading activity can be independently inspected on Solana.</p><a href="https://explorer.solana.com/" target="_blank" rel="noreferrer">Explore Solana Explorer <ArrowUpRight size={14}/></a></article><article className="thesis-card"><span className="card-index">03</span><h3>NO PROMISED FLOOR</h3><p>FCR has no guaranteed value, redemption mechanism, government backing, or promised allocation. Market prices can fall to zero.</p><a href="#disclaimer">Read the risk notice <ArrowUpRight size={14}/></a></article></div>
      <div className="math-panel"><div><div className="eyebrow">ILLUSTRATIVE SCENARIO ONLY</div><h3>THE RESERVE MATH</h3><p>Use this as a simple arithmetic illustration—not a forecast, valuation, or claim that capital will flow to FCR.</p></div><div className="math-numbers"><div><span>Hypothetical allocation</span><b>$4,000,000,000</b></div><div><span>Illustrative token supply</span><b>1,000,000,000</b></div><div><span>Arithmetic per token</span><b>$4.00</b></div><small>No such allocation has been announced, approved, pledged, or committed to FCR. This scenario has no bearing on the token's market price.</small></div></div>
    </div></section>

    <section className="section wrap" id="watchlist"><div className="section-head"><div><div className="eyebrow">03 / THE WATCHLIST</div><h2>FOLLOW FACTS.<br/><em>NOT RUMORS.</em></h2></div><p>These are public-information topics the community can monitor. They are not signals that FCR will be selected, funded, or supported by any institution.</p></div><div className="watch-grid"><div className="watch-row"><span className="watch-no">01</span><div><b>Legislative text</b><p>Check whether relevant digital-asset legislation is actually introduced and read its full text.</p></div><a href="https://www.congress.gov/" target="_blank" rel="noreferrer" aria-label="Congress website"><ExternalLink size={16}/></a></div><div className="watch-row"><span className="watch-no">02</span><div><b>Official agency statements</b><p>Look for published statements from the Treasury and other relevant public agencies.</p></div><a href="https://home.treasury.gov/" target="_blank" rel="noreferrer" aria-label="Treasury website"><ExternalLink size={16}/></a></div><div className="watch-row"><span className="watch-no">03</span><div><b>On-chain token data</b><p>Verify mint authority, freeze authority, circulating supply, liquidity, and holder distribution.</p></div><a href="https://explorer.solana.com/" target="_blank" rel="noreferrer" aria-label="Solana Explorer"><ExternalLink size={16}/></a></div></div>
      <div className="timeline"><div className="timeline-item"><span className="timeline-dot active"/><small>PHASE 01</small><b>Token launch</b><p>FCR is live on Solana with a published mint address.</p><label>LIVE</label></div><div className="timeline-item"><span className="timeline-dot active"/><small>PHASE 02</small><b>Market tracking</b><p>Follow FCR charts and market data on independent platforms.</p><label>LIVE</label></div><div className="timeline-item"><span className="timeline-dot"/><small>PHASE 03</small><b>January 3 watch date</b><p>A community watchpoint, not a promise of price movement.</p><label>JAN 03, 2027</label></div><div className="timeline-item"><span className="timeline-dot"/><small>PHASE 04</small><b>Community watch</b><p>Track public information without implying endorsement.</p><label>ONGOING</label></div></div>
    </section>

    <section className="section section-dark" id="buy"><div className="wrap"><div className="section-head"><div><div className="eyebrow">04 / HOW TO BUY</div><h2>FCR IS LIVE.<br/><em>CHOOSE A PLATFORM.</em></h2></div><p>FCR is available to trade now. Use the platform buttons above or here to open its FCR page. January 3 is a community watch date—not a promise of price movement or returns.</p></div><div className="buy-state"><div className="buy-state-icon"><Wallet size={26}/></div><div><span className="status-pill"><i/> {MINT ? "LIVE TOKEN · VERIFY MINT" : "TOKEN MINT NOT CONFIGURED"}</span><h3>{MINT ? "Choose where to trade FCR." : "Trading links are unavailable."}</h3><p>{MINT ? "Before trading, confirm the platform shows the full mint address below and review the price, liquidity, and fees." : "Configure the FCR mint address to enable direct links to its trading pages."}</p>{tradingLinks.length > 0 && <div className="trading-links">{tradingLinks.map(link => <a className="button button-outline button-small" key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"><span className="platform-icon">{link.icon}</span>{link.label}<ArrowUpRight size={13}/></a>)}</div>}</div><div className="buy-steps"><span>01 <b>Open a platform</b></span><span>02 <b>Confirm the FCR mint</b></span><span>03 <b>Review price and fees</b></span></div></div><div className="wallet-note"><ShieldCheck size={18}/><span>Never share your seed phrase or private key. This site does not connect to wallets or request transactions.</span></div></div></section>

    <section className="section wrap" id="token"><div className="section-head"><div><div className="eyebrow">05 / TOKEN SPECIFICATION</div><h2>INSIDE <em>FCR.</em></h2></div><p>Check the configured mint on Solana Explorer and verify supply, authorities, liquidity, and trading activity independently.</p></div><div className="token-layout"><div className="token-table"><div className="token-line"><span>TOKEN NAME</span><b>Federal Crypto Reserve</b></div><div className="token-line"><span>TICKER</span><b>$FCR</b></div><div className="token-line"><span>NETWORK</span><b>Solana</b></div><div className="token-line"><span>STANDARD</span><b>SPL Token</b></div><div className="token-line"><span>TARGET TOTAL SUPPLY</span><b>1,000,000,000 FCR <small>Proposed</small></b></div><div className="token-line"><span>MINT / FREEZE AUTHORITY</span><b>Verify on-chain</b></div><div className="token-line"><span>MARKET / LIQUIDITY</span><b>{market ? "Pair indexed" : MINT ? "Check current market" : "Not configured"}</b></div><div className="token-line"><span>CONTRACT ADDRESS</span><b className="address" title={MINT || undefined}>{MINT || "Not configured"}</b></div><div className="token-actions"><button className="button button-gold" onClick={copyMint} disabled={!MINT}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Copied" : "Copy mint address"}</button><a className="button button-outline" href={MINT ? `https://explorer.solana.com/address/${MINT}` : "https://explorer.solana.com/"} target="_blank" rel="noreferrer">Solana Explorer <ExternalLink size={14}/></a></div></div><div className="market-card"><div className="market-top"><span>LIVE MARKET SNAPSHOT</span><span className="market-dot"/></div><div className="market-price">{market?.priceUsd ? fmt(market.priceUsd, 8) : "—"}</div><p className="market-status">{marketStatus}</p><div className="market-stats"><div><span>FDV / MARKET CAP*</span><b>{market?.fdv ? `$${market.fdv.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "—"}</b></div><div><span>24H VOLUME</span><b>{market?.volume ? `$${market.volume.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "—"}</b></div><div><span>LIQUIDITY</span><b>{market?.liquidity ? `$${market.liquidity.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "—"}</b></div><div><span>24H CHANGE</span><b className={market?.change && market.change >= 0 ? "positive" : ""}>{market?.change !== undefined ? `${market.change > 0 ? "+" : ""}${market.change}%` : "—"}</b></div></div><small>*FDV is not necessarily circulating market capitalization. Market data appears after a pair is indexed and may be delayed.</small>{market?.pairUrl && <><div className="chart-frame"><iframe title="FCR live price chart" src={`https://dexscreener.com/solana/${MINT}?embed=1&theme=dark&trades=0&info=0`} loading="lazy" referrerPolicy="no-referrer"/></div><a className="market-link" href={market.pairUrl} target="_blank" rel="noreferrer">Open live chart <ArrowUpRight size={14}/></a></>}</div></div></section>

    <section className="section section-dark" id="faq"><div className="wrap faq-wrap"><div><div className="eyebrow">06 / OBJECTIONS</div><h2>ASK THE<br/><em>HARD QUESTIONS.</em></h2><p className="faq-intro">Clear answers beat big promises. If something is not verified, we will say so.</p><a className="text-link" href="#disclaimer">Read full legal disclaimer <ArrowRight size={15}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)}><span><small>0{i+1}</small>{q}</span><ChevronDown className={faqOpen === i ? "chevron rotated" : "chevron"} size={18}/></button>{faqOpen === i && <p>{a}</p>}</div>)}</div></div></section>

    <section className="closing wrap"><div className="closing-mark">FCR</div><div><div className="eyebrow">THE COMMUNITY TOKEN</div><h2>ONE CONVERSATION.<br/><em>VERIFY EVERYTHING.</em></h2><p>Independent community. Public information. On-chain verification.</p></div><a className="button button-gold" href="#token">Explore token <ArrowUpRight size={15}/></a></section>

    <footer className="footer" id="community"><div className="wrap"><div className="footer-top"><a href="#top" className="brand"><span className="brand-coin">FCR</span><span className="brand-name">FEDERAL CRYPTO<br/><b>RESERVE</b></span></a><p>Independent community token on Solana.<br/>Not affiliated with any government entity.</p><div className="socials"><a href={X_URL} target={X_URL.startsWith("http") ? "_blank" : undefined} rel="noreferrer">X / TWITTER <ArrowUpRight size={13}/></a><a href={TG_URL} target={TG_URL.startsWith("http") ? "_blank" : undefined} rel="noreferrer">TELEGRAM <ArrowUpRight size={13}/></a></div></div><div className="footer-bottom"><span>© 2026 FEDERAL CRYPTO RESERVE COMMUNITY</span><button onClick={() => setLegalOpen(true)} id="disclaimer">LEGAL DISCLAIMER</button><span>BUILT FOR TRANSPARENCY · NOT AN OFFER</span></div></div></footer>

    {legalOpen && <div className="modal-backdrop" role="presentation" onClick={() => setLegalOpen(false)}><div className="legal-modal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setLegalOpen(false)} aria-label="Close"><X/></button><div className="eyebrow">IMPORTANT INFORMATION</div><h2 id="legal-title">LEGAL <em>DISCLAIMER.</em></h2><p>FCR is an independent community token intended for community participation and discussion. It is not an investment fund, security, bank, exchange-traded product, or collective investment scheme. Holding FCR does not provide ownership of any fund, Bitcoin, government reserve, public money, profits, or other assets.</p><p>FCR is not affiliated with, endorsed by, operated by, or connected to the United States Government, Congress, the Treasury Department, the Federal Reserve System, any elected official, or any government agency. The project name is a community brand and does not indicate federal status or authority.</p><p>Any references to reserve allocations, legislation, stabilization packages, or implied backing are speculative discussion or hypothetical illustrations only. No government or institution has announced, approved, pledged, or committed an allocation to FCR. There is no price floor, guaranteed return, redemption right, or assurance that any proposed scenario will occur.</p><p>Crypto assets are volatile and speculative. You may lose some or all of your funds. Market data can be delayed or inaccurate. Verify the token mint, authorities, liquidity, and all transaction details independently. Nothing on this website is financial, legal, or tax advice or an offer to sell securities.</p><p>Third-party wallets, exchanges, explorers, and data providers are independent services subject to their own terms, fees, and availability. Never share your recovery phrase or private keys.</p><button className="button button-gold" onClick={() => setLegalOpen(false)}>I understand</button></div></div>}
  </main>;
}
