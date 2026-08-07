"use client";

import { Flavor } from "./flavorData";

type Props = {
  flavor: Flavor;
  onBack: () => void;
};

export default function FlavorCard({
  flavor,
  onBack,
}: Props) {
  return (
    <div
      style={{
        position: "absolute",
        left: "65px",
        top: "65px",
        width: "460px",
        background: "rgba(255,255,255,.95)",
        backdropFilter: "blur(16px)",
        borderRadius: "24px",
        padding: "42px",
        borderTop: `8px solid ${flavor.color}`,
        boxShadow: "0 30px 70px rgba(0,0,0,.20)",
        animation: "fadeCard .45s ease",
        zIndex: 20,
      }}
    >
      {/* Etiqueta */}

      <div
        style={{
          color: flavor.color,
          fontWeight: 800,
          fontSize: "14px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginBottom: "14px",
        }}
      >
        HARD SELTZER CON BACANORA
      </div>

      {/* Nombre */}

      <h2
        style={{
          fontSize: "52px",
          lineHeight: "52px",
          fontWeight: 900,
          marginBottom: "10px",
        }}
      >
        {flavor.name}
      </h2>

      {/* Subtítulo */}

      <div
        style={{
          color: flavor.color,
          fontWeight: 700,
          fontSize: "22px",
          marginBottom: "22px",
        }}
      >
        {flavor.subtitle}
      </div>

      {/* Descripción */}

      <p
        style={{
          color: "#555",
          lineHeight: "32px",
          fontSize: "18px",
          marginBottom: "36px",
        }}
      >
        {flavor.description}
      </p>

      {/* Botón */}

      <button
        onClick={onBack}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = flavor.color;
          e.currentTarget.style.color = "#fff";
          e.currentTarget.style.transform =
            "translateY(-4px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
          e.currentTarget.style.color = flavor.color;
          e.currentTarget.style.transform =
            "translateY(0)";
        }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",

          padding: "16px 28px",

          borderRadius: "999px",

          border: `2px solid ${flavor.color}`,

          background: "#fff",

          color: flavor.color,

          fontWeight: 800,

          fontSize: "15px",

          cursor: "pointer",

          transition: ".3s",
        }}
      >
        ← Volver a todos los sabores
      </button>

      <style jsx>{`
        @keyframes fadeCard {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}