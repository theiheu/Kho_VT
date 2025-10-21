import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const featuredProducts = [
  {
    id: "1",
    name: "iPhone 15 Pro Max 256GB - Chính hãng VN/A",
    price: 29990000,
    originalPrice: 34990000,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 234,
    isNew: true,
    discount: 14,
  },
  {
    id: "2",
    name: "MacBook Air M2 13 inch 256GB - Space Gray",
    price: 25990000,
    originalPrice: 28990000,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 156,
    discount: 10,
  },
  {
    id: "3",
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    price: 8490000,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: "4",
    name: "Samsung Galaxy S24 Ultra 512GB - Phantom Black",
    price: 32990000,
    originalPrice: 35990000,
    image:
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 178,
    discount: 8,
  },
  {
    id: "5",
    name: "iPad Pro 12.9 inch M2 WiFi 128GB - Space Gray",
    price: 26990000,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 203,
    isNew: true,
  },
  {
    id: "6",
    name: "AirPods Pro 2nd Generation with MagSafe Case",
    price: 6290000,
    originalPrice: 6990000,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
    rating: 4.9,
    reviewCount: 456,
    discount: 10,
  },
  {
    id: "7",
    name: "Dell XPS 13 9320 Intel Core i7-1260P 16GB 512GB",
    price: 24990000,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 92,
  },
  {
    id: "8",
    name: "Apple Watch Series 9 GPS 45mm Midnight Aluminum",
    price: 9990000,
    originalPrice: 10990000,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 267,
    discount: 9,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 px-4 bg-gradient-secondary">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Sản phẩm nổi bật</h2>
            <p className="text-muted-foreground">
              Những sản phẩm được yêu thích nhất với chất lượng tốt nhất
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex">
            Xem tất cả
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Button variant="outline">
            Xem tất cả
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
