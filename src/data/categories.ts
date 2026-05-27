import type { Category } from "@/interfaces/category.interface";

export const categories: Category[] = [
  {
    id: "mini-fan",
    name: "Quạt mini",
    slug: "quat-mini",
    description: "Quạt cầm tay, quạt để bàn nhỏ gọn cho mùa nóng.",
    image:
      "https://images.unsplash.com/photo-1585770536735-27993a080586?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "power-bank",
    name: "Sạc dự phòng",
    slug: "sac-du-phong",
    description: "Pin dự phòng dung lượng cao, an toàn, dễ mang theo.",
    image:
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "charging-cable",
    name: "Cáp sạc",
    slug: "cap-sac",
    description: "Cáp sạc nhanh Type-C, Lightning và Micro USB.",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "audio",
    name: "Tai nghe",
    slug: "tai-nghe",
    description: "Tai nghe không dây, tai nghe gaming và tai nghe học tập.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
];
