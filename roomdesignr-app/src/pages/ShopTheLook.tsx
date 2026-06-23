import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Share2, Copy, ExternalLink, Heart, Truck } from 'lucide-react';
import { useAppStore } from '../store/appStore';

const sampleProducts = [
  { id: '1', name: 'Modern Sectional Sofa', brand: 'West Elm', price: 1299, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea970?w=300', retailers: [{ name: 'West Elm', price: 1299 }, { name: 'Wayfair', price: 1199 }] },
  { id: '2', name: 'Mid-Century Coffee Table', brand: 'Article', price: 349, image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=300', retailers: [{ name: 'Article', price: 349 }, { name: 'Amazon', price: 329 }] },
  { id: '3', name: 'Scandinavian Armchair', brand: 'IKEA', price: 299, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300', retailers: [{ name: 'IKEA', price: 299 }] },
  { id: '4', name: 'Minimalist Floor Lamp', brand: 'CB2', price: 199, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300', retailers: [{ name: 'CB2', price: 199 }, { name: 'Target', price: 179 }] },
  { id: '5', name: 'Geometric Area Rug', brand: 'Rugs USA', price: 249, image: 'https://images.unsplash.com/photo-1575414723300-8a8e5375c8e3?w=300', retailers: [{ name: 'Rugs USA', price: 249 }] },
  { id: '6', name: 'Abstract Wall Art', brand: 'Etsy', price: 89, image: 'https://images.unsplash.com/photo-1513519245088-0e139ca8fa1d?w=300', retailers: [{ name: 'Etsy', price: 89 }] },
];

export default function ShopTheLook() {
  const { designId } = useParams();
  const navigate = useNavigate();
  const { currentDesign } = useAppStore();

  const total = sampleProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-elevated border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button onClick={() => navigate('/dashboard')} className="text-primary hover:text-accent font-medium">
            ← Back to Dashboard
          </button>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-opacity-90">
              <ShoppingCart size={18} />
              Buy Everything (${total.toLocaleString()})
            </button>
            <button className="p-2 hover:bg-surface rounded-lg">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Design Preview */}
        <section className="mb-12">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-xl relative">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
              alt="Room Design"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-3xl font-bold mb-2">{currentDesign?.name || 'Your Design'}</h1>
              <p className="opacity-90">{sampleProducts.length} shoppable items • Total: ${total.toLocaleString()}</p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">Shop This Look</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-elevated rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="aspect-square relative group">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-3 bg-white rounded-full hover:bg-accent hover:text-white transition-colors">
                      <Heart size={20} />
                    </button>
                    <button className="p-3 bg-white rounded-full hover:bg-accent hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="p-4">
                  <p className="text-xs text-accent font-semibold mb-1">{product.brand}</p>
                  <h3 className="font-semibold text-primary mb-2">{product.name}</h3>
                  <p className="text-xl font-bold text-primary mb-3">${product.price}</p>
                  
                  {/* Price Comparison */}
                  {product.retailers.length > 1 && (
                    <div className="mb-4 p-3 bg-surface rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">Available at:</p>
                      {product.retailers.map((retailer, j) => (
                        <div key={j} className="flex justify-between items-center text-sm">
                          <span>{retailer.name}</span>
                          <span className="font-medium">${retailer.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-accent text-white py-2 rounded-lg font-medium hover:bg-opacity-90">
                      Add to Cart
                    </button>
                    <button className="px-4 py-2 border border-border rounded-lg hover:bg-surface">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Summary Section */}
        <section className="mt-12 bg-elevated rounded-2xl p-8 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">Complete Your Room</h2>
              <p className="text-gray-600">All {sampleProducts.length} items • Estimated delivery: 5-7 business days</p>
            </div>
            <div className="text-right">
              <p className="text-gray-600 mb-1">Subtotal</p>
              <p className="text-3xl font-bold text-accent">${total.toLocaleString()}</p>
              <p className="text-xs text-gray-400 mt-1">Shipping calculated at checkout</p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-accent text-white py-4 rounded-xl font-semibold text-lg hover:bg-opacity-90 flex items-center justify-center gap-2">
              <ShoppingCart size={20} />
              Checkout with Multiple Retailers
            </button>
            <button className="flex-1 border-2 border-primary text-primary py-4 rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
              <Truck size={20} />
              Schedule Delivery
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400 mb-4">Love this design? Share it with friends!</p>
          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              Copy Link
            </button>
            <button className="px-6 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              Share on Pinterest
            </button>
            <button className="px-6 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              Share on Instagram
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
