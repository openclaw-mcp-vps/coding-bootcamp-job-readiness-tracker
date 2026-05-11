export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Education Tech
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Know Which Students Are{" "}
          <span className="text-[#58a6ff]">Job Ready</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Assess student projects, track skill progression, and generate job readiness reports — all in one dashboard built for bootcamp instructors and career services teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Get Started — $11/mo
        </a>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl mb-3">&#128202;</div>
            <h3 className="text-white font-semibold mb-2">Skill Progression Tracking</h3>
            <p className="text-[#8b949e] text-sm">Monitor each student's growth across languages, frameworks, and soft skills over time.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl mb-3">&#128279;</div>
            <h3 className="text-white font-semibold mb-2">GitHub Integration</h3>
            <p className="text-[#8b949e] text-sm">Automatically analyze student repositories for code quality, commit history, and project complexity.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl mb-3">&#128203;</div>
            <h3 className="text-white font-semibold mb-2">Readiness Reports</h3>
            <p className="text-[#8b949e] text-sm">Generate shareable PDF reports with employment readiness scores and personalized recommendations.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$11</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            <li className="flex items-center gap-3 text-[#c9d1d9]"><span className="text-[#58a6ff]">&#10003;</span> Unlimited students</li>
            <li className="flex items-center gap-3 text-[#c9d1d9]"><span className="text-[#58a6ff]">&#10003;</span> GitHub repo analysis</li>
            <li className="flex items-center gap-3 text-[#c9d1d9]"><span className="text-[#58a6ff]">&#10003;</span> PDF readiness reports</li>
            <li className="flex items-center gap-3 text-[#c9d1d9]"><span className="text-[#58a6ff]">&#10003;</span> Analytics dashboard</li>
            <li className="flex items-center gap-3 text-[#c9d1d9]"><span className="text-[#58a6ff]">&#10003;</span> Email support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg py-3 rounded-lg transition-colors duration-200"
          >
            Start Tracking Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">How does GitHub integration work?</h3>
            <p className="text-[#8b949e] text-sm">Students connect their GitHub accounts and you can analyze any public or authorized private repository for code quality, activity, and project scope — no manual uploads needed.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Can I customize the readiness criteria?</h3>
            <p className="text-[#8b949e] text-sm">Yes. You can define custom skill rubrics, weight different competencies, and tailor the scoring model to match your bootcamp's curriculum and employer partnerships.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">Is there a free trial?</h3>
            <p className="text-[#8b949e] text-sm">We offer a 7-day money-back guarantee. If the tracker doesn't help your team within the first week, we'll refund you — no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Job Readiness Tracker. All rights reserved.
      </footer>
    </main>
  );
}
