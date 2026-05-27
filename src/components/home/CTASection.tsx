import { MessageCircle } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { routes } from "@/constants/routes";

export function CTASection() {
  return (
    <section className="bg-brand-700 py-16 text-white">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Cần tư vấn món phù hợp?</h2>
          <p className="mt-3 text-base leading-7 text-cyan-50">
            Gửi nhu cầu của bạn, TechZone sẽ gợi ý sản phẩm theo ngân sách, thiết bị đang dùng và thói quen sử dụng.
          </p>
        </div>
        <Button href={routes.contact} variant="secondary">
          <MessageCircle size={18} />
          Liên hệ ngay
        </Button>
      </Container>
    </section>
  );
}
