import { A, useParams } from "@solidjs/router";
import { createMemo } from "solid-js";
import "./ProductDetail.css";

import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductsContext";

const reviewTexts = [
  "La calidad es excelente y el producto llegó en perfecto estado.",
  "Muy satisfecho con la compra, lo recomiendo al 100%.",
  "Cumple con todo lo que esperaba y el envío fue rápido.",
  "Fantástico, la relación calidad-precio es muy buena.",
  "El diseño es precioso y la batería dura mucho tiempo.",
  "Un producto muy sólido, volvería a comprarlo.",
  "Atendieron todas mis dudas y el producto funciona perfecto.",
  "La experiencia de compra fue muy buena y el producto cumple.",
];

const reviewAuthors = ["Ana", "Carlos", "Marta", "Jorge", "Sofía", "David", "Luisa", "Tomás"];

const generateReviews = (productId) => {
  const seed = productId * 17 + 5;
  return [0, 1, 2].map((index) => {
    const value = seed + index * 9;
    const rating = 4 + (value % 2);
    const text = reviewTexts[(value + 2) % reviewTexts.length];
    const author = reviewAuthors[(value + 5) % reviewAuthors.length];
    return { rating, text, author };
  });
};

const averageRating = (reviews) => {
  if (!reviews.length) return "0.0";
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  return (total / reviews.length).toFixed(1);
};

