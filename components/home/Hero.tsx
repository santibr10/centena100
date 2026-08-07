"use client";

import Image from "next/image";
import Navbar from "../layout/Navbar";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <Navbar />

      {/* Imagen de fondo */}
      <Image
        src="/hero/hero.png"
        alt="Centena Hero"
        fill
        priority
        style={{
          objectFit: "cover",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,.60) 0%, rgba(0,0,0,.28) 55%, rgba(0,0,0,.18) 100%)",
        }}
      />

      {/* Contenido */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1500px",
          margin: "0 auto",
          height: "100%",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          flexDirection: "column",
          padding: "140px 70px 0",
        }}
      >
        <div
          style={{
            maxWidth: "720px",
          }}
        >
          <p
            style={{
              color: "#F4C430",
              fontWeight: 700,
              fontSize: "16px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            HECHO EN SONORA • PARA COMPARTIR CON EL MUNDO
          </p>

          <h1
            style={{
              fontSize: "92px",
              lineHeight: "90px",
              fontWeight: 900,
              color: "white",
              marginBottom: "30px",
              textTransform: "uppercase",
            }}
          >
            LOS MEJORES
            <br />
            MOMENTOS
            <br />
            <span style={{ color: "#F4C430" }}>
              COMIENZAN
              <br />
              AQUÍ
            </span>
          </h1>

          <p
            style={{
              color: "#F2F2F2",
              fontSize: "22px",
              lineHeight: "38px",
              maxWidth: "580px",
              marginBottom: "42px",
            }}
          >
            Hard Seltzers con Bacanora elaborados en Sonora para disfrutar con
            quienes más importan
          </p>

          <button
            style={{
              background: "#F4C430",
              color: "#111",
              border: "none",
              borderRadius: "999px",
              padding: "18px 38px",
              fontSize: "18px",
              fontWeight: 700,
              cursor: "pointer",
              transition: ".3s",
            }}
          >
            Descubre Centena →
          </button>
        </div>
      </div>
    </section>
  );
}