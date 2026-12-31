import { ArrowRight, ArrowUp, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/yogisepdu", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yogisepdudehiya/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/yosepp.2709/", icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/6282252992668", icon: MessageCircle },
];

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#project" },
];

export default function Footer() {
  return (
    <footer className="section-transition relative px-4 pb-5 pt-8 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-black/[0.07] bg-white/55 shadow-xl shadow-slate-900/[0.035] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-white/[0.025]">
        <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.25fr_0.75fr_1fr] lg:gap-12">
          <div>
            <a href="#home" className="inline-flex items-center gap-3" aria-label="Yogi Sepdu Dehiya, back to home">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-violet-500/15 dark:bg-white dark:text-slate-950">YS</span>
              <span><span className="block text-sm font-extrabold">Yogi Sepdu Dehiya<span className="text-violet-500">.</span></span><span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Web Developer · IT Support · K3</span></span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400">Creating practical digital experiences and supporting better ways of working through technology, collaboration, and continuous learning.</p>
            <a href="mailto:yogisepdu@gmail.com" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-violet-600 transition hover:gap-3 dark:text-violet-300">Get in touch <ArrowRight className="h-4 w-4" /></a>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => <li key={link.href}><a href={link.href} className="text-sm font-semibold text-slate-600 transition hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300">{link.label}</a></li>)}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Connect</p>
            <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">Have a project, collaboration, or opportunity in mind? Find me here.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} title={social.label} className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.07] bg-white/65 text-slate-600 transition hover:-translate-y-1 hover:border-violet-500/25 hover:bg-violet-500/10 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-violet-300"><Icon className="h-4 w-4" /></a>;
              })}
              <a href="mailto:yogisepdu@gmail.com" aria-label="Email" title="Email" className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.07] bg-white/65 text-slate-600 transition hover:-translate-y-1 hover:border-violet-500/25 hover:bg-violet-500/10 hover:text-violet-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-violet-300"><Mail className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-black/[0.06] px-6 py-5 text-center text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-9 dark:border-white/[0.07] dark:text-slate-400">
          <p>© {new Date().getFullYear()} Yogi Sepdu Dehiya. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1.5">Designed with care <span className="text-violet-500">✦</span> Built with Next.js</p>
          <a href="#home" className="inline-flex items-center justify-center gap-2 font-extrabold text-slate-700 transition hover:text-violet-600 dark:text-slate-200 dark:hover:text-violet-300">Back to top <ArrowUp className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}
