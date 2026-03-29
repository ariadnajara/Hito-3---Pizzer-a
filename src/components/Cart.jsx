import { useState } from "react";
import { pizzaCart } from "../data/pizzas";


const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increase = (id) => {
    setCart(prev =>
      prev.map(p =>
        p.id === id ? { ...p, count: p.count + 1 } : p
      )
    );
  };

  const decrease = (id) => {
    setCart(prev =>
      prev
        .map(p =>
          p.id === id ? { ...p, count: p.count - 1 } : p
        )
        .filter(p => p.count > 0)
    );
  };

  const total = cart.reduce((acc, p) => acc + p.price * p.count, 0);

  return (
    <div className="container mt-5">
      <h2>Carrito de compras 🛒</h2>

      {cart.map(pizza => (
        <div
          key={pizza.id}
          className="d-flex justify-content-between align-items-center border rounded p-3 mb-2 shadow-sm"
        >
          <div className="d-flex align-items-center">
            <img src={pizza.img} alt={pizza.name} width="80" />
            <h5 className="ms-3">{pizza.name}</h5>
          </div>

          <div>
            <button onClick={() => decrease(pizza.id)} className="btn btn-danger">-</button>
            <span className="mx-2">{pizza.count}</span>
            <button onClick={() => increase(pizza.id)} className="btn btn-success">+</button>
          </div>

          <h5>
            ${(pizza.price * pizza.count).toLocaleString("es-CL")}
          </h5>
        </div>
      ))}

      <h3 className="mt-4">
        Total: ${total.toLocaleString("es-CL")}
      </h3>

      <button className="btn btn-dark mt-2">Pagar 💳</button>
    </div>
  );
};

export default Cart;