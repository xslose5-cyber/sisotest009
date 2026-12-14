import { faqs } from '../faq';
import { mailto } from '../contact';
import { ArrowRight } from 'lucide-react';

// 자주 묻는 질문. 질문과 답은 src/faq.ts 에서 고칩니다.
// 답을 펼쳐 둔 형태라 사람도, 검색엔진·AI도 바로 읽을 수 있습니다.
export function FaqSection() {
  return (
    <section id="faq" className="py-24 bg-white border-t border-zinc-100 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="mb-12">
          <p className="text-zinc-400 text-xs tracking-widest uppercase mb-4">FAQ</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">자주 묻는 질문</h2>
            <p className="text-zinc-500 max-w-md leading-relaxed text-sm">
              견적 전에 많이 물어보시는 내용을 정리했습니다. 더 궁금한 점은 전화나 이메일로 물어봐 주세요.
            </p>
          </div>
          <div className="w-12 h-px bg-zinc-300 mt-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200">
          {faqs.map((faq, i) => (
            <article key={faq.q} className="bg-white p-6 md:p-8">
              <h3 className="flex gap-3 font-bold text-zinc-900 text-lg leading-snug">
                <span className="text-zinc-300 font-semibold text-sm mt-1 shrink-0 tabular-nums">
                  Q{String(i + 1).padStart(2, '0')}
                </span>
                {faq.q}
              </h3>
              <p className="mt-3 pl-9 text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>

        <a
          href={mailto('인버터 제어반 문의')}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-800 hover:text-zinc-500 transition-colors"
        >
          다른 질문 이메일로 보내기
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
