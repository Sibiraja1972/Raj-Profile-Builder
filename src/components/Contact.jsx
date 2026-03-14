export default function Contact() {
  return (
    <section id="contact" className="bg-[#F4F7FA]">
      <div className="section-container">
        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-2">Let's Connect</p>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-divider" />

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: contact info */}
          <div>
            <p className="text-gray-600 leading-relaxed mb-8 text-[1.05rem]">
              Whether you're looking for an experienced insurance transformation consultant,
              want to explore a strategic engagement, or simply want to connect — I'd love to hear from you.
            </p>

            <div className="space-y-5">
              <a href="mailto:ekrs72@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-navy-light transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Email</p>
                  <p className="text-navy font-semibold group-hover:text-accent transition-colors">ekrs72@gmail.com</p>
                </div>
              </a>

              <a href="tel:+919840961172" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-navy-light transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Mobile</p>
                  <p className="text-navy font-semibold group-hover:text-accent transition-colors">98409 61172</p>
                </div>
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">LinkedIn</p>
                  <p className="text-navy font-semibold group-hover:text-accent transition-colors">Connect on LinkedIn</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: mailto form */}
          <div className="card">
            <h3 className="font-bold text-navy text-lg mb-5">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const data = new FormData(e.target)
                const subject = encodeURIComponent(`Enquiry from ${data.get('name')}`)
                const body = encodeURIComponent(
                  `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
                )
                window.location.href = `mailto:ekrs72@gmail.com?subject=${subject}&body=${body}`
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Jane Smith"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="jane@company.com"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project or enquiry..."
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                />
              </div>
              <button type="submit" className="w-full btn-primary text-center justify-center">
                Send via Email
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
