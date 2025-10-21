import {
  Smartphone,
  Laptop,
  Shirt,
  Home,
  Car,
  Book,
  Gift,
  Camera,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const categories = [
  {
    id: 1,
    name: "Điện thoại",
    icon: Smartphone,
    count: 245,
    color: "bg-blue-500",
  },
  { id: 2, name: "Laptop", icon: Laptop, count: 128, color: "bg-purple-500" },
  { id: 3, name: "Thời trang", icon: Shirt, count: 456, color: "bg-pink-500" },
  { id: 4, name: "Gia dụng", icon: Home, count: 189, color: "bg-green-500" },
  { id: 5, name: "Ô tô", icon: Car, count: 67, color: "bg-red-500" },
  { id: 6, name: "Sách", icon: Book, count: 234, color: "bg-yellow-500" },
  { id: 7, name: "Quà tặng", icon: Gift, count: 156, color: "bg-indigo-500" },
  { id: 8, name: "Camera", icon: Camera, count: 89, color: "bg-teal-500" },
];

const Categories = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Danh mục sản phẩm</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá các danh mục sản phẩm đa dạng với hàng nghìn lựa chọn cho
            mọi nhu cầu
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={category.id}
                className="group p-6 text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0"
              >
                <div
                  className={`w-12 h-12 mx-auto mb-3 rounded-lg ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}
                >
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {category.count} sản phẩm
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
