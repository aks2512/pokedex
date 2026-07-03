import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import PageContent from './PageContent';

export const getItemList = async (params: {
  limit: number;
  offset: number;
}) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/item`, {
    params,
  });
  const data = response.data as PaginatedResponse;
  return data;
};

const ItemsPage = async ({ searchParams }: any) => {
  const LIMIT = 20;
  const params = await searchParams;
  const itemListRequest = await getItemList({
    limit: LIMIT,
    offset: params.offset || 0,
  });

  return (
    <PageContent
      itemListRequest={itemListRequest}
      params={params}
      limit={LIMIT}
    />
  );
};

export default ItemsPage;
