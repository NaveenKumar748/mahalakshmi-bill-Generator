import { useState, useEffect, useRef, useCallback } from "react";
import {
  UtensilsCrossed, Receipt, Settings, Plus, Search, Pencil, Trash2,
  ShoppingCart, X, Printer, RefreshCw, Upload, Download, ChevronUp,
  ChevronDown, Package, CheckCircle2, AlertCircle, Camera, RotateCcw,
  Flame, Soup, Salad, Coffee, ChefHat, Star, Minus,
  ConciergeBell, Wheat, Egg, Beef, Sandwich,
  LayoutGrid, ScanLine, ClipboardList, BadgeCheck, Trash,
  ImagePlus, FileDown, FileUp, RotateCcw as Reset
} from "lucide-react";

// Custom Noodles Icon component since Lucide doesn't have a default "Noodles" icon
const Noodles = ({ size = 16, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M3 12h18" />
    <path d="M21 12c0 4.5-4 8-9 8s-9-3.5-9-8" />
    <path d="M8 12V4" />
    <path d="M12 12V3" />
    <path d="M16 12V4" />
  </svg>
);

// ── Google Fonts ──
const FontLink = () => (
  <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');`}</style>
);

// ── CSS Variables & Global Styles ──
const GlobalStyles = () => (
  <style>{`
    :root {
      --bg: #0b0b0f;
      --surface: #13131a;
      --surface2: #1c1c26;
      --surface3: #252532;
      --border: #2a2a38;
      --border2: #353548;
      --accent: #ff5722;
      --accent-dim: rgba(255,87,34,0.12);
      --accent2: #ff9800;
      --text: #f1f1f5;
      --text2: #8888a8;
      --text3: #4a4a6a;
      --green: #22c55e;
      --red: #ef4444;
      --radius: 14px;
      --font: 'Plus Jakarta Sans', sans-serif;
      --font2: 'Space Grotesk', sans-serif;
    }
    * { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
    body { font-family: var(--font); background: var(--bg); color: var(--text); min-height:100vh; overflow-x:hidden; }
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-track { background: var(--surface); }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius:4px; }
    input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none; }
    @media print {
      @page { size: 58mm auto; margin: 0; }
      body { background: #fff; color: #000; }
      .no-print, nav { display: none !important; }
      /* Reset fixed positioning and overlays of parent containers during printing */
      .print-modal-backdrop {
        position: static !important;
        background: transparent !important;
        padding: 0 !important;
        overflow: visible !important;
      }
      div[style*="max-width: 320"] {
        max-width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      #print-area {
        display: block !important;
        width: 100% !important;
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
        margin: 0 !important;
      }
    }
  `}</style>
);

// ── Helpers ──
const uid = () => Math.random().toString(36).slice(2, 9);
const fmt = (n) => Number(n).toLocaleString("en-IN");
const fmt2 = (n) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const FOOD_IMG = {
  dm01: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300&q=80",
  dm02: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80",
  dm03: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&q=80",
  dm04: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&q=80",
  dm05: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=300&q=80",
  dm06: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=300&q=80",
  dm07: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=300&q=80",
  dm08: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=300&q=80",
  dm09: "https://images.unsplash.com/photo-1547592180-85f173990554?w=300&q=80",
  dm10: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&q=80",
  dm11: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&q=80",
  dm12: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&q=80",
  dm13: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&q=80",
  dm14: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80",
  dm15: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&q=80",
  dm16: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&q=80",
  dm17: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&q=80",
  dm18: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300&q=80",
  dm19: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&q=80",
  dm20: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&q=80",
  dm21: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&q=80",
};

const CAT_ICONS = {
  Tiffin:  <Wheat   size={14} />,
  Roast:   <Flame   size={14} />,
  Rice:    <Soup    size={14} />,
  Noodles: <Noodles size={14} />,
  General: <UtensilsCrossed size={14} />,
};

const DEFAULT_MENU = [
  { id: "dm01", name: "Dosa", cat: "Tiffin", price: 20 },
  { id: "dm02", name: "Idly", cat: "Tiffin", price: 15 },
  { id: "dm03", name: "Parotta", cat: "Tiffin", price: 20 },
  { id: "dm04", name: "Chappathi", cat: "Tiffin", price: 25 },
  { id: "dm05", name: "Omlete", cat: "Tiffin", price: 20 },
  { id: "dm06", name: "Half Boil", cat: "Tiffin", price: 15 },
  { id: "dm07", name: "Full Boil", cat: "Tiffin", price: 15 },
  { id: "dm08", name: "Plain Kalaki", cat: "Tiffin", price: 15 },
  { id: "dm09", name: "Kolambu Kalaki", cat: "Tiffin", price: 20 },
  { id: "dm10", name: "Roast", cat: "Roast", price: 60 },
  { id: "dm11", name: "Ghee Roast", cat: "Roast", price: 100 },
  { id: "dm12", name: "Podi Roast", cat: "Roast", price: 80 },
  { id: "dm13", name: "Onion Roast", cat: "Roast", price: 80 },
  { id: "dm14", name: "Kothu Parotta", cat: "Roast", price: 100 },
  { id: "dm15", name: "Chicken Rice", cat: "Rice", price: 120 },
  { id: "dm16", name: "Egg Rice", cat: "Rice", price: 80 },
  { id: "dm17", name: "Veg Rice", cat: "Rice", price: 80 },
  { id: "dm18", name: "Meals", cat: "Rice", price: 80 },
  { id: "dm19", name: "Chicken Noodles", cat: "Noodles", price: 120 },
  { id: "dm20", name: "Egg Noodles", cat: "Noodles", price: 80 },
  { id: "dm21", name: "Veg Noodles", cat: "Noodles", price: 80 },
];

const DEF_SETTINGS = {
  name: "MAHALAKSHMI",
  tag: "TIFFIN CENTER",
  addr1: "Opp. Railway Station, Erode",
  phone: "97874 25703",
  owner: "Rajasekar",
  gstin: "",
  f1: "Thank you for your visit!",
  f2: "Serving happiness on every plate.",
};

// ── Toast ──
function Toast({ msg, visible }) {
  return (
    <div style={{
      position: "fixed", bottom: 28, left: "50%",
      transform: `translateX(-50%) translateY(${visible ? "0" : "80px"})`,
      opacity: visible ? 1 : 0,
      background: "#1e1e2e", color: "#f1f1f5",
      padding: "10px 22px", borderRadius: 30,
      fontSize: 13, fontWeight: 600,
      border: "1px solid #2a2a38",
      transition: "all .3s cubic-bezier(.4,0,.2,1)",
      zIndex: 9999, whiteSpace: "nowrap",
      display: "flex", alignItems: "center", gap: 8,
      boxShadow: "0 8px 32px rgba(0,0,0,.5)",
      fontFamily: "var(--font)",
    }}>
      <BadgeCheck size={15} color="#22c55e" />
      {msg}
    </div>
  );
}

// ── Chip ──
function Chip({ label, active, onClick, icon }) {
  return (
    <button onClick={onClick} style={{
      padding: "7px 14px", borderRadius: 30,
      fontSize: 12, fontWeight: 700, cursor: "pointer",
      border: `1.5px solid ${active ? "var(--accent)" : "var(--border2)"}`,
      background: active ? "var(--accent)" : "transparent",
      color: active ? "#fff" : "var(--text2)",
      fontFamily: "var(--font)", transition: "all .18s",
      display: "flex", alignItems: "center", gap: 5,
    }}>
      {icon}{label}
    </button>
  );
}

// ── SearchBox ──
function SearchBox({ value, onChange, placeholder }) {
  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      <Search size={15} style={{
        position: "absolute", left: 14, top: "50%",
        transform: "translateY(-50%)", color: "var(--text3)", pointerEvents: "none"
      }} />
      <input
        value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%", background: "var(--surface2)",
          border: "1px solid var(--border)", borderRadius: 12,
          padding: "10px 14px 10px 38px", color: "var(--text)",
          fontFamily: "var(--font)", fontSize: 14, outline: "none",
        }}
        onFocus={e => e.target.style.borderColor = "var(--accent)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}

// ── Field ──
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{
        display: "block", fontSize: 11, fontWeight: 700,
        color: "var(--text2)", marginBottom: 6,
        letterSpacing: ".6px", textTransform: "uppercase",
        fontFamily: "var(--font)",
      }}>{label}</label>
      {children}
    </div>
  );
}

