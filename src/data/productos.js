export const productos = [
  {
    id: 1,
    nombre: "Laptop Lenovo IdeaPad 5",
    categoria: "Laptops",
    precio: 2599,
    precioAnterior: 2999,
    imagen:
      "https://oechsle.vteximg.com.br/arquivos/ids/9403239-1000-1000/1877169.jpg?v=637920622261600000",
    descripcion:
      "Laptop moderna para estudio, trabajo y entretenimiento con excelente rendimiento.",
    caracteristicas: [
      { title: "Procesador", value: "Intel Core i5 de 12ª generación" },
      { title: "Memoria", value: "16 GB DDR4" },
      { title: "Almacenamiento", value: "512 GB SSD NVMe" },
      { title: "Pantalla", value: "15.6\" FHD IPS" },
    ],
    stock: 12,
    destacado: true,
  },
  {
    id: 2,
    nombre: "Samsung Galaxy S26",  
    categoria: "Celulares",
    precio: 4149,
    precioAnterior: 5499,
    imagen:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWwG24MXns9soGb0ZI10wTgpLK3SpSmN1BRQ&s",
    descripcion:
      "Celular de alto rendimiento con cámara avanzada y batería de larga duración.",
    caracteristicas: [
      { title: "Pantalla", value: "Dynamic AMOLED 6.8\"" },
      { title: "Cámara", value: "50MP + 12MP + 10MP" },
      { title: "Batería", value: "5000 mAh con carga rápida" },
      { title: "Memoria", value: "12 GB RAM" },
    ],
    stock: 18,
    destacado: true,
  },
  {
    id: 3,
    nombre: "Galaxy Buds Pro Ultimate",
    categoria: "Accesorios",
    precio: 80,
    precioAnterior: 120,
    imagen:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpJOtdW4UGe8wSa6HCOit8Jzz5m5jzXE01mA&s",
    descripcion:
      "Audífonos inalámbricos con sonido envolvente, diseño cómodo y carga rápida.",
    caracteristicas: [
      { title: "Cancelación de ruido", value: "Activa con ecualización adaptativa" },
      { title: "Autonomía", value: "Hasta 28 horas con estuche" },
      { title: "Resistencia", value: "IPX7 resistente al agua" },
      { title: "Carga", value: "Carga rápida USB-C" },
    ],
    stock: 30,
    destacado: true,
  },
  {
    id: 4,
    nombre: "Teclado Mecánico MK01 RGB Black Blue Switch",
    categoria: "Gaming",
    precio: 349,
    precioAnterior: 449,
    imagen:
      "https://smartmoveperu.com/wp-content/uploads/2022/04/MK01-Teclado-mecanico-RGB-meetion-peru-3.jpg",
    descripcion:
      "Teclado mecánico gamer con iluminación RGB y respuesta rápida para juegos.",
    caracteristicas: [
      { title: "Switch", value: "Blue táctil con retroalimentación audible" },
      { title: "Iluminación", value: "RGB con múltiples modos" },
      { title: "Diseño", value: "Full size con reposamuñecas" },
      { title: "Compatibilidad", value: "Windows y Mac" },
    ],
    stock: 20,
    destacado: true,
  },
  {
    id: 5,
    nombre: "Mouse Gamer Inalámbrico",
    categoria: "Gaming",
    precio: 199,
    precioAnterior: 269,
    imagen:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
    descripcion:
      "Mouse gamer ergonómico con alta precisión, batería recargable y diseño moderno.",
    caracteristicas: [
      { title: "Sensor", value: "Óptico 16000 DPI" },
      { title: "Batería", value: "Hasta 40 horas de uso" },
      { title: "Botones", value: "Programables y rápidos" },
      { title: "Conexión", value: "Bluetooth e inalámbrico" },
    ],
    stock: 25,
    destacado: false,
  },
  {
    id: 6,
    nombre: "Monitor LED 24 pulgadas",
    categoria: "Monitores",
    precio: 699,
    precioAnterior: 849,
    imagen:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80",
    descripcion:
      "Monitor Full HD ideal para oficina, estudio, diseño y entretenimiento.",
    caracteristicas: [
      { title: "Resolución", value: "1920 x 1080 Full HD" },
      { title: "Frecuencia", value: "75 Hz" },
      { title: "Panel", value: "IPS para colores precisos" },
      { title: "Conectores", value: "HDMI y VGA" },
    ],
    stock: 10,
    destacado: false,
  },
  {
    id: 7,
    nombre: "Smartwatch Deportivo",
    categoria: "Accesorios",
    precio: 299,
    precioAnterior: 399,
    imagen:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    descripcion:
      "Reloj inteligente con monitoreo de actividad, notificaciones y diseño elegante.",
    caracteristicas: [
      { title: "GPS", value: "Integrado para rutas y entrenamiento" },
      { title: "Salud", value: "Monitoreo de frecuencia cardíaca y sueño" },
      { title: "Resistencia", value: "5 ATM para agua y sudor" },
      { title: "Notificaciones", value: "Mensajes y llamadas en pantalla" },
    ],
    stock: 16,
    destacado: false,
  },
  {
    id: 8,
    nombre: "Camara Web Full HD 1080P LS-F36 con Trípode",
    categoria: "Accesorios",
    precio: 159,
    precioAnterior: 219,
    imagen:
      "https://todotec.com.pe/cdn/shop/products/camara-1-usb.png?v=1667501863",
    descripcion:
      "Cámara web Full HD para clases, reuniones virtuales y transmisiones en vivo.",
    caracteristicas: [
      { title: "Resolución", value: "1080p @ 30 FPS" },
      { title: "Audio", value: "Micrófono integrado con reducción de ruido" },
      { title: "Montura", value: "Incluye soporte para trípode" },
      { title: "Enfoque", value: "Autoenfoque rápido" },
    ],
    stock: 22,
    destacado: false,
  },
{
    id: 9,
    nombre: "PlayStation 5 Slim edición digital",
    categoria: "Gaming",
    precio: 1899,
    precioAnterior: 2400,
    imagen:
      "https://oechsle.vteximg.com.br/arquivos/ids/14049976-1000-1000/image-f1b7e6ff602946f389760ae746cf2d19.jpg?v=638139465716930000",
    descripcion:
      "Carga rápida, inmersión total. Gráficos 4K/8K, sonido 3D y el revolucionario control DualSense. La mejor experiencia gamer.",
    caracteristicas: [
      { title: "GPU", value: "10.28 TFLOPs RDNA 2" },
      { title: "Almacenamiento", value: "825 GB SSD NVMe" },
      { title: "Audio", value: "3D Audio Tempest" },
      { title: "Control", value: "DualSense con retroalimentación háptica" },
    ],
    stock: 15,
    destacado: false,
  },
  {
    id: 10,
    nombre: "Silla Gamer ELITE Rojo Con Posapies",
    categoria: "Gaming",
    precio: 699,
    precioAnterior: 999,
    imagen:
      "https://www.proshopper.pe/cdn/shop/products/SGRO2_1_750933dc-2e3a-47d3-b3fb-e90002d39246_1200x1200.jpg?v=1622221047",
    descripcion:
      "Sube de nivel con las nuevas Sillas Gamer SERIE ELITE. Con los nuevos pistones a gas  mejorados clase III y IV que soportan un mayor peso",
    caracteristicas: [
      { title: "Soporte", value: "Respaldo reclinable 150°" },
      { title: "Confort", value: "Acolchado ergonómico de alta densidad" },
      { title: "Ajustes", value: "Brazos, altura y ángulo regulables" },
      { title: "Material", value: "Cuero sintético resistente" },
    ],
    stock: 30,
    destacado: false,
  },
 {
    id: 11,
    nombre: "Memoria USB 3.2 Kingston DataTraveler SE9 G3 64GB",
    categoria: "Accesorios",
    precio: 40,
    precioAnterior: 60,
    imagen:
      "https://coolboxpe.vtexassets.com/arquivos/ids/423835-800-800?v=638751596022230000&width=800&height=800&aspect=true",
    descripcion:
      "Memoria USB 3.2 Kingston DataTraveler SE9 G3 64GB con alta velocidad de transferencia y diseño compacto.",
    caracteristicas: [
      { title: "Interfaz", value: "USB 3.2 Gen 1" },
      { title: "Capacidad", value: "64 GB" },
      { title: "Velocidad", value: "Hasta 200 MB/s" },
      { title: "Compatibilidad", value: "PC, Mac y dispositivos compatibles" },
    ],
    stock: 40,
    destacado: false,
  },
   {
    id: 12,
    nombre: " iPhone 17 Pro 256 GB Naranja Cósmico",  
    categoria: "Celulares",
    precio: 5199,
    precioAnterior: 7599,
    imagen:
      "https://mac-center.com.pe/cdn/shop/files/IMG-18068234_m_jpeg_1_be9c1768-6a6e-4dd5-bcfd-a3202a827f01.jpg?v=1757449981",
    descripcion:
      "Celular de alto rendimiento con cámara avanzada y batería de larga duración.",
    caracteristicas: [
      { title: "Pantalla", value: "Super Retina XDR 6.1\"" },
      { title: "Procesador", value: "A19 Bionic" },
      { title: "Almacenamiento", value: "256 GB" },
      { title: "Cámara", value: "Triple 48MP con modo Pro" },
    ],
    stock: 10,
    destacado: true,
  },
   {
    id: 13,
    nombre: "Xiaomi Redmi Note 14 256GB 8GB Azul",  
    categoria: "Celulares",
    precio: 1200,
    precioAnterior: 1700,
    imagen:
      "https://www.peru-smart.com/wp-content/uploads/2025/01/CELU1040AZUL-256GB.jpg",
    descripcion:
      "Celular Xiaomi Redmi Note 14 con 256GB de almacenamiento y 8GB de RAM.",
    caracteristicas: [
      { title: "Pantalla", value: "AMOLED 6.67\" 120Hz" },
      { title: "Memoria", value: "8 GB RAM" },
      { title: "Almacenamiento", value: "256 GB" },
      { title: "Batería", value: "6000 mAh" },
    ],
    stock: 20,
    destacado: true,
  },
   {
    id: 14,
    nombre: "POCO X7 PRO 5G - 12 RAM / 512 ROM",  
    categoria: "Celulares",
    precio: 1899,
    precioAnterior: 2499,
    imagen:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSryjnGpUi5eyR1JFeLu_qaqi4Ft7YT-I-Mhw&s",
    descripcion:
      "Celular POCO X7 PRO 5G con 12GB de RAM y 512GB de almacenamiento para un rendimiento excepcional.",
    caracteristicas: [
      { title: "Procesador", value: "Snapdragon 8 Gen 2" },
      { title: "RAM", value: "12 GB" },
      { title: "Pantalla", value: "6.7\" 120Hz" },
      { title: "Carga", value: "120W" },
    ],
    stock: 15,
    destacado: true,
  },
  {
   id: 15,
    nombre: "LAPTOP GAMER ASUS ROG STRIX SCAR G635LW",
    categoria: "Laptops",
    precio: 15049,
    precioAnterior: 16704,
    imagen:
      "https://pcspeed.com.pe/wp-content/uploads/2025/08/lapto-gamer-1-12.jpg",
    descripcion:
      "ULTRA 9-275HX 32GB 2TB SSD GEFORCE RTX 5080 16GB 16 WQXGA 240HZ WINDOWS 11 PRO",
    caracteristicas: [
      { title: "Procesador", value: "AMD 9-275HX" },
      { title: "GPU", value: "GeForce RTX 5080 16 GB" },
      { title: "Memoria", value: "32 GB" },
      { title: "Almacenamiento", value: "2 TB SSD" },
    ],
    stock: 10,
    destacado: true,
  },
  {
   id: 16,
    nombre: "MACBOOK PRO 13.3'' 2020 ",
    categoria: "Laptops",
    precio: 2050,
    precioAnterior: 2999,
    imagen:
      "https://media.falabella.com/falabellaPE/139630415_01/w=1200,h=1200,fit=pad",
    descripcion:
      "2.3 GHZ INTEL CORE I7 32GB RAM 1TB SSD RETINA TOUCH BAR TOUCH ID",
    caracteristicas: [
      { title: "Procesador", value: "Intel Core i7 2.3 GHz" },
      { title: "Memoria", value: "32 GB RAM" },
      { title: "Almacenamiento", value: "1 TB SSD" },
      { title: "Pantalla", value: "13.3\" Retina" },
    ],
    stock: 16,
    destacado: true,
  },
  {
   id: 17,
    nombre: "Laptop Gamer Asus TUF Gaming F15",
    categoria: "Laptops",
    precio: 2589,
    precioAnterior: 3500,
    imagen: 
    "https://www.efe.com.pe/media/catalog/product/f/x/fx507zc4hn005w2_1p.jpg?quality=85&bg-color=255,255,255&fit=bounds&height=700&width=700&canvas=700:700",
    descripcion:
      "15.6 Intel Core i5 12va Gen 16GB 512GB SSD NVIDIA RTX3050",
    caracteristicas: [
      { title: "Procesador", value: "Intel Core i5 12ª generación" },
      { title: "GPU", value: "NVIDIA RTX 3050" },
      { title: "Memoria", value: "16 GB RAM" },
      { title: "Almacenamiento", value: "512 GB SSD" },
    ],
    stock: 20,
    destacado: true,
  },

];