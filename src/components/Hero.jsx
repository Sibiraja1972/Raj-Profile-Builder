export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-navy flex items-center pt-16"
    >
      <div className="max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">
            Insurance Business Transformation Consultant
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Rajasekhar K<br />
            <span className="text-blue-200">Easwaradas</span>
          </h1>

          {/* Tagline */}
          <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-2xl">
            25+ years of global experience driving insurance business transformation
            across North America, Europe, Middle East, Asia-Pacific, and Africa —
            from strategy to execution, end-to-end.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-10 mb-12">
            {[
              { value: '25+', label: 'Years at TCS' },
              { value: '6', label: 'Continents' },
              { value: '100K+', label: 'Business Rules Harvested' },
              { value: '14M+', label: 'Members Served' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
            <a href="#experience" className="bg-white text-navy font-semibold px-6 py-3 rounded hover:bg-gray-100 transition-colors duration-200">
              View Experience
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  )
}
