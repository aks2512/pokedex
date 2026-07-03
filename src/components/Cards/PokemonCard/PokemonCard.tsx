import Image from 'next/image';
import Link from 'next/link';

interface Props {
  id: string;
  name: string;
  image: string;
}

const PokemonCard = ({ id, name, image }: Props) => {
  const formatedId = `#${id.toString().padStart(3, '0')}`;
  return (
    <Link
      href={`/pokemons/${id}`}
      className="bg-white rounded-[18px] p-3! border border-gray80 max-w-57.5 w-full mx-auto! flex flex-col items-center justify-center hover:scale-105 opacity-90 hover:opacity-100 transition-all"
    >
      <span className="w-full text-end text-[12px] text-blue80 font-bold">
        {formatedId}
      </span>
      <Image
        className="rounded-full bg-gray60/50 flex items-center justify-center object-contain"
        src={image}
        alt={name}
        width={167}
        height={167}
        unoptimized
        loading="eager"
      />
      <span className="text-[18px] font-semibold text-center capitalize mt-1!">
        {name}
      </span>
    </Link>
  );
};

export default PokemonCard;
