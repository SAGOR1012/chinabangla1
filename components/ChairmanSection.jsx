import Image from 'next/image';
import { GraduationCap, BookOpen, Award, Quote } from 'lucide-react';

export default function ChairmanSection() {
  return (
    <section className='bg-white py-14 md:py-20'>
      <div className='container-x'>
        <div className='grid items-center gap-10 lg:grid-cols-2'>
          {/* Chairman Image */}
          <div className='relative mx-auto w-full max-w-md'>
            <div className='absolute -left-3 -top-3 h-full w-full border-2 border-brand-red/30' />
            <div className='relative aspect-[4/5] overflow-hidden bg-mist'>
              <Image
                src='/images/chairman.png'
                alt='Honorable Chairman'
                fill
                priority
                className='object-cover'
                sizes='(min-width:1024px) 40vw, 100vw'
              />
            </div>
            <div className='absolute bottom-0 left-0 right-0 bg-brand-blue p-4 text-white'>
              <p className='text-xl font-semibold'>Honorable Chairman</p>{' '}
              <span className='font-bold'>MD SAMSUL ISLAM</span>
              <p className='text-sm text-white/80'>
                <span>China </span> Bangla Power Tech
              </p>
            </div>
          </div>

          {/* Chairman Details */}
          <div>
            <span className='text-sm font-bold uppercase tracking-widest text-brand-red'>
              Leadership & Vision
            </span>

            <h2 className='mt-3 font-display text-3xl font-extrabold text-ink md:text-4xl'>
              Message from Our Chairman
            </h2>

            <div className='mt-5 h-1 w-20 bg-brand-red' />

            <div className='mt-6 space-y-4 leading-8 text-ink/70'>
              <p>
                Assalamu Alaikum. It is my pleasure to welcome you to{' '}
                <span className='font-semibold'>
                  <span className='text-brand-red'>China </span>{' '}
                  <span className='text-brand-blue'>Bangla </span> Power Tech
                </span>
                . Our commitment is to provide quality products, reliable
                service and build lasting relationships with our customers.
              </p>

              <p>
                I believe that honesty, dedication, knowledge and customer
                satisfaction are the foundations of a successful business. We
                continuously strive to improve our products and services to meet
                our customers' expectations.
              </p>
            </div>

            {/* Education */}
            <h3 className='mb-4 mt-8 text-xl font-bold text-ink'>
              Educational Background
            </h3>

            <div className='space-y-3'>
              {[
                {
                  icon: BookOpen,
                  title: 'Hafez-e-Quran',
                  desc: 'Islamic Education',
                },
                {
                  icon: Award,
                  title: 'Mawlana',
                  desc: 'Islamic Studies',
                },
                {
                  icon: GraduationCap,
                  title: 'Honours in Sociology',
                  desc: 'Dhaka College',
                },
              ].map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={index}
                    className='flex items-center gap-4 border border-line p-3 transition hover:border-brand-blue'>
                    <div className='grid h-11 w-11 shrink-0 place-items-center bg-brand-bluelight text-brand-blue'>
                      <ItemIcon size={22} />
                    </div>
                    <div>
                      <h4 className='font-bold text-ink'>{item.title}</h4>
                      <p className='text-sm text-ink/60'>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className='mt-8 border-l-4 border-brand-red bg-mist p-4'>
              <Quote
                size={24}
                className='mb-2 text-brand-red'
              />
              <p className='font-semibold italic text-ink'>
                "Quality, Trust and Commitment are the keys to building a better
                future."
              </p>
              <p className='mt-2 font-bold text-brand-blue'>
                Honorable Chairman
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
