import PokemonCard from '@/components/Cards/PokemonCard/PokemonCard';
import SearchBar from '@/components/Inputs/SearchBar/SearchBar';
import Pagination from '@/components/Pagination/Pagination';
import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';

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

const HomePage = async ({ searchParams }: any) => {
  const LIMIT = 20;
  const params = await searchParams;
  const pokemonListRequest = await getPokemonList({
    limit: LIMIT,
    offset: params.offset || 0,
  });

  const pokemonList = pokemonListRequest.results;

  return (
    <div className="w-full flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="w-full sm:w-content flex flex-col">
          <h1 className="title text-blue100">Pokemons</h1>
          <p className="description text-blue80 font-light">
            Explore todos os {pokemonListRequest.count} Pokémons da PokeAPI
          </p>
        </div>
        <div className="max-w-100 w-full">
          <SearchBar prefix="pokemons" placeholder="Pesquise pelo nome" />
        </div>
      </div>
      <div className="w-full grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {pokemonList.map((pokemon, index) => (
          <PokemonCard
            key={pokemon.name}
            id={pokemon.url.split('/').slice(-2, -1)[0]}
            name={pokemon.name}
            image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1 + (Number(params.offset) || 0)}.png`}
          />
        ))}
      </div>
      <Pagination
        previousLink={
          pokemonListRequest.previous?.replace(
            'https://pokeapi.co/api/v2/pokemon',
            '',
          ) || ''
        }
        nextLink={
          pokemonListRequest.next?.replace(
            'https://pokeapi.co/api/v2/pokemon',
            '',
          ) || ''
        }
        currentPage={Math.floor((Number(params.offset) || 0) / LIMIT) + 1}
        maxPages={Math.ceil(pokemonListRequest.count / LIMIT)}
      />
    </div>
  );
};

export default HomePage;
