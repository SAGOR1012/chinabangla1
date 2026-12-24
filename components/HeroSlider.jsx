// 'use client';
// import { useCallback, useEffect, useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { AnimatePresence, motion } from 'framer-motion';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import { slides } from '@/data/site';

// const themes = {
//   light: {
//     bg: 'bg-mist',
//     text: 'text-ink',
//     sub: 'text-ink/70',
//     btn: 'btn-red',
//   },
//   dark: {
//     bg: 'bg-ink',
//     text: 'text-white',
//     sub: 'text-white/75',
//     btn: 'btn-red',
//   },
//   blue: {
//     bg: 'bg-brand-bluedark',
//     text: 'text-white',
//     sub: 'text-white/80',
//     btn: 'btn-white',
//   },
// };

// export default function HeroSlider() {
//   const [i, setI] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const go = useCallback((n) => setI((n + slides.length) % slides.length), []);

//   useEffect(() => {
//     if (paused) return;
//     const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
//     return () => clearInterval(t);
//   }, [paused]);

//   const s = slides[i];
//   const t = themes[s.theme];

//   return (
//     <section
//       aria-roledescription='carousel'
//       aria-label='Promotions'
//       className='container-x py-6 md:py-10'
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}>
//       <div
//         className={`relative overflow-hidden transition-colors duration-500 ${t.bg}`}>
//         <AnimatePresence mode='wait'>
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -30 }}
//             transition={{ duration: 0.35 }}
//             aria-live='polite'
//             className='grid min-h-[460px] items-center gap-6 md:min-h-[400px] md:grid-cols-2'>
//             <div className='relative z-10 p-7 pb-0 sm:p-10 md:p-14 md:pb-14'>
//               <h2
//                 className={`font-display text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl ${t.text}`}>
//                 {s.title}
//               </h2>
//               <p className={`mt-4 max-w-md text-lg ${t.sub}`}>{s.subtitle}</p>
//               <Link
//                 href={s.cta.href}
//                 className={`${t.btn} mt-7 !px-7 !py-3.5`}>
//                 {s.cta.label}
//               </Link>
//             </div>
//             <div className='relative h-[220px] md:h-full md:min-h-[400px]'>
//               {s.images.length === 1 ? (
//                 <Image
//                   src={s.images[0].src}
//                   alt={s.images[0].alt}
//                   fill
//                   sizes='(min-width:768px) 50vw, 100vw'
//                   className='object-cover object-center'
//                 />
//               ) : (
//                 <div className='flex h-full items-center justify-center gap-2 px-4 md:gap-4'>
//                   {s.images.map((im, k) => (
//                     <div
//                       key={im.src + k}
//                       className={`relative ${s.images.length === 3 ? 'h-[85%] w-1/3' : 'h-[90%] w-1/2'} ${k === 1 && s.images.length === 3 ? 'scale-110' : ''}`}>
//                       <Image
//                         src={im.src}
//                         alt={im.alt}
//                         fill
//                         sizes='(min-width:768px) 20vw, 33vw'
//                         className='object-contain drop-shadow-xl'
//                       />
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         <div className='absolute bottom-4 left-7 z-20 flex gap-2 sm:left-10 md:left-14'>
//           {slides.map((_, n) => (
//             <button
//               key={n}
//               onClick={() => go(n)}
//               aria-label={`Go to slide ${n + 1}`}
//               aria-current={n === i}
//               className={`h-2 transition-all ${n === i ? 'w-8 bg-brand-red' : `w-2 ${s.theme === 'light' ? 'bg-ink/30' : 'bg-white/50'}`}`}
//             />
//           ))}
//         </div>
//         <div className='absolute bottom-3 right-3 z-20 flex gap-2'>
//           <button
//             onClick={() => go(i - 1)}
//             aria-label='Previous slide'
//             className='grid h-10 w-10 place-items-center border border-line bg-white text-ink hover:bg-brand-red hover:text-white'>
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={() => go(i + 1)}
//             aria-label='Next slide'
//             className='grid h-10 w-10 place-items-center border border-line bg-white text-ink hover:bg-brand-red hover:text-white'>
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { slides } from '@/data/site';

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((n) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setI((x) => (x + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [paused]);

  if (!slides.length) return null;

  const s = slides[i];

  return (
    <section
      aria-roledescription='carousel'
      aria-label='Featured products'
      className='container-x py-5 md:py-8'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div className='relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'>
        {/* Background Decoration */}
        <div className='pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-50/80 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-50/60 blur-3xl' />

        <AnimatePresence mode='wait'>
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -35 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className='relative grid min-h-[560px] items-center md:min-h-[500px] lg:grid-cols-[0.85fr_1.15fr]'>
            {/* LEFT CONTENT */}
            <div className='relative z-10 order-2 px-6 pb-16 pt-3 sm:px-10 md:order-1 md:py-14 lg:pl-14 lg:pr-5'>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className='mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2'>
                <span className='h-2 w-2 rounded-full bg-brand-red' />
                <span className='text-xs font-bold uppercase tracking-widest text-brand-red'>
                  Featured Collection
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className='max-w-xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl'>
                {s.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className='mt-5 max-w-md text-base leading-7 text-gray-500 sm:text-lg'>
                {s.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className='mt-8 flex flex-wrap items-center gap-4'>
                <Link
                  href={s.cta.href}
                  className='group inline-flex items-center gap-3 rounded-lg bg-brand-red px-7 py-4 text-sm font-bold text-white shadow-lg shadow-red-200 transition-all hover:-translate-y-1 hover:bg-red-700 hover:shadow-xl'>
                  {s.cta.label}
                  <ArrowRight
                    size={18}
                    className='transition-transform group-hover:translate-x-1'
                  />
                </Link>
              </motion.div>

              <div className='mt-8 flex items-center gap-3 text-xs font-semibold text-gray-400'>
                <span className='h-px w-10 bg-brand-red' />
                QUALITY PRODUCTS. BEST VALUE.
              </div>
            </div>

            {/* RIGHT PRODUCT SHOWCASE */}
            <div className='relative order-1 flex h-[340px] items-center justify-center px-4 pt-5 sm:h-[400px] md:order-2 md:h-full md:min-h-[500px] md:px-5 md:py-8 lg:px-8'>
              {/* Product Background Circle */}
              <div className='absolute h-[260px] w-[260px] rounded-full bg-gray-50 sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px] lg:h-[460px] lg:w-[460px]' />

              {/* Decorative Circle */}
              <div className='absolute h-[300px] w-[300px] rounded-full border border-dashed border-gray-200 sm:h-[390px] sm:w-[390px] md:h-[450px] md:w-[450px]' />

              {s.images.length === 1 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className='relative z-10 h-full w-full max-w-[620px]'>
                  <Image
                    src={s.images[0].src}
                    alt={s.images[0].alt}
                    fill
                    priority
                    sizes='(min-width: 1024px) 60vw, 100vw'
                    className='object-contain drop-shadow-2xl'
                  />
                </motion.div>
              ) : (
                <div className='relative z-10 flex h-full w-full max-w-[680px] items-center justify-center gap-2 sm:gap-5'>
                  {/* Main Product */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className='relative h-[90%] flex-[1.5]'>
                    <Image
                      src={s.images[0].src}
                      alt={s.images[0].alt}
                      fill
                      priority
                      sizes='(min-width: 768px) 35vw, 60vw'
                      className='object-contain drop-shadow-2xl'
                    />
                  </motion.div>

                  {/* Secondary Products */}
                  <div className='flex h-[85%] flex-1 flex-col justify-center gap-3'>
                    {s.images.slice(1).map((im, k) => (
                      <motion.div
                        key={im.src + k}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + k * 0.12 }}
                        className='relative min-h-0 flex-1'>
                        <Image
                          src={im.src}
                          alt={im.alt}
                          fill
                          sizes='(min-width: 768px) 20vw, 35vw'
                          className='object-contain drop-shadow-xl'
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* SLIDER CONTROLS */}
        <div className='absolute bottom-5 left-6 z-20 flex items-center gap-3 sm:left-10 lg:left-14'>
          <div className='flex items-center gap-2'>
            {slides.map((_, n) => (
              <button
                key={n}
                onClick={() => go(n)}
                aria-label={`Go to slide ${n + 1}`}
                aria-current={n === i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  n === i
                    ? 'w-9 bg-brand-red'
                    : 'w-2 bg-gray-300 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          <span className='ml-2 text-xs font-bold tabular-nums text-gray-400'>
            {String(i + 1).padStart(2, '0')} /{' '}
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* NAVIGATION */}
        <div className='absolute bottom-4 right-4 z-20 flex gap-2 sm:bottom-5 sm:right-7'>
          <button
            onClick={() => go(i - 1)}
            aria-label='Previous slide'
            className='grid h-10 w-10 place-items-center rounded-full border border-gray-200 bg-white text-ink shadow-sm transition hover:border-brand-red hover:bg-brand-red hover:text-white'>
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => go(i + 1)}
            aria-label='Next slide'
            className='grid h-10 w-10 place-items-center rounded-full border border-gray-200 bg-white text-ink shadow-sm transition hover:border-brand-red hover:bg-brand-red hover:text-white'>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
