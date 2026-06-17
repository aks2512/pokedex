import ItemDetailCard from '@/components/Cards/ItemDetailCard/ItemDetailCard';
import OtherItemCard from '@/components/Cards/OtherItemCard/OtherItemCard';
import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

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

  return (
    <div className="w-full flex flex-col gap-4">
      <Link
        href="/itens"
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
      <div className="flex flex-col lg:flex-row gap-10">
        <ItemDetailCard item={item} />
        <div className="lg:max-w-100.75 w-full flex flex-col gap-3">
          <span className="text-[18px] font-semibold text-blue100">
            Outros Itens
          </span>
          {itemList.results.map(item => (
            <OtherItemCard
              key={item.url.split('/').slice(-2, -1)[0]}
              id={item.url.split('/').slice(-2, -1)[0]}
              name={item.name}
              image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
