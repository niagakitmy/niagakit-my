"use client";
import { useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Bell, Boxes, ChartNoAxesCombined, ChevronDown, CircleHelp,
  CreditCard, Download, Ellipsis, FileText, LayoutDashboard, Menu, PackagePlus, Plus,
  Search, Settings, ShoppingBag, ShoppingCart, Store, Users, Wallet, X, Languages
} from "lucide-react";
import { MetricCard } from "./MetricCard";
import { LoginScreen } from "./LoginScreen";
import { Lang, translations } from "@/lib/translations";

const nav = [
  { id:"dashboard", icon:LayoutDashboard }, { id:"sales", icon:ShoppingCart },
  { id:"inventory", icon:Boxes }, { id:"expenses", icon:Wallet },
  { id:"reports", icon:ChartNoAxesCombined }, { id:"customers", icon:Users }
] as const;

export function Dashboard() {
  const [lang,setLang] = useState<Lang>("en");
  const [page,setPage] = useState("dashboard");
  const [auth,setAuth] = useState(false);
  const [mobileMenu,setMobileMenu] = useState(false);
  const [range,setRange] = useState("This month");
  const [toast,setToast] = useState("");
  const t = translations[lang];
  if (auth) return <LoginScreen onBack={()=>setAuth(false)}/>;
  const labels: Record<string,string> = {
    dashboard:t.dashboard, sales:t.sales, inventory:t.inventory, expenses:t.expenses,
    reports:t.reports, customers:t.customers, settings:t.settings
  };
  function action(label:string) {
    setToast(`${label} screen is included in the Phase 1 navigation prototype. Detailed workflows are scheduled for Phase 2.`);
    window.setTimeout(()=>setToast(""),4200);
  }
  return <div className="app-layout">
    <aside className={`sidebar ${mobileMenu?"open":""}`}>
      <div className="brand-row"><div className="brand-mark"><Store size={21}/></div><div><b>NiagaKit MY</b><small>Business made simpler</small></div><button className="mobile-close" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <div className="workspace"><div className="workspace-avatar">N</div><div><b>Northstar Trading</b><small>{t.sample}</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">{t.menu}</div>
      <nav className="main-nav">
        {nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={`nav-item ${page===item.id?"active":""}`} onClick={()=>{setPage(item.id);setMobileMenu(false);}}><Icon size={18}/><span>{labels[item.id]}</span>{item.id==="inventory"&&<i className="nav-dot"/>}</button>;})}
      </nav>
      <div className="sidebar-bottom">
        <button className={`nav-item ${page==="settings"?"active":""}`} onClick={()=>setPage("settings")}><Settings size={18}/><span>{t.settings}</span></button>
        <button className="nav-item" onClick={()=>action("Help & support")}><CircleHelp size={18}/><span>Help & support</span></button>
        <div className="plan-card"><div className="plan-top"><span className="plan-pill">FREE TRIAL</span><span>14 days left</span></div><b>Enjoy all features</b><p>Upgrade when you&apos;re ready. No charge during trial.</p><button onClick={()=>setAuth(true)}>View plan <ArrowUpRight size={14}/></button></div>
        <div className="profile-row"><div className="profile-avatar">JL</div><div><b>Jamie Lee</b><small>Owner account</small></div><Ellipsis size={18}/></div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu" onClick={()=>setMobileMenu(true)}><Menu/></button>
        <div className="breadcrumbs">Workspace <span>/</span> <b>{labels[page] || t.dashboard}</b></div>
        <div className="top-actions">
          <div className="search-box"><Search size={16}/><input placeholder={t.search}/><kbd>⌘ K</kbd></div>
          <div className="language-select"><Languages size={16}/><select value={lang} onChange={e=>setLang(e.target.value as Lang)} aria-label="Language"><option value="en">EN</option><option value="ms">BM</option><option value="zh">中文</option></select></div>
          <button className="icon-button" aria-label="Notifications" onClick={()=>action(t.notifications)}><Bell size={18}/><i/></button>
          <div className="top-avatar">JL</div>
        </div>
      </header>

      <div className="content">
        <div className="trial-strip"><div className="trial-icon"><CreditCard size={17}/></div><div><b>{t.trial}</b><span>{t.trialNote}</span></div><button onClick={()=>setAuth(true)}>View plans <ArrowUpRight size={14}/></button><button className="strip-close" aria-label="Dismiss" onClick={e=>(e.currentTarget.parentElement as HTMLElement).remove()}><X size={16}/></button></div>
        {page==="dashboard" ? <>
          <section className="page-heading"><div><div className="eyebrow">{t.welcome}, Jamie</div><h1>{t.overview}</h1><p>Here’s what’s happening with your business today.</p></div><div className="heading-actions"><button className="secondary-button" onClick={()=>action("Export report")}><Download size={16}/> Export</button><button className="primary-button" onClick={()=>action(t.addSale)}><Plus size={17}/> {t.addSale}</button></div></section>
          <div className="filter-row"><span className="muted">Overview</span><select value={range} onChange={e=>setRange(e.target.value)}><option>This month</option><option>This week</option><option>Today</option><option>This year</option></select><span className="updated">Last updated: just now</span></div>
          <section className="metrics-grid">
            <MetricCard label={t.todaySales} value="RM 2,450.00" note={<><span className="positive"><ArrowUpRight size={13}/> 12.8%</span> vs last month</>} icon={<ShoppingBag size={18}/>} tone="green"/>
            <MetricCard label={t.profit} value="RM 780.00" note="31.8% estimated margin" icon={<ChartNoAxesCombined size={18}/>} tone="blue"/>
            <MetricCard label={t.expensesTotal} value="RM 320.00" note="8 transactions this month" icon={<Wallet size={18}/>} tone="amber"/>
            <MetricCard label={t.stockItems} value="86 items" note="4 items running low" icon={<Boxes size={18}/>} tone="violet"/>
          </section>
          <section className="dashboard-grid">
            <article className="panel chart-panel">
              <div className="panel-heading"><div><h2>{t.salesTrend}</h2><p>Track how your business is performing</p></div><button className="more-button" onClick={()=>action(t.reports)}><Ellipsis/></button></div>
              <div className="chart-legend"><span><i className="legend-dot sales-dot"/> Sales</span><span><i className="legend-dot profit-dot"/> Profit</span></div>
              <div className="chart-area">
                <div className="y-labels"><span>RM 3k</span><span>RM 2k</span><span>RM 1k</span><span>RM 0</span></div>
                <svg viewBox="0 0 620 205" role="img" aria-label="Sample sales trend chart" className="trend-svg">
                  <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#27876b" stopOpacity=".20"/><stop offset="100%" stopColor="#27876b" stopOpacity="0"/></linearGradient></defs>
                  {[15,70,125,180].map(y=><line key={y} x1="0" y1={y} x2="620" y2={y} stroke="#e9eeeb" strokeDasharray="4 5"/>)}
                  <path d="M0 150 C45 145 50 105 100 118 S165 95 205 105 S260 65 310 84 S375 120 415 78 S480 88 515 52 S580 60 620 25 L620 180 L0 180Z" fill="url(#areaFill)"/>
                  <path d="M0 150 C45 145 50 105 100 118 S165 95 205 105 S260 65 310 84 S375 120 415 78 S480 88 515 52 S580 60 620 25" fill="none" stroke="#27876b" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M0 168 C50 160 70 152 100 158 S170 135 205 150 S265 130 310 143 S370 155 415 128 S480 138 515 118 S580 130 620 105" fill="none" stroke="#8db8e8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5"/>
                </svg>
              </div>
              <div className="x-labels"><span>1 Jun</span><span>5 Jun</span><span>10 Jun</span><span>15 Jun</span><span>20 Jun</span><span>25 Jun</span><span>30 Jun</span></div>
            </article>
            <article className="panel channel-panel">
              <div className="panel-heading"><div><h2>Sales by channel</h2><p>Where your sales come from</p></div><button className="more-button" onClick={()=>action(t.reports)}><Ellipsis/></button></div>
              <div className="donut-wrap"><div className="donut"><div><b>RM 2.4k</b><small>Total sales</small></div></div></div>
              <div className="channel-list">
                <div><span><i className="channel-key key-one"/> Online marketplace</span><b>48%</b></div>
                <div><span><i className="channel-key key-two"/> Social media</span><b>32%</b></div>
                <div><span><i className="channel-key key-three"/> Physical store</span><b>20%</b></div>
              </div>
            </article>
          </section>
          <section className="lower-grid">
            <article className="panel recent-panel">
              <div className="panel-heading"><div><h2>{t.recentSales}</h2><p>Your latest business transactions</p></div><button className="text-button" onClick={()=>setPage("sales")}>{t.seeAll} <ArrowUpRight size={14}/></button></div>
              <div className="table-wrap"><table><thead><tr><th>ORDER</th><th>CHANNEL</th><th>DATE</th><th>STATUS</th><th className="align-right">AMOUNT</th></tr></thead><tbody>
                <tr><td><b>#NK-1048</b><small>Phone Strap × 2</small></td><td><span className="channel-name">Shopee</span></td><td>Today, 10:42</td><td><span className="status paid">Paid</span></td><td className="align-right amount">RM 24.00</td></tr>
                <tr><td><b>#NK-1047</b><small>Storage Box × 1</small></td><td><span className="channel-name">Walk-in</span></td><td>Today, 09:18</td><td><span className="status paid">Paid</span></td><td className="align-right amount">RM 35.00</td></tr>
                <tr><td><b>#NK-1046</b><small>Kitchen Rack × 1</small></td><td><span className="channel-name">TikTok</span></td><td>Yesterday</td><td><span className="status pending">Pending</span></td><td className="align-right amount">RM 59.90</td></tr>
              </tbody></table></div>
            </article>
            <article className="panel stock-panel">
              <div className="panel-heading"><div><h2>{t.lowStock}</h2><p>Items that need your attention</p></div><button className="more-button" onClick={()=>setPage("inventory")}><Ellipsis/></button></div>
              <div className="stock-item"><div className="product-thumb peach">PS</div><div className="stock-info"><b>Phone Strap</b><small>SKU: PS-001</small></div><div className="stock-count"><b>3 left</b><small>Min. 10</small></div></div>
              <div className="stock-item"><div className="product-thumb mint">SB</div><div className="stock-info"><b>Storage Box</b><small>SKU: SB-014</small></div><div className="stock-count"><b>5 left</b><small>Min. 10</small></div></div>
              <button className="stock-link" onClick={()=>setPage("inventory")}>View inventory <ArrowUpRight size={14}/></button>
            </article>
          </section>
          <section className="quick-section"><div className="section-title"><h2>{t.quickActions}</h2><p>Common tasks, right at your fingertips.</p></div><div className="quick-grid">
            <button onClick={()=>action(t.addSale)}><span className="quick-icon green"><Plus/></span><b>{t.addSale}</b><small>Record a new transaction</small></button>
            <button onClick={()=>action(t.addProduct)}><span className="quick-icon blue"><PackagePlus/></span><b>{t.addProduct}</b><small>Add items to your stock</small></button>
            <button onClick={()=>action(t.addExpense)}><span className="quick-icon amber"><Wallet/></span><b>{t.addExpense}</b><small>Keep track of spending</small></button>
            <button onClick={()=>setPage("reports")}><span className="quick-icon violet"><FileText/></span><b>{t.viewReports}</b><small>Understand your business</small></button>
          </div></section>
        </> : <section className="placeholder-page"><div className="placeholder-icon"><Store size={25}/></div><div className="eyebrow">NIAGAKIT MY</div><h1>{labels[page]}</h1><p>This module is part of the approved product architecture. Its detailed workflows will be implemented in Phase 2.</p><button className="primary-button" onClick={()=>setPage("dashboard")}>Back to dashboard</button></section>}
        <footer className="footer"><span>© 2026 NiagaKit MY</span><span>Simple. Affordable. Practical.</span><span>Made for Malaysian small businesses</span></footer>
      </div>
    </main>
    {mobileMenu&&<button className="mobile-scrim" onClick={()=>setMobileMenu(false)} aria-label="Close menu"/>}
    {toast&&<div className="toast">{toast}</div>}
    <nav className="mobile-bottom-nav">
      <button className={page==="dashboard"?"selected":""} onClick={()=>setPage("dashboard")}><LayoutDashboard/><span>Home</span></button>
      <button className={page==="sales"?"selected":""} onClick={()=>setPage("sales")}><ShoppingCart/><span>Sales</span></button>
      <button className={page==="inventory"?"selected":""} onClick={()=>setPage("inventory")}><Boxes/><span>Stock</span></button>
      <button className={page==="expenses"?"selected":""} onClick={()=>setPage("expenses")}><Wallet/><span>Expenses</span></button>
      <button onClick={()=>setMobileMenu(true)}><Menu/><span>More</span></button>
    </nav>
  </div>;
}
