import ItemCard from '@/components/Cards/ItemCard/ItemCard';
import SearchBar from '@/components/Inputs/SearchBar/SearchBar';
import Pagination from '@/components/Pagination/Pagination';
import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';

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

  const itemList = itemListRequest.results;

  return (
    <div className="w-full flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="w-full sm:w-content flex flex-col">
          <h1 className="title text-blue100">Itens</h1>
          <p className="description text-blue80 font-light">
            Explore todos os {itemListRequest.count} itens da PokeAPI
          </p>
        </div>
        <div className="max-w-100 w-full">
          <SearchBar prefix="itens" placeholder="Pesquise pelo nome" />
        </div>
      </div>
      <div className="w-full grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
        {itemList.map(item => (
          <ItemCard
            key={item.name}
            id={item.url.split('/').slice(-2, -1)[0]}
            name={item.name}
            image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`}
          />
        ))}
      </div>
      <Pagination
        previousLink={
          itemListRequest.previous?.replace(
            'https://pokeapi.co/api/v2/item',
            '',
          ) || ''
        }
        nextLink={
          itemListRequest.next?.replace('https://pokeapi.co/api/v2/item', '') ||
          ''
        }
        currentPage={Math.floor((Number(params.offset) || 0) / LIMIT) + 1}
        maxPages={Math.ceil(itemListRequest.count / LIMIT)}
      />
    </div>
  );
};

export default ItemsPage;
