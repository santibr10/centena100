"use client";

import { clickableAreas } from "./flavorData";

type Props = {
  onSelect: (index: number) => void;
};

export default function FlavorOverlay({ onSelect }: Props) {
  return (
    <>
      {clickableAreas.map((area) => (
        <div
          key={area.flavor}
          onClick={() => onSelect(area.flavor)}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,.08)";
            e.currentTarget.style.border = "2px solid rgba(255,255,255,.35)";
            e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
            e.currentTarget.style.boxShadow =
              "0 20px 45px rgba(0,0,0,.18)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.border = "2px solid transparent";
            e.currentTarget.style.transform = "translateY(0px) scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
          style={{
            position: "absolute",

            top: "8%",

            left: area.left,

            width: area.width,

            height: "82%",

            cursor: "pointer",

            borderRadius: "18px",

            border: "2px solid transparent",

            transition: "all .25s ease",

            zIndex: 10,
          }}
        />
      ))}

      {/* Indicador */}

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "36px",
          transform: "translateX(-50%)",

          background: "rgba(255,255,255,.94)",

          backdropFilter: "blur(14px)",

          borderRadius: "999px",

          padding: "16px 28px",

          display: "flex",
          alignItems: "center",
          gap: "10px",

          fontWeight: 700,

          fontSize: "15px",

          color: "#0AA7A5",

          boxShadow: "0 15px 35px rgba(0,0,0,.15)",

          animation: "float 2.6s ease-in-out infinite",

          userSelect: "none",

          zIndex: 15,
        }}
      >
        👆 Selecciona una lata para descubrir el sabor
      </div>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateX(-50%) translateY(0px);
          }

          50% {
            transform: translateX(-50%) translateY(-8px);
          }

          100% {
            transform: translateX(-50%) translateY(0px);
          }
        }
      `}</style>
    </>
  );
}