import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { pizzas } from "../data/pizzas";

const Home = () => {
  return (
    <>
      <Header />

      <main className="container-fluid px-5 py-5 bg-light">
        <div className="row justify-content-center g-4">
          
          {pizzas.map((pizza) => (
            <div
              key={pizza.id}
              className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
            >
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}

        </div>
      </main>
    </>
  );
};

export default Home;