'use client';

import Image from 'next/image';
import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import { links } from './links';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();
  const selected_link =
    pathname.split('/')[1] === 'pokemons' ? '' : pathname.split('/')[1];

  return (
    <header className="w-full h-22.5 bg-primary/70 border-b border-gray80/70">
      <div className="max-w-7xl h-full px-8! py-5! w-full mx-auto! flex items-center justify-between">
        <Link className="flex items-center gap-3" href="/">
          <Image
            width={50}
            height={50}
            src="/img/logos/logo.svg"
            alt="Pokedex Logo"
            loading="eager"
          />
          <span className="hidden sm:block title text-blue100">Pokedex</span>
        </Link>
        <nav>
          <ul className="flex gap-4">
            {links.map(link => (
              <li key={link.url}>
                <Link
                  href={link.url}
                  className={twMerge(
                    'paragraph text-blue100',
                    selected_link === link.url.replace('/', '') && 'font-bold',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
