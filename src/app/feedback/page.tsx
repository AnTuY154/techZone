import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";
import { FeedbackForm } from "@/components/form/FeedbackForm";
import { feedbacks } from "@/data/feedbacks";
import { formatDate } from "@/helpers/formatDate";

export const metadata: Metadata = {
  title: "Phản hồi khách hàng",
  description:
    "Gửi đánh giá và xem phản hồi của khách hàng về các sản phẩm công nghệ tại TechZone.",
};

export default function FeedbackPage() {
  return (
    <section className="bg-white py-14">
      <Container>
        <SectionTitle
          eyebrow="Phản hồi"
          title="Khách hàng nói gì về TechZone"
          description="Những đánh giá giúp TechZone cải thiện sản phẩm, dịch vụ và trải nghiệm mua hàng."
          align="center"
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="grid gap-4">
            {feedbacks.map((feedback) => (
              <article key={feedback.id} className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-1 text-accent-500">
                  {Array.from({ length: feedback.rating }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-700">&ldquo;{feedback.content}&rdquo;</p>
                <div className="mt-4 text-sm">
                  <p className="font-bold text-slate-950">{feedback.customerName}</p>
                  <p className="text-slate-500">
                    {feedback.productName} · {formatDate(feedback.createdAt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <FeedbackForm />
        </div>
      </Container>
    </section>
  );
}
