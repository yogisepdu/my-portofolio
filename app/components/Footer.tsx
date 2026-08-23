import { ArrowUp } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/yogisepdu",
    icon: "ri-github-fill",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yogisepdudehiya/",
    icon: "ri-linkedin-box-fill",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yosepp.2709/",
    icon: "ri-instagram-line",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6282252992668",
    icon: "ri-whatsapp-line",
  },
];

export default function Footer() {
  return (
    <footer className=" px-4 pb-5 pt-8 sm:px-6 ">
      <div className=" mx-auto flex max-w-6xl flex-col gap-8 rounded-[1.75rem] border border-black/[0.07] bg-white/45 px-6 py-7 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08] dark:bg-white/[0.025] ">
        <div>
          <a href="#home" className=" inline-flex items-center gap-3 ">
            <span className=" flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950 ">
              YS
            </span>

            <span>
              <span className=" block text-sm font-extrabold ">
                Yogi Sepdu Dehiya
              </span>

              <span className=" mt-0.5 block text-xs text-slate-500 dark:text-slate-400 ">
                Web Developer · IT Support · K3
              </span>
            </span>
          </a>
        </div>

        <div className=" flex items-center gap-2 ">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className=" flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.07] bg-white/60 text-lg text-slate-600 transition hover:-translate-y-1 hover:border-violet-500/25 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-violet-300 "
            >
              <i className={social.icon} aria-hidden="true" />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className=" ml-2 flex h-10 items-center gap-2 rounded-full bg-slate-950 px-4 text-xs font-extrabold text-white transition hover:-translate-y-1 dark:bg-white dark:text-slate-950 "
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className=" mx-auto flex max-w-6xl flex-col gap-2 px-2 py-6 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left dark:text-slate-400 ">
        <p>
          © {new Date().getFullYear()} Yogi Sepdu Dehiya. All rights reserved.
        </p>

        <p>Designed with care. Built with Next.js.</p>
      </div>
    </footer>
  );
}
