export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="section-container">
        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">About Me</p>
        <h2 className="section-title">25 Years Transforming Insurance Globally</h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div className="space-y-5 text-gray-600 leading-relaxed text-[1.05rem]">
            <p>
              I am an <strong className="text-navy">Insurance Business Transformation Consultant</strong> with
              Tata Consultancy Services Ltd (Dec 2000 – Present), bringing over 25 years of deep domain expertise
              across the full insurance value chain. My engagements span <strong className="text-navy">North
              America, Canada, UK, Europe, India, Japan, Scandinavia, the Middle East, and Africa</strong>.
            </p>
            <p>
              I have worked with the top 4 L&amp;A carriers, top 2 health carriers, top 3 reinsurers, top 3 brokers,
              7 Indian insurers, and top 2 social insurers — across P&amp;C personal and commercial lines,
              life &amp; pension, health, reinsurance, and social insurance. My work covers the complete
              IT value chain: from <strong className="text-navy">CXO presales and strategy</strong> through
              business architecture, delivery, and programme governance.
            </p>
            <p>
              I specialise in <strong className="text-navy">large-scale reverse engineering, legacy modernisation,
              domain-driven microservices decomposition, COTS implementation</strong> (SAP, Oracle), and
              digitisation programmes. I have harvested 100K+ business rules and 1,000+ processes,
              rationalised multi-system landscapes, and delivered regulatory-driven transformations ahead of deadline.
            </p>
            <p>
              My consulting philosophy is built on contextual frameworks, current-state assessment,
              to-be state design, and executable roadmaps — always focused on measurable business outcomes.
            </p>
          </div>

          {/* Highlights panel */}
          <div className="space-y-4">
            {[
              {
                icon: '🌐',
                title: 'Global Delivery',
                desc: 'Transformation engagements across USA, UK, Europe, MEA, Japan, India, and APAC.',
              },
              {
                icon: '🏢',
                title: 'TCS — Dec 2000 to Present',
                desc: 'Over 25 years leading business transformation, consulting, and delivery for global insurers.',
              },
              {
                icon: '⚙️',
                title: 'COTS & Platform Expertise',
                desc: 'SAP S4/HANA, SAP FS-CD, Oracle EBS, ORMB, INFOR Sun Systems — across core and allied functions.',
              },
              {
                icon: '📜',
                title: 'Certified & Credentialed',
                desc: 'Google Certified Cloud Digital Leader · TCS Silver Certified Mentor · ICWA · IFRS & GAAP trained.',
              },
              {
                icon: '🔬',
                title: 'Reverse Engineering at Scale',
                desc: 'Harvested 3M+ lines of COBOL, extracted 100K+ business rules and 1,000+ processes across engagements.',
              },
              {
                icon: '🤝',
                title: 'Insurer Reach',
                desc: 'Top 4 L&A · Top 2 Health · Top 3 Reinsurers · Top 3 Brokers · 7 Indian Insurers · Top 2 Social Insurers.',
              },
            ].map(item => (
              <div key={item.title} className="flex gap-4 p-4 rounded-lg bg-[#F4F7FA] border border-gray-100">
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <p className="font-semibold text-navy mb-1">{item.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