function ProductDetail() {
  const params = useParams();
  const { addToCart } = useCart();
  const { products } = useProducts();

  const producto = createMemo(() => {
    return products.find((item) => item.id === Number(params.id));
  });

  const productosRelacionados = createMemo(() => {
    if (!producto()) return [];

    return products
      .filter(
        (item) =>
          item.categoria === producto().categoria && item.id !== producto().id
      )
      .slice(0, 4);
  });

  const valoraciones = createMemo(() => {
    if (!producto()) return [];
    return generateReviews(producto().id);
  });

  const getDefaultCharacteristics = (item) => {
    const name = item.nombre.toLowerCase();

    if (name.includes("silla") || name.includes("chair")) {
      return [
        { title: "Altura ajustable", value: "Sistema de pistón de gas con ajuste de altura" },
        { title: "Soporte lumbar", value: "Respaldo ergonómico con soporte lumbar reforzado" },
        { title: "Material", value: "Tapizado de cuero sintético premium y espuma de alta densidad" },
        { title: "Extras", value: "Reposapiés retráctil y apoyabrazos regulables" },
      ];
    }

    if (name.includes("teclado")) {
      return [
        { title: "Switch", value: "Mecánico con retroalimentación táctil" },
        { title: "Iluminación", value: "RGB personalizable" },
        { title: "Conectividad", value: "USB con cable y anti-ghosting" },
        { title: "Construcción", value: "Base reforzada y teclas duraderas" },
      ];
    }

    if (name.includes("mouse")) {
      return [
        { title: "Sensor", value: "Óptico de alta precisión" },
        { title: "Ergonomía", value: "Diseño contorneado para largas sesiones" },
        { title: "Batería", value: "Hasta 40 horas de uso continuo" },
        { title: "Conectividad", value: "Inalámbrico y Bluetooth" },
      ];
    }

    if (name.includes("memoria") || name.includes("usb")) {
      return [
        { title: "Velocidad", value: "USB 3.2 para transferencia rápida" },
        { title: "Capacidad", value: item.precio ? "64 GB" : "Espacio útil" },
        { title: "Compatibilidad", value: "PC, Mac y dispositivos USB" },
        { title: "Diseño", value: "Compacto y resistente" },
      ];
    }

    if (item.categoria === "Celulares") {
      return [
        { title: "Cámara", value: "Múltiples lentes con modo noche" },
        { title: "Batería", value: "Gran autonomía y carga rápida" },
        { title: "Pantalla", value: "Panel AMOLED con alta tasa de refresco" },
        { title: "Procesador", value: "Rendimiento fluido para multitarea" },
      ];
    }

    if (item.categoria === "Laptops") {
      return [
        { title: "Procesador", value: "Rendimiento equilibrado para uso profesional" },
        { title: "Memoria", value: "Capacidad suficiente para multitarea" },
        { title: "Almacenamiento", value: "SSD rápido para carga instantánea" },
        { title: "Pantalla", value: "Calidad visual para trabajo y entretenimiento" },
      ];
    }

    if (item.categoria === "Gaming") {
      return [
        { title: "Rendimiento", value: "Ideal para sesiones largas y respuesta rápida" },
        { title: "Diseño", value: "Estética gamer con acabados robustos" },
        { title: "Conectividad", value: "Compatibilidad con periféricos avanzados" },
        { title: "Durabilidad", value: "Materiales pensados para uso intensivo" },
      ];
    }

    if (item.categoria === "Accesorios") {
      return [
        { title: "Compatibilidad", value: "Funciona con numerosos dispositivos" },
        { title: "Diseño", value: "Ligero y portable" },
        { title: "Material", value: "Resistente y cómodo de usar" },
        { title: "Conexión", value: "Fácil instalación" },
      ];
    }

    return [
      { title: "Rendimiento", value: "Optimizado para uso profesional y diario" },
      { title: "Calidad", value: "Componentes de primera para mayor durabilidad" },
      { title: "Conectividad", value: "Compatible con los principales estándares modernos" },
      { title: "Seguridad", value: "Protecciones y actualizaciones constantes" },
    ];
  };

  const detalleProducto = createMemo(() => {
    if (!producto()) return [];

    const baseDetails =
      producto().caracteristicas?.length > 0
        ? producto().caracteristicas
        : getDefaultCharacteristics(producto());

    return [
      ...baseDetails,
      { title: "Categoría", value: producto().categoria },
      { title: "Garantía", value: "12 meses de garantía oficial" },
      { title: "Entrega", value: "Despacho exprés 24-48 horas" },
      { title: "Soporte", value: "Atención premium y soporte técnico" },
    ];
  });

  return (
    <section class="product-detail-page">
      {producto() ? (
        <>
          <A href="/productos" class="product-detail-page__back">
            ← Volver a productos
          </A>

          <div class="product-detail">
            <div class="product-detail__image">
              <img src={producto().imagen} alt={producto().nombre} />
            </div>

            <div class="product-detail__info">
              <span class="product-detail__category">
                {producto().categoria}
              </span>

              <h1>{producto().nombre}</h1>

              <p>{producto().descripcion}</p>

              <div class="product-detail__price">
                <strong>{formatPrice(producto().precio)}</strong>

                {producto().precioAnterior && (
                  <span>{formatPrice(producto().precioAnterior)}</span>
                )}
              </div>

              <div class="product-detail__stock">
                <span>Stock disponible:</span>
                <strong>{producto().stock} unidades</strong>
              </div>

              <div class="product-detail__benefits">
                <div>
                  <strong>Envío rápido</strong>
                  <span>Entrega segura a tu dirección.</span>
                </div>

                <div>
                  <strong>Compra protegida</strong>
                  <span>Atención y soporte en todo momento.</span>
                </div>

                <div>
                  <strong>Garantía</strong>
                  <span>Productos tecnológicos verificados.</span>
                </div>
              </div>

              <div class="product-detail__actions">
                <button
                  type="button"
                  class="product-detail__button"
                  disabled={producto().stock === 0}
                  onClick={() => addToCart(producto())}
                >
                  {producto().stock === 0 ? "Agotado" : "Agregar al carrito"}
                </button>

                <A href="/carrito" class="product-detail__button-secondary">
                  Ir al carrito
                </A>
              </div>
            </div>
          </div>

          <section class="product-detail__specs">
            <div class="product-detail__specs-header">
              <span>Características</span>
              <h3>Detalles del producto</h3>
              <p>Ficha técnica pensada para una decisión de compra más segura.</p>
            </div>

            <div class="product-detail__specs-grid">
              {detalleProducto().map((item) => (
                <div class="spec-card">
                  <strong>{item.title}</strong>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          {productosRelacionados().length > 0 && (
            <section class="related-products">
              <div class="related-products__header">
                <span>También te puede interesar</span>
                <h2>Productos relacionados</h2>
              </div>

              <div class="related-products__grid">
                {productosRelacionados().map((item) => (
                  <A href={`/productos/${item.id}`} class="related-card">
                    <img src={item.imagen} alt={item.nombre} />

                    <div>
                      <span>{item.categoria}</span>
                      <h3>{item.nombre}</h3>
                      <strong>{formatPrice(item.precio)}</strong>
                    </div>
                  </A>
                ))}
              </div>
            </section>
          )}

          <section class="product-reviews">
            <div class="product-reviews__header">
              <span>Opiniones</span>
              <h2>Valoraciones y comentarios</h2>
              <p>Comentarios generados aleatoriamente para este producto.</p>
            </div>

            <div class="product-reviews__summary">
              <div>
                <strong>{averageRating(valoraciones())} / 5</strong>
                <span>Promedio de valoraciones</span>
              </div>
              <div>
                <strong>{valoraciones().length}</strong>
                <span>Reseñas</span>
              </div>
            </div>

            <div class="product-reviews__grid">
              {valoraciones().map((review) => (
                <article class="review-card">
                  <div class="review-card__rating">
                    <span>{review.rating}.0</span>
                    <div class="review-card__stars">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <span class={idx < review.rating ? "star filled" : "star empty"}>★</span>
                      ))}
                    </div>
                  </div>
                  <p>{review.text}</p>
                  <footer>
                    <strong>{review.author}</strong>
                    <span class="review-card__badge">Cliente verificado</span>
                  </footer>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div class="product-detail-empty">
          <h1>Producto no encontrado</h1>
          <p>El producto que buscas no existe o ya no está disponible.</p>

          <A href="/productos">Volver al catálogo</A>
        </div>
      )}
    </section>
  );
}

export default ProductDetail;