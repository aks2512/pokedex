import Image from 'next/image';

interface Props {
  onClick?: () => void;
  active?: boolean;
}

const ScrollButton = ({ onClick, active = false }: Props) => {
  return (
    <button
      type="button"
      title="Muda o modelo de paginação para scroll infinito"
      className={`min-w-14 min-h-14 rounded-lg border flex items-center justify-center border-blue80/25 ${active ? 'bg-blue80/25' : 'bg-white'}`}
      onClick={onClick}
    >
      <Image src="/img/icons/scroll.svg" alt="Scroll" width={40} height={40} />
    </button>
  );
};

export default ScrollButton;
