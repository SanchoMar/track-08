import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sliders, ArrowUpRight } from 'lucide-react';
import { STUDIO_GEAR, SERVICES } from '../data/catalogData';

export default function StudioPage() {
  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#ECE8DF]/12">
        <div className="lg:col-span-7">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#D48A3B] mb-3">
            Акустическое пространство / Астана
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
            Контрольная комната и парк приборов
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-base text-[#ECE8DF]/75 leading-relaxed">
            Студия спроектирована по принципу «комната в комнате» с плавающим бетонным полом и
            широкополосными басовыми ловушками. Мы объединяем точность современной цифровой
            редакции с характером катушечных магнитофонов и модульного синтеза.
          </p>
        </div>
      </div>

      {/* Сетка оборудования */}
      <section className="py-12 sm:py-16 border-b border-[#ECE8DF]/12">
        <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#8A867E] mb-8">
          <Sliders className="w-4 h-4 text-[#D48A3B]" />
          <span>Ключевой тракт студии</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDIO_GEAR.map((gear, idx) => (
            <motion.div
              key={gear.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="p-6 border border-[#ECE8DF]/12 bg-[#141418]/80 rounded-sm"
            >
              <div className="flex items-center justify-between font-mono-tech text-xs text-[#D48A3B] mb-2">
                <span>{gear.code}</span>
                <span className="text-[#8A867E]">{gear.type}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase">{gear.name}</h2>
              <p className="mt-3 text-sm text-[#ECE8DF]/70 leading-relaxed">{gear.note}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Услуги и форматы работы */}
      <section className="pt-12 sm:pt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase mb-8">
          Услуги и форматы сотрудничества
        </h2>

        <div className="divide-y divide-[#ECE8DF]/12 border-t border-b border-[#ECE8DF]/12">
          {SERVICES.map((srv) => (
            <div
              key={srv.num}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-1 font-mono-tech text-xs text-[#D48A3B]">{srv.num}</div>
              <div className="md:col-span-4 font-display text-lg font-bold uppercase">
                {srv.title}
              </div>
              <div className="md:col-span-5 text-sm text-[#ECE8DF]/75 leading-relaxed">
                {srv.desc}
              </div>
              <div className="md:col-span-2 font-mono-tech text-xs text-[#8A867E] md:text-right">
                {srv.deliverable}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/contact"
            className="min-h-[48px] px-6 bg-[#D48A3B] text-[#0C0C0E] font-mono-tech text-xs uppercase tracking-wider font-medium rounded-sm inline-flex items-center gap-2 hover:bg-[#ECE8DF] transition-colors"
          >
            Обсудить сессию или проект
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}