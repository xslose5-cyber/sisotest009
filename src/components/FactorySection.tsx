import { ImageWithFallback } from './figma/ImageWithFallback';
import { photo, hasPhoto } from '../siteImages';
import { mailto } from '../contact';
import { Ruler, Layers, Boxes, ClipboardCheck, ArrowRight } from 'lucide-react';

// 공장등록·인허가 정보 (공장등록증명서·사업자등록증 기준)
const licenseFacts = [
  { label: '공장 등록일', value: '2026년 6월 23일' },
  { label: '공장 업종', value: '배전반 및 전기 자동제어반 제조업 (28123)' },
  { label: '발급 기관', value: '한국산업단지공단' },
  { label: '공장관리번호', value: '411172026284586' },
  { label: '사업자등록', value: '160-41-01357 · 2025년 5월 1일 개업' },
  { label: '공장 소재지', value: '경기도 수원시 영통구 매영로159번길 19, 803호 (광교더퍼스트지식산업센터)' },
];

// 소량(1대)과 대량 제작을 함께 보여 줍니다.
const scale = [
  { value: '1', unit: '대', title: '소량 제작', desc: '고장·단종 교체용, 설비 증설용 제어반 1대도 제작합니다.' },
  { value: '대량', unit: '', title: '대량 일괄 제작', desc: '같은 사양의 제어반 여러 면을 동시에 만들어 한 번에 납품합니다.' },
];

const production = [
  { icon: Ruler, title: '표준 설계·표준 자재', desc: '용량별 표준 도면과 자재 목록으로 반복 생산합니다. 주요 기기와 함체는 공정 초기에 한 번에 발주합니다.' },
  { icon: Layers, title: '공정별 분업·병행 제작', desc: '함체 가공, 기기 배치, 주회로 배선, 제어 결선, 마감을 나눠 여러 면을 동시에 진행합니다.' },
  { icon: Boxes, title: '모듈·다면 유닛', desc: '2유닛·4유닛 일체형처럼 여러 회로를 한 함체에 모아 설치 공간과 현장 공사 기간을 줄입니다.' },
  { icon: ClipboardCheck, title: '전수 검사·추적 관리', desc: '모든 반에 넘버링·체크시트·명판을 붙이고, 출하 전에 전 수량을 시험합니다.' },
];


export function FactorySection() {
  return (
    <section id="factory" className="py-24 bg-white border-t border-zinc-100 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-16">
          <p className="text-zinc-400 text-xs tracking-widest uppercase mb-4">Factory &amp; Production</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              공장등록 제조사의<br />생산 체계
            </h2>
            <p className="text-zinc-500 max-w-md leading-relaxed text-sm">
              한국산업단지공단에 배전반 및 전기 자동제어반 제조업(28123)으로 공장등록을 마쳤습니다.
              도면 승인 후 제작하고, 출하 전 공장 검사를 거쳐 납품합니다.
            </p>
          </div>
          <div className="w-12 h-px bg-zinc-300 mt-8"></div>
        </div>

        {/* License */}
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-start">
          {hasPhoto('factory-registration') && (
            <figure className="border border-zinc-200 bg-zinc-50 p-4 md:p-6">
              <ImageWithFallback
                {...photo('factory-registration')}
                className="w-full max-h-[560px] object-contain bg-white shadow-sm"
              />
              <figcaption className="text-xs text-zinc-400 mt-3 text-center">
                공장등록증명서 · 대표자 개인정보와 확인 번호는 가림 처리했습니다
              </figcaption>
            </figure>
          )}

          <div>
            <dl className="border-t-2 border-zinc-900">
              {licenseFacts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[9rem_1fr] border-b border-zinc-200">
                  <dt className="bg-zinc-50 px-4 py-3.5 text-sm font-semibold text-zinc-700">{fact.label}</dt>
                  <dd className="px-4 py-3.5 text-sm text-zinc-600 leading-relaxed">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid grid-cols-3 gap-px bg-zinc-800">
              {[
                { v: '51', u: '대', l: '단일 현장 일괄 제작' },
                { v: '28', u: '개 공정', l: '계약~준공 세부 관리' },
                { v: '2·4', u: '유닛', l: '다면 일체형 제어반' },
              ].map((s) => (
                <div key={s.l} className="bg-zinc-900 px-4 py-5">
                  <p className="text-white text-2xl md:text-3xl font-bold whitespace-nowrap">
                    {s.v}<span className="text-zinc-400 text-xs md:text-sm font-semibold ml-1">{s.u}</span>
                  </p>
                  <p className="text-zinc-400 text-xs md:text-sm mt-1.5">{s.l}</p>
                </div>
              ))}
            </div>

            <a
              href={mailto('공장등록증·회사소개서 요청')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-800 hover:text-zinc-500 transition-colors"
            >
              공장등록증·사업자등록증 사본과 회사소개서 요청하기
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 1대부터 대량 생산까지 */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <p className="text-zinc-400 text-xs tracking-widest uppercase mb-2">Production</p>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900">1대부터 대량 생산까지</h3>
            </div>
            <p className="text-zinc-500 text-sm max-w-md leading-relaxed">
              교체용·증설용 제어반 1대도 설계부터 제작합니다. 대규모 현장의 물량은 표준 설계와 공정별 분업으로 같은 품질로 일괄 제작합니다.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 mb-px">
            {scale.map((item) => (
              <div key={item.title} className="bg-zinc-900 px-7 py-6 flex items-center gap-6">
                <p className="text-white text-4xl md:text-5xl font-bold tracking-tight whitespace-nowrap">
                  {item.value}
                  {item.unit && <span className="text-zinc-400 text-base md:text-lg font-semibold ml-1">{item.unit}</span>}
                </p>
                <div>
                  <p className="text-white font-semibold">{item.title}</p>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200">
            {production.map((item) => (
              <div key={item.title} className="bg-white p-7">
                <item.icon className="w-5 h-5 text-zinc-500 mb-5" />
                <h4 className="font-bold text-zinc-900 mb-2">{item.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
