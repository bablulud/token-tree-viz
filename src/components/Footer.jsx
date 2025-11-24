import React, { useEffect } from "react";

export default function Footer() {
  // Load Cal.com scripts
  useEffect(() => {
    const script1 = document.createElement("script");
    script1.type = "text/javascript";
    script1.innerHTML = `
      (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://cal.levelingupdata.com/embed/embed.js", "init");
      Cal("init", "book-a-call", {origin:"https://cal.levelingupdata.com"});
      Cal.ns["book-a-call"]("ui", {"cssVarsPerTheme":{"light":{"cal-brand":"#cd0000"},"dark":{"cal-brand":"#fafafa"}},"hideEventTypeDetails":false,"layout":"month_view"});
    `;
    document.body.appendChild(script1);

    return () => {
      if (document.body.contains(script1)) {
        document.body.removeChild(script1);
      }
    };
  }, []);

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/levelingupdata",
      icon: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/levelingupdata/",
      icon: "M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.467.398.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/levelingupdata",
      icon: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
    },
    {
      name: "Bluesky",
      url: "https://bsky.app/profile/levelingupdata.bsky.social",
      icon: "M12 10.8c-1.087-2.114-4.046-6.063-6.798-7.995C2.566 2.322 0 3.25 0 5.75c0 2.5 2 4.5 4.5 4.5 1.25 0 2.25-.625 3-.75-.125 1.125.5 2.625 2.25 3.75 1.125.75 2.625 1.125 4.125.75 0 1.5.375 3 2.25 3.75 2.25 1.125 4.5.375 5.25-1.125.75-1.5.375-3.75-1.125-5.25 1.5-.375 2.625-1.875 2.625-3.75 0-2.5-2.566-3.428-5.202-2.945C16.046 4.737 13.087 8.686 12 10.8z",
    },
  ];

  return (
    <>
      <style>{`
        .site-footer .container {
          width: 100% !important;
          max-width: 100% !important;
        }
        @media (min-width: 768px) {
          .site-footer .container {
            padding-left: 3rem !important;
            padding-right: 3rem !important;
          }
        }
        @media (min-width: 1024px) {
          .site-footer .container {
            padding-left: 4rem !important;
            padding-right: 4rem !important;
          }
        }
        .footer-main-row {
          align-items: flex-start !important;
          text-align: left !important;
        }
        @media (min-width: 768px) {
          .footer-main-row {
            flex-direction: row !important;
            align-items: flex-start !important;
            justify-content: space-between !important;
          }
        }
        .footer-links-grid {
          align-items: flex-start !important;
          text-align: left !important;
        }
        .footer-links-grid > div {
          text-align: left !important;
        }
        @media (min-width: 768px) {
          .footer-links-grid {
            grid-template-columns: repeat(4, 1fr) !important;
            gap: 2rem !important;
          }
        }
        @media (min-width: 1024px) {
          .footer-links-grid {
            gap: 5rem !important;
          }
        }
        .footer-menu a,
        .legal-menu a,
        nav a[target="_blank"],
        nav a[href^="mailto:"],
        nav a[href^="tel:"] {
          font-size: 0.875rem;
          color: rgba(156, 163, 175, 1);
          transition: color 0.2s;
        }
        .footer-menu a:hover,
        .footer-menu a:focus,
        .footer-menu a:active,
        .legal-menu a:hover,
        .legal-menu a:focus,
        .legal-menu a:active,
        nav a[target="_blank"]:hover,
        nav a[target="_blank"]:focus,
        nav a[target="_blank"]:active,
        nav a[href^="mailto:"]:hover,
        nav a[href^="mailto:"]:focus,
        nav a[href^="mailto:"]:active,
        nav a[href^="tel:"]:hover,
        nav a[href^="tel:"]:focus,
        nav a[href^="tel:"]:active {
          color: #f23535;
        }
      `}</style>
      <footer 
        className="site-footer" 
        style={{
          width: "100%",
          borderTop: "1px solid rgba(75, 85, 99, 1)",
          backgroundColor: "rgba(17, 24, 39, 0.95)",
        }}
      >
        <div 
          className="container mx-auto px-4 sm:px-6 lg:px-8" 
          style={{
            width: "100%",
            maxWidth: "100%",
            paddingTop: "2rem",
            paddingBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div 
              className="footer-main-row" 
              style={{ 
                display: "flex", 
                flexDirection: "column", 
                gap: "1.5rem",
              }}
            >
              {/* Left Side: Logo */}
              <div style={{ 
                display: "flex", 
                flexDirection: "column", 
                justifyContent: "start", 
                gap: "0.75rem",
                width: "100%",
              }}>
                <a 
                  href="https://levelingupdata.com/" 
                  className="hover:opacity-80 active:opacity-70 transition-opacity inline-block"
                  style={{
                    borderRadius: "0.375rem",
                    padding: "0.5rem",
                  }}
                >
                  <img
                    src="https://levelingupdata.com/assets/levelingupdata.png"
                    alt="Leveling Up Data"
                    style={{
                      width: "clamp(48px, 15vw, 84.375px)",
                      height: "auto",
                      aspectRatio: "1 / 1",
                      objectFit: "contain",
                    }}
                  />
                </a>
                <span style={{ 
                  fontSize: "clamp(0.875rem, 2vw, 0.9375rem)", 
                  fontWeight: 600, 
                  color: "#f23535" 
                }}>
                  Leveling Up Data
                </span>
                <span
                  style={{
                    fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                    fontWeight: "bold",
                    color: "rgba(156, 163, 175, 1)",
                    display: "block",
                    lineHeight: 1.5,
                  }}
                >
                  Insights To Make Smarter,
                  <br />
                  Faster Decisions
                </span>
                {/* Social Links */}
                <nav style={{ 
                  display: "flex", 
                  flexDirection: "row", 
                  gap: "0.75rem", 
                  marginTop: "0.5rem",
                  flexWrap: "wrap",
                }}>
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation"
                      style={{ 
                        display: "flex", 
                        alignItems: "center",
                        padding: "0.5rem",
                        minWidth: "44px",
                        minHeight: "44px",
                        justifyContent: "center",
                      }}
                      aria-label={social.name}
                    >
                      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d={social.icon} clipRule="evenodd" />
                      </svg>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Right Side: Menu, Legal and Contact */}
              <div 
                className="footer-links-grid" 
                style={{ 
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: "1.5rem",
                  width: "100%",
                }}
              >
                {/* Main Links */}
                <div>
                  <h5 style={{ 
                    fontSize: "clamp(0.875rem, 2vw, 1rem)", 
                    fontWeight: 600, 
                    color: "rgba(243, 244, 246, 1)", 
                    marginBottom: "0.75rem",
                    marginTop: "0",
                  }}>
                    Menu
                  </h5>
                  <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <a 
                      href="https://levelingupdata.com/" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Home
                    </a>
                    <a 
                      href="https://levelingupdata.com/about-us" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      About Us
                    </a>
                    <a 
                      href="https://levelingupdata.com/blog" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Blog
                    </a>
                  </nav>
                </div>

                {/* Products */}
                <div>
                  <h5 style={{ 
                    fontSize: "clamp(0.875rem, 2vw, 1rem)", 
                    fontWeight: 600, 
                    color: "rgba(243, 244, 246, 1)", 
                    marginBottom: "0.75rem",
                    marginTop: "0",
                  }}>
                    Products
                  </h5>
                  <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <a 
                      href="https://getstarfish.app" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Starfish
                    </a>
                    <a 
                      href="https://levelingup.health" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Starfish for Health
                    </a>
                  </nav>
                </div>

                {/* Legal Links */}
                <div>
                  <h5 style={{ 
                    fontSize: "clamp(0.875rem, 2vw, 1rem)", 
                    fontWeight: 600, 
                    color: "rgba(243, 244, 246, 1)", 
                    marginBottom: "0.75rem",
                    marginTop: "0",
                  }}>
                    Legal
                  </h5>
                  <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <a 
                      href="https://levelingupdata.com/privacy-policy" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Privacy Policy
                    </a>
                    <a 
                      href="https://levelingupdata.com/terms-of-service" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Terms of Service
                    </a>
                    <a 
                      href="https://levelingupdata.com/affiliate-disclaimer" 
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation" 
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      Affiliate
                    </a>
                  </nav>
                </div>

                {/* Contact Info */}
                <div>
                  <h5 style={{ 
                    fontSize: "clamp(0.875rem, 2vw, 1rem)", 
                    fontWeight: 600, 
                    color: "rgba(243, 244, 246, 1)", 
                    marginBottom: "0.75rem",
                    marginTop: "0",
                  }}>
                    Contact Info
                  </h5>
                  <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <a
                      href="mailto:hello@levelingupdata.com"
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation"
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)", 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.5rem",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                        wordBreak: "break-word",
                      }}
                    >
                      <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                      </svg>
                      <span className="break-words">hello@levelingupdata.com</span>
                    </a>
                    <a
                      href="tel:18884331512"
                      className="text-gray-400 hover:text-white active:text-gray-300 transition-colors touch-manipulation"
                      style={{ 
                        fontSize: "clamp(0.8125rem, 2vw, 0.875rem)", 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.5rem",
                        padding: "0.375rem 0",
                        minHeight: "44px",
                      }}
                    >
                      <svg className="h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      (888) 433-1512
                    </a>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            borderTop: "1px solid rgba(75, 85, 99, 1)",
            marginTop: "1.5rem",
            paddingTop: "1.5rem",
            width: "100%",
          }}
        >
          <div
            className="container mx-auto px-4 sm:px-6 lg:px-8"
            style={{
              width: "100%",
              maxWidth: "100%",
            }}
          >
            <p
              style={{
                fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
                color: "rgba(156, 163, 175, 1)",
                textAlign: "left",
                margin: 0,
                paddingBottom: "1.5rem",
                lineHeight: 1.5,
              }}
            >
              © {new Date().getFullYear()} Leveling Up Data. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

