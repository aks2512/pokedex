import { PaginatedResponse, PokemonDetail } from '@/interfaces/Pokemon';
import axios from 'axios';
import PageContent from './PageContent';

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

  return <PageContent pokemon={pokemon} pokemonList={pokemonList} />;
};

export default PokemonPage;
