import React, { useState, useEffect } from 'react';
import { Star, MapPin, Clock, Phone, Calendar, Users, Award, Heart, Sparkles, ChevronRight } from 'lucide-react';

const WellnessClientDashboard = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const metrics = [
    { label: "Average Rating", value: "4.7/5", icon: Star, color: "bg-amber-50 text-amber-600" },
    { label: "Years of Experience", value: "10+", icon: Award, color: "bg-emerald-50 text-emerald-600" },
    { label: "Consultation Fee", value: "₹300", icon: Heart, color: "bg-blue-50 text-blue-600" },
    { label: "Happy Clients", value: "2,000+", icon: Users, color: "bg-purple-50 text-purple-600" }
  ];

  const services = [
    {
      title: "Acupuncture Consultations",
      description: "Pain management, stress & lifestyle disorders, chronic condition support",
      icon: "🎯",
      highlight: true
    },
    {
      title: "Hair Fall & Dandruff Treatment",
      description: "Root-cause scalp analysis with natural treatment approach",
      icon: "💆‍♀️"
    },
    {
      title: "Skin Care Treatments",
      description: "Skin rejuvenation, pigmentation & care therapy",
      icon: "✨"
    },
    {
      title: "Hair Styling Services",
      description: "Professional styling for events and routine grooming",
      icon: "💇‍♀️"
    },
    {
      title: "Bridal & Basic Makeup",
      description: "Bridal packages and natural, occasion-based makeup",
      icon: "👰"
    }
  ];

  const testimonials = [
    {
      text: "Very effective acupuncture treatment. I experienced real improvement within weeks. Highly professional care.",
      rating: 5
    },
    {
      text: "Hair fall reduced significantly. Clean clinic, knowledgeable staff, and honest consultation.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50">
      
      {/* Hero Section */}
      <section className={`bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-emerald-100 text-sm font-medium">Professional Healthcare</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Srihouse Luna Wellness Studio
          </h1>
          
          <p className="text-xl md:text-2xl text-emerald-50 mb-6 italic font-light max-w-3xl">
            "Finding the root cause for long-term sustainable wellness"
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-8">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star className="w-5 h-5 fill-current text-amber-300" />
              <span className="font-semibold">4.7/5 Rating</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <MapPin className="w-5 h-5" />
              <span>Chennai, Tamil Nadu</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button>
            <button className="bg-emerald-800 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-900 transition-all duration-300 border-2 border-white/30 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Call Now
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        
        {/* About Section */}
        <section className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-emerald-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center text-3xl">
                🌿
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">About the Wellness Center</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              Srihouse Luna Wellness Studio is a holistic wellness center in Chennai with over a decade of experience in acupuncture and integrative health care. Our treatments focus on identifying root causes and providing long-term, sustainable wellness solutions rather than short-term relief.
            </p>
          </div>
        </section>

        {/* Key Metrics */}
        <section className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className={`w-14 h-14 ${metric.color} rounded-xl flex items-center justify-center mb-4`}>
                  <metric.icon className="w-7 h-7" />
                </div>
                <p className="text-3xl font-bold text-gray-800 mb-1">{metric.value}</p>
                <p className="text-gray-600 font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Overview */}
        <section className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Our Services</h2>
            <p className="text-gray-600 text-lg">Comprehensive wellness solutions for your health journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border ${
                  service.highlight ? 'border-emerald-300 ring-2 ring-emerald-100' : 'border-gray-100'
                } relative`}
              >
                {service.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      PRIMARY SERVICE
                    </span>
                  </div>
                )}
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Client Testimonials */}
        <section className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Client Testimonials</h2>
            <p className="text-gray-600 text-lg">Real experiences from our valued clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl shadow-lg p-8 border border-emerald-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Business Hours */}
        <section className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center">
                <Clock className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Business Hours</h2>
            </div>
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-xl font-bold text-gray-800 mb-1">Monday – Sunday</p>
                  <p className="text-gray-600">We're here for you every day</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-emerald-700">11:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
                <MapPin className="w-7 h-7 text-purple-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Clinic Location</h2>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-100 via-teal-100 to-blue-100 rounded-2xl h-80 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-emerald-300">
              <MapPin className="w-20 h-20 text-emerald-600 mb-4" />
              <p className="text-2xl font-bold text-gray-800 mb-2">Santhosapuram, Chennai</p>
              <p className="text-gray-600 mb-6">Tamil Nadu, India</p>
              <button className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg flex items-center gap-2">
                Get Directions
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Final CTA Section */}
      <section className={`bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white py-16 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Wellness Journey Today</h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Experience holistic healing with over a decade of trusted expertise in acupuncture and wellness care
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-white text-emerald-700 px-10 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2 text-lg">
              <Calendar className="w-6 h-6" />
              Book Appointment
            </button>
            <button className="bg-emerald-800 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-900 transition-all duration-300 border-2 border-white/30 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2 text-lg">
              <Phone className="w-6 h-6" />
              Contact Clinic
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WellnessClientDashboard;