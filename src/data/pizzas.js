import pizza1 from "../assets/pizza-napolitana.jpg"; // Asegúrate que el nombre coincida
import pizza2 from "../assets/pizza-española.jpg";
import pizza3 from "../assets/peperonni.jpeg";

export const pizzaCart = [
  {
    id: 1,
    name: "Napolitana",
    price: 5950,
    img: pizza1, // Usas la variable importada aquí
    count: 1,
  },
  {
    id: 2,
    name: "Española",
    price: 6950,
    img: pizza2, // Y aquí
    count: 2,
  },
  {
    id: 3,
    name: "peperonni",
    price: 6950,
    img: pizza3, // Y aquí
    count: 3,
  }
];
