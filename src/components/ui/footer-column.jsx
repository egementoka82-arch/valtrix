import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const LinkedinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>);
const GithubIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>);
const TwitterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>);

const data = {
  linkedinLink: 'https://linkedin.com/company/valtrix',
  githubLink: 'https://github.com/valtrix',
  twitterLink: 'https://twitter.com/valtrix',

  services: {
    custom_ai: '/cozumler',
    defense: '/savunma',
    security: '/guvenlik',
    consulting: '/danismanlik',
  },

  about: {
    story: '/hakkimizda',
    team: '/ekip',
    careers: '/kariyer',
    contact: '/iletisim',
  },

  sectors: {
    defense: '/savunma-sanayi',
    finance: '/finans',
    health: '/saglik',
    logistics: '/lojistik',
  },

  contact: {
    email: 'iletisim@valtrixtr.com',
    phone: '+90 212 000 00 00',
    address: 'Ankara, Türkiye',
  },

  company: {
    name: 'VALTRIX',
    description:
      'Savunmadan ticarete — her kritik operasyon için özel yapay zeka altyapısı inşa ediyoruz. Hazır yazılım yok. Yalnızca size ait.',
  },
};

export const ValtrixFooter = () => {
  return (
    <footer className="relative bg-[#080810] border-t border-violet-600/20 pt-24 pb-8 overflow-hidden w-full">
      {/* Glow / Light Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 lg:gap-24">
        {/* Company Info Area */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          <div className="font-mono font-bold text-4xl tracking-widest text-white">
            {data.company.name}
          </div>
          <p className="text-textMuted leading-relaxed font-sans text-sm md:text-base pr-4">
            {data.company.description}
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href={data.linkedinLink} target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 rounded-full text-textMuted hover:text-white hover:border-violet-400 hover:bg-violet-600/10 transition-all bg-white/5">
              <LinkedinIcon />
            </a>
            <a href={data.githubLink} target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 rounded-full text-textMuted hover:text-white hover:border-violet-400 hover:bg-violet-600/10 transition-all bg-white/5">
              <GithubIcon />
            </a>
            <a href={data.twitterLink} target="_blank" rel="noopener noreferrer" className="p-3 border border-white/10 rounded-full text-textMuted hover:text-white hover:border-violet-400 hover:bg-violet-600/10 transition-all bg-white/5">
              <TwitterIcon />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Çözümler */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-white mb-2">Çözümler</h4>
            <a href={data.services.custom_ai} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Özel AI Geliştirme</a>
            <a href={data.services.defense} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Savunma Sistemleri</a>
            <a href={data.services.security} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Güvenlik Altyapısı</a>
            <a href={data.services.consulting} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Danışmanlık</a>
          </div>

          {/* Sektörler */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-white mb-2">Sektörler</h4>
            <a href={data.sectors.defense} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Savunma Sanayi</a>
            <a href={data.sectors.finance} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Finans</a>
            <a href={data.sectors.health} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Sağlık</a>
            <a href={data.sectors.logistics} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Lojistik</a>
          </div>

          {/* Şirket */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-white mb-2">Şirket</h4>
            <a href={data.about.story} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Hakkımızda</a>
            <a href={data.about.team} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Ekip</a>
            <a href={data.about.careers} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">Kariyer</a>
            <a href={data.about.contact} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">İletişim</a>
          </div>

          {/* İletişim */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-white mb-2">İletişim</h4>
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-violet-400/80" />
              <a href={"mailto:" + data.contact.email} className="font-sans text-sm text-textMuted hover:text-violet-400 transition-colors">{data.contact.email}</a>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={16} className="text-violet-400/80 shrink-0" />
              <span className="font-sans text-sm text-textMuted">{data.contact.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 mt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <p className="font-sans text-sm text-textMuted text-center md:text-left transition-colors">
          © 2025 VALTRIX. Tüm sistemler özel olarak geliştirilir.
        </p>
        <div className="flex items-center gap-3 bg-white/5 py-2 px-5 rounded-full border border-white/10 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          <span className="font-mono text-xs tracking-widest text-green-500 uppercase">
            Sistemler Operasyonel
          </span>
        </div>
      </div>
    </footer>
  );
};
