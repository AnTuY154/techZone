import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { routes } from "@/constants/routes";

export default function NotFoundPage() {
  return (
    <section className="bg-slate-50 py-24">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">404</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950">Không tìm thấy trang</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.
        </p>
        <div className="mt-8">
          <Button href={routes.home}>Về trang chủ</Button>
        </div>
      </Container>
    </section>
  );
}
