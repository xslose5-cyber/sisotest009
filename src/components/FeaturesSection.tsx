import {
  ArrowLeftRight,
  Gauge,
  Network,
  ShieldCheck,
  Wind,
  Clock,
  Thermometer,
  SlidersHorizontal,
  Replace,
  Monitor,
  FileText,
} from 'lucide-react';

// 기술 역량. 회사소개서(공사지명원)의 제품·인버터 라인업·설계 페이지와 같은 근거로 적습니다.
const coreTech = [
  {
    no: '01',
    icon: ArrowLeftRight,
    title: '상용 바이패스 운전',
    desc: '인버터가 멈춰도 상용 전원 직입 또는 Y-Δ 기동으로 전환해 공조와 냉각을 이어 갑니다. 여름철 냉방이 멈추지 않도록 비상 수동 운전 회로를 함께 넣습니다.',
    tags: ['INV / BPS 절환', 'Y-Δ 기동', '비상 수동 운전'],
  },
  {
    no: '02',
    icon: Gauge,
    title: '부스터 펌프·PID 정압 제어',
    desc: '급수 부스터 펌프 세트를 토출 압력 센서 값에 맞춰 PID로 정압 운전합니다. 사용량이 늘면 펌프를 한 대씩 더 돌리고 줄면 멈추는 대수 제어와 교대 운전으로 한 대에 부하가 몰리지 않게 합니다.',
    tags: ['부스터 펌프 세트', 'PID 정압·대수 제어', 'Duty / Standby', '저수위·공운전 보호'],
  },
  {
    no: '03',
    icon: Network,
    title: '중앙감시(BAS·DDC) 연동',
    desc: '현장/원격 절환을 두고 운전·정지·속도 지령을 접점·아날로그 신호로 받습니다. 필요하면 Modbus 통신으로 상위 시스템과 연동하고, I/O List로 신호를 정리합니다.',
    tags: ['LOC / REM 절환', 'RS-485 Modbus', 'I/O List'],
  },
  {
    no: '04',
    icon: ShieldCheck,
    title: '보호·노이즈·열 관리',
    desc: 'MCCB·MC·EOCR로 주회로를 보호하고, AC·DC 리액터와 입력 노이즈 필터로 고조파와 노이즈를 줄입니다. 인버터 발열량에 맞춰 냉각팬 수와 배기 경로를 정합니다.',
    tags: ['MCCB · MC · EOCR', '리액터 · 노이즈 필터', '판넬 열 설계'],
  },
];

const functions = [
  { icon: Wind, title: '댐퍼 연동 인터록', desc: '터널 환기·주차장·주방 배기 송풍기를 댐퍼 개폐와 묶어 정해진 순서로 운전합니다.' },
  { icon: Thermometer, title: '냉각수 온도 연동', desc: '냉각수 온도에 맞춰 냉각탑 팬 속도를 바꾸고, 냉동기·냉각수 펌프와 연동합니다.' },
  { icon: Clock, title: '운전 모드·스케줄', desc: '최소외기·야간 모드 전환과 시간대별 운전으로 불필요한 운전을 줄입니다.' },
  { icon: SlidersHorizontal, title: '파라미터 최적화', desc: '가감속, 주파수 상·하한, 저부하 검출을 설비에 맞춰 설정한 뒤 인계합니다.' },
  { icon: Replace, title: '단종·타사 기종 대체', desc: '기존 인버터를 진단하고 같은 브랜드 또는 맞는 기종으로 바꿉니다.' },
  { icon: Monitor, title: 'HMI 감시·조작', desc: '운전 상태, 압력, 주파수를 화면으로 보고 설정값을 바꿀 수 있습니다.' },
];

const drives = [
  { model: 'H100', type: '팬·펌프 전용', range: '400V급 0.75–500 kW', point: '내장 PID · 다중 펌프 제어 · Modbus 내장' },
  { model: 'S300', type: '고성능 AC 드라이브', range: '400V급 0.4–400 kW', point: '센서리스 벡터 제어 · STO 내장' },
  { model: 'iS7', type: '고성능 표준형', range: '공조 팬 · 범용 부하', point: '센서리스 벡터 제어' },
  { model: 'G100', type: '소형 범용', range: '400V급 0.4–22 kW', point: '작은 외형 · 기존 판넬 교체 설치' },
];

const deliverables = ['현장·부하 조사', '단선결선도', '외형·배치도', '회로도', 'I/O List', '승인도면', 'FAT 성적서', '준공 서류'];

export function FeaturesSection() {
  return (
    <section id="tech" className="py-24 bg-zinc-950 text-white scroll-mt-16">
      <span id="features" className="block scroll-mt-16" aria-hidden="true" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-14">
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-4">Technology · Engineering</p>
          <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
            기술 역량
            <br />
            <span className="text-zinc-400">멈추지 않는 제어반을 설계합니다</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed mt-6 max-w-2xl">
            모든 제어반은 SISO가 직접 그린 도면에서 시작합니다. 부하에 맞는 인버터 선정부터 바이패스·인터록 회로,
            중앙감시 연동, 판넬 열 관리까지 설계 단계에서 정하고 현장 시운전으로 확인합니다.
          </p>
        </div>

        {/* Core technologies */}
        <div className="grid md:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800">
          {coreTech.map((t) => (
            <div key={t.title} className="bg-zinc-950 p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-sm text-zinc-500">{t.no}</span>
                <t.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">{t.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{t.desc}</p>
              <ul className="flex flex-wrap gap-2 mt-6">
                {t.tags.map((tag) => (
                  <li key={tag} className="text-xs text-zinc-300 border border-zinc-700 px-2.5 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Control functions */}
        <div className="mt-16">
          <p className="font-semibold mb-5">설비별 제어 기능</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800">
            {functions.map((f) => (
              <div key={f.title} className="bg-zinc-950 p-6 flex gap-4">
                <f.icon className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">{f.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applied drives */}
        <div className="mt-16 grid lg:grid-cols-[280px_1fr] gap-8">
          <div>
            <p className="font-semibold mb-3">적용 인버터 라인업</p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              LS ELECTRIC 인버터를 중심으로 모터 정격, 운전 패턴, 설치 공간을 확인해 용량과 기종을 정합니다.
              한전 고효율 인버터 지원사업 대상 모델로 구성하고, 지원금 신청 서류 준비를 돕습니다.
            </p>
          </div>
          <div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800">
              {drives.map((d) => (
                <div key={d.model} className="bg-zinc-950 p-6">
                  <p className="text-2xl font-bold font-mono">{d.model}</p>
                  <p className="text-xs text-zinc-500 mt-1">{d.type}</p>
                  <p className="text-sm text-zinc-200 mt-4">{d.range}</p>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{d.point}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-600 mt-3">
              LS ELECTRIC, H100, S300, iS7, G100은 해당 회사의 상표이며, 사양은 제조사 카탈로그 기준입니다.
            </p>
          </div>
        </div>

        {/* Engineering documents */}
        <div className="mt-16 bg-white text-zinc-900 p-8 md:p-10 grid lg:grid-cols-[280px_1fr] gap-6 lg:items-center">
          <div>
            <FileText className="w-5 h-5 text-zinc-400 mb-3" />
            <p className="font-bold text-lg leading-snug">설계부터 공장 검사까지<br />문서로 남깁니다</p>
          </div>
          <ol className="flex flex-wrap gap-2">
            {deliverables.map((d, i) => (
              <li key={d} className="text-sm border border-zinc-300 px-3 py-1.5">
                <span className="font-mono text-zinc-400 mr-2">{String(i + 1).padStart(2, '0')}</span>
                {d}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
