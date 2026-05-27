import type { Feedback } from "@/interfaces/feedback.interface";

export const feedbacks: Feedback[] = [
  {
    id: "f001",
    customerName: "Minh Anh",
    rating: 5,
    content: "Quạt mini nhỏ nhưng gió mạnh, đi học mang theo rất tiện.",
    productName: "Quạt mini cầm tay Turbo Cool",
    createdAt: "2026-05-12",
  },
  {
    id: "f002",
    customerName: "Hoàng Nam",
    rating: 5,
    content: "Sạc dự phòng mỏng, sạc nhanh ổn và giao hàng đúng hẹn.",
    productName: "Sạc dự phòng VoltGo 10000mAh",
    createdAt: "2026-05-08",
  },
  {
    id: "f003",
    customerName: "Thu Hà",
    rating: 4,
    content: "Cáp chắc tay, đầu cắm khít. Giá hợp lý so với chất lượng.",
    productName: "Cáp sạc nhanh Type-C FlexLine 1.2m",
    createdAt: "2026-04-30",
  },
];
