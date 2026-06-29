import { Sparkles, ArrowRight, ShieldCheck, Compass, BarChart3, Landmark } from 'lucide-react'

export default function Services() {
  const serviceList = [
    {
      title: 'Premium Residential Sales',
      desc: 'Acquire high-end properties in the world\'s most exclusive residential sectors, curated with precision matching.',
      icon: Landmark,
      badge: 'Residential',
      gradient: 'from-blue-500/20 to-indigo-500/5',
      iconColor: 'text-blue-400',
    },
    {
      title: 'Commercial Capital Brokerage',
      desc: 'Strategic commercial acquisition and listing services designed to optimize portfolios and maximize investments.',
      icon: Compass,
      badge: 'Commercial',
      gradient: 'from-indigo-500/20 to-purple-500/5',
      iconColor: 'text-indigo-400',
    },
    {
      title: 'Elite Property Management',
      desc: 'Comprehensive management services ensuring high yielding asset performance and complete peace of mind.',
      icon: ShieldCheck,
      badge: 'Management',
      gradient: 'from-purple-500/20 to-pink-500/5',
      iconColor: 'text-purple-400',
    },
    {
      title: 'Valuation & Advisory',
      desc: 'Rigorous, analytics-backed valuations and real estate growth counseling for global investors.',
      icon: BarChart3,
      badge: 'Consultation',
      gradient: 'from-pink-500/20 to-red-500/5',
      iconColor: 'text-pink-400',
    },
  ]

  return (
    <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-10%] w-[500px] h-[500px] bg-pink-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-semibold mb-3">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Elite Property Services</h2>
          <p className="text-base sm:text-lg text-gray-400 mt-2 leading-relaxed">
            We handle the heavy lifting of acquisition, management, and capital optimization so you can focus on enjoying the keys.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceList.map((svc, idx) => {
            const Icon = svc.icon
            return (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-gray-900/40 border border-gray-800/60 hover:border-gray-700 transition-all duration-300 relative overflow-hidden flex flex-col justify-between text-left hover:-translate-y-1"
              >
                {/* Glowing border outline on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${svc.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Large Background Icon */}
                <div className="absolute top-[-10%] right-[-5%] p-4 opacity-5 group-hover:opacity-10 text-white transition-opacity duration-300 pointer-events-none">
                  <Icon className="h-44 w-44" />
                </div>

                <div className="relative">
                  <span className="text-[10px] font-bold text-indigo-400 tracking-widest uppercase bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    {svc.badge}
                  </span>
                  
                  <div className={`relative p-3 bg-gray-950 border border-gray-800 rounded-xl w-fit ${svc.iconColor} mt-6 mb-6 shadow-inner`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{svc.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
                </div>

                <button className="relative mt-8 flex items-center gap-1.5 text-xs font-bold text-white hover:text-indigo-400 transition-colors duration-250 cursor-pointer w-fit">
                  <span>Learn Details</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
