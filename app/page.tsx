"use client";

import Image from "next/image";
import { useState } from "react";

export default function Flavors() {
  const [imagen, setImagen] = useState("/flavors/saborescompletos.png");

  return (
    <section
      style={{
        background: "#fff",
        padding: "90px 0",
      }}
    >
      <div
        style={{
          maxWidth: "1700px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        <Image
          src={imagen}
          alt="Sabores"
          width={1700}
          height={700}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            userSelect: "none",
          }}
        />

        {/* Té Limón */}
        <div
          onClick={() => setImagen("/flavors/te-limon.png")}
          style={{
            position: "absolute",
            top: "0%",
            left: "27%",
            width: "11%",
            height: "100%",
            cursor: "pointer",
          }}
        />

        {/* Moscow Mule */}
        <div
          onClick={() => setImagen("/flavors/moscowmule.png")}
          style={{
            position: "absolute",
            top: "0%",
            left: "38%",
            width: "11%",
            height: "100%",
            cursor: "pointer",
          }}
        />

        {/* Piña */}
        <div
          onClick={() => setImagen("/flavors/piña.png")}
          style={{
            position: "absolute",
            top: "0%",
            left: "49%",
            width: "11%",
            height: "100%",
            cursor: "pointer",
          }}
        />

        {/* Frutos Rojos */}
        <div
          onClick={() => setImagen("/flavors/frutosrojos.png")}
          style={{
            position: "absolute",
            top: "0%",
            left: "60%",
            width: "11%",
            height: "100%",
            cursor: "pointer",
          }}
        />

        {/* Spicy Mango */}
        <div
          onClick={() => setImagen("/flavors/spicymango.png")}
          style={{
            position: "absolute",
            top: "0%",
            left: "71%",
            width: "11%",
            height: "100%",
            cursor: "pointer",
          }}
        />
      </div>
    </section>
  );
}