'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import OtherItemCard from '@/components/Cards/OtherItemCard/OtherItemCard';
import { PaginatedResponse } from '@/interfaces/Pokemon';
import { PokeApiItem } from '@/interfaces/Item';
import ItemDetailCard from '@/components/Cards/ItemDetailCard/ItemDetailCard';

interface Props {
  item: PokeApiItem;
  itemList: PaginatedResponse;
}

const PageContent = ({ item, itemList }: Props) => {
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
            href="/itens"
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
          <ItemDetailCard item={item} />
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
            Outros Itens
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
            {itemList.results.map(item => (
              <motion.div
                key={item.url.split('/').slice(-2, -1)[0]}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { type: 'spring', stiffness: 100 },
                  },
                }}
              >
                <OtherItemCard
                  id={item.url.split('/').slice(-2, -1)[0]}
                  name={item.name}
                  image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`}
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
