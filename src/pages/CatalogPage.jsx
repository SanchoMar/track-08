import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowUpRight } from 'lucide-react';
import { RELEASES } from '../data/catalogData';

const CATEGORIES = ['Все', 'Винил 12"', 'Саунд-дизайн', 'Переиздание'];

export default function CatalogPage({ currentTrack, isPlaying, onToggleTrack }) {
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const filtered =
    selectedCategory === 'Все'
      ? RELEASES
      : RELEASES.filter((item) => item.category === selectedCategory);

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <div className="font-mono-tech text-xs uppercase tracking-widest text-[#D48A3B] mb-3">
          Каталог / 2025—2026
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
          Архив и издания
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#ECE8DF]/70 leading-relaxed">
          Виниловые релизы малыми тиражами, саунд-дизайн для пространств и восстановленные
          архивные записи. Нажмите «Слушать», чтобы запустить генеративный аккорд релиза.
        </p>
      </div>

      {/* Фильтры категорий (удобны для касания пальцем на мобильном) */}
      <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#ECE8DF]/12">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[42px] px-4 font-mono-tech text-xs uppercase tracking-wider rounded-sm transition-colors ${
                active
                  ? 'bg-[#D48A3B] text-[#0C0C0E] font-medium'
                  : 'border border-[#ECE8DF]/15 text-[#8A867E] hover:text-[#ECE8DF] hover:border-[#ECE8DF]/35'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Список карточек */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filtered.map((item, index) => {
          const active = currentTrack?.slug === item.slug && isPlaying;
          return (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="border border-[#ECE8DF]/12 bg-[#141418]/75 rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-xs text-[#8A867E] mb-3">
                  <span className="text-[#D48A3B]">{item.catalogNo}</span>
                  <span>{item.category}</span>
                  <span>{item.rpm}</span>
                </div>

                <Link to={`/release/${item.slug}`} className="block mb-4 overflow-hidden rounded-xs aspect-[16/9] bg-[#09090B]">
                  <img
                    src={item.cover}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="font-mono-tech text-xs text-[#8A867E] mb-1">{item.artist}</div>
                <Link to={`/release/${item.slug}`}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold uppercase hover:text-[#D48A3B] transition-colors">
                    {item.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm text-[#ECE8DF]/70 leading-relaxed">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-[#ECE8DF]/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTrack(item)}
                  className="min-h-[42px] px-4 font-mono-tech text-xs uppercase tracking-wider border border-[#ECE8DF]/20 rounded-sm inline-flex items-center gap-2 hover:border-[#D48A3B] hover:text-[#D48A3B] transition-colors"
                >
                  {active ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#D48A3B]" />
                      Пауза
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#D48A3B]" />
                      Слушать ({item.duration})
                    </>
                  )}
                </button>

                <Link
                  to={`/release/${item.slug}`}
                  className="min-h-[42px] px-3 font-mono-tech text-xs uppercase tracking-wider text-[#ECE8DF] hover:text-[#D48A3B] inline-flex items-center gap-1.5"
                >
                  Подробнее
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}