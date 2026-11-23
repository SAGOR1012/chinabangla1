// import Image from 'next/image';
// import { Check } from 'lucide-react';
// import Reveal from './Reveal';
// import { aboutPoints, site } from '@/data/site';

// export default function AboutSection() {
//   return (
//     <section
//       className='section bg-mist'
//       aria-labelledby='about-title'>
//       <div className='container-x grid items-center gap-12 lg:grid-cols-2'>
//         <Reveal className='relative'>
//           {/* <div className='grid grid-cols-5 grid-rows-2 gap-3'>
//             <div className='relative col-span-3 row-span-2 aspect-[3/4] overflow-hidden bg-ink'>
//               <Image
//                 src='/images/mileage-square.jpg'
//                 alt='Mileage Power battery'
//                 fill
//                 sizes='(min-width:1024px) 30vw, 60vw'
//                 className='object-cover'
//               />
//             </div>
//             <div className='relative col-span-2 bg-white'>
//               <Image
//                 src='/images/china-gold.png'
//                 alt='China Gold water battery'
//                 fill
//                 sizes='20vw'
//                 className='object-contain p-3'
//               />
//             </div>
//             <div className='relative col-span-2 bg-white'>
//               <Image
//                 src='/images/eilong-aluminium.png'
//                 alt='Eilong charger'
//                 fill
//                 sizes='20vw'
//                 className='object-contain p-3'
//               />
//             </div>
//           </div> */}
//           <div className='absolute -bottom-5 left-4 flex items-center gap-3 border border-line bg-white p-3 shadow-lift'>
//             <Image
//               src='/images/logo.png'
//               alt={`${site.name} logo`}
//               width={900}
//               height={850}
//               className='h-16 w-auto'
//             />
//           </div>
//         </Reveal>
//         <Reveal delay={0.1}>
//           <h2
//             id='about-title'
//             className='h-section'>
//             Powering Bangladesh With Reliable Energy Solutions
//           </h2>
//           <p className='mt-4 leading-relaxed text-ink/70'>
//             {site.name} is a battery and power solutions company based in Dhaka.
//             We bring together batteries, chargers, solar products and
//             accessories so customers can find dependable power in one place.
//           </p>
//           <ul className='mt-5 space-y-2.5'>
//             {aboutPoints.map((p) => (
//               <li
//                 key={p}
//                 className='flex gap-2.5 text-ink/80'>
//                 <Check
//                   size={18}
//                   className='mt-1 shrink-0 text-brand-red'
//                 />
//                 {p}
//               </li>
//             ))}
//           </ul>
//           <dl className='mt-7 grid gap-px border border-line bg-line sm:grid-cols-3'>
//             {[
//               ['Chairman', site.chairman],
//               ['Head Office', site.headOffice],
//               ['Branch Office', site.branchOffice],
//             ].map(([k, v]) => (
//               <div
//                 key={k}
//                 className='bg-white p-4'>
//                 <dt className='text-xs font-semibold text-brand-blue'>{k}</dt>
//                 <dd className='mt-1 text-sm font-medium'>{v}</dd>
//               </div>
//             ))}
//           </dl>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

import Image from 'next/image';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  BatteryCharging,
  Sun,
  Zap,
  ShieldCheck,
  Headphones,
  Target,
  Eye,
  Phone,
  MapPin,
  MessageCircle,
  Building2,
} from 'lucide-react';

import Reveal from './Reveal';
import { site } from '@/data/site';

