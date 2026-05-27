import type { Product } from "@/interfaces/product.interface";

export const products: Product[] = [
  {
    id: "p001",
    name: "Quạt mini cầm tay Turbo Cool",
    slug: "quat-mini-cam-tay-turbo-cool",
    categoryId: "mini-fan",
    price: 229000,
    salePrice: 189000,
    thumbnail:
      "https://images.unsplash.com/photo-1585770536735-27993a080586?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1585770536735-27993a080586?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585157603426-5d73a0408a0e?auto=format&fit=crop&w=900&q=80",
    ],
    shortDescription:
      "Quạt mini sạc USB, 3 tốc độ gió, pin bền cho di chuyển hằng ngày.",
    description:
      "Turbo Cool phù hợp cho học sinh, sinh viên và dân văn phòng cần một chiếc quạt nhỏ gọn, dễ bỏ túi nhưng vẫn đủ mát khi di chuyển.",
    specifications: [
      { label: "Dung lượng pin", value: "2.000mAh" },
      { label: "Tốc độ gió", value: "3 mức" },
      { label: "Cổng sạc", value: "USB-C" },
    ],
    isFeatured: true,
    isInStock: true,
    createdAt: "2026-05-01",
  },
  {
    id: "p002",
    name: "Sạc dự phòng VoltGo 10000mAh",
    slug: "sac-du-phong-voltgo-10000mah",
    categoryId: "power-bank",
    price: 399000,
    salePrice: 329000,
    thumbnail:
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=900&q=80",
    ],
    shortDescription:
      "Sạc dự phòng 10000mAh hỗ trợ sạc nhanh, thiết kế mỏng nhẹ.",
    description:
      "VoltGo 10000mAh là lựa chọn cân bằng giữa dung lượng, kích thước và tốc độ sạc, phù hợp mang theo khi đi học, đi làm hoặc du lịch ngắn ngày.",
    specifications: [
      { label: "Dung lượng", value: "10.000mAh" },
      { label: "Công suất", value: "22.5W" },
      { label: "Cổng ra", value: "USB-A, USB-C" },
    ],
    isFeatured: true,
    isInStock: true,
    createdAt: "2026-04-20",
  },
  {
    id: "p003",
    name: "Cáp sạc nhanh Type-C FlexLine 1.2m",
    slug: "cap-sac-nhanh-type-c-flexline-12m",
    categoryId: "charging-cable",
    price: 129000,
    thumbnail:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1615655406736-b37c4fabf923?auto=format&fit=crop&w=900&q=80",
    ],
    shortDescription:
      "Cáp Type-C bọc dù, truyền dữ liệu ổn định, hỗ trợ sạc nhanh.",
    description:
      "FlexLine có độ dài 1.2m dễ dùng trên bàn làm việc, trong xe hoặc cạnh giường ngủ. Lớp bọc dù giúp hạn chế rối và đứt gãy.",
    specifications: [
      { label: "Độ dài", value: "1.2m" },
      { label: "Chất liệu", value: "Bọc dù nylon" },
      { label: "Chuẩn cổng", value: "USB-A to USB-C" },
    ],
    isFeatured: true,
    isInStock: true,
    createdAt: "2026-04-10",
  },
  {
    id: "p004",
    name: "Tai nghe Bluetooth AirBeat Lite",
    slug: "tai-nghe-bluetooth-airbeat-lite",
    categoryId: "audio",
    price: 599000,
    salePrice: 499000,
    thumbnail:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    ],
    shortDescription:
      "Tai nghe Bluetooth pin lâu, âm thanh rõ, hộp sạc nhỏ gọn.",
    description:
      "AirBeat Lite phục vụ nghe nhạc, học online và gọi điện mỗi ngày với thiết kế nhẹ, dễ đeo và hộp sạc tiện bỏ túi.",
    specifications: [
      { label: "Kết nối", value: "Bluetooth 5.3" },
      { label: "Thời lượng", value: "24 giờ kèm hộp sạc" },
      { label: "Chống nước", value: "IPX4" },
    ],
    isFeatured: true,
    isInStock: true,
    createdAt: "2026-03-28",
  },
  {
    id: "p005",
    name: "Giá đỡ điện thoại FoldStand",
    slug: "gia-do-dien-thoai-foldstand",
    categoryId: "phone-accessory",
    price: 99000,
    thumbnail:
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=900&q=80",
    ],
    shortDescription:
      "Giá đỡ gấp gọn, điều chỉnh góc nhìn, phù hợp học và họp online.",
    description:
      "FoldStand giúp cố định điện thoại trên bàn làm việc, hỗ trợ xem video, học online và livestream với góc nhìn thoải mái.",
    specifications: [
      { label: "Chất liệu", value: "ABS + silicone chống trượt" },
      { label: "Tính năng", value: "Gấp gọn, chỉnh góc" },
      { label: "Tương thích", value: "Điện thoại 4.7-7 inch" },
    ],
    isInStock: false,
    createdAt: "2026-03-12",
  },
];
