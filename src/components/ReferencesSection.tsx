import wiloLogo from '../assets/logos/wilo.svg';
import hyundaiEngLogo from '../assets/logos/hyundai-eng.svg';

// 협력 파트너. 로고 파일이 없는 곳은 wordmark(글자 로고)로 보여 줍니다.
// 취급 인버터 브랜드 로고는 첫 화면 바로 아래(TrustBar)에 있습니다.
const partners = [
  { name: '윌로펌프 (WILO)', badge: '공식 파트너', logo: wiloLogo, logoClass: 'h-12' },
  { name: '신라스테이', badge: '공식 파트너', wordmark: 'SHILLA STAY' },
  { name: '현대엔지니어링', badge: '공식 파트너', logo: hyundaiEngLogo, logoClass: 'h-7 md:h-8' },
];

export function ReferencesSection() {
  return (
    <section id="references" className="py-20 bg-white border-t border-zinc-100 scroll-mt-16">
      <span id="partners" className="block scroll-mt-16" aria-hidden="true" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-12">
          <p className="text-zinc-400 text-xs tracking-widest uppercase mb-4">Partners</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">협력 파트너</h2>
            <p className="text-zinc-500 max-w-md leading-relaxed text-sm">
              펌프 제조사, 엔지니어링사, 호텔과 함께 일하고 있습니다.
            </p>
          </div>
          <div className="w-12 h-px bg-zinc-300 mt-8"></div>
        </div>

        <div className="grid sm:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
          {partners.map((partner) => (
            <div key={partner.name} className="bg-white px-6 pt-5 pb-6 flex flex-col">
              <span className="self-start text-xs font-semibold tracking-wide text-zinc-500 border border-zinc-300 px-2 py-0.5">
                {partner.badge}
              </span>
              <div className="h-24 flex items-center justify-center">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} className={`${partner.logoClass} w-auto max-w-[75%] object-contain`} loading="lazy" />
                ) : (
                  <span className="text-2xl font-bold tracking-[0.2em] text-zinc-800">{partner.wordmark}</span>
                )}
              </div>
              <p className="text-sm font-medium text-zinc-600 text-center">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
