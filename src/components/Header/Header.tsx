import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="w-full shadow-sm">
      <div className="max-w-7xl p-4! w-full mx-auto! flex items-center justify-between">
        <Image
          width={100}
          height={100}
          src="/img/logos/logo.png"
          alt="Pokedex Logo"
          loading="eager"
        />
        <nav>
          <ul className="flex gap-4">
            <li>
              <Link href="/">Pokémons</Link>
            </li>
            <li>
              <Link href="/itens">Itens</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