export default function AboutSection() {
  const phone = site.phone || '01335219984';

  const features = [
    {
      icon: ShieldCheck,
      title: 'Quality Products',
      desc: 'Reliable battery and power products selected for quality and performance.',
    },
    {
      icon: BatteryCharging,
      title: 'Complete Power Solutions',
      desc: 'Battery, charger, solar and accessories under one roof.',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      desc: 'Dedicated support to help customers choose the right products.',
    },
  ];

  const products = [
    { icon: BatteryCharging, name: 'Battery Solutions' },
    { icon: Zap, name: 'Battery Chargers' },
    { icon: Sun, name: 'Solar Products' },
  ];

  return (
    <main className='bg-white'>
      {/* ABOUT HERO */}
      <section className='relative overflow-hidden bg-mist py-14 md:py-24'>
        <div className='container-x grid items-center gap-12 lg:grid-cols-2'>
          <Reveal>
            <span className='inline-flex items-center gap-2 bg-brand-bluelight px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-blue'>
              <Building2 size={15} />
              About Our Company
            </span>

            <h1 className='mt-6 font-display text-4xl font-extrabold leading-tight text-ink md:text-6xl'>
              Powering Bangladesh With
              <span className='text-brand-red'> Reliable Energy </span>
              Solutions
            </h1>

            <p className='mt-6 max-w-xl text-base leading-8 text-ink/70'>
              {site.name} is a power and energy solutions company based in
              Dhaka, Bangladesh. We are committed to providing dependable
              batteries, battery chargers, solar products and power accessories
              to meet the evolving needs of our customers.
            </p>

            <p className='mt-4 max-w-xl leading-8 text-ink/70'>
              Our business is built on quality, trust and customer satisfaction.
              We believe that reliable energy products and honest service can
              make a meaningful difference in everyday life and business.
            </p>

            <div className='mt-8 flex flex-wrap gap-3'>
              <a
                href={`https://wa.me/88${phone.replace(/\D/g, '')}`}
                target='_blank'
                rel='noreferrer'
                className='btn-red inline-flex items-center gap-2'>
                <MessageCircle size={18} />
                Whats App
              </a>

              <a
                href={`tel:${phone}`}
                className='btn-outline inline-flex items-center gap-2'>
                <Phone size={17} />
                01335219984
              </a>
            </div>
          </Reveal>

          {/* Company Image */}
          <Reveal
            delay={0.15}
            className='relative'>
            <div className='relative aspect-[5/4] overflow-hidden border border-line bg-white shadow-lift'>
              <Image
                src='/images/company-about.jpg'
                alt='China Bangla Power Tech'
                fill
                priority
                sizes='(min-width:1024px) 50vw, 100vw'
                className='object-cover'
              />
            </div>

            <div className='absolute -bottom-5 -left-4 flex items-center gap-3 border border-line bg-white p-4 shadow-lift'>
              <Image
                src='/images/logo.png'
                alt={`${site.name} logo`}
                width={150}
                height={100}
                className='h-12 w-auto object-contain'
              />
              <div>
                <p className='font-bold text-ink'>{site.name}</p>
                <p className='text-xs text-brand-blue'>Powering Your Future</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OUR PRODUCTS */}
      {/* <section className='py-16 md:py-20'>
        <div className='container-x'>
          <Reveal className='mx-auto max-w-2xl text-center'>
            <span className='text-xs font-bold uppercase tracking-widest text-brand-red'>
              What We Offer
            </span>

            <h2 className='mt-3 font-display text-3xl font-extrabold text-ink md:text-4xl'>
              Our Power Solutions
            </h2>

            <p className='mt-4 leading-relaxed text-ink/65'>
              Explore our range of power and energy products designed to support
              your everyday needs.
            </p>
          </Reveal>

          <div className='mt-10 grid gap-5 sm:grid-cols-3'>
            {products.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.name}
                  delay={index * 0.1}>
                  <div className='group flex items-center gap-4 border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-brand-blue hover:shadow-lift'>
                    <div className='grid h-14 w-14 shrink-0 place-items-center bg-brand-bluelight text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white'>
                      <Icon size={28} />
                    </div>

                    <div>
                      <h3 className='font-bold text-ink'>{item.name}</h3>
                      <p className='mt-1 text-xs text-ink/60'>
                        Explore our product range
                      </p>
                    </div>

                    <ArrowRight
                      size={18}
                      className='ml-auto text-brand-red'
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* WHY CHOOSE US */}
      {/* <section className='bg-mist py-16 md:py-20'>
        <div className='container-x'>
          <Reveal className='max-w-2xl'>
            <span className='text-xs font-bold uppercase tracking-widest text-brand-red'>
              Why Choose Us
            </span>

            <h2 className='mt-3 font-display text-3xl font-extrabold text-ink md:text-4xl'>
              Building Trust Through Quality & Service
            </h2>
          </Reveal>

          <div className='mt-10 grid gap-5 md:grid-cols-3'>
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.1}>
                  <div className='h-full border border-line bg-white p-7 transition hover:border-brand-blue hover:shadow-lift'>
                    <div className='grid h-12 w-12 place-items-center bg-brand-bluelight text-brand-blue'>
                      <Icon size={25} />
                    </div>

                    <h3 className='mt-5 text-xl font-bold text-ink'>
                      {item.title}
                    </h3>

                    <p className='mt-3 text-sm leading-7 text-ink/65'>
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* CHAIRMAN & COMPANY */}
      <section className='bg-mist py-16'>
        <div className='container-x grid items-center gap-8 md:grid-cols-2'>
          <Reveal>
            <span className='text-xs font-bold uppercase tracking-widest text-brand-red'>
              Leadership
            </span>

            <h2 className='mt-3 font-display text-3xl font-extrabold text-ink'>
              Leadership With Vision
            </h2>

            <p className='mt-4 leading-8 text-ink/70'>
              Under the leadership of our Chairman,
              {` ${site.chairman || 'our Chairman'} `}, China Bangla Power Tech
              continues to focus on quality, customer trust and responsible
              business growth.
            </p>

            <Link
              href='/chairman'
              className='mt-6 inline-flex items-center gap-2 font-bold text-brand-blue hover:text-brand-red'>
              Meet Our Chairman
              <ArrowRight size={18} />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className='grid gap-3 sm:grid-cols-2'>
              <div className='border border-line bg-white p-5'>
                <Building2
                  className='text-brand-red'
                  size={25}
                />
                <p className='mt-4 text-xs font-bold uppercase text-brand-blue'>
                  Head Office
                </p>
                <p className='mt-2 text-sm leading-6 text-ink/75'>
                  {site.headOffice}
                </p>
              </div>

              <div className='border border-line bg-white p-5'>
                <MapPin
                  className='text-brand-red'
                  size={25}
                />
                <p className='mt-4 text-xs font-bold uppercase text-brand-blue'>
                  Branch Office
                </p>
                <p className='mt-2 text-sm leading-6 text-ink/75'>
                  {site.branchOffice}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className='bg-brand-blue py-14 text-white md:py-16'>
        <div className='container-x flex flex-col items-start justify-between gap-7 md:flex-row md:items-center'>
          <div>
            <span className='text-xs font-bold uppercase tracking-widest text-white/70'>
              Get In Touch
            </span>

            <h2 className='mt-3 font-display text-3xl font-extrabold md:text-4xl'>
              Looking for Reliable Power Solutions?
            </h2>

            <p className='mt-3 max-w-xl leading-7 text-white/75'>
              Contact our team for product information, pricing and business
              enquiries.
            </p>

            <p className='mt-4 flex items-center gap-2 font-semibold'>
              <Phone size={18} />
              {phone}
            </p>
          </div>

          <a
            href={`https://wa.me/88${phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hello, I would like to know more about your products and services.')}`}
            target='_blank'
            rel='noreferrer'
            className='inline-flex shrink-0 items-center gap-2 bg-white px-6 py-4 font-bold text-brand-blue transition hover:bg-brand-red hover:text-white'>
            <MessageCircle size={19} />
            WhatsApp Us
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
      {/* MISSION & VISION */}
      <section className='py-16 md:py-20'>
        <div className='container-x grid gap-5 md:grid-cols-2'>
          <Reveal>
            <div className='h-full border-l-4 border-brand-red bg-mist p-7 md:p-9'>
              <Target
                size={34}
                className='text-brand-red'
              />

              <h2 className='mt-5 text-2xl font-bold text-ink'>Our Mission</h2>

              <p className='mt-4 leading-8 text-ink/70'>
                To provide dependable power and energy products with a strong
                commitment to quality, customer satisfaction and trustworthy
                business practices.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className='h-full border-l-4 border-brand-blue bg-mist p-7 md:p-9'>
              <Eye
                size={34}
                className='text-brand-blue'
              />

              <h2 className='mt-5 text-2xl font-bold text-ink'>Our Vision</h2>

              <p className='mt-4 leading-8 text-ink/70'>
                To become a trusted name in Bangladesh's power and energy sector
                by delivering quality products, dependable service and long-term
                customer value.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
