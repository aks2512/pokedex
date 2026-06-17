import { PokeApiItem } from '@/interfaces/Item';
import Image from 'next/image';

interface Props {
  item: PokeApiItem;
}

const ItemDetailCard = ({ item }: Props) => {
  return (
    <div className="w-full h-max rounded-lg p-5! flex gap-4 bg-white border border-blue80/25">
      <div className="w-full flex flex-col justify-center items-center gap-4">
        <div className="w-full flex justify-between items-center gap-2">
          <h1 className="text-[24px] font-bold text-blue100">{item.name}</h1>
          <span className="text-[16px] font-semibold text-blue80">
            #{item.id.toString().padStart(3, '0')}
          </span>
        </div>
        <Image
          width={250}
          height={250}
          src={item.sprites.default as string}
          alt={item.name}
          className="rounded-full bg-gray60/50 flex items-center justify-center object-contain"
        />
        <div className="w-full flex justify-start items-center gap-2.5 overflow-x-auto">
          {item.attributes.map(attribute => (
            <span
              key={attribute.name}
              className="bg-red100 rounded-lg px-2! py-0.5! text-[18px] font-semibold text-white whitespace-nowrap"
            >
              {attribute.name}
            </span>
          ))}
        </div>
        <p className="w-full text-start text-[12px] text-blue100 font-normal">
          There is a plant seed on its back right from the day this Pokémon is
          born. The seed slowly grows larger.
        </p>
        <div className="w-full sm:w-max h-max grid grid-cols-1 sm:grid-cols-3">
          <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center">
            <span className="text-[10px] text-blue100 font-normal">
              {item.cost || 0}
            </span>
            <span className="text-[8px] text-blue80 font-medium">Custo</span>
          </div>
          <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center border-y border-x-0 sm:border-y-0 sm:border-x border-blue80/25">
            <span className="text-[10px] text-blue100 font-normal">
              {item.fling_power || 0}
            </span>
            <span className="text-[8px] text-blue80 font-medium">
              Poder de Arremesso
            </span>
          </div>
          <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center">
            <span className="text-[10px] text-blue100 font-normal">
              {item.fling_effect?.name || 'Nenhum'}
            </span>

            <span className="text-[8px] text-blue80 font-medium">
              Efeito de Arremesso
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailCard;
