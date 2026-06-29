import { Sparkles, Users, Award, Shield, Globe } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Distinction',
      desc: 'We strive for exceptional quality in every listing and transaction, refusing mediocrity.',
    },
    {
      icon: Shield,
      title: 'Absolute Privacy',
      desc: 'Protecting our high-net-worth clients\' confidentiality with rigorous security parameters.',
    },
    {
      icon: Globe,
      title: 'Global Vision',
      desc: 'Connecting boundaries to locate premier estates and commercial holdings across 15+ countries.',
    },
  ]

  return (
    <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-semibold mb-3">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Our Story</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">About PrimeProperties</h2>
          <p className="text-base sm:text-lg text-gray-400 mt-2 leading-relaxed">
            Representing the world\'s most distinguished properties since 2012.
          </p>
        </div>

        {/* Firm Overview Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 relative group animate-fade-in-up">
            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl blur-lg opacity-25" />
            <div className="relative rounded-3xl overflow-hidden border border-gray-800 bg-gray-950">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                alt="Corporate Office Skyscraper"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 text-left space-y-6 animate-fade-in-down">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Crafting Masterclass Living Since 2012
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              PrimeProperties was founded on a simple premise: luxury real estate deserves an equally luxurious, bespoke client journey. Over the last decade, we have established our reputation as a trusted brokerage for elite clients, global investors, and corporate institutions.
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Whether matching a buyer to a private island estate or counseling a developer on zoning and high-yield properties, our advisors combine deep-rooted analytics with absolute dedication.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-2xl">
                <h4 className="text-2xl sm:text-3xl font-extrabold text-indigo-400">140+</h4>
                <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-wider">Expert Advisors</p>
              </div>
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-2xl">
                <h4 className="text-2xl sm:text-3xl font-extrabold text-purple-400">15+</h4>
                <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-wider">Global Portals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Company Values */}
        <div className="border-t border-gray-900 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Our Anchoring Principles</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-gray-900/30 border border-gray-800/80 text-left hover:border-gray-700 transition-colors duration-300"
                >
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl w-fit mb-5 shadow-inner">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{val.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{val.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
