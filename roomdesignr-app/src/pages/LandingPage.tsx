import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, ArrowRight, CheckCircle, Star, Menu, X } from 'lucide-react';
import { useState } from 'react';

const styles = [
  { name: 'Modern', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400' },
  { name: 'Scandinavian', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400' },
  { name: 'Bohemian', image: 'https://images.unsplash.com/photo-1522444195799-478538b28883?w=400' },
  { name: 'Industrial', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400' },
  { name: 'Minimalist', image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400' },
  { name: 'Mid-Century', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400' },
];

const testimonials = [
  { name: 'Sarah M.', role: 'First-time Renter', text: 'I designed my entire apartment in one weekend! The AI suggestions were spot-on.', rating: 5 },
  { name: 'Marcus T.', role: 'New Homeowner', text: 'Finally, a tool that helps me visualize before buying. Saved me thousands!', rating: 5 },
  { name: 'Elena K.', role: 'Home Stager', text: 'Professional results without the professional software price. Game changer!', rating: 5 },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-elevated/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-semibold text-primary">RoomDesignr</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-primary hover:text-accent transition-colors">How It Works</a>
              <a href="#gallery" className="text-primary hover:text-accent transition-colors">Gallery</a>
              <a href="#pricing" className="text-primary hover:text-accent transition-colors">Pricing</a>
              <button 
                onClick={() => navigate('/quiz')}
                className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all hover:-translate-y-0.5"
              >
                Start Free
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-elevated border-b border-border"
          >
            <div className="px-4 py-4 space-y-4">
              <a href="#how-it-works" className="block text-primary">How It Works</a>
              <a href="#gallery" className="block text-primary">Gallery</a>
              <a href="#pricing" className="block text-primary">Pricing</a>
              <button 
                onClick={() => navigate('/quiz')}
                className="w-full bg-accent text-white px-6 py-2 rounded-lg font-semibold"
              >
                Start Free
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-surface via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Design Your Dream Room in Minutes
              </h1>
              <p className="mt-6 text-xl text-gray-600">
                AI-powered interior design. No experience needed. Drag, drop, and transform your space today.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigate('/quiz')}
                  className="bg-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Start Designing — It's Free
                  <ArrowRight size={20} />
                </button>
                <button className="border-2 border-border text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:border-accent hover:text-accent transition-all flex items-center justify-center gap-2">
                  <Play size={20} />
                  Watch Demo
                </button>
              </div>
              
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-cool border-2 border-white" />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="text-warm fill-warm" size={20} />
                  <span className="font-semibold">4.8/5</span>
                  <span className="text-gray-500">from 12,000+ reviews</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-video bg-gradient-to-br from-accent/20 to-cool/20 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800" 
                  alt="3D Room Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="font-semibold">Modern Living Room</p>
                    <p className="text-sm opacity-80">AI Generated • $2,500 budget</p>
                  </div>
                </div>
              </div>
              
              {/* Floating cards */}
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-elevated rounded-xl p-4 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-accent" size={24} />
                  <div>
                    <p className="font-semibold text-primary">AI Suggestions</p>
                    <p className="text-sm text-gray-500">Perfect matches</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8">Featured in</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
            {['Architectural Digest', 'Elle Decor', 'House Beautiful', 'Dwell', 'Apartment Therapy'].map(pub => (
              <span key={pub} className="text-xl font-semibold">{pub}</span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎨', title: 'Tell Us Your Style', desc: 'Take our quick style quiz to discover your aesthetic preferences' },
              { icon: '✨', title: 'AI Designs Your Room', desc: 'Our AI generates beautiful room designs tailored to you' },
              { icon: '🛒', title: 'Shop & Bring It Home', desc: 'Purchase furniture directly from your design with one click' },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-elevated rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold text-primary mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Style Gallery */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16">
            Explore Styles
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {styles.map((style, i) => (
              <motion.div
                key={style.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={style.image} 
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button className="w-full bg-accent text-white py-2 rounded-lg font-semibold hover:bg-opacity-90">
                    Try This Style
                  </button>
                </div>
                <div className="absolute top-2 left-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {style.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16">
            Loved by Designers Everywhere
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-elevated rounded-2xl p-8 shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="text-warm fill-warm" size={20} />
                  ))}
                </div>
                <p className="text-gray-700 mb-6">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-primary">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-4">
            Free Forever. Upgrade When Ready.
          </h2>
          <p className="text-gray-600 text-center mb-16">Choose the plan that fits your needs</p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Free', price: '$0', features: ['3 saved designs', 'Basic furniture library', '2D view', 'Style quiz'], popular: false },
              { name: 'Pro', price: '$12', features: ['Unlimited designs', 'Full furniture catalog', '3D walkthrough', 'AI generator', 'Shop the look'], popular: true },
              { name: 'Team', price: '$29', features: ['Everything in Pro', 'Collaboration tools', 'Client presentations', 'Priority support', 'API access'], popular: false },
            ].map(plan => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-8 ${
                  plan.popular 
                    ? 'bg-accent text-white ring-4 ring-accent/20 scale-105' 
                    : 'bg-surface border border-border'
                }`}
              >
                {plan.popular && (
                  <div className="inline-block bg-white text-accent px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="opacity-70">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle size={18} className={plan.popular ? 'text-white' : 'text-accent'} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => navigate('/quiz')}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular 
                      ? 'bg-white text-accent hover:bg-opacity-90' 
                      : 'bg-accent text-white hover:bg-opacity-90'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">R</span>
                </div>
                <span className="text-xl font-semibold">RoomDesignr</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered interior design for everyone. Transform your space today.
              </p>
            </div>
            
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Templates', 'AI Generator'] },
              { title: 'Resources', links: ['Blog', 'Tutorials', 'Help Center', 'Community'] },
              { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2026 RoomDesignr Inc.</p>
            <div className="flex gap-4">
              {['Instagram', 'Pinterest', 'TikTok', 'YouTube'].map(social => (
                <a key={social} href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{social}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
