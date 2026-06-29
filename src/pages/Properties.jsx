import { useState } from 'react'
import { MapPin, BedDouble, Bath, Square, Sparkles, Filter } from 'lucide-react'

export default function Properties() {
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Residential', 'Penthouse', 'Commercial']

  const propertyData = [
    {
      id: 1,
      title: 'Serene Horizon Villa',
      location: 'Malibu, California',
      price: '$12,500,000',
      category: 'Residential',
      beds: 5,
      baths: 6,
      sqft: '6,200',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      badge: 'For Sale',
    },
    {
      id: 2,
      title: 'The Skyview Penthouse',
      location: 'Downtown Manhattan, NY',
      price: '$8,200,000',
      category: 'Penthouse',
      beds: 3,
      baths: 3.5,
      sqft: '3,800',
      image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
      badge: 'New Construction',
    },
    {
      id: 3,
      title: 'Verdant Estate',
      location: 'Aspen, Colorado',
      price: '$15,900,000',
      category: 'Residential',
      beds: 6,
      baths: 7.5,
      sqft: '8,400',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      badge: 'Off-Market',
    },
    {
      id: 4,
      title: 'Glass Oasis Estate',
      location: 'Miami, Florida',
      price: '$9,800,000',
      category: 'Residential',
      beds: 4,
      baths: 5,
      sqft: '5,500',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      badge: 'For Sale',
    },
    {
      id: 5,
      title: 'Elysian Commercial Tower',
      location: 'Financial District, London',
      price: '$45,000,000',
      category: 'Commercial',
      beds: 0,
      baths: 20,
      sqft: '28,000',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      badge: 'Investment',
    },
    {
      id: 6,
      title: 'Metropolitan Penthouse',
      location: 'Roppongi Hills, Tokyo',
      price: '$18,500,000',
      category: 'Penthouse',
      beds: 4,
      baths: 4.5,
      sqft: '5,100',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      badge: 'Featured',
    },
  ]

  const filteredProperties = filter === 'All' 
    ? propertyData 
    : propertyData.filter(p => p.category === filter)

  return (
    <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-down">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-semibold mb-3">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>Premium Catalogue</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Our Signature Properties</h2>
          <p className="text-base sm:text-lg text-gray-400 mt-2 leading-relaxed">
            Browse through our exclusive portfolio of state-of-the-art estates, high-end commercial spaces, and premium penthouses.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 animate-fade-in-down">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-800 text-gray-400 text-sm font-medium mr-2">
            <Filter className="h-4 w-4" />
            <span>Filter By:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-gray-900/40 text-gray-400 border border-gray-800/80 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="group rounded-2xl bg-gray-900/40 border border-gray-800/60 overflow-hidden flex flex-col justify-between hover:border-gray-700 hover:shadow-2xl transition-all duration-300 animate-fade-in-up"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-950">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-gray-950/80 backdrop-blur-md border border-gray-800 text-[10px] font-bold text-white px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {prop.badge}
                </div>
                <div className="absolute top-4 right-4 bg-indigo-600 text-[10px] font-bold text-white px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                  {prop.category}
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors duration-250">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1 flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <span>{prop.location}</span>
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-800/80">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold text-white">{prop.price}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-gray-950/60 border border-gray-800 rounded-xl p-2.5 text-center text-xs text-gray-400 font-semibold">
                    <div className="flex flex-col items-center gap-1 border-r border-gray-800/80">
                      <BedDouble className="h-4 w-4 text-gray-500" />
                      <span>{prop.beds > 0 ? `${prop.beds} Beds` : 'N/A'}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 border-r border-gray-800/80">
                      <Bath className="h-4 w-4 text-gray-500" />
                      <span>{prop.baths} Baths</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Square className="h-4 w-4 text-gray-500" />
                      <span>{prop.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