function Input({ id, value, onChange, placeholder, type = "text", list, style = {} }) {
  return (
    <input
      id={id} type={type} value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder} list={list}
      style={{
        width: "100%", background: "var(--surface2)",
        border: "1px solid var(--border)", borderRadius: 10,
        padding: "11px 14px", color: "var(--text)",
        fontFamily: "var(--font)", fontSize: 14, outline: "none",
        transition: "border .2s", ...style,
      }}
      onFocus={e => e.target.style.borderColor = "var(--accent)"}
      onBlur={e => e.target.style.borderColor = "var(--border)"}
    />
  );
}

// ── Btn ──
function Btn({ children, onClick, variant = "primary", size = "md", fullWidth, style = {}, disabled }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 7,
    fontFamily: "var(--font)", fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
    border: "none", borderRadius: size === "sm" ? 9 : 11,
    fontSize: size === "sm" ? 12 : 13, opacity: disabled ? .5 : 1,
    transition: "all .18s", width: fullWidth ? "100%" : undefined,
    justifyContent: "center",
    padding: size === "sm" ? "7px 13px" : "11px 18px",
  };
  const variants = {
    primary: { background: "var(--accent)", color: "#fff" },
    ghost: { background: "var(--surface2)", color: "var(--text)", border: "1px solid var(--border)" },
    danger: { background: "transparent", color: "var(--red)", border: "1px solid var(--red)" },
    green: { background: "var(--green)", color: "#fff" },
    subtle: { background: "var(--surface3)", color: "var(--text2)", border: "1px solid var(--border)" },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}

