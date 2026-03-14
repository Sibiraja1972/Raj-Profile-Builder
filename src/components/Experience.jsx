const entries = [
  {
    type: 'role',
    period: 'Dec 2000 – Present',
    title: 'Insurance Business Transformation Consultant',
    org: 'Tata Consultancy Services Ltd',
    description:
      'Led business transformation engagements across North America, Canada, UK, Europe, India, Japan, Scandinavia, Middle East, and Africa. Handled large reverse engineering programmes (100K+ business rules, 1,000+ processes), system rationalisation and migrations, digitisation initiatives, COTS/bespoke application implementation, Domain Driven Microservices decomposition, and ERP consulting for Indian insurers. Delivered accelerated book closure and on-time IFRS reporting. Collaborated on Digital & Robotic rollouts for maximum automation.',
    tags: ['TCS', 'Global Delivery', 'Strategy', 'Digital Transformation'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'Middle East Social Insurer',
    org: 'Social Insurance Platform — 500K Establishments · 14M Members',
    description:
      'Transitioned the operating model from Defined Benefit to Defined Contribution. Built an end-to-end integrated Social Insurance platform for enrollment, collection, and benefits, catering to more than 500,000 establishments and 14 million members.',
    tags: ['Social Insurance', 'Platform Build', 'MEA', 'Operating Model'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'North American Commercial Insurer',
    org: 'Reverse Engineering — 3M+ Lines of COBOL',
    description:
      'Reverse-engineered more than 3 million lines of COBOL code to harvest 1,000+ business rules and over 50 processes for administering end-to-end claims operations across SME, Large Corporate, and Workers\' Compensation lines of business.',
    tags: ['Claims', 'Reverse Engineering', 'USA', 'Workers\' Comp'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'UK Insurer',
    org: 'PAS Rationalisation — 9 Systems → 1 Integrated Platform',
    description:
      'Reduced operational complexity through system convergence and a lean target state, rationalising nine different Policy Administration Systems into a single integrated platform.',
    tags: ['UK', 'PAS Consolidation', 'Legacy Modernisation'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'American Regulator',
    org: 'Microservices Modernisation — Workers\' Compensation',
    description:
      'Modernised the monolithic administration platform for a large Workers\' Compensation regulator into a domain-driven micro services architecture.',
    tags: ['USA', 'Microservices', 'Modernisation', 'Regulatory'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'American Life Insurer',
    org: 'Accelerated Book Closure — Oracle EBS',
    description:
      'Achieved accelerated book closure leveraging the Oracle EBS ERP suite, improving financial reporting timelines and IFRS compliance.',
    tags: ['USA', 'ERP', 'Oracle EBS', 'IFRS'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'Nordic / Finnish Insurer',
    org: 'Broker Portal Digitisation — P&C',
    description:
      'Led the envisioning phase for the digitisation of a complex broker portal for a large P&C insurer in Finland, streamlining distribution and reducing time-to-quote.',
    tags: ['Scandinavia', 'P&C', 'Digitisation', 'Broker Portal'],
  },
  {
    type: 'project',
    period: 'Key Project',
    title: 'Japanese Insurer',
    org: 'Go-to-Market Acceleration',
    description:
      'Shortened go-to-market cycles by streamlining rating modules, underwriting processes, workflows, and forms — improving speed and consistency across product lines.',
    tags: ['Japan', 'Underwriting', 'Process Redesign'],
  },
  {
    type: 'role',
    period: 'Sep 1998 – Nov 2000',
    title: 'Finance Executive',
    org: 'Siemens India Ltd',
    description:
      'Managed receivables for the entire southern region of India. Special nominee for legacy data migration programme.',
    tags: ['Finance', 'Receivables', 'Data Migration'],
  },
]

const tagColor = (tag) => {
  const blueKeys = ['TCS', 'Global Delivery', 'Strategy', 'Digital Transformation', 'Finance']
  return blueKeys.some(k => tag.includes(k))
    ? 'bg-navy/10 text-navy'
    : 'bg-accent/10 text-accent'
}

export default function Experience() {
  const roles = entries.filter(e => e.type === 'role')
  const projects = entries.filter(e => e.type === 'project')

  return (
    <section id="experience" className="bg-white">
      <div className="section-container">
        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Track Record</p>
        <h2 className="section-title">Experience & Key Projects</h2>
        <div className="section-divider" />

        {/* Career Roles */}
        <h3 className="text-lg font-bold text-navy mb-6">Career</h3>
        <div className="relative mb-16">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
          <div className="space-y-10">
            {roles.map((entry, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row gap-6 md:gap-10 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-navy top-1.5 z-10" />
                <div className="hidden md:block md:w-1/2" />
                <div className="ml-12 md:ml-0 md:w-1/2">
                  <div className="card border-l-4 border-navy">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="font-bold text-navy text-lg leading-tight">{entry.title}</h4>
                      <span className="text-xs text-gray-400 font-medium whitespace-nowrap mt-1">{entry.period}</span>
                    </div>
                    <p className="text-accent text-sm font-semibold mb-3">{entry.org}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{entry.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map(tag => (
                        <span key={tag} className={`text-xs font-medium px-2 py-1 rounded-full ${tagColor(tag)}`}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Projects */}
        <h3 className="text-lg font-bold text-navy mb-6">Key Transformation Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((entry, i) => (
            <div key={i} className="card border-l-4 border-accent">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h4 className="font-bold text-navy text-base leading-tight">{entry.title}</h4>
              </div>
              <p className="text-accent text-sm font-semibold mb-3">{entry.org}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{entry.description}</p>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-2 py-1 rounded-full bg-accent/10 text-accent">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certs */}
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          <div className="card border-t-4 border-navy">
            <h3 className="font-bold text-navy text-lg mb-4">Education</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-0.5">🎓</span>
                <span><strong>Bachelor of Physics</strong> — Madurai Kamaraj University, Madurai</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-0.5">🎓</span>
                <span><strong>Certified Cost Accountant (ICWA)</strong> — Institute of Cost Accountants of India, Kolkata</span>
              </li>
            </ul>
          </div>
          <div className="card border-t-4 border-accent">
            <h3 className="font-bold text-navy text-lg mb-4">Certifications & Training</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                <span><strong>Google Certified Cloud Digital Leader</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                <span><strong>TCS Silver Certified Mentor</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                <span>Training: International Financial Reporting Standards (IFRS)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                <span>Training: Generally Accepted Accounting Principles (GAAP)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
