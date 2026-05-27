import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Tìm hiểu TechZone, cửa hàng phụ kiện công nghệ tiện ích cho học tập, làm việc và di chuyển.",
};

const values = [
  "Sản phẩm tiện dụng, phù hợp nhu cầu hằng ngày.",
  "Thông tin rõ ràng để khách hàng dễ lựa chọn.",
  "Tư vấn nhanh theo ngân sách và thiết bị đang dùng.",
  "Nền tảng sẵn sàng mở rộng thành website bán hàng đầy đủ.",
];

export default function AboutPage() {
  return (
    <section className="bg-white py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Về TechZone"
              title="Cửa hàng phụ kiện công nghệ cho nhịp sống linh hoạt"
              description="TechZone chọn lọc những món đồ công nghệ nhỏ gọn, dễ dùng và có giá hợp lý để phục vụ học tập, làm việc, giải trí và di chuyển mỗi ngày."
            />
            <div className="mt-8 grid gap-4">
              {values.map((value) => (
                <div key={value} className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <CheckCircle2 className="mt-0.5 text-brand-700" size={20} />
                  <p className="text-sm leading-6 text-slate-700">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
              alt="Không gian làm việc hiện đại"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
