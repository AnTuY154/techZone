import { Headphones, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const reasons = [
  {
    title: "Sản phẩm tiện dụng",
    description: "Ưu tiên các món nhỏ gọn, dễ dùng và thật sự hữu ích trong sinh hoạt hằng ngày.",
    icon: Sparkles,
  },
  {
    title: "Thông tin rõ ràng",
    description: "Giá, mô tả và thông số được trình bày dễ hiểu để khách hàng chọn nhanh.",
    icon: ShieldCheck,
  },
  {
    title: "Tư vấn nhanh",
    description: "Hỗ trợ chọn sản phẩm phù hợp theo nhu cầu học tập, làm việc hoặc du lịch.",
    icon: Headphones,
  },
  {
    title: "Dễ mở rộng",
    description: "Nền tảng sẵn sàng phát triển thêm giỏ hàng, thanh toán và quản trị.",
    icon: Truck,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <Container>
        <SectionTitle
          eyebrow="Lợi thế"
          title="TechZone được xây để bán hàng rõ ràng hơn"
          description="Từ cách hiển thị sản phẩm đến cấu trúc code đều hướng đến khả năng mở rộng lâu dài."
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div key={reason.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
