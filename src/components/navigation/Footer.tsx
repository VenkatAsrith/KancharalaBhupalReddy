import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Phone, Video } from 'lucide-react';
import { XLogoIcon } from '../common/XLogoIcon';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/socials';

export function Footer() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const instagram = SOCIAL_LINKS.find((s) => s.id === 'instagram')!;
  const facebook = SOCIAL_LINKS.find((s) => s.id === 'facebook')!;
  const twitter = SOCIAL_LINKS.find((s) => s.id === 'twitter')!;

  return (
    <footer className="bg-footerdark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: Links */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wider text-white">
              {t('footer.links')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/political-journey" className="hover:text-primary transition-colors">
                  {t('nav.journey')}
                </Link>
              </li>
              <li>
                <Link to="/development" className="hover:text-primary transition-colors">
                  {t('nav.development')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-primary transition-colors">
                  {t('nav.gallery')}
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-primary transition-colors">
                  {isTe ? 'కాపీరైట్ & నిరాకరణ' : 'Copyright & Disclaimer'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Stay in Touch */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wider text-white">
              {t('footer.stayInTouchTitle')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {t('footer.stayInTouchText')}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-white/85">
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone.id}>
                  <a
                    href={phone.href}
                    className="inline-flex min-h-[36px] items-center gap-2 font-semibold tabular-nums hover:text-primary transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary-tint" aria-hidden="true" />
                    <span>{phone.raw}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center rounded border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-primary hover:bg-primary"
              >
                {t('nav.contact')}
              </Link>
            </div>
          </div>

          {/* Column 3: Follow */}
          <div>
            <h2 className="font-serif text-base font-semibold tracking-wider text-white">
              {t('footer.followTitle')}
            </h2>
            <p className="mt-4 text-sm text-white/75">{t('footer.followText')}</p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-white/80">
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Instagram ({instagram.handle})</span>
              </a>
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={twitter.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <XLogoIcon className="h-4 w-4 shrink-0" />
                <span>X ({twitter.handle})</span>
              </a>
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('nav.videos')}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 flex flex-col gap-3 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {new Date().getFullYear()} {t('brand.name')}. {isTe ? 'సర్వ హక్కులు ప్రత్యేకించబడినవి.' : 'All Rights Reserved.'}
            </p>
            <Link to="/disclaimer" className="hover:text-white underline underline-offset-4">
              {isTe ? 'కాపీరైట్ & నిరాకరణ' : 'Copyright & Disclaimer'}
            </Link>
          </div>
          <p>
            <Link
              to="/developer"
              className="font-semibold text-primary-tint underline underline-offset-4 hover:text-white transition-colors"
            >
              {isTe ? 'డెవలపర్' : 'Developer'}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
