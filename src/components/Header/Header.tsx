const Header = () => {
  return (
    <header className="w-full shadow-sm">
      <div className="max-w-7xl p-4! w-full mx-auto! flex items-center justify-between">
        <img
          width="100"
          height="100"
          src="/img/logos/logo.png"
          alt="Pokedex Logo"
        />
        <nav>
          <ul className="flex gap-4">
            <li>
              <a href="">Pokémons</a>
            </li>
            <li>
              <a href="/itens">Itens</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
