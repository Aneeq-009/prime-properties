import { useState } from "react";
import {  ArrowRight, ShieldCheck, Compass, BarChart3, Landmark } from 'lucide-react';
import { MapPin, BedDouble, Bath, Square, Sparkles, Filter } from 'lucide-react';
import bgImg from "../assets/ChatGPT Image Jun 20, 2026, 07_51_34 PM.png";
import abImg from "../assets/ChatGPT Image Jun 21, 2026, 04_15_31 PM.png"
export default function Home() {
const [filter, setFilter] = useState('All')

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
  const agents = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Property Consultant",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Michael Smith",
    role: "Luxury Property Expert",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Real Estate Advisor",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];


   const propertyData = [
    
    {
      id: 1,
      title: 'Serene Horizon Villa',
      location: 'Malibu, California',
      price: '$12,500,000',
     
      beds: 5,
      baths: 6,
      sqft: '6,200',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
     
    },
    {
      id: 2,
      title: 'The Skyview Penthouse',
      location: 'Downtown Manhattan, NY',
      price: '$8,200,000',
     
      beds: 3,
      baths: 3.5,
      sqft: '3,800',
      image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
    
    },
    {
      id: 3,
      title: 'Verdant Estate',
      location: 'Aspen, Colorado',
      price: '$15,900,000',
      
      beds: 6,
      baths: 7.5,
      sqft: '8,400',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      
    },]
    
  const filteredProperties = filter === 'All' 
    ? propertyData 
    : propertyData.filter(p => p.category === filter)

  return (
    <div

    >
      <div className="h-170 flex "
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        <div className="w-full " >
          <div className="w-150 ml-40 mt-50 ">
            <h1 className="text-7xl text-bold">
              Find Yours
            </h1>
            <h1 className="text-7xl text-yellow-500 text-bold">
              Dream House
            </h1>
            <p className="text-2xl w-95 mt-5">
              Buy and sell best properties accross pakistan through prime properties
            </p>
          </div>
          <div className="flex gap-5 ml-40 mt-20 ">
            <button className="bg-yellow-500 w-40 p-3 rounded rounded-xl  text-black ">Explore Now ➡ </button>

          </div>

        </div>









      </div>
      <div className="w-ful gap-50 mt-25 flex">

        <div className="ml-50 w-90">

          <h1 className="text-3xl text-yellow-500">--About Us</h1>
          <h1 className="text-3xl  mt-5">We help you find your dream home</h1>
          <p className="mt-7">
            Prime Properties is a trusted real estate company dedicated to helping clients find their perfect homes, commercial spaces, and investment opportunities. We specialize in connecting buyers, sellers, and renters with premium properties that match their needs and budget.
          </p>
          <button className="bg-yellow-500 text-black rounded mt-5 rounded-xl p-3">
            Read more about us ➡
          </button>
        </div>
        <div className="h-95 w-110 rounded rounded-xl" style={{
          backgroundImage: `url(${abImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>

        </div>

      </div> 
      <br />
      <br />
      <br />
      <hr />
      <div className="mt-20 ml-20 mr-20 flex justify-between">
        
       <div>
         <h1 className="text-2xl text-yellow-500 ">--Featured Properties</h1>
         <h1 className="text-2xl ">Our Popular  Properties</h1>
       </div>
       <div className="">
        <button className="bg-yellow-500 text-black p-3 rounded rounded-xl ">See More Properties ➡</button>
       </div>

      </div>
      <div>
         <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
     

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
      </div>
      <div>
         <div className="relative pt-24 min-h-screen">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-10%] w-[500px] h-[500px] bg-pink-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-down">
         
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Prime Property Services</h2>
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

                <button className="relative bg-yellow-500 text-black p-3 rounded mt-8 flex items-center gap-1.5 text-xs font-bold text-white hover:text-indigo-400 transition-colors duration-250 cursor-pointer w-fit">
                  <span>Learn Details</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
      </div>

      <div className="mt-20 ml-20 mr-20 flex justify-between">
         <div>
         <h1 className="text-2xl text-yellow-500 ">--Our Agents</h1>
         <h1 className="text-2xl ">Our Popular  Properties</h1>
       </div>
       <div className="">
        <button className="bg-yellow-500 text-black p-3 rounded rounded-xl ">See More Agents ➡</button>
       </div>

      
      </div>
      <div>
         <div className="py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Meet Our Agents
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            <img
              src={agent.image}
              alt={agent.name}
              className="w-full h-72 object-cover"
            />

            <div className="p-6 text-center">
              <h2 className="text-2xl font-bold">{agent.name}</h2>

              <p className="text-gray-500 mt-2">
                {agent.role}
              </p>

              <button className="mt-5 bg-yellow-500 text-black px-6 py-2 rounded-xl font-semibold hover:bg-yellow-400">
                Contact Agent
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
      </div>
    </div>
  );
}