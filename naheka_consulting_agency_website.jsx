export default function NahekaWebsite() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 sticky top-0 bg-gray-950/90 backdrop-blur z-50">
        <h1 className="text-2xl font-bold tracking-wide text-purple-400">NAHEKA</h1>
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#home" className="hover:text-purple-400 transition">Home</a>
          <a href="#services" className="hover:text-purple-400 transition">Services</a>
          <a href="#about" className="hover:text-purple-400 transition">About</a>
          <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="px-8 md:px-20 py-24 grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <p className="uppercase tracking-[0.3em] text-purple-400 mb-4 text-sm">
            Consulting Agency
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Helping Freelancers & Celebrities Grow Their Brand.
          </h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Naheka helps freelancers, creators, influencers, and celebrities
            build strong personal brands, attract opportunities, and grow
            online presence through strategy, marketing, and digital consulting.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-purple-500 hover:bg-purple-600 transition px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-purple-500/20">
              Get Started
            </button>

            <button className="border border-gray-700 hover:border-purple-400 transition px-6 py-3 rounded-2xl font-semibold text-gray-300 hover:text-white">
              Learn More
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/30 to-gray-800 rounded-3xl p-8 border border-gray-800 shadow-2xl">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <h3 className="text-2xl font-bold mb-6">Why Choose Naheka?</h3>

            <div className="space-y-5 text-gray-300">
              <div>
                <h4 className="font-semibold text-purple-400 mb-1">
                  Brand Strategy
                </h4>
                <p>
                  Build a powerful online identity that attracts premium clients.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-purple-400 mb-1">
                  Growth Consulting
                </h4>
                <p>
                  Personalized strategies for creators and celebrity brands.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-purple-400 mb-1">
                  Digital Presence
                </h4>
                <p>
                  Improve visibility across websites and social media platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-8 md:px-20 py-20 bg-gray-900/50">
        <div className="text-center mb-14">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-3">
            Services
          </p>
          <h2 className="text-4xl font-bold">What We Offer</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Personal Branding',
              desc: 'Create a memorable image and online presence that stands out.',
            },
            {
              title: 'Social Media Consulting',
              desc: 'Strategies to grow engagement, followers, and visibility online.',
            },
            {
              title: 'Freelancer Growth',
              desc: 'Consulting systems to attract better clients and increase revenue.',
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-purple-500 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                <div className="w-6 h-6 rounded-full bg-purple-400" />
              </div>

              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
              About Us
            </p>
            <h2 className="text-4xl font-bold mb-6">
              Building modern brands for modern creators.
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Naheka is a consulting agency focused on helping freelancers,
              influencers, and celebrities strengthen their digital presence and
              scale their opportunities. We combine branding, strategy, and
              growth consulting to help our clients dominate their niche.
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-gray-700 rounded-3xl p-[1px]">
            <div className="bg-gray-950 rounded-3xl p-10 h-full">
              <div className="grid grid-cols-2 gap-8 text-center">
                <div>
                  <h3 className="text-5xl font-bold text-purple-400">100+</h3>
                  <p className="text-gray-400 mt-2">Clients Helped</p>
                </div>

                <div>
                  <h3 className="text-5xl font-bold text-purple-400">24/7</h3>
                  <p className="text-gray-400 mt-2">Support</p>
                </div>

                <div>
                  <h3 className="text-5xl font-bold text-purple-400">10X</h3>
                  <p className="text-gray-400 mt-2">Growth Strategies</p>
                </div>

                <div>
                  <h3 className="text-5xl font-bold text-purple-400">Global</h3>
                  <p className="text-gray-400 mt-2">Remote Consulting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-20 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-gray-700 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to grow your brand?
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Partner with Naheka and build a stronger online presence that
            attracts opportunities and premium clients.
          </p>

          <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
            Book a Consultation
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-20 bg-gray-900/50">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Contact
          </p>
          <h2 className="text-4xl font-bold mb-6">Let’s Work Together</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Reach out to Naheka for consulting, collaborations, or business inquiries.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
            />
          </div>

          <textarea
            placeholder="Tell us about your project"
            rows="6"
            className="w-full mt-6 bg-gray-950 border border-gray-800 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
          />

          <button className="mt-8 bg-purple-500 hover:bg-purple-600 transition px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-purple-500/20">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-8 md:px-20 text-center text-gray-500">
        <p>© 2026 Naheka Consulting Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
