import "./Home.css";

import { useProducts } from "../../context/ProductsContext";
import Banner from "../../components/Banner/Banner";
import CategoryMenu from "../../components/CategoryMenu/CategoryMenu";
import ProductCard from "../../components/ProductCard/ProductCard";
import ProductSlider from "../../components/ProductSlider/ProductSlider";

function Home() {
  const { products } = useProducts();

  const productosDestacados = products.filter((producto) => producto.destacado);

  const productosEnOferta = products.filter(
    (producto) => producto.precioAnterior > producto.precio
  );

  return (
    <>
      <Banner />
      <CategoryMenu />

      <section class="home-featured">
        <div class="home-featured__header">
          <span>Productos destacados</span>
          <h2>Lo más buscado en NOVAMARKET</h2>
          <p>
            Productos tecnológicos seleccionados para mejorar tu estudio,
            trabajo, entretenimiento y experiencia gamer.
          </p>
        </div>

        <div class="home-featured__grid">
          {productosDestacados.map((producto) => (
            <ProductCard producto={producto} />
          ))}
        </div>
      </section>

      <ProductSlider
        titulo="Ofertas tecnológicas"
        subtitulo="Aprovecha descuentos"
        productos={productosEnOferta}
      />
    </>
  );
}

export default Home;