import Image from 'next/image';
import Link from 'next/link';

interface Props {
  id: string;
  name: string;
  image: string;
}

const OtherPokemonCard = ({ id, name, image }: Props) => {
  const formatedId = `#${id.toString().padStart(3, '0')}`;
  return (
    <Link
      href={`/pokemons/${id}`}
      className="bg-white rounded-[18px] p-3.5! border border-gray80 w-full mx-auto! flex items-center justify-start gap-3.5 hover:scale-105 opacity-90 hover:opacity-100 transition-all"
    >
      <Image
        className="rounded-full bg-gray60/50 flex items-center justify-center object-contain"
        src={image}
        alt={name}
        width={70}
        height={70}
        unoptimized
        loading="eager"
      />
      <div className="flex flex-col items-start justify-center">
        <span className="text-[18px] font-semibold text-center capitalize">
          {name}
        </span>
        <span className="w-full text-[12px] text-blue80 font-bold">
          {formatedId}
        </span>
      </div>
    </Link>
  );
};

export default OtherPokemonCard;
