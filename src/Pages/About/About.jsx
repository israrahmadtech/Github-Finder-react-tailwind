import logo from '../../assets/logo.png'

export default function About() {
  return (
    <section id="about" className="py-5">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">About This App</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              GitHub Finder is a lightweight, frontend-only React app that helps you search GitHub users,
              view their profile details and repositories. It focuses on fast search, clean UX and
              responsive design so you can quickly peek at any developer's public profile.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-sm text-gray-300">Built with</p>
                <p className="mt-1 text-white font-medium">React + Vite</p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-sm text-gray-300">Data source</p>
                <p className="mt-1 text-white font-medium">GitHub REST API</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Search', 'Profile', 'Repos', 'Lightweight'].map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 rounded-full bg-white/6 border border-white/8 text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Card with avatar & stats */}
          <div className="p-6 rounded-2xl bg-white/3 border border-white/6">
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-[#fff] from-sky-500 to-indigo-600 flex items-center justify-center overflow-hidden">
                <img src={logo} />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">GitHub Finder</h3>
                <p className="text-sm text-gray-300">Search profiles • View repos</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-semibold text-white">1.2k</p>
                <p className="text-xs text-gray-300">Searches</p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-white">350</p>
                <p className="text-xs text-gray-300">Profiles</p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-white">4.8</p>
                <p className="text-xs text-gray-300">Rating</p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm text-gray-300 mb-2">Tech used</h4>
              <div className="flex flex-wrap gap-2">
                {['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Tailwind'].map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded bg-white/6 text-gray-200">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Small footer note */}
        <p className="mt-10 text-xs text-gray-400 text-center">Developer: Israr Ahmad Tech — small, fast and focused for searching GitHub users.</p>
      </div>
    </section>
  )
}