import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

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
  const LIMIT = 16;
  const params = await searchParams;
  const itemListRequest = await getItemList({
    limit: LIMIT,
    offset: params.offset || 0,
  });

  const pokemonList = itemListRequest.results;

  return (
    <div className="w-full h-dvh">
      <div className="w-full flex gap-4 items-center">
        <Link
          href={
            itemListRequest.previous?.replace(
              'https://pokeapi.co/api/v2/item',
              '',
            ) || ''
          }
        >
          <Image
            width={24}
            height={24}
            src="/img/icons/pagination_arrow.svg"
            alt=""
          />
          Anterior
        </Link>
        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center justify-end gap-2">
            <span className="text-[16px] text-neutral80 font-medium">
              {`Mostrando ${params.offset || 0} de ${itemListRequest.count}`}
            </span>
          </div>
          <div className="w-full grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {pokemonList.map((item, index) => (
              <Link
                key={item.name}
                href={`/itens/${item.name}`}
                className="flex flex-col gap-2 items-center justify-center shadow-sm p-4! border rounded-sm"
              >
                <h2>{item.name}</h2>
                <Image
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`}
                  width={100}
                  height={100}
                  alt={item.name}
                  unoptimized
                  loading="lazy"
                />
              </Link>
            ))}
          </div>
        </div>
        <Link
          href={
            itemListRequest.next?.replace(
              'https://pokeapi.co/api/v2/item',
              '',
            ) || ''
          }
        >
          <Image
            width={24}
            height={24}
            className="rotate-180"
            src="/img/icons/pagination_arrow.svg"
            alt=""
          />
          Próximo
        </Link>
      </div>
    </div>
  );
};

export default ItemsPage;
