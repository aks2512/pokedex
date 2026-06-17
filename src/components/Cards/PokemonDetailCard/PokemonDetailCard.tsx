import { PokemonDetail } from '@/interfaces/Pokemon';
import Image from 'next/image';
import { twMerge } from 'tailwind-merge';

interface Props {
  pokemon: PokemonDetail;
}

const PokemonDetailCard = ({ pokemon }: Props) => {
  return (
    <div className="h-max rounded-lg p-5! flex gap-4 bg-white border border-blue80/25">
      <div className="w-full flex flex-col lg:flex-row gap-4">
        <div className="lg:max-w-71.5 flex flex-col gap-4">
          <div className="flex justify-between items-center gap-2">
            <h1 className="text-[24px] font-bold text-blue100">
              {pokemon.name}
            </h1>
            <span className="text-[16px] font-semibold text-blue80">
              #{pokemon.id.toString().padStart(3, '0')}
            </span>
          </div>
          <Image
            width={250}
            height={250}
            src={pokemon.sprites.front_default as string}
            alt={pokemon.name}
            className="mx-auto! rounded-full bg-gray60/50 flex items-center justify-center object-contain"
          />
          <div className="flex items-center gap-2.5 overflow-x-auto">
            {pokemon.types.map(type => (
              <span
                key={type.type.name}
                className="bg-red100 rounded-lg px-2! py-0.5! text-[18px] font-semibold text-white whitespace-nowrap"
              >
                {type.type.name}
              </span>
            ))}
          </div>
          <p className="text-[12px] text-blue100 font-normal">
            There is a plant seed on its back right from the day this Pokémon is
            born. The seed slowly grows larger.
          </p>
        </div>
        <div className="sm:p-5! lg:border-l border-blue80/25 flex flex-col items-start justify-center gap-9">
          <div className="w-full sm:w-max h-max grid grid-cols-1 sm:grid-cols-3">
            <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center">
              <div className="flex justify-center items-center gap-2">
                <Image
                  width={16}
                  height={16}
                  src="/img/icons/weight.svg"
                  alt="Peso"
                />
                <span className="text-[10px] text-blue100 font-normal">
                  6,9 kg
                </span>
              </div>
              <span className="text-[8px] text-blue80 font-medium">
                Largura
              </span>
            </div>
            <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center border-y border-x-0 sm:border-y-0 sm:border-x border-blue80/25">
              <div className="flex justify-center items-center gap-2">
                <Image
                  width={16}
                  height={16}
                  src="/img/icons/height.svg"
                  alt="Altura"
                />
                <span className="text-[10px] text-blue100 font-normal">
                  {pokemon.height / 10} m
                </span>
              </div>
              <span className="text-[8px] text-blue80 font-medium">Altura</span>
            </div>
            <div className="p-4! min-w-32.5 flex flex-col gap-1 items-center justify-center">
              <div className="flex flex-col items-center gap-1">
                {pokemon.abilities.map(ability => (
                  <span
                    key={ability.ability.name}
                    className="text-[10px] text-blue100 font-normal"
                  >
                    {ability.ability.name}
                  </span>
                ))}
              </div>
              <span className="text-[8px] text-blue80 font-medium">
                Movimentos
              </span>
            </div>
          </div>
          <div className="w-full flex flex-col gap-5">
            <h2 className="text-[24px] font-bold text-blue100">Status Base</h2>
            <div className="flex flex-col">
              {pokemon.stats.map(statSlot => (
                <div
                  key={statSlot.stat.name}
                  className="flex items-center gap-2"
                >
                  <span className="w-40 uppercase text-[10px] border-r border-gray60 text-blue80 font-bold">
                    {statSlot.stat.name}
                  </span>
                  <span className="w-10 text-[10px] text-blue100 font-normal">
                    {statSlot.base_stat.toString().padStart(3, '0')}
                  </span>
                  <div className="w-full flex h-1 bg-blue80/20 rounded-lg">
                    <div
                      className={twMerge(`h-full bg-blue80 rounded-lg`)}
                      style={{ width: `${statSlot.base_stat}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetailCard;
