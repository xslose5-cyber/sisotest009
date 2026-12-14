import { ImageWithFallback } from './figma/ImageWithFallback';
import { photo } from '../siteImages';
import { Button } from './ui/button';
import { PHONE, PHONE_HREF, mailto } from '../contact';
import { PhoneCall, ArrowRight, ArrowUpRight, Gauge, Cpu } from 'lucide-react';

// 공조기 부가 제어. 사진은 src/assets/photos 의 service-humidifier / service-heater / service-ec-fan
const addOns = [
  {
    title: '가습 제어',
    titleEn: 'Humidifier Control',
    image: 'service-humidifier',
    desc: '실내·급기 습도에 맞춰 가습기를 운전합니다. 습도 센서나 DDC 신호로 가습기를 켜고 끄거나 출력을 조절하고, 송풍기가 멈추면 가습도 멈추도록 인터록을 겁니다.',
    tags: ['습도 센서·DDC 연동', '송풍기 인터록', '운전·고장 표시'],
  },
  {
    title: '히터 전력 제어',
    titleEn: 'Electric Heater Power Control',
    image: 'service-heater',
    desc: '전기 히터 출력을 온도에 맞춰 조절합니다. SCR 제어로 출력을 연속으로 조절하고, 스텝(Step) 제어로 히터를 단계별로 투입합니다. 풍량 확인과 과열 보호 인터록으로 안전하게 운전합니다.',
    tags: ['SCR 제어', '스텝(Step) 제어', '풍량·과열 인터록'],
  },
  {
    title: 'EC FAN 제어',
    titleEn: 'EC Fan Control',
    image: 'service-ec-fan',
    desc: 'EC 모터 팬은 모터 안에 속도 제어기가 들어 있습니다. 0–10V 신호나 Modbus 통신으로 여러 대의 팬을 함께 제어하고, 팬별 전원 분기와 고장 신호 감시까지 구성합니다.',
    tags: ['0–10V 속도 지령', 'RS-485 Modbus', '팬 어레이 일괄 제어'],
  },
];

// 사진 없이 글로 보여 주는 추가 제어 항목
const extraControls = [
  {
    icon: Gauge,
    title: '각종 센서 설치·제어',
    titleEn: 'Sensors',
    desc: '온도·습도·압력·차압·CO2·수위 센서를 현장에 설치하고 배선해 제어반과 연동합니다. 센서 값으로 인버터 속도, 가습·히터 출력, 경보를 제어합니다.',
    tags: ['온도·습도', '압력·차압', 'CO2·수위', '설치·배선·연동'],
  },
  {
    icon: Cpu,
    title: 'PLC 제어',
    titleEn: 'PLC Control',
    desc: 'PLC로 대수·교대 운전, 인터록, 스케줄 운전 같은 시퀀스를 프로그램합니다. HMI 화면으로 상태를 보고 설정을 바꾸며, Modbus 통신으로 중앙감시(BAS)와 연동합니다.',
    tags: ['PLC 프로그램', 'HMI 연동', 'Modbus · BAS 연동'],
  },
];

