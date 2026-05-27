import Image from "next/image";
import Link from "next/link";
import { routes } from "@/constants/routes";

export function Logo() {
  return (
    <Link href={routes.home} className="inline-flex items-center gap-3" aria-label="TechZone">
      <Image
        src="/images/logo/techzone-logo.svg"
        alt="TechZone"
        width={165}
        height={42}
        priority
        className="h-10 w-auto"
      />
    </Link>
  );
}
