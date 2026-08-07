"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        transition: ".35s ease",
        background: scroll ? "rgba(0,0,0,.82)" : "transparent",
        backdropFilter: scroll ? "blur(12px)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1800px",
          margin: "0 auto",
          padding: "20px 48px",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* LOGO */}

        <div
          style={{
            width: "170px",
            flexShrink: 0,
          }}
        >
          <Image
            src={scroll ? "/hero/logo-black.jpg" : "/hero/logo-white.jpg"}
            alt="Centena"
            width={150}
            height={82}
            priority
          />
        </div>

        {/* MENÚ */}

        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            flex: 1,
            gap: "58px",
            color: "white",
            fontSize: "15px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: ".04em",
          }}
        >
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            SABORES
          </a>

          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            EXPERIENCIAS
          </a>

          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            MIXOLOGÍA
          </a>

          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            BACANORA
          </a>

          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            HISTORIA
          </a>

          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            DISTRIBUIDORES
          </a>
        </nav>

        {/* BOTÓN + HAMBURGUESA */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            flexShrink: 0,
          }}
        >
          <button
            style={{
              width: "200px",
              height: "42px",
              borderRadius: "999px",
              border: "2px solid #F4C430",
              background: "transparent",
              color: "#F4C430",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              fontWeight: 700,
              fontSize: "15px",
              textTransform: "uppercase",
              cursor: "pointer",
              letterSpacing: ".03em",
              whiteSpace: "nowrap",
            }}
          >
            ENCUENTRA CENTENA

            <span
              style={{
                fontSize: "18px",
              }}
            >
            
            </span>
          </button>

          <button
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "44px",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}