import { PokemonDetail } from '@/interfaces/Pokemon';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export const getPokemon = async (id: string) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return response.data as PokemonDetail;
};

const PokemonPage = async ({ params }: any) => {
  const { id } = await params;
  const pokemon = await getPokemon(id);
  return (
    <div className="w-full flex flex-col gap-4">
      <Link href="/" className="flex items-center gap-2 ">
        <Image
          src="/img/icons/pagination_arrow.svg"
          width={20}
          height={20}
          alt="Voltar"
        />
        Voltar
      </Link>
      <div className="w-full flex flex-col gap-4 p-4! border rounded-sm shadow-sm">
        <div className="flex items-start justify-start gap-4">
          <div className="grid grid-cols-3 gap-2">
            {Object.values(pokemon.sprites).map((sprite, index) => {
              if (typeof sprite === 'string') {
                return (
                  <div key={index} className="border p-2! rounded-sm shadow-sm">
                    <Image
                      src={sprite as string}
                      width={200}
                      height={200}
                      alt={pokemon.name}
                      unoptimized
                    />
                  </div>
                );
              } else if (sprite !== null) {
                return Object.values(sprite)
                  .filter(sprite => typeof sprite === 'string')
                  .map((subSprite, subIndex) => (
                    <div
                      key={`${index}-${subIndex}`}
                      className="border p-2! rounded-sm shadow-sm"
                    >
                      <Image
                        src={subSprite as string}
                        width={200}
                        height={200}
                        alt={pokemon.name}
                        unoptimized
                      />
                    </div>
                  ));
              } else {
                return null;
              }
            })}
          </div>
          <div className="flex flex-col gap-4">
            <h2>Tipos</h2>
            <ul className="flex flex-wrap gap-2">
              {pokemon.types.map(typeSlot => (
                <li
                  key={typeSlot.type.name}
                  className="bg-blue-100 text-blue-800 px-3! py-1! rounded-full min-w-25"
                >
                  {typeSlot.type.name}
                </li>
              ))}
            </ul>
            <h1>{pokemon.name}</h1>
            <p>ID: {pokemon.id}</p>
            <p>Experiência Básica: {pokemon.base_experience}</p>
            <p>Altura: {pokemon.height}</p>
            <p>Áreas de Encontro: {pokemon.location_area_encounters}</p>
            <hr />
            <h2>Estatísticas</h2>
            <ul>
              {pokemon.stats.map(statSlot => (
                <li key={statSlot.stat.name}>
                  {statSlot.stat.name}: {statSlot.base_stat}
                </li>
              ))}
            </ul>
            <hr />
            <h2>Habilidades</h2>
            <ul>
              {pokemon.abilities.map(abilitySlot => (
                <li key={abilitySlot.ability.name}>
                  {abilitySlot.ability.name}{' '}
                  {abilitySlot.is_hidden && '(Oculta)'}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr />
        <h2>Movimentos</h2>
        <ul className="flex flex-wrap gap-2">
          {pokemon.moves.map(moveSlot => (
            <li
              key={moveSlot.move.name}
              className="bg-blue-100 text-blue-800 px-3! py-1! rounded-full min-w-25"
            >
              {moveSlot.move.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PokemonPage;
