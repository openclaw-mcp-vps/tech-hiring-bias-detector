export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR &amp; Hiring Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Scan Job Descriptions for{" "}
          <span className="text-[#58a6ff]">Unconscious Bias</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste any job posting and get an instant bias report — gendered language, cultural exclusions, and terms that shrink your applicant pool.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $8/mo
        </a>
        <p className="text-xs text-[#484f58] mt-3">Cancel anytime. No contracts.</p>

        {/* Demo preview */}
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#484f58] uppercase tracking-widest mb-3">Example Analysis</p>
          <p className="text-sm text-[#8b949e] mb-4 italic">&ldquo;We need a rockstar ninja developer who can crush it in a fast-paced bro culture...&rdquo;</p>
          <div className="space-y-2">
            {[
              { term: "rockstar", type: "Gendered", fix: "Use \"skilled\" or \"experienced\"" },
              { term: "ninja", type: "Exclusionary", fix: "Use \"expert\" or \"specialist\"" },
              { term: "crush it", type: "Aggressive", fix: "Use \"excel\" or \"deliver results\"" },
              { term: "bro culture", type: "Cultural Bias", fix: "Describe actual team values" },
            ].map((item) => (
              <div key={item.term} className="flex items-start gap-3 bg-[#0d1117] rounded-lg px-4 py-2">
                <span className="text-red-400 font-mono text-sm mt-0.5">{item.term}</span>
                <span className="text-xs bg-red-900/40 text-red-300 px-2 py-0.5 rounded mt-0.5">{item.type}</span>
                <span className="text-xs text-[#8b949e] mt-0.5">{item.fix}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-xs text-[#484f58]">Bias Score:</span>
            <div className="flex-1 bg-[#21262d] rounded-full h-2">
              <div className="bg-red-500 h-2 rounded-full" style={{ width: "78%" }}></div>
            </div>
            <span className="text-red-400 text-xs font-bold">78 / 100</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$8<span className="text-xl text-[#8b949e] font-normal">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to hire inclusively</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited job description scans",
              "Gendered language detection",
              "Cultural bias flagging",
              "Actionable replacement suggestions",
              "Bias score with breakdown",
              "Export reports as PDF",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">&#10003;</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the bias detection work?",
              a: "We use curated word lists and scoring algorithms trained on research about gendered, exclusionary, and culturally biased language in job postings. Each flagged term includes a severity score and a suggested replacement."
            },
            {
              q: "Who is this for?",
              a: "HR managers, recruiters, and startup founders who want to attract a more diverse pool of technical candidates without spending hours manually reviewing every job description."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Your subscription is managed through Lemon Squeezy and you can cancel at any time from your billing portal. No questions asked."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Tech Hiring Bias Detector. All rights reserved.
      </footer>
    </main>
  );
}
