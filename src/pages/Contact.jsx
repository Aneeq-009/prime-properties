import { Mail, Phone, Clock, Sparkles, Send, MapPin } from 'lucide-react'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Our luxury concierge team will respond within the hour.')
  }

  const contacts = [
    {
      icon: Mail,
      title: 'Concierge Inquiry',
      detail: 'concierge@primeproperties.com',
      sub: 'Replies within 1 hour',
    },
    {
      icon: Phone,
      title: 'Direct Advisory',
      detail: '+1 (800) 555-REAL',
      sub: '24/7 Premium Hotline',
    },
    {
      icon: MapPin,
      title: 'Headquarters',
      detail: '700 Wilshire Blvd, Los Angeles, CA',
      sub: 'Open for appointments',
    },
    {
      icon: Clock,
      title: 'Operational Window',
      detail: 'Monday - Sunday',
      sub: 'Always available',
    },
  ]

  return (
    <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-semibold mb-3">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Connect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Let\'s Get In Touch</h2>
          <p className="text-base sm:text-lg text-gray-400 mt-2 leading-relaxed">
            Whether seeking to acquire your next home or list an iconic estate, our specialists are ready to consult.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Side (Left 5 columns) */}
          <div className="lg:col-span-5 space-y-6 text-left animate-fade-in-down">
            {contacts.map((c, idx) => {
              const Icon = c.icon
              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-gray-900/40 border border-gray-800/80 hover:border-gray-700 transition-colors duration-300"
                >
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">{c.title}</h4>
                    <p className="text-sm text-gray-200 font-semibold">{c.detail}</p>
                    <p className="text-xs text-gray-400">{c.sub}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Form Side (Right 7 columns) */}
          <div className="lg:col-span-7 bg-gray-900/40 border border-gray-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden backdrop-blur-sm text-left animate-fade-in-up">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full filter blur-2xl pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-6">Schedule Private Consultation</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 focus:border-indigo-500/60 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Doe"
                    className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 focus:border-indigo-500/60 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 focus:border-indigo-500/60 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors duration-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Message / Details
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Please describe what type of property or investment you are interested in..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 focus:border-indigo-500/60 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg shadow-indigo-600/20 active:scale-[0.99] hover:opacity-95 transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
