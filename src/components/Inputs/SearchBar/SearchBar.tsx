'use client';

import { ISearchForm } from '@/validations/SearchSchema';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

interface Props {
  placeholder?: string;
  prefix: 'pokemons' | 'itens';
}

const SearchBar = ({ placeholder, prefix }: Props) => {
  const router = useRouter();
  const { handleSubmit, register } = useForm();

  const onSubmit = (form: ISearchForm) => {
    router.push(`/${prefix}/${form.search}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full p-4! flex items-center gap-2 justify-between rounded-lg border border-gray80/75 hover:border-blue80 focus-within:border-blue80 bg-white transition-all"
    >
      <input
        placeholder={placeholder || 'Pesquise pelo nome'}
        className="border-0 outline-0 font-normal text-[16px] text-blue80 placeholder:font-light"
        {...register('search')}
      />
      <button type="submit">
        <Image
          width={24}
          height={24}
          src="/img/icons/search.svg"
          alt="Search"
        />
      </button>
    </form>
  );
};

export default SearchBar;
