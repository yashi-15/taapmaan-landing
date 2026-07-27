import React from 'react'
import CheckPricing from './checkPricing'
import Header from './Header'
import ContactUs from './ContactUs'
import { FaWarehouse } from "react-icons/fa";
import { FaTruckMoving } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import Counter from './Counter';
import Footer from './Footer';

const stats = [
  { icon: FaWarehouse, value: "30+", label: "Multi-temp Warehouses" },
  { icon: FaTruckMoving, value: "40+", label: "Refrigerated Vehicles" },
  { icon: FaMapMarkerAlt, value: "15000+", label: "Pallet Positions" },
];

const trackRecord = [
  { value: "400+", label: "Trusted Clients Nationwide" },
  { value: "26+", label: "E-commerce brands onboarded" },
  { value: "50+", label: "Managed Product Categories" },
  { value: "99%", label: "On-Time Delivery Rate" },
  { value: "85000+", label: "Executed deliveries last year" },
];

const categories = [
  { img: "src/assets/dairy.png", label: "Dairy & Refrigerated Products" },
  { img: "src/assets/fruitsndvegg.png", label: "Fruits & Vegetables" },
  { img: "src/assets/frozenFood.png", label: "Processed & Frozen Foods" },
  { img: "src/assets/snacks.png", label: "Dry Goods & Snacks" },
  { img: "src/assets/chemicalprod.png", label: "Industrial & Chemical" },
  { img: "src/assets/merchandise.png", label: "FMCG & General Merchandise" },
];

const Home = () => {
  return (
    <div>
      <div className='fixed top-0 w-full z-10'>
        <Header />
      </div>

      {/* Hero */}
      <div className="relative h-screen overflow-hidden">
        <video
          src="src/assets/video2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        ></video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>

        <div className='absolute inset-0 flex items-center'>
          <div className='w-full mx-6 md:mx-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10'>
            <div className="max-w-xl">
              <span className="inline-block text-cyan-300 text-xs font-semibold tracking-[0.3em] uppercase mb-4">
                Cold Chain, Engineered
              </span>
              <h1 className='text-4xl sm:text-5xl lg:text-6xl text-white font-extrabold leading-tight mb-4 tracking-tight'>
                Taapmaan: Cold Supply Chain
              </h1>
              <p className='text-xl sm:text-2xl text-slate-200 font-light'>
                No temperature loss. No compromise.
              </p>
              <div className='mt-8 flex flex-wrap gap-4'>
                <button className='bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-md font-semibold shadow-lg shadow-primary/30 transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-primary'>
                  Know more
                </button>
                <button className='bg-white/10 hover:bg-white/20 text-white border border-white/40 px-6 py-3 rounded-md font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white'>
                  Login
                </button>
              </div>
            </div>

            <div className='w-full lg:w-auto bg-white rounded-2xl shadow-2xl border border-gray-100 h-auto max-h-[70vh] lg:h-130 lg:max-h-130 overflow-y-auto'>
              <CheckPricing />
            </div>
          </div>
        </div>

      </div>

      {/* About */}
      <div className='py-24 bg-white'>
        <div className='container mx-auto px-6'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl text-center text-primary font-bold mb-4 uppercase tracking-tight'>
            Welcome to <span className='text-secondary'>Taapmaan</span>
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-12 rounded-full"></div>

          <img
            src='src/assets/vehicle1.png'
            alt="Taapmaan refrigerated fleet vehicle"
            className='mx-auto mb-10 w-full max-w-[720px] h-auto'
          />

          <p className='text-center text-slate-600 leading-relaxed max-w-4xl mx-auto'>
            At Taapmaan, we are dedicated to providing reliable trucks and vehicles for rent, helping businesses and individuals move forward with ease. Whether you need a vehicle for a short-term project, a cross-country move, or ongoing business logistics, we offer a diverse fleet to meet your specific needs. With years of experience in the rental industry, we pride ourselves on delivering exceptional customer service, flexible rental options, and competitive rates. Our mission is to simplify the rental process, giving you access to the right vehicle, whenever and wherever you need it. We understand the importance of dependable transportation, and that's why we maintain our fleet to the highest standards to ensure safety and performance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[90%] mx-auto mt-16">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-4 p-5 rounded-xl border border-slate-100 hover:border-secondary/40 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center justify-center bg-primary text-white rounded-lg p-4 shrink-0">
                  <Icon size={28} />
                </div>
                <div>
                  <div className="text-2xl font-mono font-bold text-primary leading-none">{value}</div>
                  <div className="text-sm uppercase tracking-wide text-slate-500 font-semibold mt-1">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className='py-24 bg-[#eaf2ff]'>
        <div className='container mx-auto px-6'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl text-center text-primary font-bold mb-4 uppercase tracking-tight'>
            <span className="text-secondary">Store & Transport</span> Your Perishables
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-12 rounded-full"></div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-[85%] mx-auto">
            {categories.map(({ img, label }) => (
              <div
                key={label}
                className="group flex flex-col items-center justify-center text-center p-6 bg-white rounded-xl border border-transparent shadow-sm hover:shadow-xl hover:border-secondary/50 hover:-translate-y-1 transition-all duration-200 cursor-pointer"
              >
                <img
                  className="mb-4 w-20 h-20 object-contain group-hover:scale-110 transition-transform duration-200"
                  src={img}
                  alt={label}
                />
                <h4 className="text-lg sm:text-xl font-semibold text-slate-700 group-hover:text-primary transition-colors duration-200">
                  {label}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Track Record */}
      <div className='py-20 bg-white'>
        <div className='container mx-auto px-6'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl text-center font-extrabold uppercase tracking-tight mb-14'>
            <span className="text-primary">Our </span>
            <span className="text-secondary">Track Record</span>
            <span className="text-primary"> in Numbers</span>
          </h2>
 
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-6">
            {trackRecord.map(({ value, label }, index) => (
              <div key={label} className="">
                <div className="text-4xl sm:text-5xl font-mono font-extrabold text-secondary leading-none mb-2">
                  <Counter value={value} delay={index * 150} />
                </div>
                <div className="text-sm sm:text-sm font-semibold text-slate-600">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Us */}
      <ContactUs />


      {/* Footer  */}
      <Footer />
    </div>
  )
}

export default Home