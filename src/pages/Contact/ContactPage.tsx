import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Facebook, Home, Instagram, MapPin, Phone, Youtube } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';
import { XLogoIcon } from '../../components/common/XLogoIcon';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/socials';

function SocialIcon({ id }: { id: 'instagram' | 'facebook' | 'twitter' | 'youtube' }) {
  if (id === 'instagram') return <Instagram className="h-5 w-5" aria-hidden="true" />;
  if (id === 'facebook') return <Facebook className="h-5 w-5" aria-hidden="true" />;
  if (id === 'twitter') return <XLogoIcon className="h-5 w-5" />;
  return <Youtube className="h-5 w-5" aria-hidden="true" />;
}

export function ContactPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Kancharla Bhupal Reddy — Nalgonda Constituency Office',
    url: 'https://kancharlabhupalreddy.in/contact',
    mainEntity: {
      '@type': 'Person',
      name: 'Kancharla Bhupal Reddy',
      alternateName: 'కంచర్ల భూపాల్ రెడ్డి',
      jobTitle: 'Former Member of Legislative Assembly, Nalgonda Constituency (2018–2023)',
      telephone: CONTACT_INFO.phones.map((p) => p.schema),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road',
        addressLocality: 'Nalgonda',
        addressRegion: 'Telangana',
        postalCode: '508001',
        addressCountry: 'IN',
      },
      sameAs: SOCIAL_LINKS.filter((s) => !s.url.startsWith('/')).map((s) => s.url),
    },
  };

  return (
    <>
      <SeoHead
        titleEn="Contact, Phone Numbers & Office Address — Kancharla Bhupal Reddy | Nalgonda"
        titleTe="సంప్రదించండి, ఫోన్ నంబర్లు & చిరునామా — కంచర్ల భూపాల్ రెడ్డి | నల్లగొండ"
        descriptionEn="Contact numbers (+91 76651 17799, +91 99593 04307), Nalgonda office address, and official social media pages for Kancharla Bhupal Reddy."
        descriptionTe="కంచర్ల భూపాల్ రెడ్డి సంప్రదింపు ఫోన్ నంబర్లు (7665117799, 99593 04307), నల్లగొండ కార్యాలయ చిరునామా మరియు అధికారిక సోషల్ మీడియా పేజీలు."
        keywordsEn="Kancharla Bhupal Reddy contact number, 7665117799, 99593 04307, Kancharla Bhupal Reddy Nalgonda office address"
        path="/contact"
        structuredData={contactSchema}
      />

      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'ప్రజా వేదిక & చిరునామా' : 'Office Address, Phone & Social Channels'}
            title={isTe ? 'సంప్రదించండి' : 'Contact'}
            subtitle={
              isTe
                ? 'నల్లగొండ స్థానిక కార్యాలయ చిరునామా, సంప్రదింపు ఫోన్ నంబర్లు మరియు అధికారిక సోషల్ మీడియా పేజీలు.'
                : 'Local Nalgonda office address, direct contact numbers, and official social media pages of Kancharla Bhupal Reddy.'
            }
          />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Nalgonda Local Address, Phone Numbers & Constituency Info */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded border border-border bg-background p-5 shadow-subtle flex items-start gap-4 sm:p-6 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Home className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-lg font-normal text-ink">
                  {isTe ? 'నల్లగొండ స్థానిక చిరునామా' : 'Nalgonda Local Address'}
                </h2>
                <address className="mt-2 not-italic text-sm leading-relaxed text-muted break-words">
                  {isTe ? (
                    <>
                      ఇంటి నం. 6-2-1242/1, న్యూ వి.టి. కాలనీ,<br />
                      హైదరాబాద్ రోడ్, నల్లగొండ పట్టణం,<br />
                      తెలంగాణ — 508001
                    </>
                  ) : (
                    <>
                      H.No. 6-2-1242/1, New V.T. Colony,<br />
                      Hyderabad Road, Nalgonda Town,<br />
                      Telangana — 508001
                    </>
                  )}
                </address>
              </div>
            </div>

            <div className="rounded border border-border bg-background p-5 shadow-subtle flex items-start gap-4 sm:p-6 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-lg font-normal text-ink">
                  {isTe ? 'సంప్రదింపు ఫోన్ నంబర్లు' : 'Contact Numbers'}
                </h2>
                <ul className="mt-2 space-y-1.5">
                  {CONTACT_INFO.phones.map((phone) => (
                    <li key={phone.id}>
                      <a
                        href={phone.href}
                        aria-label={`Call ${phone.display}`}
                        className="inline-flex min-h-[40px] items-center gap-2 font-sans text-base font-bold tabular-nums text-ink transition-colors hover:text-primary break-all"
                      >
                        <span>{phone.raw}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded border border-border bg-background p-5 shadow-subtle flex items-start gap-4 sm:p-6 md:col-span-2 lg:col-span-1 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-lg font-normal text-ink">
                  {isTe ? 'నల్లగొండ అసెంబ్లీ నియోజకవర్గం (#92)' : 'Nalgonda Assembly Constituency (#92)'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {isTe
                    ? 'నల్లగొండ, తిప్పర్తి, కనగల్ మరియు మాడుగులపల్లి మండలాలు · తెలంగాణ రాష్ట్రం'
                    : 'Nalgonda, Thipparthy, Kanagal & Madgulapally Mandals · Telangana'}
                </p>
              </div>
            </div>
          </div>

          {/* All Official Social Media Pages */}
          <div>
            <h2 className="font-serif text-2xl font-normal text-ink">
              {isTe ? 'అధికారిక సోషల్ మీడియా పేజీలు' : 'Official Social Media Pages'}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SOCIAL_LINKS.map((item) => {
                const isInternal = item.url.startsWith('/');
                const card = (
                  <div className="flex h-full items-start gap-4 rounded border border-border bg-background p-6 shadow-subtle transition-all hover:border-primary hover:bg-white hover:shadow-card">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <SocialIcon id={item.id} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-base font-bold text-ink">{item.name}</strong>
                        <ExternalLink className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-primary truncate">
                        {item.handle}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {isTe ? item.descriptionTe : item.descriptionEn}
                      </p>
                    </div>
                  </div>
                );

                return isInternal ? (
                  <Link key={item.id} to={item.url} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {card}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
