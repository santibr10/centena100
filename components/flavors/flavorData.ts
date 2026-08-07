export type Flavor = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
};

export const flavors: Flavor[] = [
  {
    id: "home",
    name: "CINCO SABORES",
    subtitle: "UNA MISMA ESENCIA",
    description:
      "Hard Seltzers elaborados con Bacanora 100% sonorense. Selecciona una lata para descubrir lo que hace única a cada variedad.",
    image: "/flavors/saborescompletos.png",
    color: "#0AA7A5",
  },

  {
    id: "limon",
    name: "TÉ LIMÓN",
    subtitle: "FRESCO Y LIGERO",
    description:
      "Notas cítricas de limón y té que crean una bebida ligera, refrescante y fácil de disfrutar.",
    image: "/flavors/te-limon.png",
    color: "#79C143",
  },

  {
    id: "moscow",
    name: "MOSCOW MULE",
    subtitle: "INTENSO Y REFRESCANTE",
    description:
      "Inspirado en el clásico Moscow Mule con notas de jengibre y limón para un sabor vibrante.",
    image: "/flavors/moscowmule.png",
    color: "#7C52D9",
  },

  {
    id: "pina",
    name: "PIÑA",
    subtitle: "TROPICAL",
    description:
      "Una combinación tropical con un perfil dulce y fresco elaborado con Bacanora.",
    image: "/flavors/piña.png",
    color: "#F2C230",
  },

  {
    id: "frutos",
    name: "FRUTOS ROJOS",
    subtitle: "VIBRANTE",
    description:
      "Una mezcla de frutos rojos que ofrece un sabor intenso, fresco y lleno de carácter.",
    image: "/flavors/frutosrojos.png",
    color: "#D93D58",
  },

  {
    id: "spicy",
    name: "SPICY MANGO",
    subtitle: "ATREVIDO",
    description:
      "Mango con un ligero toque picante para una experiencia diferente e inolvidable.",
    image: "/flavors/spicymango.png",
    color: "#F47B20",
  },
];

export const clickableAreas = [
  {
    flavor: 1,
    left: "25.8%",
    width: "10.8%",
  },

  {
    flavor: 2,
    left: "37.2%",
    width: "10.8%",
  },

  {
    flavor: 3,
    left: "48.6%",
    width: "10.8%",
  },

  {
    flavor: 4,
    left: "60%",
    width: "10.8%",
  },

  {
    flavor: 5,
    left: "71.4%",
    width: "10.8%",
  },
];