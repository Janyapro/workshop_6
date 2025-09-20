// src/App.tsx
import "./App.css";
import Navbar from "./components/navbar";
import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      imageUrl: "https://www.boncafe.co.th/wp-content/uploads/2021/11/Carimali-%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99-%E0%B9%80%E0%B8%8B%E0%B8%99%E0%B9%82%E0%B8%95%E0%B9%89-2-%E0%B8%AB%E0%B8%B1%E0%B8%A7_Black-2.jpg",
      title: "สินค้าตัวอย่าง 1",
      description: "คำอธิบายสั้นๆ สำหรับสินค้าชิ้นนี้ เพื่อแสดงให้เห็นถึงรายละเอียดของสินค้าที่น่าสนใจ",
      price: 29.99,
    },
    {
      id: 2,
      imageUrl: "https://dlcdnwebimgs.asus.com/files/media/E5096393-3043-4257-9117-5785F93F1A2A/v1/features/images/large/1x/kv/phone_right_light.png",
      title: "สินค้าพรีเมียม 2",
      description: "สินค้าระดับพรีเมียม มาพร้อมกับคุณสมบัติพิเศษมากมาย และวัสดุคุณภาพสูง",
      price: 79.5,
    },
    {
      id: 3,
      imageUrl: "https://dlcdnwebimgs.asus.com/gain/3DA95452-B2D1-4177-9FEE-2AD0E9BC4C4C/w1000/h732",
      title: "สินค้าพรีเมียม 3",
      description: "สินค้าระดับพรีเมียม มาพร้อมกับคุณสมบัติพิเศษมากมาย และวัสดุคุณภาพสูง",
      price: 33.33,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-6">
          รายการสินค้าของเรา
        </h1>
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              imageUrl={product.imageUrl}
              title={product.title}
              description={product.description}
              price={product.price}
              onAddToCart={() => alert(`Added ${product.title} to cart!`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
