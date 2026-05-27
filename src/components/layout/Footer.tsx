import Link from "next/link";
import { Facebook, Mail, MapPin, Music2, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { mainMenu } from "@/constants/menu";
import { siteConfig } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            {siteConfig.description}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Điều hướng
          </h3>
          <div className="mt-4 grid gap-3">
            {mainMenu.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-300 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Liên hệ
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Phone size={16} /> {siteConfig.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail size={16} /> {siteConfig.email}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> {siteConfig.address}
            </span>
            <span className="inline-flex items-center gap-2">
              <Facebook size={16} /> TechZone Vietnam
            </span>
            <span className="inline-flex items-center gap-2">
              <Music2 size={16} /> TikTok TechZone
            </span>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-400">
        © 2026 TechZone. All rights reserved.
      </div>
    </footer>
  );
}
