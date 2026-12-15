import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, Disc3, ShoppingBag } from 'lucide-react';
import { RELEASES } from '../data/catalogData';

export default function ReleaseDetailPage({ currentTrack, isPlaying, onToggleTrack }) {
  const { slug } = useParams();
  const release = RELEASES.find((item) => item.slug === slug);

  if (!release) {
    return (
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center">
        <p className="font-mono-tech text-sm text-[#8A867E] mb-4">Релиз не найден в каталоге</p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#ECE8DF] text-[#0C0C0E] font-mono-tech text-xs uppercase rounded-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Вернуться в каталог
        </Link>
      </main>
    );
  }

  const active = currentTrack?.slug === release.slug && isPlaying;

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
      <Link
        to="/catalog"
        className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#8A867E] hover:text-[#ECE8DF] mb-8 min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" />
        Назад в каталог
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Левая колонка: конверт + выезжающая виниловая пластинка */}
        <div className="lg:col-span-5">
          <div className="relative max-w-[440px] mx-auto lg:mx-0">
            <div className="relative z-10 aspect-square rounded-sm overflow-hidden border border-[#ECE8DF]/15 bg-[#141418] shadow-2xl">
              <img
                src={release.cover}
                alt={release.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono-tech text-xs">
                <span className="text-[#D48A3B]">{release.catalogNo}</span>
                <span className="text-[#ECE8DF]/80">{release.rpm}</span>
              </div>
            </div>

            {/* Декоративный виниловый диск снизу на мобильном и справа на десктопе */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-5 p-4 border border-[#ECE8DF]/12 bg-[#141418] rounded-sm flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  style={{ borderColor: release.labelColor }}
                  className={`w-12 h-12 rounded-full border-2 bg-[#09090B] flex items-center justify-center shrink-0 ${
                    active ? 'animate-vinyl-spin' : ''
                  }`}
                >
                  <Disc3 className="w-6 h-6 text-[#D48A3B]" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[11px] uppercase text-[#8A867E]">
                    Аналоговый синтезатор-превью
                  </div>
                  <div className="text-sm font-medium truncate">
                    {active ? 'Воспроизведение аккорда...' : 'Нажмите, чтобы прослушать'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleTrack(release)}
                className="min-h-[44px] px-4 bg-[#D48A3B] text-[#0C0C0E] font-mono-tech text-xs uppercase font-medium rounded-sm inline-flex items-center gap-2 shrink-0 active:scale-95 transition-transform"
              >
                {active ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {active ? 'Пауза' : 'Play'}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Правая колонка: описание, треклист, характеристики */}
        <div className="lg:col-span-7">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#D48A3B] mb-2">
            {release.category} · {release.year}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
            {release.title}
          </h1>
          <div className="mt-2 font-mono-tech text-sm text-[#8A867E]">
            {release.artist} — {release.pressing}
          </div>

          <p className="mt-6 text-base text-[#ECE8DF]/85 leading-relaxed">{release.summary}</p>
          <p className="mt-4 text-sm text-[#ECE8DF]/65 leading-relaxed border-l-2 border-[#D48A3B]/60 pl-4">
            {release.linerNotes}
          </p>

          {/* Треклист */}
          <div className="mt-10">
            <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#8A867E] mb-4">
              Список дорожек / Стороны
            </h2>
            <div className="border-t border-[#ECE8DF]/12">
              {release.tracklist.map((track) => (
                <div
                  key={track.side}
                  className="py-3.5 border-b border-[#ECE8DF]/10 flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-mono-tech text-xs text-[#D48A3B] shrink-0">
                      {track.side}
                    </span>
                    <span className="truncate">{track.name}</span>
                  </div>
                  <span className="font-mono-tech text-xs text-[#8A867E] shrink-0">
                    {track.length}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Технические характеристики */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {release.specs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 border border-[#ECE8DF]/10 bg-[#121216] rounded-sm"
              >
                <div className="font-mono-tech text-[11px] uppercase text-[#8A867E]">
                  {spec.label}
                </div>
                <div className="mt-1 text-sm font-medium text-[#ECE8DF]">{spec.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/contact"
              className="min-h-[48px] px-6 bg-[#ECE8DF] text-[#0C0C0E] font-mono-tech text-xs uppercase tracking-wider font-medium rounded-sm inline-flex items-center gap-2.5 hover:bg-[#D48A3B] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Заказать копию или мастер-ленту
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}