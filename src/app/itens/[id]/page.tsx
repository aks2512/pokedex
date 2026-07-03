import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import PageContent from './PageContent';

export const getItem = async (id: string) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/item/${id}`);
  return response.data;
};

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

const ItemPage = async ({ params }: any) => {
  const { id } = await params;
  const item = await getItem(id);
  const itemList = await getItemList({ limit: 6, offset: Number(id) });

  return <PageContent item={item} itemList={itemList} />;
};

export default ItemPage;
