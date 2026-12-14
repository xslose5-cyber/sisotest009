import lsLogo from '../assets/logos/ls-electric.svg';
import abbLogo from '../assets/logos/abb.svg';
import danfossLogo from '../assets/logos/danfoss.svg';
import schneiderLogo from '../assets/logos/schneider-electric.svg';
import deltaLogo from '../assets/logos/delta.svg';
import mitsubishiLogo from '../assets/logos/mitsubishi-electric.svg';

// 첫 화면 바로 아래: 취급 인버터 브랜드 로고. 각 로고는 해당 회사의 상표입니다.

// 로고마다 가로세로 비율이 달라서 눈으로 본 크기가 비슷하도록 높이를 따로 줍니다.
const brands = [
  { name: 'LS ELECTRIC', logo: lsLogo, logoClass: 'h-6 md:h-8' },
  { name: 'ABB', logo: abbLogo, logoClass: 'h-10 md:h-12' },
  { name: 'Danfoss', logo: danfossLogo, logoClass: 'h-11 md:h-14' },
  { name: 'Schneider Electric', logo: schneiderLogo, logoClass: 'h-9 md:h-12' },
  { name: 'Delta', logo: deltaLogo, logoClass: 'h-8 md:h-10' },
  { name: 'Mitsubishi Electric', logo: mitsubishiLogo, logoClass: 'h-10 md:h-12' },
];

export function TrustBar() {
  return (
    <section className="bg-white">
      {/* 취급 인버터 브랜드 (흰 배경) */}
      <div className="bg-white border-b border-zinc-200">
        <div className="container mx-auto max-w-7xl px-5 md:px-8 py-8 md:py-10 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
          <div className="shrink-0">
            <p className="text-zinc-400 text-xs tracking-widest uppercase">Inverter Brands</p>
            <p className="text-zinc-900 font-semibold text-base md:text-lg mt-2 whitespace-nowrap">
              취급 인버터 브랜드
              <span className="text-3xl md:text-4xl font-bold ml-2 align-middle">6</span>
              <span className="text-zinc-500 text-sm md:text-base ml-1">개</span>
            </p>
          </div>
          <ul className="flex-1 grid grid-cols-3 md:grid-cols-6 gap-px bg-zinc-200 border border-zinc-200">
            {brands.map((brand) => (
              <li key={brand.name} className="bg-white h-24 md:h-28 flex items-center justify-center px-3 md:px-4">
                <img src={brand.logo} alt={brand.name} className={`${brand.logoClass} w-auto max-w-full object-contain`} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
