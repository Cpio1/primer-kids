"use client";

import { Clock3, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { sections } from "@/lib/site";
import { scrollToSection } from "@/lib/hooks";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Moon, Sparkle } from "@/components/ui/Decor";
import { useDemo } from "./DemoModal";

export function Footer() {
  const { t } = useI18n();
  const demo = useDemo();
  const year = new Date().getFullYear();

  return (
    <footer className="section-clip relative bg-grape text-white">
      {/* «ночное небо»: месяц и звёзды */}
      <Moon className="absolute right-4 top-6 w-12 animate-sway [--r:-10deg] sm:right-[6%] sm:w-14 lg:w-16" />
      <Sparkle className="absolute right-[22%] top-10 hidden w-4 animate-twinkle sm:block" color="#FFD23F" />
      <Sparkle className="absolute right-[14%] top-24 hidden w-3 animate-twinkle [animation-delay:1.2s] sm:block" color="#fff" />

      <div className="container-site grid gap-9 pb-8 pt-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <span className="inline-flex rounded-[20px] bg-white px-4 py-2.5">
            <Logo />
          </span>
          <p className="mt-4 max-w-sm text-[0.95rem] text-white/75">{t.footer.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => demo("whatsapp")} className="btn btn-wa !min-h-12">
              <WhatsAppIcon className="size-5" />
              {t.contacts.buttons.whatsapp}
            </button>
            <button
              type="button"
              onClick={() => demo("instagram")}
              aria-label="Instagram"
              className="grid size-12 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/22"
            >
              <InstagramIcon />
            </button>
          </div>
        </div>

        <nav aria-label={t.footer.quickLinks}>
          <h2 className="font-display text-base font-extrabold !text-sun">{t.footer.quickLinks}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="inline-flex min-h-10 items-center text-[0.95rem] text-white/80 transition-colors hover:text-white"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base font-extrabold !text-sun">{t.footer.contacts}</h2>
          <ul className="mt-3 grid gap-2.5 text-[0.95rem] text-white/85">
            <li>
              <button type="button" onClick={() => demo("phone")} className="flex min-h-10 items-center gap-3 text-left hover:text-white">
                <Phone className="size-5 shrink-0 text-sun" aria-hidden="true" />
                {t.contacts.rows.phone}: {t.contacts.placeholder}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => demo("map")} className="flex min-h-10 items-center gap-3 text-left hover:text-white">
                <MapPin className="size-5 shrink-0 text-sun" aria-hidden="true" />
                {t.contacts.rows.address}: {t.contacts.placeholder}
              </button>
            </li>
            <li className="flex min-h-10 items-center gap-3">
              <Clock3 className="size-5 shrink-0 text-sun" aria-hidden="true" />
              {t.contacts.hoursValue}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-1.5 py-5 pb-[calc(92px+var(--safe-bottom))] text-sm text-white/60 sm:flex-row sm:justify-between lg:pb-6">
          <p>
            © <span suppressHydrationWarning>{year}</span> «Бала әлемі». {t.footer.rights}
          </p>
          <p>{t.footer.photos}</p>
        </div>
      </div>
    </footer>
  );
}
