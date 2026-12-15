import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const PROJECT_TYPES = [
  'Саунд-дизайн / Кино',
  'Аналоговый мастеринг',
  'Виниловый тираж',
  'Заказ пластинки из каталога',
];

export default function ContactPage() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#D48A3B] mb-3">
            Связь со студией
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
            Начать диалог о звуке
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#ECE8DF]/75 leading-relaxed">
            Расскажите о задаче, сроках и формате: мы подготовим смету на саунд-продакшн,
            расчёт тиража винила или зарезервируем время в контрольной комнате.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#ECE8DF]/12 pt-6 font-mono-tech text-xs">
            <div>
              <span className="text-[#8A867E] block mb-1">ПОЧТА СТУДИИ</span>
              <span className="text-[#ECE8DF]">studio@track08.kz</span>
            </div>
            <div>
              <span className="text-[#8A867E] block mb-1">ЛОКАЦИЯ</span>
              <span className="text-[#ECE8DF]">Астана, пр. Мангилик Ел, 55/20 (павильон C4)</span>
            </div>
            <div>
              <span className="text-[#8A867E] block mb-1">ГРАФИК СЕССИЙ</span>
              <span className="text-[#ECE8DF]">Вт — Сб, 11:00 — 21:00</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-8 border border-[#D48A3B]/40 bg-[#141418] rounded-sm">
              <CheckCircle2 className="w-9 h-9 text-[#D48A3B] mb-4" />
              <h2 className="font-display text-2xl font-bold uppercase">Заявка принята</h2>
              <p className="mt-2 text-sm text-[#ECE8DF]/75 leading-relaxed">
                Спасибо, {name}. Продюсер студии свяжется с вами по контакту ({contact}) в
                течение рабочего дня по направлению «{selectedType}».
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setContact('');
                  setDetails('');
                }}
                className="mt-6 min-h-[44px] px-5 border border-[#ECE8DF]/20 font-mono-tech text-xs uppercase rounded-sm hover:border-[#D48A3B]"
              >
                Отправить ещё один запрос
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 border border-[#ECE8DF]/12 bg-[#141418]/80 rounded-sm space-y-6"
            >
              <div>
                <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#8A867E] mb-3">
                  01 / Направление
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`min-h-[42px] px-3.5 font-mono-tech text-xs rounded-sm transition-colors ${
                        selectedType === type
                          ? 'bg-[#D48A3B] text-[#0C0C0E] font-medium'
                          : 'border border-[#ECE8DF]/15 text-[#ECE8DF]/80 hover:border-[#ECE8DF]/40'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#8A867E] mb-2">
                    02 / Ваше имя или студия *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Алия / Kinolab"
                    className="w-full min-h-[46px] px-3.5 bg-[#0C0C0E] border border-[#ECE8DF]/15 rounded-sm text-sm text-[#ECE8DF] focus:outline-none focus:border-[#D48A3B]"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#8A867E] mb-2">
                    03 / Telegram или Email *
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="@username или mail@domain.com"
                    className="w-full min-h-[46px] px-3.5 bg-[#0C0C0E] border border-[#ECE8DF]/15 rounded-sm text-sm text-[#ECE8DF] focus:outline-none focus:border-[#D48A3B]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-xs uppercase tracking-wider text-[#8A867E] mb-2">
                  04 / Детали задачи или код релиза
                </label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Опишите хронометраж, формат носителя или интересующую пластинку..."
                  className="w-full p-3.5 bg-[#0C0C0E] border border-[#ECE8DF]/15 rounded-sm text-sm text-[#ECE8DF] focus:outline-none focus:border-[#D48A3B]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-7 bg-[#ECE8DF] text-[#0C0C0E] font-mono-tech text-xs uppercase tracking-wider font-medium rounded-sm inline-flex items-center justify-center gap-2 hover:bg-[#D48A3B] transition-colors"
              >
                <Send className="w-4 h-4" />
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}