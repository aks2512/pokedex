import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface Props {
  previousLink: string;
  nextLink: string;
  currentPage: number;
  maxPages: number;
}

const Pagination = ({
  previousLink,
  nextLink,
  currentPage,
  maxPages,
}: Props) => {
  return (
    <div className="flex justify-center items-center flex-col sm:flex-row gap-4">
      <Link
        href={previousLink}
        className="flex px-4! py-2.5! rounded-lg justify-center items-center h-10 gap-2 disabled:bg-blue100/50 bg-blue100 text-[14px] font-semibold text-white2 hover:opacity-80 transition-all"
      >
        <Image
          width={16}
          height={16}
          src="/img/icons/pagination_previous_arrow.svg"
          alt=""
        />
        Anterior
      </Link>
      <span className="text-[14px] text-blue80 font-semibold">
        Página {currentPage} de {maxPages}
      </span>
      <Link
        href={nextLink}
        className="flex px-4! py-2.5! rounded-lg justify-center items-center h-10 gap-2 disabled:bg-blue100/50  bg-blue100 text-[14px] font-semibold text-white2 hover:opacity-80 transition-all"
      >
        Próxima
        <Image
          width={16}
          height={16}
          src="/img/icons/pagination_next_arrow.svg"
          alt=""
        />
      </Link>
    </div>
  );
};

export default Pagination;
