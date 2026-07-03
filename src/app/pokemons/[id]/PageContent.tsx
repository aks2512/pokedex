'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { PaginatedResponse, PokemonDetail } from '@/interfaces/Pokemon';
import OtherPokemonCard from '@/components/Cards/OtherPokemonCard/OtherPokemonCard';
import PokemonDetailCard from '@/components/Cards/PokemonDetailCard/PokemonDetailCard';

interface Props {
  pokemon: PokemonDetail;
  pokemonList: PaginatedResponse;
}

const PageContent = ({ pokemon, pokemonList }: Props) => {
  return (
    <div className="w-full flex">
      <div className="w-full flex flex-col md:flex-row gap-10">
        <motion.div
          animate={{
            opacity: [0, 1],
            transition: { duration: 1, ease: 'easeInOut' },
          }}
          className="w-full flex flex-col gap-4"
        >
          <Link
            href="/"
            className="w-max flex px-4! py-2.5! rounded-lg justify-center items-center h-10 gap-2 bg-blue100 text-[14px] font-semibold text-white2 hover:opacity-80 transition-all"
          >
            <Image
              width={16}
              height={16}
              src="/img/icons/pagination_previous_arrow.svg"
              alt=""
            />
            Anterior
          </Link>
          <PokemonDetailCard pokemon={pokemon} />
        </motion.div>
        <motion.div
          animate={{
            opacity: [0, 1],
            transform: ['translateY(100%)', 'translateY(0%)'],
            transition: { duration: 1, ease: 'easeInOut' },
          }}
          className="xl:max-w-100.75 w-full flex flex-col gap-3"
        >
          <span className="text-[18px] font-semibold text-blue100">
            Outros Pokémons
          </span>
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  delayChildren: 0.3,
                  staggerChildren: 0.3,
                },
              },
            }}
            initial="hidden"
            animate="visible"
            className="xl:max-w-100.75 w-full flex flex-col gap-3"
          >
            {pokemonList.results.map(pokemon => (
              <motion.div
                key={pokemon.url.split('/').slice(-2, -1)[0]}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { type: 'spring', stiffness: 100 },
                  },
                }}
              >
                <OtherPokemonCard
                  id={pokemon.url.split('/').slice(-2, -1)[0]}
                  name={pokemon.name}
                  image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split('/').slice(-2, -1)[0]}.png`}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PageContent;
