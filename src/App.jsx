import React, { useState, useEffect } from "react";

// Recolourable SVG icon
const MaskIcon = ({ src, className = "" }) => (
  <span
    aria-hidden="true"
    className={`block shrink-0 ${className}`}
    style={{
      WebkitMask: `url(${src}) no-repeat center / contain`,
      mask: `url(${src}) no-repeat center / contain`,
    }}
  />
);

// Sets the animation delay (in seconds) for the .enter-* classes
const d = (s) => ({ "--d": `${s}s` });

const App = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const mobileLabels = { home: "Home", shop: "Shop", bag: "Bag", heart: "Wishlist" };

  // Lock page scroll while the sidebar is open, and close it with the Escape key
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navItems = [
    { name: "home", icon: "/icons/home.svg" },
    { name: "shop", icon: "/icons/shop.svg" },
    { name: "bag", icon: "/icons/bag.svg" },
    { name: "heart", icon: "/icons/heart.svg" },
  ];

  const socials = [
    {
      name: "Instagram",
      icon: "/icons/instagram.svg",
      href: "https://www.instagram.com/prasanth_r.s_/?hl=en",
    },
    {
      name: "LinkedIn",
      icon: "/icons/linkedin.svg",
      href: "https://www.linkedin.com/in/your-profile",
    },
  ];

  const [active, setActive] = useState("home");

  return (
    <>
      {/* ============================================================ */}
      {/*  ANIMATION STYLES                                             */}
      {/* ============================================================ */}
      <style>{`
        @keyframes enterUp    { from { opacity: 0; transform: translateY(48px); }  to { opacity: 1; transform: none; } }
        @keyframes enterDown  { from { opacity: 0; transform: translateY(-48px); } to { opacity: 1; transform: none; } }
        @keyframes enterLeft  { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }
        @keyframes enterPop   { from { opacity: 0; transform: scale(0.85); }       to { opacity: 1; transform: none; } }
        @keyframes floaty     { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes iconPop    { 0% { transform: scale(0.6); } 60% { transform: scale(1.35); } 100% { transform: scale(1); } }

        .enter-up   { animation: enterUp   .8s cubic-bezier(.22,1,.36,1) var(--d, 0s) backwards; }
        .enter-down { animation: enterDown .8s cubic-bezier(.22,1,.36,1) var(--d, 0s) backwards; }
        .enter-left { animation: enterLeft .8s cubic-bezier(.22,1,.36,1) var(--d, 0s) backwards; }
        .enter-pop  { animation: enterPop  .7s cubic-bezier(.34,1.56,.64,1) var(--d, 0s) backwards; }
        .float      { animation: floaty 4s ease-in-out infinite; }
        .icon-pop   { animation: iconPop .45s cubic-bezier(.34,1.56,.64,1); }

        @media (prefers-reduced-motion: reduce) {
          .enter-up, .enter-down, .enter-left, .enter-pop, .float, .icon-pop { animation: none; }
        }
      `}</style>

      {/* ============================================================ */}
      {/*  DESKTOP (1024px and up)                                      */}
      {/* ============================================================ */}
      <div className="hidden lg:block  overflow-visible">
        <main className="box-border w-full h-screen p-5">
          <div className="flex gap-7 bg-white w-full h-full">

            <div className="box-1 flex flex-col gap-4 w-[8%] h-full">
               <div className="row-1 enter-left bg-[#071919] w-full h-[65%] rounded-[70px] flex flex-col items-center justify-between py-6">
              {/* Logo */}
              <div className="enter-pop" style={d(0.3)}>
                <div className="w-14 h-14 grid place-items-center animate-[spin_8s_linear_infinite]">
                  <img src="/images/logo.png" alt="Logo" className="w-28 object-contain" />
                </div>
              </div>

              {/* Nav icons */}
              <nav>
                <ul className="flex flex-col items-center gap-8">
                  {navItems.map(({ name, icon }, i) => (
                    <li key={name} className="enter-up" style={d(0.45 + i * 0.1)}>
                      <a
                        href=""
                        aria-label={name}
                        onClick={(e) => {
                          e.preventDefault();
                          setActive(name);
                        }}
                        className="group block"
                      >
                        <span
                          className={`block w-6 h-6 transition-all duration-200 group-hover:bg-white group-hover:scale-125 group-active:scale-90 ${
                            active === name ? "bg-white icon-pop" : "bg-[#406f6a]"
                          }`}
                          style={{
                            WebkitMask: `url(${icon}) no-repeat center / contain`,
                            mask: `url(${icon}) no-repeat center / contain`,
                          }}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Avatar */}
              <div
                className="enter-pop w-14 h-14 rounded-full overflow-hidden border-2 border-[#4a8478] transition-transform duration-200 hover:scale-110 active:scale-95"
                style={d(0.9)}
              >
                <img src="/images/profile_img.png" alt="Profile" className="w-full h-full object-cover" />
              </div>

            </div>
              <div
                className="row-2 enter-left group bg-[#3f706a] w-full h-[35%] rounded-[70px] flex flex-col items-center justify-between px-3 py-10"
                style={d(0.15)}
              >
                <h3 className="text-white font-bold uppercase text-center leading-tight text-[0.8vw]">
                  New Arrivals
                </h3>

                <div className="float w-[80%] mt-2">
                  <img
                    src="/images/upcoming.png"
                    alt="New arrivals"
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>

                <button className="bg-[#071919] text-white uppercase font-semibold rounded-full px-5 py-1.5 text-[0.7vw] transition-all duration-200 hover:bg-white hover:text-[#071919] hover:-translate-y-0.5 active:scale-95">
                  Get Now
                </button>
              </div>
            </div>

            <div className="enter-pop relative flex flex-1 h-full bg-[#406f6a] rounded-[70px] " style={d(0.1)}>

              {/* bottom white box */}
              <div className="absolute right-0 bottom-0 w-[70%] h-[35%] bg-white rounded-tl-[80px]"></div>

              {/* curves the green's inner corner (left of the white box) */}
              <div className="absolute bottom-0 right-[70%] w-[70px] h-[70px] translate-x-px bg-[radial-gradient(circle_at_top_left,transparent_69.5px,white_70.5px)]"></div>

              {/* curves the green's bottom-right corner (above the white box) */}
              <div className="absolute right-0 bottom-[35%] w-[70px] h-[70px] translate-y-px bg-[radial-gradient(circle_at_top_left,transparent_69.5px,white_70.5px)]"></div>

              {/* TOP NOTCH – bottom corners rounded */}
              <div className="enter-down absolute right-30 top-0 w-[30%] h-[15%] bg-white rounded-b-[50px]" style={d(0.5)}>

                {/* rounds the green's top corner on the LEFT of the notch */}
                <div className="absolute top-0 right-full w-[50px] h-[50px] translate-x-px bg-[radial-gradient(circle_at_bottom_left,transparent_49.5px,white_50.5px)]"></div>

                {/* rounds the green's top corner on the RIGHT of the notch */}
                <div className="absolute top-0 left-full w-[50px] h-[50px] -translate-x-px bg-[radial-gradient(circle_at_bottom_right,transparent_49.5px,white_50.5px)]"></div>
                
                {/* Social Icons */}
                <div className="absolute right-[85%] top-1/3 -translate-y-1/2 mr-24 flex items-center gap-4">
                  {socials.map(({ name, icon, href }, i) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="group enter-pop"
                      style={d(1 + i * 0.12)}
                    >
                      <span
                        className="block w-[1.9vw] h-[1.9vw] bg-white/80 transition-all duration-200 group-hover:bg-white group-hover:-translate-y-1 group-hover:scale-110 group-active:scale-90"
                        style={{
                          WebkitMask: `url(${icon}) no-repeat center / contain`,
                          mask: `url(${icon}) no-repeat center / contain`,
                        }}
                      />
                    </a>
                  ))}
                </div>
                {/* Social Icons */}

              </div>


              <div className="enter-down absolute z-30 right-35 top-0 w-[27%] h-[13%] bg-[#091918] rounded-[50px]" style={d(0.6)}>
                {/* rounds the green's top corner on the LEFT of the notch */}
                <div className="absolute top-0 right-full w-[50px] h-[50px] translate-x-px bg-[radial-gradient(circle_at_bottom_left,transparent_49.5px,white_50.5px)]"></div>

                {/* rounds the green's top corner on the RIGHT of the notch */}
                <div className="absolute top-0 left-full w-[50px] h-[50px] -translate-x-px bg-[radial-gradient(circle_at_bottom_right,transparent_49.5px,white_50.5px)]"></div>

                <div className="flex items-center gap-2 w-full h-full bg-[#071919] rounded-full p-2">
                  {/* Search */}
                  <button className="group flex flex-1 h-full items-center gap-3 bg-[#406f6a] rounded-full px-5 text-white/80  uppercase font-medium tracking-tighter text-[2vw] transition-all duration-200 hover:bg-[#4d8780] hover:text-white active:scale-[0.98]">
                    <span
                      className="block w-[2.2vw] h-[2.2vw] bg-white shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12"
                      style={{
                        WebkitMask: "url(/icons/search.svg) no-repeat center / contain",
                        mask: "url(/icons/search.svg) no-repeat center / contain",
                      }}
                    />
                    Search
                  </button>

                  {/* Menu */}
                  <button
                    aria-label="Menu"
                    className="group grid place-items-center h-full aspect-square bg-[#406f6a] rounded-full transition-all duration-200 hover:bg-[#4d8780] active:scale-90"
                  >
                    <span
                      className="block w-[1.4vw] h-[1.4vw] bg-white transition-transform duration-300 group-hover:scale-110"
                      style={{
                        WebkitMask: "url(/icons/menu.svg) no-repeat center / contain",
                        mask: "url(/icons/menu.svg) no-repeat center / contain",
                      }}
                    />
                  </button>
                </div>

              </div>

              <div className='enter-left flex overflow-x-visible overflow-y-clip' style={d(0.4)}>
                <img className='w-[80vh] self-end ml-[-15px]' src="/images/man.png" alt="" />
              </div>

              <div className='enter-up flex items-center w-full justify-center' style={d(0.6)}>
                <h1 className='text-white text-[150px] font-semibold pb-30 leading-35 scale-y-[1.1] tracking-[-2%] pl-15'>HIT <span className="inline-block scale-y-[2] origin-bottom text-white leading-[122px]">H</span>ARD <br /> WI<span className="inline-block scale-y-[1.5] origin-top text-white leading-[82px]">N</span>  BIG</h1>
              </div>


              <div
                className='enter-up group/offer absolute  bg-[#071919] bottom-0 right-0 w-[68%] h-[32%] rounded-[70px] flex  items-center justify-between px-40 py-5'
                style={d(0.8)}
              >
                <div className='flex flex-col gap-5'>
                  <p className='text-white font-semibold leading-8 text-[30px]'> <span className='text-[50px] font-bold'>40% OFF <br /></span> ON RACKET</p>
                  <button className='bg-[#406f6a] px-10 py-2 text-white text-[20px] uppercase rounded-4xl font-semibold scale-y-[1.2] transition-all duration-200 hover:bg-[#4d8780] hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30 active:translate-y-px active:brightness-90'>SHOP NOW</button>
                </div>
                <div className='float'>
                  <img
                    src="/images/man-with-bat.png"
                    className='w-38 transition-transform duration-500 group-hover/offer:scale-105 group-hover/offer:-rotate-3'
                    alt=""
                  />
                </div>
              </div>

            </div>

          </div>
        </main>
      </div>

      {/* ============================================================ */}
      {/*  MOBILE / TABLET (below 1024px)                               */}
      {/* ============================================================ */}
      <div className="lg:hidden min-h-screen bg-white">
        <main className="mx-auto w-full max-w-[640px] flex flex-col gap-4 p-4 pb-8">

          {/* Top bar: logo + search + menu */}
          <header className="enter-down flex items-center gap-2 bg-[#071919] rounded-full p-2">
            <div className="relative w-11 h-11 shrink-0 animate-[spin_8s_linear_infinite]">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[52px] max-w-none object-contain"
              />
            </div>

            <button className="flex flex-1 items-center gap-3 h-12 bg-[#406f6a] rounded-full px-5 text-white/80 uppercase font-medium tracking-tight text-lg transition-all duration-200 active:scale-[0.97] active:bg-[#4d8780]">
              <MaskIcon src="/icons/search.svg" className="w-5 h-5 bg-white" />
              Search
            </button>

            <button
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="grid place-items-center h-12 w-12 shrink-0 bg-[#406f6a] rounded-full transition-all duration-200 active:scale-90 active:bg-[#4d8780]"
            >
              <MaskIcon src="/icons/menu.svg" className="w-5 h-5 bg-white" />
            </button>
          </header>

          {/* Hero */}
          <section className="enter-up relative bg-[#406f6a] rounded-[40px] overflow-hidden pt-10" style={d(0.15)}>
            <h1 className="enter-up px-6 text-white text-center font-semibold leading-[0.95] tracking-tight text-[clamp(48px,16vw,96px)]" style={d(0.4)}>
              HIT HARD <br /> WIN BIG
            </h1>

            <img
              src="/images/man.png"
              alt=""
              className="enter-up relative block mx-auto mt-4 w-[88%] max-w-[460px]"
              style={d(0.55)}
            />
          </section>

          {/* Offer */}
          <section
            className="enter-up bg-[#071919] rounded-[40px] px-7 py-6 flex items-center justify-between gap-4 transition-transform duration-200 active:scale-[0.98]"
            style={d(0.3)}
          >
            <div className="flex flex-col gap-4">
              <p className="text-white font-semibold leading-tight text-lg">
                <span className="block text-[clamp(34px,10vw,52px)] font-bold">40% OFF</span>
                ON RACKET
              </p>
              <button className="self-start bg-[#406f6a] px-7 py-2 text-white text-base uppercase rounded-full font-semibold transition-all duration-200 hover:bg-[#4d8780] active:scale-95 active:brightness-90">
                Shop now
              </button>
            </div>
            <img
              src="/images/man-with-bat.png"
              alt=""
              className="float w-[34%] max-w-[170px] object-contain"
            />
          </section>

          {/* New arrivals */}
          <section
            className="enter-up bg-[#3f706a] rounded-[40px] px-7 py-6 flex items-center justify-between gap-4 transition-transform duration-200 active:scale-[0.98]"
            style={d(0.45)}
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-white font-bold uppercase text-xl leading-tight">
                New <br /> Arrivals
              </h3>
              <button className="self-start bg-[#071919] text-white uppercase font-semibold rounded-full px-6 py-2 text-sm transition-all duration-200 hover:bg-white hover:text-[#071919] active:scale-95">
                Get now
              </button>
            </div>
            <img src="/images/upcoming.png" alt="New arrivals" className="float h-32 object-contain" />
          </section>
        </main>

        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Sidebar */}
        <aside
          aria-hidden={!menuOpen}
          className={`fixed inset-y-0 left-0 z-50 w-[75%] max-w-[300px] bg-[#071919] rounded-r-[40px] px-7 py-8 flex flex-col gap-8 transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Close button */}
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="self-end grid place-items-center w-11 h-11 bg-[#406f6a] rounded-full transition-all duration-200 hover:rotate-90 active:scale-90"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* Links */}
          <nav>
            <ul className="flex flex-col gap-2">
              {navItems.map(({ name, icon }, i) => (
                <li
                  key={name}
                  className={menuOpen ? "enter-left" : ""}
                  style={d(0.12 + i * 0.07)}
                >
                  <button
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => {
                      setActive(name);
                      setMenuOpen(false);
                    }}
                    className="group w-full flex items-center gap-4 rounded-full px-4 py-3 text-left transition-all duration-200 hover:bg-white/5 hover:translate-x-1 active:scale-95"
                  >
                    <MaskIcon
                      src={icon}
                      className={`w-6 h-6 transition-all duration-200 group-hover:bg-white group-hover:scale-110 ${
                        active === name ? "bg-white icon-pop" : "bg-[#406f6a]"
                      }`}
                    />
                    <span
                      className={`text-xl font-semibold transition-colors duration-200 group-hover:text-white ${
                        active === name ? "text-white" : "text-white/60"
                      }`}
                    >
                      {mobileLabels[name]}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Developer socials (pinned to the bottom of the sidebar) */}
          <div
            className={`mt-auto px-4 pb-2 ${menuOpen ? "enter-up" : ""}`}
            style={d(0.45)}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/50">
              Developer
            </p>
            <div className="flex items-center gap-4">
              {socials.map(({ name, icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  tabIndex={menuOpen ? 0 : -1}
                  className="grid h-12 w-12 place-items-center rounded-full bg-[#406f6a] transition-all duration-200 hover:bg-[#4d8780] hover:-translate-y-1 active:scale-90"
                >
                  <MaskIcon src={icon} className="h-6 w-6 bg-white" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

export default App