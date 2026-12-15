import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play, Pause, Disc3 } from 'lucide-react';
import { synthEngine } from '../utils/synthEngine';

const NAV_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/studio', label: 'Студия' },
  { to: '/contact', label: 'Контакт' },
];

export default function Layout({
  children,
  currentTrack,
  isPlaying,
  onToggleTrack,
  onStopTrack,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bars, setBars] = useState(() => Array(14).fill(0.14));
  const { pathname } = useLocation();

  // Плавный скролл Lenis и возврат наверх при смене страницы
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.scrollTo(0, { immediate: true });
    setMenuOpen(false);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [pathname]);

  // Живая анимация столбиков уровня сигнала во время воспроизведения
  useEffect(() => {
    if (!isPlaying) {
      setBars(Array(14).fill(0.14));
      return;
    }

    let animId;
    const updateBars = () => {
      const live = synthEngine.getFrequencyBars(14);
      setBars(live);
      animId = requestAnimationFrame(updateBars);
    };
    animId = requestAnimationFrame(updateBars);

    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  return (
    <div
      className={`min-h-screen analog-grain bg-[#0C0C0E] text-[#ECE8DF] flex flex-col ${
        currentTrack ? 'pb-24 md:pb-20' : ''
      }`}
    >
      {/* Верхняя навигация */}
      <header className="sticky top-0 z-40 border-b border-[#ECE8DF]/12 bg-[#0C0C0E]/90 backdrop-blur-md">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group min-h-[44px] items-center"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#D48A3B] group-hover:scale-125 transition-transform" />
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight uppercase">
              Track 08
            </span>
            <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-widest text-[#8A867E]">
              / Монофония
            </span>
          </Link>

          {/* Десктоп-навигация */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 font-mono-tech text-xs uppercase tracking-wider transition-colors rounded-sm ${
                    isActive
                      ? 'bg-[#ECE8DF] text-[#0C0C0E] font-medium'
                      : 'text-[#8A867E] hover:text-[#ECE8DF] hover:bg-white/[0.04]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Кнопка меню для телефона */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border border-[#ECE8DF]/15 rounded-sm text-[#ECE8DF] active:bg-white/10"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Выпадающее меню на мобильных экранах */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-[#ECE8DF]/12 bg-[#121216]"
            >
              <div className="px-4 py-4 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `min-h-[48px] px-4 flex items-center justify-between font-mono-tech text-sm uppercase tracking-wider rounded-sm ${
                        isActive
                          ? 'bg-[#D48A3B] text-[#0C0C0E] font-medium'
                          : 'text-[#ECE8DF]/85 hover:bg-white/[0.05]'
                      }`
                    }
                  >
                    <span>
                      <span className="opacity-50 mr-3">0{idx + 1}</span>
                      {item.label}
                    </span>
                    <span>→</span>
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Основной контент страницы */}
      <div className="flex-1">{children}</div>

      {/* Подвал */}
      <footer className="border-t border-[#ECE8DF]/12 bg-[#09090B]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono-tech text-xs text-[#8A867E]">
          <div>
            <div className="text-[#ECE8DF] font-medium uppercase">
              TRACK 08 — ЗВУКОВОЙ ДИЗАЙН И ВИНИЛ
            </div>
            <div className="mt-1">Астана · Аналоговый мастеринг и малые тиражи</div>
          </div>

          <div className="flex flex-wrap gap-5">
            <Link to="/catalog" className="hover:text-[#ECE8DF] transition-colors">
              Каталог релизов
            </Link>
            <Link to="/studio" className="hover:text-[#ECE8DF] transition-colors">
              Оборудование
            </Link>
            <Link to="/contact" className="hover:text-[#ECE8DF] transition-colors">
              Заявка на проект
            </Link>
          </div>
        </div>
      </footer>

      {/* Закреплённый внизу мини-плеер (появляется при выборе любого релиза) */}
      <AnimatePresence>
        {currentTrack && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 z-50 border-t border-[#D48A3B]/35 bg-[#141418]/95 backdrop-blur-lg"
          >
            <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleTrack(currentTrack)}
                  aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-[#D48A3B] text-[#0C0C0E] flex items-center justify-center shrink-0 active:scale-95 transition-transform"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#D48A3B]">
                    <span>{currentTrack.catalogNo}</span>
                    <span className="truncate text-[#8A867E]">· {currentTrack.artist}</span>
                  </div>
                  <Link
                    to={`/release/${currentTrack.slug}`}
                    className="text-sm font-medium text-[#ECE8DF] truncate block hover:text-[#D48A3B] transition-colors"
                  >
                    {currentTrack.title}
                  </Link>
                </div>
              </div>

              {/* Живой визуализатор на десктопе */}
              <div className="hidden sm:flex items-end gap-[3px] h-6 px-2">
                {bars.map((level, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.round(level * 100)}%` }}
                    className="w-[3px] bg-[#D48A3B]/85 rounded-xs transition-[height] duration-75"
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Disc3
                  className={`w-5 h-5 text-[#D48A3B] hidden xs:block ${
                    isPlaying ? 'animate-vinyl-spin' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={onStopTrack}
                  aria-label="Закрыть плеер"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center font-mono-tech text-xs text-[#8A867E] hover:text-[#ECE8DF]"
                >
                  ✕
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}