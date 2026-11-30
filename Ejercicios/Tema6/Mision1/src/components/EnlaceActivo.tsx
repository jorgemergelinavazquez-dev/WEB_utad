'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function EnlaceActivo({ href, children }: {
  href: string; children: React.ReactNode;
}) {
  const activo = usePathname() === href;
  return (
    <Link href={href} className={activo ? 'font-bold underline' : ''}>
      {children}
    </Link>
  );
}
