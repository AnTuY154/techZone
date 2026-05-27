import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { ContactForm } from "@/components/form/ContactForm";
import { siteConfig } from "@/constants/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Liên hệ TechZone để được tư vấn quạt mini, sạc dự phòng, cáp sạc, tai nghe và phụ kiện công nghệ.",
};

export default function ContactPage() {
  return (
    <section className="bg-slate-50 py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="Liên hệ"
              title="TechZone sẵn sàng tư vấn"
              description="Gửi thông tin sản phẩm bạn quan tâm, đội ngũ TechZone sẽ phản hồi sớm nhất có thể."
            />
            <div className="mt-8 grid gap-4">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <Phone className="text-brand-700" size={22} />
                <h2 className="mt-3 font-bold text-slate-950">Hotline</h2>
                <p className="mt-1 text-sm text-slate-600">{siteConfig.phone}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <Mail className="text-brand-700" size={22} />
                <h2 className="mt-3 font-bold text-slate-950">Email</h2>
                <p className="mt-1 text-sm text-slate-600">{siteConfig.email}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <MapPin className="text-brand-700" size={22} />
                <h2 className="mt-3 font-bold text-slate-950">Địa chỉ</h2>
                <p className="mt-1 text-sm text-slate-600">{siteConfig.address}</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
