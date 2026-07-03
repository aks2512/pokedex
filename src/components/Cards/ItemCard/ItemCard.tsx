import Image from 'next/image';
import Link from 'next/link';

interface Props {
  id: string;
  name: string;
  image: string;
}

const ItemCard = ({ id, name, image }: Props) => {
  const formatedId = `#${id.toString().padStart(3, '0')}`;
  return (
    <Link
      href={`/itens/${id}`}
      className="bg-white rounded-[18px] p-3! border border-gray80 max-w-57.5 w-full mx-auto! flex flex-col items-center justify-center hover:scale-105 opacity-90 hover:opacity-100 transition-all"
    >
      <span className="w-full text-end text-[12px] text-blue80 font-bold">
        {formatedId}
      </span>
      <Image
        className="w-41.75 h-41.75 rounded-full bg-gray60/50 flex items-center justify-center object-contain"
        src={image}
        alt={name}
        width={140}
        height={140}
        unoptimized
        loading="eager"
      />
      <span className="text-[18px] font-semibold text-center capitalize mt-1!">
        {name}
      </span>
    </Link>
  );
};

export default ItemCard;
