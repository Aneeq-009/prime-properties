import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white font-sans">
        {/* Responsive Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
       <footer className="bg-black text-white mt-20">
  <div className="max-w-7xl mx-auto px-8 py-12">

    <div className="grid md:grid-cols-4 gap-10">

      {/* Company */}
      <div>
        <h2 className="text-2xl font-bold text-yellow-500">
          Prime Properties
        </h2>
        <p className="text-gray-400 mt-4">
          Helping you find your dream home with trusted real estate services
          across Pakistan.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Quick Links
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Properties</a></li>
          <li><a href="#">Agents</a></li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Services
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li>Property Buying</li>
          <li>Property Selling</li>
          <li>Property Renting</li>
          <li>Property Investment</li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Contact Us
        </h3>

        <ul className="space-y-2 text-gray-400">
          <li>📍 Lahore, Pakistan</li>
          <li>📞 +92 300 1234567</li>
          <li>✉ info@primeproperties.com</li>
        </ul>
      </div>

    </div>

    <hr className="border-gray-800 my-8" />

    <div className="text-center text-gray-500">
      © 2026 Prime Properties. All Rights Reserved.
    </div>

  </div>
</footer>
      </div>
    </Router>
  )
}

export default App
