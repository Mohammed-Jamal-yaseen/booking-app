import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/assist/images/logo-10.jpg"
        alt="يامسافر"
        width={44}
        height={44}
        className="rounded-full"
      />
      <span className="font-semibold text-lg">يامسافر</span>
    </Link>
  );
}
