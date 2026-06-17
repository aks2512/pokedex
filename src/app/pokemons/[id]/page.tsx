import OtherPokemonCard from '@/components/Cards/OtherPokemonCard/OtherPokemonCard';
import PokemonDetailCard from '@/components/Cards/PokemonDetailCard/PokemonDetailCard';
import { PaginatedResponse, PokemonDetail } from '@/interfaces/Pokemon';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export const getPokemon = async (id: string) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return response.data as PokemonDetail;
};

export const getPokemonList = async (params: {
  limit: number;
  offset: number;
}) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/pokemon`, {
    params,
  });
  const data = response.data as PaginatedResponse;
  return data;
};

const PokemonPage = async ({ params }: any) => {
  const { id } = await params;
  const pokemon = await getPokemon(id);
  const pokemonList = await getPokemonList({ limit: 6, offset: Number(id) });

  return (
    <div className="w-full flex flex-col gap-4">
      <Link
        href="/"
        className="w-max flex px-4! py-2.5! rounded-lg justify-center items-center h-10 gap-2 bg-blue100 text-[14px] font-semibold text-white2"
      >
        <Image
          width={16}
          height={16}
          src="/img/icons/pagination_previous_arrow.svg"
          alt=""
        />
        Anterior
      </Link>
      <div className="flex flex-col md:flex-row gap-10">
        <PokemonDetailCard pokemon={pokemon} />
        <div className="xl:max-w-100.75 w-full flex flex-col gap-3">
          <span className="text-[18px] font-semibold text-blue100">
            Outros Pokémons
          </span>
          {pokemonList.results.map(pokemon => (
            <OtherPokemonCard
              key={pokemon.url.split('/').slice(-2, -1)[0]}
              id={pokemon.url.split('/').slice(-2, -1)[0]}
              name={pokemon.name}
              image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split('/').slice(-2, -1)[0]}.png`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonPage;
