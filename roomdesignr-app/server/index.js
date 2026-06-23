import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Sample furniture data
const furniture = [
  { id: '1', name: 'Modern Sofa', category: 'seating', price: 899, dimensions: { width: 2.4, height: 0.8, depth: 0.9 } },
  { id: '2', name: 'Scandinavian Chair', category: 'seating', price: 299, dimensions: { width: 0.7, height: 0.8, depth: 0.7 } },
  { id: '3', name: 'Coffee Table', category: 'tables', price: 349, dimensions: { width: 1.2, height: 0.4, depth: 0.6 } },
];

// API Routes
app.get('/api/furniture', (req, res) => {
  const { category, search } = req.query;
  let results = furniture;
  
  if (category) {
    results = results.filter(f => f.category === category);
  }
  if (search) {
    results = results.filter(f => 
      f.name.toLowerCase().includes(search.toString().toLowerCase())
    );
  }
  
  res.json(results);
});

app.post('/api/designs', (req, res) => {
  const { name, roomType, style, budget } = req.body;
  const design = {
    id: Date.now().toString(),
    name: name || 'Untitled Design',
    roomType,
    style,
    budget,
    furniture: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  res.status(201).json(design);
});

app.get('/api/designs/:id', (req, res) => {
  res.json({ message: 'Design retrieved', id: req.params.id });
});

app.put('/api/designs/:id', (req, res) => {
  res.json({ message: 'Design updated', id: req.params.id, ...req.body });
});

app.delete('/api/designs/:id', (req, res) => {
  res.json({ message: 'Design deleted', id: req.params.id });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`RoomDesignr API server running on http://localhost:${PORT}`);
});
