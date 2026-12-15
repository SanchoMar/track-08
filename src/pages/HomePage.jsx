import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowUpRight, Disc3, Waves } from 'lucide-react';
import { RELEASES, SERVICES } from '../data/catalogData';

const easeStudio = [0.22, 1, 0.36, 1];

export default function HomePage({ currentTrack, isPlaying, onToggleTrack }) {
  const featuredRelease = RELEASES[0];
  const isFeaturedPlaying = currentTrack?.slug === featuredRelease.slug && isPlaying;

  return (
    <main>
      {/* Главный блок (Hero) */}
      <section className="border-b border-[#ECE8DF]/12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: easeStudio }}
                className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#D48A3B] mb-5"
              >
                08 — АНАЛОГОВЫЙ ЗВУК И ВИНИЛОВЫЙ ЛЕЙБЛ
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: easeStudio }}
                className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.02] tracking-tight uppercase"
              >
                Тишина между
                <span className="block text-[#ECE8DF]/75">канавками</span>
                <span className="block text-[#D48A3B]">виниловой ленты</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: easeStudio }}
              className="lg:col-span-4 flex flex-col gap-6"
            >
              <p className="text-sm sm:text-base leading-relaxed text-[#ECE8DF]/75">
                Создаём звуковой дизайн для кино и выставок, реставрируем архивные плёнки и
                выпускаем лимитированные виниловые издания с честной аналоговой динамикой.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/catalog"
                  className="min-h-[46px] px-5 bg-[#ECE8DF] text-[#0C0C0E] font-mono-tech text-xs uppercase tracking-wider font-medium rounded-sm inline-flex items-center gap-2 hover:bg-[#D48A3B] transition-colors"
                >
                  Смотреть каталог
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => onToggleTrack(featuredRelease)}
                  className="min-h-[46px] px-4 border border-[#ECE8DF]/20 text-[#ECE8DF] font-mono-tech text-xs uppercase tracking-wider rounded-sm inline-flex items-center gap-2.5 hover:border-[#D48A3B] hover:text-[#D48A3B] transition-colors"
                >
                  {isFeaturedPlaying ? (
                    <Pause className="w-4 h-4 text-[#D48A3B]" />
                  ) : (
                    <Play className="w-4 h-4 text-[#D48A3B]" />
                  )}
                  {isFeaturedPlaying ? 'Пауза T08—01' : 'Слушать T08—01'}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Нижняя техническая строка под заголовком */}
          <div className="mt-12 pt-5 border-t border-[#ECE8DF]/10 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-wider text-[#8A867E]">
            <span>STUDER A800 · BUCHLA · SCHOEPS</span>
            <span>ВЫПУСКОВ В КАТАЛОГЕ: 0{RELEASES.length}</span>
            <span>АСТАНА / ЦЕНТРАЛЬНАЯ АЗИЯ</span>
          </div>
        </div>
      </section>

      {/* Избранные релизы */}
      <section className="border-b border-[#ECE8DF]/12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#8A867E] mb-2">
                Избранные работы
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
                Релизы и звуковые среды
              </h2>
            </div>

            <Link
              to="/catalog"
              className="font-mono-tech text-xs uppercase tracking-wider text-[#D48A3B] hover:underline inline-flex items-center gap-1.5 min-h-[44px]"
            >
              Все позиции каталога
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {RELEASES.map((item, idx) => {
              const active = currentTrack?.slug === item.slug && isPlaying;
              return (
                <motion.article
                  key={item.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: easeStudio }}
                  className="group border border-[#ECE8DF]/12 bg-[#141418]/70 rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#D48A3B]/50 transition-colors"
                >
                  <div>
                    <Link to={`/release/${item.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-[#09090B]">
                      <img
                        src={item.cover}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent" />

                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#0C0C0E]/85 backdrop-blur-xs border border-[#ECE8DF]/15 font-mono-tech text-[11px] text-[#ECE8DF]">
                        {item.catalogNo} · {item.category}
                      </div>

                      <div
                        className={`absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#0C0C0E]/90 border border-[#D48A3B]/60 flex items-center justify-center text-[#D48A3B] ${
                          active ? 'animate-vinyl-spin' : ''
                        }`}
                      >
                        <Disc3 className="w-5 h-5" />
                      </div>
                    </Link>

                    <div className="p-5 sm:p-6">
                      <div className="font-mono-tech text-xs text-[#8A867E] mb-1.5">
                        {item.artist} · {item.year} · {item.duration}
                      </div>
                      <Link to={`/release/${item.slug}`}>
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase group-hover:text-[#D48A3B] transition-colors">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="mt-2.5 text-sm text-[#ECE8DF]/70 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-[#ECE8DF]/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleTrack(item)}
                      className="min-h-[40px] px-3.5 font-mono-tech text-xs uppercase tracking-wider border border-[#ECE8DF]/15 rounded-sm inline-flex items-center gap-2 hover:border-[#D48A3B] hover:text-[#D48A3B] transition-colors"
                    >
                      {active ? (
                        <>
                          <Pause className="w-3.5 h-3.5 text-[#D48A3B]" />
                          Остановить
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 text-[#D48A3B]" />
                          Синт-превью
                        </>
                      )}
                    </button>

                    <Link
                      to={`/release/${item.slug}`}
                      className="font-mono-tech text-xs uppercase tracking-wider text-[#ECE8DF]/80 hover:text-[#ECE8DF] inline-flex items-center gap-1 min-h-[40px] px-2"
                    >
                      Карточка
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Направления работы студии */}
      <section>
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-widest text-[#D48A3B] mb-3">
            <Waves className="w-4 h-4" />
            <span>Практика студии</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight mb-10">
            Чем мы занимаемся
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <div
                key={srv.num}
                className="p-6 border border-[#ECE8DF]/12 bg-[#111115] rounded-sm flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="font-mono-tech text-xs text-[#D48A3B] mb-3">{srv.num}</div>
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase mb-2.5">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[#ECE8DF]/70 leading-relaxed">{srv.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#ECE8DF]/10 font-mono-tech text-[11px] text-[#8A867E]">
                  {srv.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}