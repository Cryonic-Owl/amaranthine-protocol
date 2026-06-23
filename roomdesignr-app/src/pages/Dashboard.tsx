import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, MoreVertical, Search, LayoutGrid, List, Home, Image, Wand2, ShoppingBag, Settings, User, LogOut } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import type { RoomDesign } from '../types';

const sampleDesigns: RoomDesign[] = [
  {
    id: '1',
    name: 'Modern Living Room',
    roomType: 'Living Room',
    style: 'Modern',
    budget: '$$',
    furniture: [],
    walls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    isPublic: false,
    collaborators: [],
  },
  {
    id: '2',
    name: 'Cozy Bedroom',
    roomType: 'Bedroom',
    style: 'Scandinavian',
    budget: '$$$',
    furniture: [],
    walls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=400',
    isPublic: false,
    collaborators: [],
  },
  {
    id: '3',
    name: 'Home Office Setup',
    roomType: 'Home Office',
    style: 'Minimalist',
    budget: '$$',
    furniture: [],
    walls: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400',
    isPublic: true,
    collaborators: ['user1'],
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { designs, addDesign, setCurrentDesign } = useAppStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('my-designs');

  const allDesigns = designs.length > 0 ? designs : sampleDesigns;
  
  const filteredDesigns = allDesigns.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.roomType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNewDesign = () => {
    const newDesign: RoomDesign = {
      id: Date.now().toString(),
      name: 'Untitled Design',
      roomType: 'Living Room',
      style: 'Modern',
      budget: '$$',
      furniture: [],
      walls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      isPublic: false,
      collaborators: [],
    };
    addDesign(newDesign);
    setCurrentDesign(newDesign);
    navigate(`/editor/${newDesign.id}`);
  };

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Sidebar */}
      <aside className="w-60 bg-elevated border-r border-border fixed h-full">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">R</span>
            </div>
            <span className="text-xl font-semibold text-primary">RoomDesignr</span>
          </div>

          <nav className="space-y-2">
            {[
              { icon: Home, label: 'My Designs', id: 'my-designs' },
              { icon: Image, label: 'Templates', id: 'templates' },
              { icon: Wand2, label: 'AI Generator', id: 'ai-generator' },
              { icon: ShoppingBag, label: 'Shop', id: 'shop' },
              { icon: Settings, label: 'Settings', id: 'settings' },
            ].map(item => (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-accent/10 text-accent border-l-4 border-accent' 
                    : 'text-gray-600 hover:bg-surface'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-cool flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="flex-1">
              <p className="font-medium text-primary text-sm">John Doe</p>
              <p className="text-xs text-gray-500">Free Plan</p>
            </div>
            <LogOut size={18} className="text-gray-400 cursor-pointer hover:text-primary" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-60 flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-primary">Welcome back, John!</h1>
              <p className="text-gray-600 mt-1">Continue working on your designs</p>
            </div>
            <button
              onClick={handleNewDesign}
              className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Plus size={20} />
              New Design
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex justify-between items-center mb-6">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search designs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-accent text-white' : 'bg-elevated text-gray-600'}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-accent text-white' : 'bg-elevated text-gray-600'}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          {/* Design Grid */}
          {filteredDesigns.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
                <Home size={40} className="text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">No designs yet</h3>
              <p className="text-gray-600 mb-6">Create your first room design today!</p>
              <button
                onClick={handleNewDesign}
                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90"
              >
                Create Your First Design
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {filteredDesigns.map((design, i) => (
                <motion.div
                  key={design.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => {
                    setCurrentDesign(design);
                    navigate(`/editor/${design.id}`);
                  }}
                  className="group bg-elevated rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={design.thumbnail || 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400'}
                      alt={design.name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="bg-white text-primary px-6 py-2 rounded-lg font-semibold">
                        Edit Design
                      </button>
                    </div>
                    <div className="absolute top-2 right-2">
                      <button className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-primary mb-1">{design.name}</h3>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{design.roomType} • {design.style}</span>
                      <span>{design.budget}</span>
                    </div>
                    {design.collaborators.length > 0 && (
                      <div className="flex -space-x-2 mt-3">
                        {design.collaborators.map((c, i) => (
                          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-accent to-cool border-2 border-white" />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
