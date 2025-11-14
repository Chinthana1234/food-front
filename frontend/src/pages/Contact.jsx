import { useState } from 'react';
import { Mail, Phone, Clock, MessageCircle, Send, Facebook, Twitter, Instagram, Linkedin, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to backend
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Contact Us</h1>
          <p className="text-slate-400 text-lg">
            Get in touch with our team. We're here to help you on your nutrition journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-1">Email</h3>
                    <a
                      href="mailto:support@nutritionadvisor.lk"
                      className="text-emerald-400 hover:text-emerald-300 font-semibold"
                    >
                      support@nutritionadvisor.lk
                    </a>
                    <p className="text-slate-400 text-sm mt-1">info@nutritionadvisor.lk</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-1">Phone</h3>
                    <a
                      href="tel:+94112345678"
                      className="text-white hover:text-emerald-400 font-semibold"
                    >
                      +94 11 234 5678
                    </a>
                    <p className="text-slate-400 text-sm mt-1">+94 77 123 4567 (Mobile)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-1">Business Hours</h3>
                    <p className="text-white font-semibold">Monday - Friday</p>
                    <p className="text-slate-400 text-sm">9:00 AM - 6:00 PM (IST)</p>
                    <p className="text-white font-semibold mt-2">Saturday</p>
                    <p className="text-slate-400 text-sm">9:00 AM - 1:00 PM (IST)</p>
                    <p className="text-slate-400 text-sm mt-2">Sunday: Closed</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-400 mb-1">Address</h3>
                    <p className="text-white font-semibold">Colombo, Sri Lanka</p>
                    <p className="text-slate-400 text-sm">123 Nutrition Street</p>
                    <p className="text-slate-400 text-sm">Colombo 05</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-4">Follow Us</h2>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 flex items-center justify-center text-blue-400 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 flex items-center justify-center text-cyan-400 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-pink-500/20 hover:bg-pink-500/30 flex items-center justify-center text-pink-400 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 flex items-center justify-center text-blue-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Support Information */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 border border-emerald-500/20">
              <h2 className="text-xl font-bold text-white mb-4">Support</h2>
              <p className="text-slate-300 mb-4">
                Need help? Our support team is available to assist you with any questions about 
                nutrition, meal plans, or using the platform.
              </p>
              <div className="space-y-2 text-sm text-slate-300">
                <p>• General inquiries: support@nutritionadvisor.lk</p>
                <p>• Technical support: tech@nutritionadvisor.lk</p>
                <p>• Nutrition questions: nutrition@nutritionadvisor.lk</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-emerald-400" />
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows="6"
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
