import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import PageContent from './PageContent';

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

  return (
    <PageContent
      pokemonListRequest={pokemonListRequest}
      params={params}
      limit={LIMIT}
    />
  );
};

export default HomePage;
