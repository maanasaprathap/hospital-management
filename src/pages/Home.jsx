import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'animate.css'; 

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000); 
  }, []);

  const doctors = [
    { name: 'Dr. Rajesh Kumar', specialization: 'Cardiologist' },
    { name: 'Dr. Priya', specialization: 'Neurologist' },
    { name: 'Dr. Arjun Raj', specialization: 'Orthopedic Surgeon' },
    { name: 'Dr. Prem Kumar', specialization: 'Dermatologist' },
    { name: 'Dr. Aishwarya', specialization: 'Pediatrician' },
    { name: 'Dr. Vikram R', specialization: 'General Surgeon' },
    { name: 'Dr. Rithika S', specialization: 'Gynecologist' },
    { name: 'Dr. Raghavan M', specialization: 'Psychiatrist' },
  ];

  const galleryImages = [
    '/images/facility1.jpeg',
    '/images/facility2.jpg',
    '/images/facility3.jpg',
    '/images/facility4.jpg',
  ];

  return (
    <main className={`relative flex flex-col min-h-screen bg-gray-50 ${loading ? 'animate__animated animate__fadeIn' : ''}`}>

      {loading && (
        <div className="fixed top-0 left-0 w-full h-full bg-white flex items-center justify-center z-50">
          <div className="animate__animated animate__fadeIn animate__delay-1s">
            <h1 className="text-4xl font-bold text-blue-900">Loading...</h1>
          </div>
        </div>
      )}

      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-lg shadow-md z-30">
        <div className="max-w-7xl mx-auto flex justify-between p-4">
          <div className="flex items-center space-x-4" style={{ marginLeft: '-10px' }}>
            <h1 className="text-3xl font-bold text-blue-800">Prime Care</h1>
          </div>
          <div className="flex justify-end space-x-4">
            <Link
              to="/login"
              className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <div className="pt-24">
        <section
          id="welcome"
          className="h-[90vh] bg-gradient-to-br from-sky-400 via-white to-emerald-300 flex flex-col items-center justify-center text-center px-6 animate__animated animate__fadeIn animate__delay-2s"
          style={{ backgroundImage: 'url(/images/background-image.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <h1 className="text-6xl font-extrabold text-blue-900 mb-6 animate__animated animate__fadeIn animate__delay-2s drop-shadow-lg">
            Welcome to Prime Care Hospital
          </h1>
          <p className="text-3xl text-gray-800 max-w-3xl animate__animated animate__fadeIn animate__delay-3s leading-relaxed font-body">
            Committed to Excellence in Healthcare, where compassion meets innovation.
          </p>
        </section>

        <section id="about" className="py-24 bg-white px-8 animate__animated animate__fadeIn animate__delay-3s">
          <h2 className="text-5xl font-bold text-center text-blue-800 mb-10">
            About Us
          </h2>
          <p className="text-center text-gray-600 max-w-4xl mx-auto leading-8 text-2xl font-body">
            Prime Care Hospital has proudly served our community for over 25 years, offering state-of-the-art medical care with a personal touch. 
            Our dedicated staff and world-class doctors work together to ensure your health and well-being every step of the way.
            <br /><br />
            Our mission is to provide comprehensive healthcare services with a focus on quality, accessibility, and patient-centered care.
            From preventive care and diagnostics to specialized treatments and surgeries, we are committed to treating each patient as a valued member of our community.
          </p>
        </section>

        <section id="doctors" className="py-24 bg-gray-100 px-8">
          <h2 className="text-5xl font-bold text-center text-blue-800 mb-14">
            Our Doctors
          </h2>
          <div className="grid gap-10 max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doc, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-8 text-center transform transition-transform hover:scale-105 hover:shadow-2xl duration-300 ease-in-out"
              >
                <h3 className="text-2xl font-bold text-gray-800 animate__animated animate__fadeIn animate__delay-4s">
                  {doc.name}
                </h3>
                <p className="text-gray-500 mt-3 text-xl animate__animated animate__fadeIn animate__delay-4s font-body">
                  {doc.specialization}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="py-24 bg-white px-8 animate__animated animate__fadeIn animate__delay-5s">
          <h2 className="text-5xl font-bold text-center text-blue-800 mb-14">
            Glimpses of Our Hospital
          </h2>
          <div className="grid gap-8 max-w-7xl mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((url, i) => (
              <img
                key={i}
                src={url}
                alt={`Facility ${i + 1}`}
                className="w-full h-64 object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out animate__animated animate__fadeIn animate__delay-5s"
              />
            ))}
          </div>
        </section>

        <footer className="bg-blue-900 text-white py-16 px-8 animate__animated animate__fadeIn animate__delay-6s">
          <div className="max-w-5xl mx-auto text-center space-y-4">
            <h3 className="text-3xl font-semibold">Contact Us</h3>
            <p className="text-xl font-body">123 Road, Bangalore, Karnataka 560001, India</p>
            <p className="text-xl font-body">+91 98765 43210 | contact@primecarehospital.com</p>
            <p className="text-lg text-blue-300 mt-4 font-body">
              © {new Date().getFullYear()} Prime Care Hospital. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
