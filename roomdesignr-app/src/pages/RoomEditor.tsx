import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Sky } from '@react-three/drei';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Search, Undo, Redo, ZoomIn, ZoomOut, 
  Grid3X3, Ruler, Box, Wand2, Save, Share2, ShoppingCart, X,
  Menu, Trash2, Copy, Layers
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import RoomCanvas3D from '../components/RoomCanvas3D';

const furnitureCategories = [
  { id: 'seating', name: 'Seating', items: ['Sofas', 'Armchairs', 'Ottomans', 'Benches'] },
  { id: 'tables', name: 'Tables', items: ['Coffee Tables', 'Dining Tables', 'Side Tables', 'Desks'] },
  { id: 'storage', name: 'Storage', items: ['Bookcases', 'Cabinets', 'Dressers', 'Shelving'] },
  { id: 'lighting', name: 'Lighting', items: ['Floor Lamps', 'Table Lamps', 'Ceiling Lights', 'Wall Sconces'] },
  { id: 'decor', name: 'Decor', items: ['Rugs', 'Mirrors', 'Artwork', 'Plants'] },
];

const sampleFurniture = [
  { id: '1', name: 'Modern Sofa', category: 'seating', price: 899, dimensions: { width: 2.4, height: 0.8, depth: 0.9 }, imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea970?w=200' },
  { id: '2', name: 'Scandinavian Chair', category: 'seating', price: 299, dimensions: { width: 0.7, height: 0.8, depth: 0.7 }, imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=200' },
  { id: '3', name: 'Coffee Table', category: 'tables', price: 349, dimensions: { width: 1.2, height: 0.4, depth: 0.6 }, imageUrl: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=200' },
  { id: '4', name: 'Floor Lamp', category: 'lighting', price: 129, dimensions: { width: 0.3, height: 1.5, depth: 0.3 }, imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200' },
  { id: '5', name: 'Bookshelf', category: 'storage', price: 199, dimensions: { width: 0.8, height: 2.0, depth: 0.3 }, imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=200' },
];

export default function RoomEditor() {
  const { designId } = useParams();
  const navigate = useNavigate();
  const { currentDesign, setCurrentDesign, isSidebarOpen, toggleSidebar, isPropertiesOpen, toggleProperties, viewMode, setViewMode } = useAppStore();
  
  const [selectedCategory, setSelectedCategory] = useState('seating');
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [selectedTool, setSelectedTool] = useState<'select' | 'wall' | 'furniture'>('furniture');

  return (
    <div className="h-screen bg-surface flex overflow-hidden">
      {/* Left Sidebar - Furniture Library */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 0 }}
        className="bg-elevated border-r border-border overflow-hidden flex flex-col"
      >
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-primary">Furniture Library</h2>
            <button onClick={toggleSidebar} className="p-1 hover:bg-surface rounded">
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search furniture..."
              className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {furnitureCategories.map(cat => (
            <div key={cat.id} className="border-b border-border">
              <button
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                className={`w-full px-4 py-3 text-left font-medium flex justify-between items-center ${
                  selectedCategory === cat.id ? 'bg-surface' : ''
                }`}
              >
                {cat.name}
                <ChevronRight 
                  size={16} 
                  className={`transition-transform ${selectedCategory === cat.id ? 'rotate-90' : ''}`} 
                />
              </button>
              
              {selectedCategory === cat.id && (
                <div className="px-4 pb-4 space-y-2">
                  {sampleFurniture.filter(f => f.category === cat.id).map(item => (
                    <div
                      key={item.id}
                      draggable
                      className="flex gap-3 p-2 rounded-lg hover:bg-surface cursor-grab active:cursor-grabbing"
                    >
                      <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-primary truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">${item.price}</p>
                        <p className="text-xs text-gray-400">{item.dimensions.width}m × {item.dimensions.depth}m</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.aside>

      {/* Main Canvas Area */}
      <main className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="bg-elevated border-b border-border px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-surface rounded-lg">
              <ChevronLeft size={20} />
            </button>
            <div className="h-6 w-px bg-border mx-2" />
            <button className="p-2 hover:bg-surface rounded-lg" title="Undo">
              <Undo size={18} />
            </button>
            <button className="p-2 hover:bg-surface rounded-lg" title="Redo">
              <Redo size={18} />
            </button>
            <div className="h-6 w-px bg-border mx-2" />
            <button 
              onClick={() => setShowGrid(!showGrid)}
              className={`p-2 rounded-lg ${showGrid ? 'bg-accent/10 text-accent' : 'hover:bg-surface'}`}
              title="Toggle Grid"
            >
              <Grid3X3 size={18} />
            </button>
            <button className="p-2 hover:bg-surface rounded-lg" title="Toggle Rulers">
              <Ruler size={18} />
            </button>
            <div className="h-6 w-px bg-border mx-2" />
            <div className="flex gap-1 bg-surface rounded-lg p-1">
              <button
                onClick={() => setViewMode('2D')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === '2D' ? 'bg-accent text-white' : 'hover:bg-white'
                }`}
              >
                2D
              </button>
              <button
                onClick={() => setViewMode('3D')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  viewMode === '3D' ? 'bg-accent text-white' : 'hover:bg-white'
                }`}
              >
                3D
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button onClick={() => setZoom(Math.max(50, zoom - 25))} className="p-2 hover:bg-surface rounded-lg">
                <ZoomOut size={18} />
              </button>
              <span className="text-sm font-medium w-12 text-center">{zoom}%</span>
              <button onClick={() => setZoom(Math.min(200, zoom + 25))} className="p-2 hover:bg-surface rounded-lg">
                <ZoomIn size={18} />
              </button>
            </div>
            <div className="h-6 w-px bg-border" />
            <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-opacity-90">
              <Save size={18} />
              Save
            </button>
            <button className="p-2 hover:bg-surface rounded-lg">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative">
          {viewMode === '3D' ? (
            <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
              <Sky sunPosition={[100, 20, 100]} />
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Grid args={[20, 20]} cellSize={0.5} cellThickness={0.5} cellColor="#6f6f6f" sectionSize={2} sectionThickness={1} sectionColor="#00B894" fadeDistance={30} fadeStrength={1} />
              <OrbitControls makeDefault />
              <RoomCanvas3D />
            </Canvas>
          ) : (
            <div className="w-full h-full bg-surface flex items-center justify-center">
              <div className="relative w-[600px] h-[400px] bg-white shadow-lg">
                <Grid pattern="dots" gap={20} className="absolute inset-0 opacity-20" />
                <div className="absolute inset-4 border-2 border-primary rounded">
                  <p className="absolute top-2 left-2 text-xs text-gray-400">2D Floor Plan View</p>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Bar */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-elevated rounded-xl shadow-lg px-4 py-2 flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-opacity-90">
              <Wand2 size={18} />
              AI Redesign
            </button>
            <div className="h-6 w-px bg-border" />
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-surface rounded-lg font-medium">
              <ShoppingCart size={18} />
              Shop This Look
            </button>
            <div className="text-sm text-gray-500">Auto-saved</div>
          </div>
        </div>
      </main>

      {/* Right Sidebar - Properties */}
      <motion.aside
        initial={false}
        animate={{ width: isPropertiesOpen ? 280 : 0 }}
        className="bg-elevated border-l border-border overflow-hidden flex flex-col"
      >
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-primary">Properties</h2>
            <button onClick={toggleProperties} className="p-1 hover:bg-surface rounded">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Position */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">Position</h3>
            <div className="grid grid-cols-3 gap-2">
              {['X', 'Y', 'Z'].map(axis => (
                <div key={axis}>
                  <label className="text-xs text-gray-400 block mb-1">{axis}</label>
                  <input
                    type="number"
                    defaultValue={0}
                    className="w-full px-2 py-1 border border-border rounded text-sm focus:outline-none focus:border-accent"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Rotation */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">Rotation</h3>
            <div className="flex gap-2">
              {[0, 90, 180, 270].map(deg => (
                <button
                  key={deg}
                  className="flex-1 py-2 border border-border rounded-lg text-sm hover:bg-surface hover:border-accent"
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>

          {/* Scale */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">Scale</h3>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              defaultValue={1}
              className="w-full accent-accent"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>50%</span>
              <span>100%</span>
              <span>200%</span>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-border space-y-2">
            <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-surface rounded-lg text-sm">
              <Copy size={16} />
              Duplicate
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-surface rounded-lg text-sm">
              <Layers size={16} />
              Bring to Front
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 text-red-600 rounded-lg text-sm">
              <Trash2 size={16} />
              Delete
            </button>
          </div>

          {/* AI Suggestions */}
          <div className="pt-4 border-t border-border">
            <h3 className="text-sm font-medium text-gray-500 mb-3">AI Suggestions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 bg-surface rounded-lg text-sm hover:bg-accent/10">
                ✨ Try a different color
              </button>
              <button className="w-full text-left px-3 py-2 bg-surface rounded-lg text-sm hover:bg-accent/10">
                ✨ Swap for similar item
              </button>
              <button className="w-full text-left px-3 py-2 bg-surface rounded-lg text-sm hover:bg-accent/10">
                ✨ Complete the look
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
