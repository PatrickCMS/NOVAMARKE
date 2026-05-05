import { createContext, useContext, createEffect } from "solid-js";
import { createStore } from "solid-js/store";
import { productos as initialProducts } from "../data/productos";
import { getStorageItem, setStorageItem } from "../utils/storage";

const ProductsContext = createContext();

export function ProductsProvider(props) {
  const [products, setProducts] = createStore(
    getStorageItem("novamarket_products", initialProducts)
  );

  createEffect(() => {
    setStorageItem("novamarket_products", products);
  });

  const decrementProductStock = (productId, amount = 1) => {
    setProducts(
      (product) => product.id === productId,
      "stock",
      (stock) => Math.max(0, stock - amount)
    );
  };

  const incrementProductStock = (productId, amount = 1) => {
    setProducts(
      (product) => product.id === productId,
      "stock",
      (stock) => stock + amount
    );
  };

  return (
    <ProductsContext.Provider
      value={{ products, decrementProductStock, incrementProductStock }}
    >
      {props.children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts debe usarse dentro de ProductsProvider");
  }
  return context;
}
