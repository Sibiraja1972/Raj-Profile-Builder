const skillGroups = [
  {
    icon: '🛡️',
    title: 'Insurance Core Value Chain',
    color: 'border-t-4 border-navy',
    items: [
      'Product Development',
      'Marketing & Sales',
      'Illustration & Quotation',
      'Policy Administration',
      'Distribution & Compensation',
      'Billing & Collection',
      'Claims Management',
      'Reinsurance',
    ],
  },
  {
    icon: '🔗',
    title: 'Allied & Corporate Functions',
    color: 'border-t-4 border-accent',
    items: [
      'Cash Management & Treasury',
      'BI & Reporting',
      'Customer Service',
      'Finance & Accounts (F&A)',
      'Financial Planning & Analysis (FP&A)',
      'Compliance & Risk Management',
      'HRMS & Payroll',
      'Actuarial Services',
    ],
  },
  {
    icon: '💡',
    title: 'IT Value Chain & Consulting',
    color: 'border-t-4 border-navy',
    items: [
      'CXO Engagements & POV Creation',
      'Business Architecture & TOM',
      'Assessments, Roadmap & Strategy',
      'M&A Approach & Strategy',
      'Requirements Management',
      'Process Consulting & Benchmarking',
      'Reverse Engineering',
      'Program Governance & Review',
    ],
  },
  {
    icon: '⚙️',
    title: 'Tools, COTS & Methods',
    color: 'border-t-4 border-accent',
    items: [
      'SAP S4/HANA FICO · Oracle EBS · INFOR Sun Systems',
      'SAP FS-CD · Oracle ORMB',
      'RDNG · Confluence · Rally',
      'MS Visio · ARIS · UniqueSoft® · MasterCraft®',
      'BPMN2 · SBVR · DMN',
      'Waterfall · Agile · Hybrid',
      'ALM (Delivery Quality Assurance)',
      'Business Rules Management',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="bg-[#F4F7FA]">
      <div className="section-container">
        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Domain Expertise</p>
        <h2 className="section-title">Areas of Expertise</h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map(skill => (
            <div key={skill.title} className={`card ${skill.color}`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{skill.icon}</span>
                <h3 className="text-xl font-bold text-navy">{skill.title}</h3>
              </div>
              <ul className="space-y-2">
                {skill.items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                    <span className="text-accent font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Geo coverage */}
        <div className="mt-10 p-6 bg-navy rounded-lg text-white">
          <p className="font-semibold text-blue-200 text-sm uppercase tracking-widest mb-3">Global Engagement Coverage</p>
          <div className="flex flex-wrap gap-3">
            {['USA', 'Canada', 'UK', 'Europe', 'Scandinavia / Finland', 'Middle East', 'India', 'Japan', 'APAC', 'Africa'].map(geo => (
              <span key={geo} className="bg-white/10 border border-white/20 text-sm px-3 py-1 rounded-full">
                {geo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