export function ServicesSection() {
  const services = [
    {
      title: "펌프 제어반",
      titleEn: "Pump Inverter Panel",
      spec: "부스터 펌프 / 상하수도 / 가압장 / 순환 펌프 / 소방 펌프",
      image: "service-pump",
      items: [
        { name: "부스터 펌프 제어", desc: "급수 부스터 펌프 세트를 토출 압력에 맞춰 인버터로 정압 운전하고, 사용량에 따라 운전 대수를 자동 조절" },
        { name: "PID 정압 제어", desc: "급수 배관 압력을 일정하게 유지하여 배관 보호 및 에너지 절약" },
        { name: "대수·교대 운전", desc: "복수 펌프 순차 운전으로 펌프 수명 연장 및 과부하 방지" },
        { name: "수위 연동 자동 제어", desc: "저수조·고가수조 수위에 따른 자동 기동·정지 시스템" }
      ]
    },
    {
      title: "공조기 제어반",
      titleEn: "AHU Inverter Panel",
      spec: "클린룸 / 병원 / 데이터센터 / 상업용 공조기",
      image: "service-ahu",
      items: [
        { name: "송풍기 인버터 제어", desc: "실내 온·습도·CO2 농도에 따른 급기·배기 모터 회전수 자동 조절" },
        { name: "공조 온도 정밀 제어", desc: "냉·온수 코일 밸브 및 댐퍼 연동 비례 제어 알고리즘 적용" },
        { name: "에너지 절약 운전", desc: "외기 냉방(Free Cooling) 연동 및 최소 외기량 자동 제어" }
      ]
    },
    {
      title: "냉각탑 제어반",
      titleEn: "Cooling Tower Panel",
      spec: "밀폐형 / 개방형 / 산업 공정 냉각탑",
      image: "service-cooling-tower",
      items: [
        { name: "냉각수 온도 제어", desc: "설정 온도에 따른 냉각팬 인버터 속도 자동 제어로 에너지 절감" },
        { name: "겨울철 동파 방지", desc: "수온 저하 시 히터 가동 및 바이패스 밸브 연동 자동 제어" },
        { name: "살수 펌프 연동 제어", desc: "냉각탑 팬 동작에 연동된 살수 펌프 순차 기동·정지" }
      ]
    },
    {
      title: "팬·송풍기 제어반",
      titleEn: "Fan / Blower Panel",
      spec: "축류형 송풍기 / 터널 환기 / 배기팬 / 환기팬 / 산업용 블로워",
      image: "service-fan",
      items: [
        { name: "축류형 송풍기 제어", desc: "터널·지하 환기용 대형 축류 송풍기를 인버터로 부드럽게 기동·가속하고, 소음기·댐퍼와 연동해 운전" },
        { name: "풍량·정압 정밀 제어", desc: "덕트 내 압력 및 요구 풍량에 맞춘 블로워 모터 정밀 회전수 제어" },
        { name: "댐퍼 연동 인터록", desc: "송풍기 기동·정지와 댐퍼 개폐를 연동해 설비를 안전하게 운전" },
        { name: "화재 연동 비상 제어", desc: "화재 신호 수신 시 비상 정지 또는 제연 모드 즉각 전환" }
      ]
    },
    {
      title: "MCC·순환펌프 자동화 시스템",
      titleEn: "MCC / Circulation Pump Automation",
      spec: "기계실 MCC / 냉·온수 순환펌프 자동 운전 / DDC·PLC·중앙감시 연동",
      image: "service-mcc",
      wide: true,
      items: [
        { name: "모터별 기동 유닛", desc: "차단기·접촉기·EOCR로 구성한 직입·Y-Δ 기동 유닛을 한 판넬에 모아 관리" },
        { name: "순환펌프 자동 운전", desc: "냉·온수 순환펌프를 차압·온도 신호에 맞춰 자동 기동·정지하고, 대수 제어와 교대 운전으로 관리" },
        { name: "표시·계측", desc: "운전·정지·고장 표시등, 전류계, MANU/AUTO 절환으로 현장 상태를 바로 확인" },
        { name: "자동제어 연동", desc: "I/O 목록 작성부터 릴레이·PLC 판넬 제작, DDC·중앙감시 신호 연동까지 수행" }
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-50 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-16">
          <p className="text-zinc-400 text-xs tracking-widest uppercase mb-4">Products</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              설비별<br />인버터 제어반
            </h2>
            <p className="text-zinc-500 max-w-sm leading-relaxed text-sm">
              펌프·공조기·냉각탑·송풍기 등 모터로 구동되는 설비의 특성에 맞춰 제어반을 설계·제작합니다.
              호텔·오피스 타워·쇼핑몰·연구시설·교통시설 기계실 등에 적용됩니다.
            </p>
          </div>
          <div className="w-12 h-px bg-zinc-300 mt-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-zinc-200">
          {services.map((service, index) => (
            <div key={index} className={`bg-white group overflow-hidden ${service.wide ? 'md:col-span-2' : ''}`}>
              {/* 사진이 덜 잘리도록 4:3 비율로 보여 줍니다. 두 칸짜리(MCC) 카드는 PC에서 2:1 */}
              <div className={`relative overflow-hidden aspect-[4/3] ${service.wide ? 'md:aspect-[2/1]' : ''}`}>
                <ImageWithFallback
                  {...photo(service.image)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-zinc-900/40 group-hover:bg-zinc-900/20 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4">
                  <ArrowUpRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                </div>
                <div className="absolute bottom-4 left-5">
                  <p className="text-white/50 text-xs tracking-widest uppercase mb-1">{service.titleEn}</p>
                  <h3 className="text-white text-2xl font-bold">{service.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-zinc-400 text-sm mb-5 border-b border-zinc-100 pb-4">{service.spec}</p>
                <div className="space-y-4">
                  {service.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex gap-4">
                      <span className="text-zinc-300 text-xs font-mono mt-0.5 shrink-0">0{itemIndex + 1}</span>
                      <div>
                        <h4 className="font-semibold text-zinc-800 text-base mb-0.5">{item.name}</h4>
                        <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a
                  href={mailto(`${service.title} 견적 요청`)}
                  className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-semibold text-zinc-800 hover:text-zinc-500 transition-colors"
                >
                  이 제어반 견적 받기
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 공조기 부가 제어: 가습 · 히터 전력 · EC FAN */}
        <div className="mt-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <p className="text-zinc-400 text-xs tracking-widest uppercase mb-2">HVAC Add-on Control</p>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-snug">가습 · 히터 · EC FAN부터<br />센서 · PLC 제어까지</h3>
            </div>
            <p className="text-zinc-500 text-sm max-w-md leading-relaxed">
              공조기에 들어가는 가습기, 전기 히터, EC 팬과 각종 센서까지 하나의 제어반으로 묶어 설계·제작하고, PLC로 제어합니다.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
            {addOns.map((addOn) => (
              <div key={addOn.title} className="bg-white flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback {...photo(addOn.image)} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-zinc-400 text-xs tracking-widest uppercase mb-1">{addOn.titleEn}</p>
                  <h4 className="text-xl font-bold text-zinc-900 mb-3">{addOn.title}</h4>
                  <p className="text-sm text-zinc-500 leading-relaxed">{addOn.desc}</p>
                  <ul className="flex flex-wrap gap-2 mt-5">
                    {addOn.tags.map((tag) => (
                      <li key={tag} className="text-xs text-zinc-600 bg-zinc-100 px-2.5 py-1">{tag}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <a
                      href={mailto(`${addOn.title} 견적 요청`)}
                      className="pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-semibold text-zinc-800 hover:text-zinc-500 transition-colors"
                    >
                      이 제어 견적 받기
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-px bg-zinc-200 border border-t-0 border-zinc-200">
            {extraControls.map((item) => (
              <div key={item.title} className="bg-white p-6 md:p-7 flex gap-5">
                <item.icon className="w-6 h-6 text-zinc-500 shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-zinc-400 text-xs tracking-widest uppercase mb-1">{item.titleEn}</p>
                  <h4 className="text-xl font-bold text-zinc-900 mb-3">{item.title}</h4>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                  <ul className="flex flex-wrap gap-2 mt-5">
                    {item.tags.map((tag) => (
                      <li key={tag} className="text-xs text-zinc-600 bg-zinc-100 px-2.5 py-1">{tag}</li>
                    ))}
                  </ul>
                  <a
                    href={mailto(`${item.title} 견적 요청`)}
                    className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-semibold text-zinc-800 hover:text-zinc-500 transition-colors"
                  >
                    이 제어 견적 받기
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            size="lg"
            className="bg-zinc-900 hover:bg-zinc-700 text-white rounded-none h-12 px-8 text-sm tracking-wide"
            asChild
          >
            <a href={mailto('인버터 제어반 견적 요청')}>
              도면 보내고 견적 받기
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-zinc-300 text-zinc-700 hover:bg-zinc-50 rounded-none h-12 px-8 text-sm"
            asChild
          >
            <a href={PHONE_HREF}>
              <PhoneCall className="mr-2 w-4 h-4" />
              전화 상담 {PHONE}
            </a>
          </Button>
        </div>
        <p className="text-center mt-4 text-sm text-zinc-400">
          도면·사양서를 첨부하시면 24시간 안에 견적서를 보내 드립니다.
        </p>
      </div>
    </section>
  );
}