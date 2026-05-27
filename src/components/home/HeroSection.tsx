import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { routes } from "@/constants/routes";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 opacity-45">
        <Image
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=85"
          alt="Bàn làm việc với thiết bị công nghệ"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/25" />
      <Container className="relative grid min-h-[560px] content-center py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-sm font-medium ring-1 ring-white/20">
            <Sparkles size={16} /> Phụ kiện công nghệ tiện ích
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            TechZone
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">
            Quạt mini, sạc dự phòng, cáp sạc, tai nghe và phụ kiện điện thoại cho nhịp sống linh hoạt hơn.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={routes.products} variant="secondary">
              Xem sản phẩm <ArrowRight size={18} />
            </Button>
            <Button href={routes.contact} variant="ghost" className="bg-white/95">
              Tư vấn nhanh
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
