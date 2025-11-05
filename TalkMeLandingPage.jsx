import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TalkMeLandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm bg-white/70 backdrop-blur-md">
        <h1 className="text-2xl font-bold text-sky-600">TalkMe</h1>
        <nav className="flex space-x-6 text-sm font-medium">
          <a href="#about" className="hover:text-sky-600">About</a>
          <a href="#services" className="hover:text-sky-600">Services</a>
          <a href="#contact" className="hover:text-sky-600">Contact</a>
        </nav>
        <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-6 py-2">Start Consultation</Button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        <div className="md:w-1/2 space-y-6">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-sky-700"
            initial={{ y: -20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.7 }}
          >
            Transforming Ideas into Intelligent Software
          </motion.h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            TalkMe helps businesses design, develop, and deploy scalable digital solutions. From concept to launch, we deliver innovation through intelligent software consulting.
          </p>
          <div className="flex space-x-4">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-full">Get Started</Button>
            <Button variant="outline" className="border-sky-600 text-sky-700 hover:bg-sky-50 rounded-full px-6 py-3">Learn More</Button>
          </div>
        </div>

        {/* Chat Preview */}
        <motion.div 
          className="relative mt-12 md:mt-0 md:w-1/2 bg-white/70 backdrop-blur-md rounded-3xl shadow-lg p-8"
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="bg-sky-50 border-none shadow-md rounded-2xl">
            <CardContent className="space-y-4">
              <div className="flex justify-start">
                <div className="bg-sky-600 text-white px-4 py-2 rounded-2xl rounded-bl-none">Hey TalkMe, I have a new app idea!</div>
              </div>
              <div className="flex justify-end">
                <div className="bg-white px-4 py-2 rounded-2xl rounded-br-none shadow-sm">That’s awesome! Let’s explore how to bring it to life. What’s your main goal?</div>
              </div>
              <div className="flex justify-start">
                <div className="bg-sky-600 text-white px-4 py-2 rounded-2xl rounded-bl-none">Build an intelligent scheduling platform.</div>
              </div>
              <div className="text-gray-500 text-sm italic">Typing...</div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 px-10 md:px-20 py-16 text-center bg-white/50">
        <div>
          <h3 className="text-3xl font-bold text-sky-700">10+</h3>
          <p className="text-gray-600">Years Experience</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-sky-700">100+</h3>
          <p className="text-gray-600">Successful Projects</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-sky-700">50+</h3>
          <p className="text-gray-600">Active Clients</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-sky-700">TBC</h3>
          <p className="text-gray-600">Launch Date</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 md:px-20 py-20 bg-gradient-to-tr from-sky-100 to-blue-50 text-center">
        <h2 className="text-3xl font-bold text-sky-700 mb-6">Let’s Talk About Your Next Project</h2>
        <p className="text-gray-600 mb-10">We help transform ideas into intelligent, scalable software. Reach out to start your consultation.</p>
        <form className="max-w-xl mx-auto space-y-4">
          <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400" />
          <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400" />
          <textarea placeholder="Tell us about your project" rows="4" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"></textarea>
          <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-full px-8 py-3">Submit</Button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 bg-white/70 backdrop-blur-md">
        <p>© {new Date().getFullYear()} TalkMe. Transforming Ideas into Intelligent Software.</p>
      </footer>
    </div>
  );
}