// ── BillingPage ──
function BillingPage({ menuItems, cart, setCart, showToast }) {
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch] = useState("");

  const cats = ["All", ...[...new Set(menuItems.map(i => i.cat || "General"))]];
  const filtered = menuItems
    .filter(i => catFilter === "All" || (i.cat || "General") === catFilter)
    .filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  const addToCart = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const changeQty = (id, d) => setCart(c => {
    const nv = (c[id] || 0) + d;
    if (nv <= 0) { const n = { ...c }; delete n[id]; return n; }
    return { ...c, [id]: nv };
  });
  const removeFromCart = (id) => setCart(c => { const n = { ...c }; delete n[id]; return n; });
  const clearCart = () => {
    setCart({});
    setCustName(""); setCustTable(""); setDelivery(0);
  };

  const [custName, setCustName] = useState("");
  const [custTable, setCustTable] = useState("");
  const [delivery, setDelivery] = useState(0);
  const [showBill, setShowBill] = useState(false);
  const [billNo, setBillNo] = useState(() => parseInt(localStorage.getItem("mlm_billno") || "1"));
  const [settings] = useState(() => JSON.parse(localStorage.getItem("mlm_settings") || "{}"));
  const S = (k) => settings[k] || DEF_SETTINGS[k] || "";

  const cartIds = Object.keys(cart);
  const subtotal = cartIds.reduce((a, id) => {
    const item = menuItems.find(i => i.id === id);
    return a + (item ? item.price * cart[id] : 0);
  }, 0);
  const total = subtotal + (parseFloat(delivery) || 0);
  const totalItems = cartIds.reduce((a, k) => a + cart[k], 0);

  const openBill = () => {
    if (!cartIds.length) { showToast("Add items to order first"); return; }
    setShowBill(true);
  };
  const newOrder = () => {
    setShowBill(false);
    clearCart();
    const nb = billNo + 1;
    setBillNo(nb);
    localStorage.setItem("mlm_billno", nb);
    showToast("New order started ✓");
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN");
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  return (
    <div style={{ padding: 16, maxWidth: 1000, margin: "0 auto" }}>
      <div className="no-print">
        {/* Category chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {cats.map(c => (
          <Chip key={c} label={c} active={catFilter === c}
            icon={c !== "All" ? CAT_ICONS[c] : <LayoutGrid size={12} />}
            onClick={() => setCatFilter(c)} />
        ))}
      </div>

      <SearchBox value={search} onChange={setSearch} placeholder="Search menu items…" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16, alignItems: "start" }}>
        {/* Menu Grid */}
        <div>
          {!filtered.length ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text3)" }}>
              <ConciergeBell size={40} style={{ margin: "0 auto 12px", display: "block", opacity: .3 }} />
              <div style={{ fontSize: 13 }}>No items found</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))", gap: 12 }}>
              {filtered.map(item => {
                const inCart = !!cart[item.id];
                const imgSrc = item.img || FOOD_IMG[item.id] || "";
                return (
                  <button key={item.id} onClick={() => addToCart(item.id)} style={{
                    background: inCart ? "rgba(255,87,34,0.07)" : "var(--surface)",
                    border: `2px solid ${inCart ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: 16, padding: 0, cursor: "pointer",
                    textAlign: "left", position: "relative", overflow: "hidden",
                    display: "flex", flexDirection: "column",
                    transition: "all .2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(255,87,34,.2)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = inCart ? "var(--accent)" : "var(--border)"; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
                  >
                    {inCart && (
                      <div style={{
                        position: "absolute", top: 8, right: 8, zIndex: 2,
                        background: "var(--accent)", color: "#fff",
                        width: 24, height: 24, borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 800,
                      }}>{cart[item.id]}</div>
                    )}
                    {imgSrc
                      ? <img src={imgSrc} alt={item.name} style={{ width: "100%", height: 90, objectFit: "cover", display: "block" }}
                          onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                      : null
                    }
                    <div style={{
                      width: "100%", height: imgSrc ? 0 : 90,
                      display: imgSrc ? "none" : "flex",
                      alignItems: "center", justifyContent: "center",
                      background: "linear-gradient(135deg,#1e1e2a,#252535)",
                    }}>
                      <UtensilsCrossed size={28} color="var(--text3)" />
                    </div>
                    <div style={{ padding: "10px 10px 12px" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.35, marginBottom: 5 }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: "var(--accent)", fontFamily: "var(--font2)" }}>
                        ₹{item.price}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Cart Panel */}
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: 16, overflow: "hidden", position: "sticky", top: 72,
        }}>
          {/* Header */}
          <div style={{
            padding: "14px 16px", borderBottom: "1px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <span style={{ fontWeight: 800, fontSize: 14, display: "flex", alignItems: "center", gap: 7 }}>
              <ShoppingCart size={16} color="var(--accent)" /> Order
            </span>
            <span style={{
              background: "var(--accent)", color: "#fff", fontSize: 11,
              padding: "3px 10px", borderRadius: 20, fontWeight: 700,
            }}>
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>

          {/* Cart Items */}
          {!cartIds.length ? (
            <div style={{ padding: "40px 16px", textAlign: "center", color: "var(--text3)", fontSize: 13 }}>
              <ShoppingCart size={28} style={{ margin: "0 auto 10px", display: "block", opacity: .3 }} />
              Tap items to add
            </div>
          ) : (
            <div style={{ maxHeight: 300, overflowY: "auto", padding: "8px 0" }}>
              {cartIds.map(id => {
                const item = menuItems.find(i => i.id === id);
                if (!item) return null;
                const line = item.price * cart[id];
                return (
                  <div key={id} style={{
                    padding: "10px 14px", display: "flex", alignItems: "center",
                    gap: 8, borderBottom: "1px solid #1a1a28",
                  }}>
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{item.name}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      <button onClick={() => changeQty(id, -1)} style={{
                        width: 26, height: 26, borderRadius: 7, border: "1px solid var(--border)",
                        background: "var(--surface2)", color: "var(--text)", fontSize: 14,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <Minus size={12} />
                      </button>
                      <span style={{ fontSize: 13, fontWeight: 700, minWidth: 18, textAlign: "center", fontFamily: "var(--font2)" }}>
                        {cart[id]}
                      </span>
                      <button onClick={() => changeQty(id, 1)} style={{
                        width: 26, height: 26, borderRadius: 7, border: "1px solid var(--border)",
                        background: "var(--surface2)", color: "var(--text)", fontSize: 14,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <Plus size={12} />
                      </button>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)", minWidth: 56, textAlign: "right", fontFamily: "var(--font2)" }}>
                      ₹{fmt(line)}
                    </div>
                    <button onClick={() => removeFromCart(id)} style={{
                      background: "none", border: "none", color: "var(--text3)", cursor: "pointer",
                      width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center",
                      borderRadius: 6, transition: "color .2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = "var(--red)"}
                      onMouseLeave={e => e.currentTarget.style.color = "var(--text3)"}
                    >
                      <X size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer */}
          <div style={{ padding: "14px 16px", borderTop: "1px solid var(--border)" }}>
            {/* Customer */}
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text3)", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".5px" }}>Customer</div>
                <Input value={custName} onChange={setCustName} placeholder="Name" style={{ padding: "8px 10px", fontSize: 12 }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text3)", marginBottom: 4, textTransform: "uppercase", letterSpacing: ".5px" }}>Table / Token</div>
                <Input value={custTable} onChange={setCustTable} placeholder="T1" style={{ padding: "8px 10px", fontSize: 12 }} />
              </div>
            </div>

            {/* Totals */}
            <div style={{ fontSize: 13, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, color: "var(--text2)" }}>
                <span>Subtotal</span><span style={{ fontFamily: "var(--font2)" }}>₹{fmt2(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, color: "var(--text2)", alignItems: "center" }}>
                <span>Delivery</span>
                <span style={{ display: "flex", alignItems: "center", gap: 2 }}>
                  ₹<input type="number" value={delivery} onChange={e => setDelivery(e.target.value)} min={0}
                    style={{
                      width: 52, background: "transparent", border: "none",
                      borderBottom: "1px dashed var(--border2)", color: "var(--text)",
                      fontFamily: "var(--font2)", fontSize: 13, fontWeight: 700,
                      textAlign: "right", outline: "none",
                    }} />
                </span>
              </div>
              <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "10px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 17 }}>
                <span>TOTAL</span>
                <span style={{ color: "var(--accent)", fontFamily: "var(--font2)" }}>₹{fmt(total)}</span>
              </div>
            </div>

            <Btn onClick={openBill} variant="green" fullWidth style={{ marginBottom: 8 }}>
              <ScanLine size={15} /> Print Bill
            </Btn>
            <Btn onClick={clearCart} variant="ghost" fullWidth style={{ fontSize: 12 }}>
              <RotateCcw size={13} /> Clear Order
            </Btn>
          </div>
        </div>
      </div>
      </div>

      {/* Bill Modal */}
      {showBill && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,.88)",
          zIndex: 300, display: "flex", alignItems: "flex-start",
          justifyContent: "center", padding: "20px 16px", overflowY: "auto",
        }} className="print-modal-backdrop">
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 320, margin: "auto" }}>
            <div style={{ display: "flex", gap: 10 }} className="no-print">
              <Btn onClick={() => setShowBill(false)} variant="ghost" size="sm" style={{ flex: 1 }}><X size={13} /> Close</Btn>
              <Btn onClick={() => window.print()} variant="primary" size="sm" style={{ flex: 1 }}><Printer size={13} /> Print</Btn>
              <Btn onClick={newOrder} variant="green" size="sm" style={{ flex: 1 }}><Plus size={13} /> New Order</Btn>
            </div>
            {/* Receipt */}
            <div id="print-area" style={{
              background: "#fff", color: "#000",
              fontFamily: "'Courier New', monospace", fontSize: 11,
              lineHeight: 1.65, padding: "10px 8px", borderRadius: 6,
            }}>
              <div style={{ textAlign: "center", fontSize: 14, fontWeight: 700, letterSpacing: 2 }}>{S("name")}</div>
              <div style={{ textAlign: "center", fontSize: 11, fontWeight: 600 }}>{S("tag")}</div>
              <div style={{ textAlign: "center", fontSize: 9, color: "#555" }}>{S("addr1")}</div>
              <div style={{ textAlign: "center", fontSize: 9, color: "#555" }}>Ph: {S("phone")}</div>
              {S("owner") && <div style={{ textAlign: "center", fontSize: 9, color: "#555" }}>Owner: {S("owner")}</div>}
              {S("gstin") && <div style={{ textAlign: "center", fontSize: 9, color: "#555" }}>GSTIN: {S("gstin")}</div>}
              <hr style={{ border: "none", borderTop: "1px dashed #999", margin: "6px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10 }}>
                <span>{dateStr}</span><span>{timeStr}</span>
              </div>
              {custTable && <div style={{ fontSize: 10 }}>Table: <b>{custTable}</b></div>}
              {custName && <div style={{ fontSize: 10 }}>Cust: <b>{custName}</b></div>}
              <hr style={{ border: "none", borderTop: "1px dashed #999", margin: "6px 0" }} />
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 10 }}>
                <colgroup>
                  <col style={{ width: "42%" }} /><col style={{ width: "12%" }} />
                  <col style={{ width: "20%" }} /><col style={{ width: "26%" }} />
                </colgroup>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", borderBottom: "1px solid #ccc", paddingBottom: 3, fontWeight: 700 }}>Item</th>
                    <th style={{ textAlign: "center", borderBottom: "1px solid #ccc", paddingBottom: 3, fontWeight: 700 }}>Qty</th>
                    <th style={{ textAlign: "right", borderBottom: "1px solid #ccc", paddingBottom: 3, fontWeight: 700 }}>Rate</th>
                    <th style={{ textAlign: "right", borderBottom: "1px solid #ccc", paddingBottom: 3, fontWeight: 700 }}>Amt</th>
                  </tr>
                </thead>
                <tbody>
                  {cartIds.map(id => {
                    const item = menuItems.find(i => i.id === id);
                    if (!item) return null;
                    const amt = item.price * cart[id];
                    return (
                      <tr key={id}>
                        <td style={{ paddingTop: 2, fontWeight: 700, lineHeight: 1.4 }}>{item.name}</td>
                        <td style={{ textAlign: "center", paddingTop: 2 }}>{cart[id]}</td>
                        <td style={{ textAlign: "right", paddingTop: 2 }}>{fmt(item.price)}</td>
                        <td style={{ textAlign: "right", paddingTop: 2 }}>{fmt(amt)}</td>
                      </tr>
                    );
                  })}
                  <tr><td colSpan={3} style={{ borderTop: "1px dashed #aaa", paddingTop: 4 }}>Subtotal</td>
                    <td style={{ borderTop: "1px dashed #aaa", paddingTop: 4, textAlign: "right" }}>₹{fmt2(subtotal)}</td></tr>
                  {delivery > 0 && (
                    <tr><td colSpan={3}>Delivery</td><td style={{ textAlign: "right" }}>₹{fmt2(parseFloat(delivery))}</td></tr>
                  )}
                </tbody>
              </table>
              <hr style={{ border: "none", borderTop: "1.5px solid #000", margin: "6px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
                <span>TOTAL</span><span>₹{fmt(total)}</span>
              </div>
              <hr style={{ border: "none", borderTop: "1px dashed #999", margin: "6px 0" }} />
              <div style={{ textAlign: "center", fontSize: 9, color: "#444", lineHeight: 1.8 }}>
                {S("f1")}<br />{S("f2")}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── MenuPage ──
function MenuPage({ menuItems, setMenuItems, showToast }) {
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [mName, setMName] = useState("");
  const [mCat, setMCat] = useState("");
  const [mPrice, setMPrice] = useState("");
  const [imgPreview, setImgPreview] = useState("");
  const [imgData, setImgData] = useState(null);
  const [imgRemoved, setImgRemoved] = useState(false);
  const fileRef = useRef();

  const cats = ["All", ...[...new Set(menuItems.map(i => i.cat || "General"))]];
  const allCats = [...new Set(menuItems.map(i => i.cat || "General"))];
  const filtered = menuItems
    .filter(i => catFilter === "All" || (i.cat || "General") === catFilter)
    .filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  const save = (items) => { localStorage.setItem("mlm_menu", JSON.stringify(items)); };

  const openAdd = () => {
    setEditingId(null); setMName(""); setMCat(""); setMPrice("");
    setImgPreview(""); setImgData(null); setImgRemoved(false);
    setModalOpen(true);
  };
  const openEdit = (item) => {
    setEditingId(item.id); setMName(item.name); setMCat(item.cat || "");
    setMPrice(String(item.price));
    const prev = item.img || FOOD_IMG[item.id] || "";
    setImgPreview(prev); setImgData(null); setImgRemoved(false);
    setModalOpen(true);
  };
  const closeModal = () => { setModalOpen(false); setImgData(null); };

  const handlePhoto = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setImgPreview(ev.target.result); setImgData(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const saveItem = () => {
    const name = mName.trim(); const cat = mCat.trim() || "General";
    const price = parseFloat(mPrice);
    if (!name) { showToast("Enter item name"); return; }
    if (isNaN(price) || price < 0) { showToast("Enter valid price"); return; }
    let updated;
    if (editingId) {
      updated = menuItems.map(i => {
        if (i.id !== editingId) return i;
        let img = i.img || null;
        if (imgData) img = imgData;
        if (imgRemoved) img = null;
        return { ...i, name, cat, price, img };
      });
      showToast("Item updated ✓");
    } else {
      updated = [...menuItems, { id: uid(), name, cat, price, img: imgData || null }];
      showToast("Item added ✓");
    }
    setMenuItems(updated); save(updated); closeModal();
  };

  const deleteItem = (id) => {
    if (!confirm("Delete this item?")) return;
    const updated = menuItems.filter(i => i.id !== id);
    setMenuItems(updated); save(updated); showToast("Item deleted");
  };

  return (
    <div style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>Menu Items</div>
          <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>{menuItems.length} items</div>
        </div>
        <Btn onClick={openAdd}><Plus size={15} /> Add Item</Btn>
      </div>

      <SearchBox value={search} onChange={setSearch} placeholder="Search items…" />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {cats.map(c => (
          <Chip key={c} label={c} active={catFilter === c}
            icon={c !== "All" ? CAT_ICONS[c] : <LayoutGrid size={12} />}
            onClick={() => setCatFilter(c)} />
        ))}
      </div>

      {!filtered.length ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text3)" }}>
          <ConciergeBell size={40} style={{ margin: "0 auto 12px", display: "block", opacity: .3 }} />
          <div style={{ fontSize: 14 }}>No items yet. Click "+ Add Item"</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
          {filtered.map(item => {
            const imgSrc = item.img || FOOD_IMG[item.id] || "";
            return (
              <div key={item.id} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 14, padding: "12px 14px",
                display: "flex", alignItems: "center", gap: 12, justifyContent: "space-between",
                transition: "border .2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                  {imgSrc
                    ? <img src={imgSrc} alt={item.name} style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 10, flexShrink: 0 }}
                        onError={e => e.target.style.display = "none"} />
                    : <div style={{
                        width: 52, height: 52, borderRadius: 10, background: "var(--surface2)",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}>
                        <UtensilsCrossed size={20} color="var(--text3)" />
                      </div>
                  }
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text2)", marginTop: 3, display: "flex", alignItems: "center", gap: 4 }}>
                      {CAT_ICONS[item.cat] || null}{item.cat || "General"}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "var(--accent)", fontFamily: "var(--font2)" }}>
                    ₹{item.price}
                  </span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => openEdit(item)} title="Edit" style={{
                      width: 32, height: 32, borderRadius: 8, border: "none",
                      background: "var(--surface2)", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--text2)", transition: "all .18s",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#fff"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text2)"; }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => deleteItem(item.id)} title="Delete" style={{
                      width: 32, height: 32, borderRadius: 8, border: "none",
                      background: "var(--surface2)", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "var(--text2)", transition: "all .18s",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = "var(--red)"; e.currentTarget.style.color = "#fff"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text2)"; }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,.72)",
          backdropFilter: "blur(4px)", zIndex: 200,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
        }}>
          <div style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: 18, padding: 24, width: "100%", maxWidth: 440,
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>
              {editingId ? "Edit Item" : "Add Menu Item"}
            </div>
            <Field label="Item Name *">
              <Input value={mName} onChange={setMName} placeholder="e.g. Masala Dosa" />
            </Field>
            <Field label="Category">
              <Input value={mCat} onChange={setMCat} placeholder="e.g. Breakfast, Meals…" list="cat-dl" />
              <datalist id="cat-dl">{allCats.map(c => <option key={c} value={c} />)}</datalist>
            </Field>
            <Field label="Price (₹) *">
              <Input type="number" value={mPrice} onChange={setMPrice} placeholder="60" />
            </Field>
            <Field label="Photo">
              {imgPreview && (
                <div style={{ marginBottom: 10, position: "relative", height: 120, borderRadius: 10, overflow: "hidden" }}>
                  <img src={imgPreview} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="preview" />
                  <button onClick={() => { setImgPreview(""); setImgData(null); setImgRemoved(true); }} style={{
                    position: "absolute", top: 6, right: 6, background: "rgba(0,0,0,.75)",
                    border: "none", color: "#fff", borderRadius: 6, padding: "4px 8px",
                    fontSize: 11, cursor: "pointer", fontWeight: 700, display: "flex", alignItems: "center", gap: 4,
                  }}>
                    <X size={11} /> Remove
                  </button>
                </div>
              )}
              <label style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "var(--surface2)", border: "1.5px dashed var(--border2)",
                borderRadius: 10, padding: "12px 16px", cursor: "pointer",
                fontSize: 13, color: "var(--text2)", fontWeight: 600,
              }}>
                <ImagePlus size={20} />
                <span>{imgPreview ? "Change photo" : "Upload photo from device"}</span>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
              </label>
            </Field>
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <Btn onClick={closeModal} variant="ghost" style={{ flex: 1 }}>Cancel</Btn>
              <Btn onClick={saveItem} variant="primary" style={{ flex: 1 }}>Save</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── SettingsPage ──
function SettingsPage({ menuItems, setMenuItems, showToast }) {
  const [s, setS] = useState(() => ({ ...DEF_SETTINGS, ...JSON.parse(localStorage.getItem("mlm_settings") || "{}") }));
  const F = (k) => (v) => setS(p => ({ ...p, [k]: v }));
  const importRef = useRef();

  const saveSettings = () => {
    localStorage.setItem("mlm_settings", JSON.stringify(s));
    showToast("Settings saved ✓");
  };
  const exportData = () => {
    const blob = new Blob([JSON.stringify({ menuItems, settings: s }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "mlm-menu-backup.json"; a.click(); showToast("Menu exported ✓");
  };
  const importData = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if (d.menuItems) { setMenuItems(d.menuItems); localStorage.setItem("mlm_menu", JSON.stringify(d.menuItems)); }
        if (d.settings) { setS({ ...DEF_SETTINGS, ...d.settings }); localStorage.setItem("mlm_settings", JSON.stringify(d.settings)); }
        showToast("Data imported ✓");
      } catch { showToast("Invalid file"); }
    };
    r.readAsText(file); e.target.value = "";
  };
  const clearAll = () => {
    if (!confirm("Clear ALL menu items and settings? This cannot be undone.")) return;
    setMenuItems([]); setS({ ...DEF_SETTINGS });
    localStorage.removeItem("mlm_menu"); localStorage.removeItem("mlm_settings");
    showToast("All data cleared");
  };

  const inputStyle = { width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "11px 14px", color: "var(--text)", fontFamily: "var(--font)", fontSize: 14, outline: "none" };
  const FocusIn = e => e.target.style.borderColor = "var(--accent)";
  const FocusOut = e => e.target.style.borderColor = "var(--border)";
  const SettingInput = ({ label, k, placeholder }) => (
    <Field label={label}>
      <input value={s[k] || ""} onChange={e => F(k)(e.target.value)} placeholder={placeholder}
        style={inputStyle} onFocus={FocusIn} onBlur={FocusOut} />
    </Field>
  );

  return (
    <div style={{ padding: 16, maxWidth: 700, margin: "0 auto" }}>
      <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 20 }}>Settings</div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 7 }}>
          <ConciergeBell size={16} color="var(--accent)" /> Restaurant Info
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <SettingInput label="Restaurant Name" k="name" placeholder="Mahalakshmi Tiffin Center" />
          <SettingInput label="Tagline" k="tag" placeholder="Pure Veg Tiffin" />
          <SettingInput label="Address Line 1" k="addr1" placeholder="Opp. Railway Station, Erode" />
          <SettingInput label="Phone" k="phone" placeholder="97874 25703" />
          <SettingInput label="Owner Name" k="owner" placeholder="Rajasekar" />
          <SettingInput label="GSTIN (optional)" k="gstin" placeholder="33XXXXX..." />
          <SettingInput label="Footer Line 1" k="f1" placeholder="Thank you for visiting!" />
          <SettingInput label="Footer Line 2" k="f2" placeholder="Serving happiness on every plate." />
        </div>
        <Btn onClick={saveSettings}><BadgeCheck size={15} /> Save Settings</Btn>
      </div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 7 }}>
          <Package size={16} color="var(--accent)" /> Data Management
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Btn onClick={exportData} variant="ghost" size="sm"><FileDown size={14} /> Export Menu</Btn>
          <Btn onClick={() => importRef.current.click()} variant="ghost" size="sm"><FileUp size={14} /> Import Menu</Btn>
          <input ref={importRef} type="file" accept=".json" style={{ display: "none" }} onChange={importData} />
          <Btn onClick={clearAll} variant="danger" size="sm"><Trash size={14} /> Clear All Data</Btn>
        </div>
      </div>
    </div>
  );
}

// ── App ──
export default function App() {
  const [page, setPage] = useState("billing");
  const [menuItems, setMenuItems] = useState(() => {
    const stored = localStorage.getItem("mlm_menu");
    if (stored) return JSON.parse(stored);
    localStorage.setItem("mlm_menu", JSON.stringify(DEFAULT_MENU));
    return DEFAULT_MENU;
  });
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState({ msg: "", visible: false });
  const toastTimer = useRef();

  const showToast = useCallback((msg) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, visible: true });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2200);
  }, []);

  const totalCartItems = Object.values(cart).reduce((a, v) => a + v, 0);

  const navItems = [
    { id: "billing",  label: "Bill",  icon: <ClipboardList size={15} /> },
    { id: "menu",     label: "Menu",  icon: <UtensilsCrossed size={15} /> },
    { id: "settings", label: "",      icon: <Settings size={16} /> },
  ];

  return (
    <>
      <FontLink />
      <GlobalStyles />
      {/* Top Nav */}
      <nav style={{
        background: "var(--surface)", borderBottom: "1px solid var(--border)",
        padding: "0 16px", height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: 1, display: "flex", alignItems: "center", gap: 8 }}>
          <ConciergeBell size={22} color="var(--accent)" strokeWidth={2.2} />
          <span style={{ color: "var(--accent)" }}>MAHALAKSHMI</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => setPage(n.id)} style={{
              padding: "7px 14px", borderRadius: 10, fontSize: 13, fontWeight: 700,
              cursor: "pointer", border: "none",
              background: page === n.id ? "var(--accent)" : "transparent",
              color: page === n.id ? "#fff" : "var(--text2)",
              fontFamily: "var(--font)", transition: "all .18s",
              display: "flex", alignItems: "center", gap: 6, position: "relative",
            }}>
              {n.icon}{n.label}
              {n.id === "billing" && totalCartItems > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -4,
                  background: "var(--green)", color: "#fff",
                  fontSize: 9, fontWeight: 800, width: 18, height: 18,
                  borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  border: "2px solid var(--bg)",
                }}>{totalCartItems}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Pages */}
      {page === "billing" && <BillingPage menuItems={menuItems} cart={cart} setCart={setCart} showToast={showToast} />}
      {page === "menu" && <MenuPage menuItems={menuItems} setMenuItems={setMenuItems} showToast={showToast} />}
      {page === "settings" && <SettingsPage menuItems={menuItems} setMenuItems={setMenuItems} showToast={showToast} />}

      <Toast msg={toast.msg} visible={toast.visible} />
    </>
  );
}
