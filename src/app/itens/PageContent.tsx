'use client';

import ScrollButton from '@/components/Buttons/ScrollButton/ScrollButton';
import ItemCard from '@/components/Cards/ItemCard/ItemCard';
import SearchBar from '@/components/Inputs/SearchBar/SearchBar';
import Pagination from '@/components/Pagination/Pagination';
import { PaginatedResponse } from '@/interfaces/Pokemon';
import axios from 'axios';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';

interface Props {
  itemListRequest: PaginatedResponse;
  params: any;
  limit: number;
}

const PageContent = ({ itemListRequest, params, limit }: Props) => {
  const { scrollY } = useScroll();
  const [scrollButtonActive, setScrollButtonActive] = useState(false);
  const [itemList, setItemList] = useState(itemListRequest.results);
  const [page, setPage] = useState(
    Math.floor((Number(params.offset) || 0) / limit),
  );

  useMotionValueEvent(scrollY, 'change', latest => {
    if (
      latest >= 200 * page &&
      scrollButtonActive &&
      page < Math.ceil(itemListRequest.count / limit)
    ) {
      setPage(prev => prev + 1);
    }
  });

  useEffect(() => {
    (async () => {
      if (
        page !== Math.floor((Number(params.offset) || 0) / limit) &&
        scrollButtonActive
      ) {
        const response = await axios.get(`https://pokeapi.co/api/v2/item`, {
          params: {
            limit: limit,
            offset: limit * page,
          },
        });
        const data = response.data as PaginatedResponse;
        setItemList(prev => prev.concat(data.results));
      }
    })();
  }, [page]);

  useEffect(() => {
    setItemList(itemListRequest.results);
  }, [itemListRequest]);

  return (
    <div className="w-full flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="w-full sm:w-content flex flex-col">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1],
              transition: { duration: 0.8, delay: 0.2, ease: 'easeInOut' },
            }}
            className="title text-blue100"
          >
            Pokemons
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1],
              transition: { duration: 1, delay: 0.2, ease: 'easeInOut' },
            }}
            className="description text-blue80 font-light"
          >
            Explore todos os {itemListRequest.count} itens da PokeAPI
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1],
            transition: { duration: 0.8, delay: 0.2, ease: 'easeInOut' },
          }}
          className="max-w-100 w-full flex gap-4"
        >
          <SearchBar prefix="itens" placeholder="Pesquise pelo nome" />
          <ScrollButton
            active={scrollButtonActive}
            onClick={() => {
              if (scrollButtonActive) {
                setItemList(prev => prev.slice(0, limit));
              }
              setScrollButtonActive(prev => !prev);
            }}
          />
        </motion.div>
      </div>
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              delay: 0.3,
            },
          },
        }}
        initial="hidden"
        animate="visible"
        className="w-full grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4"
      >
        {itemList.map((item, index) => (
          <motion.div
            key={item.name}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 200,
                  delay: Math.floor(0.2 * index) * 0.3,
                },
              },
            }}
          >
            <ItemCard
              id={item.url.split('/').slice(-2, -1)[0]}
              name={item.name}
              image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`}
            />
          </motion.div>
        ))}
      </motion.div>
      {!scrollButtonActive && (
        <Pagination
          previousLink={
            itemListRequest.previous?.replace(
              'https://pokeapi.co/api/v2/item',
              '',
            ) || ''
          }
          nextLink={
            itemListRequest.next?.replace(
              'https://pokeapi.co/api/v2/item',
              '',
            ) || ''
          }
          currentPage={Math.floor((Number(params.offset) || 0) / limit) + 1}
          maxPages={Math.ceil(itemListRequest.count / limit)}
        />
      )}
    </div>
  );
};

export default PageContent;
