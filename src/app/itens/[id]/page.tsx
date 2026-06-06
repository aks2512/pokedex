import { PokeApiItem } from '@/interfaces/Item';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export const getItem = async (id: string) => {
  const response = await axios.get(`https://pokeapi.co/api/v2/item/${id}`);
  return response.data as PokeApiItem;
};

const ItemPage = async ({ params }: any) => {
  const { id } = await params;
  const item = await getItem(id);
  return (
    <div className="w-full flex flex-col gap-4">
      <Link href="/itens" className="flex items-center gap-2 ">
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
            {Object.values(item.sprites).map((sprite, index) => {
              if (typeof sprite === 'string') {
                return (
                  <div key={index} className="border p-2! rounded-sm shadow-sm">
                    <Image
                      src={sprite as string}
                      width={200}
                      height={200}
                      alt={item.name}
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
                        alt={item.name}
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
            <h1>{item.name}</h1>
            <p>ID: {item.id}</p>
            <p>Custo: {item.cost}</p>
            {item.fling_power && <p>Poder de Lançamento: {item.fling_power}</p>}
            <hr />
            <h2>Atributos</h2>
            <ul className="flex flex-wrap gap-2">
              {item.attributes.map(attribute => (
                <li
                  key={attribute.name}
                  className="bg-blue-100 text-blue-800 px-3! py-1! rounded-full min-w-25"
                >
                  {attribute.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr />
      </div>
    </div>
  );
};

export default ItemPage;
