export default function Home() {
  return (
    <main>
      <HeroSection />
      <FlowSection />
      <ThoughtSection />
      <CTASection />
    </main>
  );
}

/* ─── Hero ─────────────────────────────────────────────── */
function HeroSection() {
  const questions = [
    {
      q: "Q1",
      text: "その業務、今の社員が「やりたくないから」採用しようとしていませんか？",
    },
    {
      q: "Q2",
      text: "採用後、その人が担う仕事はAIやツールで代替できませんか？",
    },
    {
      q: "Q3",
      text: "採用コストをかけずに、同じ成果を出す方法を探しましたか？",
    },
  ];

  return (
    <section
      style={{ background: "var(--bg)" }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
    >
      <div className="max-w-3xl w-full">
        {/* Tag */}
        <p
          className="text-sm tracking-widest mb-8 font-light"
          style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}
        >
          その採用いるかな？代行
        </p>

        {/* Main heading */}
        <h1
          className="text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4"
          style={{ color: "var(--brown)" }}
        >
          採用の前に、<br />
          答えられますか？
        </h1>

        <p
          className="text-lg font-light mb-16"
          style={{ color: "var(--muted)" }}
        >
          — 3つの問いかけ
        </p>

        {/* Question cards */}
        <div className="flex flex-col gap-4 mb-6">
          {questions.map(({ q, text }) => (
            <div
              key={q}
              className="flex items-start gap-6 rounded-2xl p-6 border"
              style={{
                background: "#fff",
                borderColor: "#e8e0d5",
              }}
            >
              <span
                className="text-xs font-medium shrink-0 mt-1 tracking-widest"
                style={{
                  color: "var(--accent)",
                  fontFamily: "'DM Mono', monospace",
                }}
              >
                {q}
              </span>
              <p className="text-base leading-relaxed" style={{ color: "var(--brown)" }}>
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Dark card */}
        <div
          className="rounded-2xl p-8 mb-6"
          style={{ background: "var(--brown)" }}
        >
          <p className="text-xl font-medium leading-relaxed mb-1 text-white">
            答えに詰まったら、<br />
            ご相談ください。
          </p>
          <p className="text-sm font-light" style={{ color: "var(--accent-light)" }}>
            採用ではなく、別の道があるかもしれません。
          </p>
        </div>

        {/* TimeCrowd supplement */}
        <div
          className="rounded-xl px-5 py-4 text-sm leading-relaxed font-light border"
          style={{
            background: "#f3ece3",
            borderColor: "#e0d4c4",
            color: "var(--muted)",
          }}
        >
          <span
            className="font-medium text-xs tracking-widest mr-2"
            style={{ fontFamily: "'DM Mono', monospace", color: "var(--accent)" }}
          >
            NOTE
          </span>
          業務工数の可視化にはTimeCrowd AIを活用します。実際の稼働データをもとに、採用前に「本当に必要な工数か」を定量的に判断します。
        </div>
      </div>
    </section>
  );
}

/* ─── Flow ──────────────────────────────────────────────── */
function FlowSection() {
  const steps = [
    {
      num: "01",
      title: "業務工数の可視化",
      body: "TimeCrowd AIを使い、現在の業務に何時間かかっているかを正確に記録・分析します。",
    },
    {
      num: "02",
      title: "AI代替箇所の特定",
      body: "工数データをもとに、AIやツールで代替可能な作業を洗い出し、自動化の余地を明確にします。",
    },
    {
      num: "03",
      title: "採用要否の判断",
      body: "工数削減後も人が必要か否かをロジカルに整理。採用すべき理由を言語化します。",
    },
    {
      num: "04",
      title: "利益還元設計",
      body: "削減したコストをどこに再投資するかを設計。事業成長へのロードマップを描きます。",
    },
  ];

  return (
    <section
      style={{ background: "#fff" }}
      className="py-28 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <p
          className="text-xs tracking-widest mb-4 font-medium"
          style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}
        >
          HOW IT WORKS
        </p>
        <h2
          className="text-3xl md:text-4xl font-black mb-20 leading-tight"
          style={{ color: "var(--brown)" }}
        >
          支援の流れ
        </h2>

        <div className="relative flex flex-col gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className="flex gap-8 items-start">
              {/* Left: number + line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-sm font-medium"
                  style={{
                    background: "var(--bg)",
                    border: "1.5px solid var(--accent)",
                    color: "var(--accent)",
                    fontFamily: "'DM Mono', monospace",
                  }}
                >
                  {step.num}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="w-px flex-1 my-2"
                    style={{ background: "#e8e0d5", minHeight: "48px" }}
                  />
                )}
              </div>

              {/* Right: content */}
              <div className="pb-12">
                <h3
                  className="text-lg font-bold mb-2 leading-snug"
                  style={{ color: "var(--brown)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed font-light"
                  style={{ color: "var(--muted)" }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Thought ───────────────────────────────────────────── */
function ThoughtSection() {
  return (
    <section
      style={{ background: "var(--brown)" }}
      className="py-32 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <p
          className="text-xs tracking-widest mb-10"
          style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}
        >
          OUR BELIEF
        </p>
        <blockquote>
          <p
            className="text-2xl md:text-4xl font-black leading-snug text-white mb-8"
          >
            採用しなくても、<br />
            事業は成長できる。<br />
            それを証明したい。
          </p>
          <footer
            className="text-sm font-light"
            style={{ color: "var(--accent-light)", fontFamily: "'DM Mono', monospace" }}
          >
            — ひで / SDP Corporation
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

/* ─── CTA ───────────────────────────────────────────────── */
function CTASection() {
  return (
    <section
      style={{ background: "var(--bg)" }}
      className="py-32 px-6 flex flex-col items-center text-center"
    >
      <p
        className="text-xs tracking-widest mb-6"
        style={{ color: "var(--accent)", fontFamily: "'DM Mono', monospace" }}
      >
        CONTACT
      </p>
      <h2
        className="text-3xl md:text-4xl font-black mb-6 leading-snug"
        style={{ color: "var(--brown)" }}
      >
        まず、話してみませんか。
      </h2>
      <p
        className="text-base font-light mb-12 max-w-sm leading-relaxed"
        style={{ color: "var(--muted)" }}
      >
        採用するかどうかは、話してから決めても遅くありません。
        まずは現状をお聞かせください。
      </p>
      <a
        href="mailto:hideyukioe@gmail.com"
        className="inline-block rounded-full px-10 py-4 text-sm font-medium tracking-wide transition-opacity hover:opacity-80"
        style={{
          background: "var(--brown)",
          color: "#fff",
        }}
      >
        無料相談を申し込む
      </a>
      <p
        className="mt-6 text-xs font-light"
        style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace" }}
      >
        SDP Corporation
      </p>
    </section>
  );
}
