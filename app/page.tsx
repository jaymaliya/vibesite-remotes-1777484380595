export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit text-xs font-medium tracking-widest uppercase text-gray-400 border border-gray-200 rounded-full px-3 py-1">
              AC Remote Controls
            </span>
            <h1 className="text-5xl md:text-6xl font-light leading-tight text-gray-900">
              Control your<br />
              <span className="font-semibold">comfort.</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-md">
              The Remotes AC controller is engineered for reliability and simplicity — compatible with all major air conditioning brands, built to last.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-4">
              <a
                href="/checkout"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto"
              >
                Order Now — ₹1,499
              </a>
              <a
                href="/#features"
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors underline underline-offset-4"
              >
                Learn more
              </a>
            </div>
            <div className="flex items-center gap-6 mt-2 pt-4 border-t border-gray-100">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-gray-400">Compatibility</span>
                <span className="text-sm font-medium text-gray-800">All Major Brands</span>
              </div>
              <div className="w-px h-8 bg-gray-100"></div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-gray-400">Warranty</span>
                <span className="text-sm font-medium text-gray-800">12 Months</span>
              </div>
              <div className="w-px h-8 bg-gray-100"></div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-gray-400">Shipping</span>
                <span className="text-sm font-medium text-gray-800">Free</span>
              </div>
            </div>
          </div>

          {/* Product Image */}
          <div id="product" className="flex items-center justify-center">
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gray-50 rounded-3xl"></div>
              <div className="relative flex items-center justify-center p-16">
                <img
                  src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=600&fit=crop&crop=center"
                  alt="Remotes AC Remote Control"
                  className="w-48 h-auto object-contain drop-shadow-2xl relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-50 border-y border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '10,000+', label: 'Units Sold' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '50+', label: 'Compatible Brands' },
              { value: '24/7', label: 'Customer Support' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-2xl font-semibold text-gray-900">{stat.value}</span>
                <span className="text-sm text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900">
            Built for <span className="font-semibold">every environment</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-base">
            Whether at home or in the office, Remotes delivers a consistent, dependable experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '⚡',
              title: 'Instant Response',
              description: 'Low-latency IR transmission ensures your AC responds immediately — no delays, no repeats needed.',
            },
            {
              icon: '🔗',
              title: 'Universal Compatibility',
              description: 'Works seamlessly with 50+ major AC brands including Samsung, LG, Daikin, Voltas, and more.',
            },
            {
              icon: '🔋',
              title: 'Long Battery Life',
              description: 'Engineered for efficiency, a single pair of AAA batteries powers the remote for up to 18 months.',
            },
            {
              icon: '🎯',
              title: 'Precision Controls',
              description: 'Mode, temperature, fan speed, swing, timer — every function at your fingertips with tactile buttons.',
            },
            {
              icon: '🛡️',
              title: '12-Month Warranty',
              description: 'Every unit comes with a full 12-month manufacturer warranty. We stand behind our products.',
            },
            {
              icon: '📦',
              title: 'Free Shipping',
              description: 'Free, trackable delivery across India. Arrives in premium protective packaging within 3–5 days.',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-4 p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
            >
              <span className="text-2xl">{feature.icon}</span>
              <h3 className="text-base font-semibold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specs Section */}
      <section id="specs" className="bg-gray-50 border-y border-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900">
              Technical <span className="font-semibold">Specifications</span>
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {[
              { spec: 'Transmission Type', value: 'Infrared (IR)' },
              { spec: 'Frequency', value: '38 kHz' },
              { spec: 'Range', value: 'Up to 10 metres' },
              { spec: 'Battery', value: 'AAA × 2 (included)' },
              { spec: 'Battery Life', value: 'Up to 18 months' },
              { spec: 'Dimensions', value: '155 × 45 × 20 mm' },
              { spec: 'Weight', value: '98g (with batteries)' },
              { spec: 'Compatible Brands', value: 'Samsung, LG, Daikin, Voltas, Hitachi, Blue Star, Carrier, & more' },
              { spec: 'Warranty', value: '12 months' },
            ].map((row, i) => (
              <div
                key={row.spec}
                className={`flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 gap-2 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'
                }`}
              >
                <span className="text-sm font-medium text-gray-600">{row.spec}</span>
                <span className="text-sm text-gray-900 sm:text-right">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
          <h2 className="text-4xl font-light text-gray-900">
            Ready to upgrade your<br />
            <span className="font-semibold">AC experience?</span>
          </h2>
          <p className="text-gray-500 text-base">
            Order your Remotes AC controller today. Free shipping, 12-month warranty, and hassle-free returns.
          </p>
          <a
            href="/checkout"
            className="inline-flex items-center justify-center px-10 py-4 bg-gray-900 text-white text-base font-medium rounded-md hover:bg-gray-700 transition-colors"
          >
            Order Now — ₹1,499
          </a>
          <p className="text-xs text-gray-400">Secure payment via Razorpay · Free delivery across India</p>
        </div>
      </section>
    </div>
  );
}
