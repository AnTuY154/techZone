import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { routes } from "@/constants/routes";
import { MobileMenu } from "./MobileMenu";
import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between">
        <Logo />
        <Navbar />
        <div className="hidden items-center gap-2 lg:flex">
          <Button href={routes.contact} variant="secondary">
            <ShoppingBag size={18} />
            Đặt mua
          </Button>
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
