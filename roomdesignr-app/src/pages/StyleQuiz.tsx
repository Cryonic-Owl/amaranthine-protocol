import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../store/appStore';
import type { StyleType, RoomType, BudgetTier } from '../types';

const questions = [
  {
    id: 1,
    type: 'image-grid' as const,
    question: 'Which living room appeals to you most?',
    options: [
      { id: 'modern', label: 'Modern', value: 'Modern', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300' },
      { id: 'scandi', label: 'Scandinavian', value: 'Scandinavian', imageUrl: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=300' },
      { id: 'boho', label: 'Bohemian', value: 'Bohemian', imageUrl: 'https://images.unsplash.com/photo-1522444195799-478538b28883?w=300' },
      { id: 'industrial', label: 'Industrial', value: 'Industrial', imageUrl: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=300' },
    ],
  },
  {
    id: 2,
    type: 'image-grid' as const,
    question: 'Choose your ideal bedroom vibe:',
    options: [
      { id: 'minimalist', label: 'Minimalist', value: 'Minimalist', imageUrl: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=300' },
      { id: 'traditional', label: 'Traditional', value: 'Traditional', imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300' },
      { id: 'midcentury', label: 'Mid-Century', value: 'Mid-Century', imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300' },
      { id: 'coastal', label: 'Coastal', value: 'Coastal', imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=300' },
    ],
  },
  {
    id: 3,
    type: 'color-palette' as const,
    question: 'Select your preferred color palettes:',
    multiSelect: true,
    options: [
      { id: 'neutral', label: 'Neutrals', color: '#D4C5B9' },
      { id: 'earthy', label: 'Earthy', color: '#8B7355' },
      { id: 'cool', label: 'Cool Tones', color: '#74B9FF' },
      { id: 'warm', label: 'Warm Tones', color: '#FDCB6E' },
      { id: 'bold', label: 'Bold Colors', color: '#E17055' },
    ],
  },
  {
    id: 4,
    type: 'budget' as const,
    question: "What's your budget range?",
    options: [
      { id: 'budget', label: 'Budget-Friendly', value: '$', description: 'Under $1,000' },
      { id: 'moderate', label: 'Moderate', value: '$$', description: '$1,000 - $5,000' },
      { id: 'premium', label: 'Premium', value: '$$$', description: '$5,000 - $15,000' },
      { id: 'luxury', label: 'Luxury', value: '$$$$', description: '$15,000+' },
    ],
  },
  {
    id: 5,
    type: 'room-type' as const,
    question: 'Which rooms do you want to design?',
    multiSelect: true,
    options: [
      { id: 'living', label: 'Living Room', value: 'Living Room' },
      { id: 'bedroom', label: 'Bedroom', value: 'Bedroom' },
      { id: 'kitchen', label: 'Kitchen', value: 'Kitchen' },
      { id: 'office', label: 'Home Office', value: 'Home Office' },
      { id: 'dining', label: 'Dining Room', value: 'Dining Room' },
      { id: 'bathroom', label: 'Bathroom', value: 'Bathroom' },
    ],
  },
];

export default function StyleQuiz() {
  const navigate = useNavigate();
  const { setQuizProgress, setQuizAnswer, quizAnswers, setStyleProfile } = useAppStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Set<string>>(new Set());
  const [isCompleting, setIsCompleting] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSelect = (value: string) => {
    if (question.multiSelect) {
      const newSet = new Set(selectedAnswers);
      if (newSet.has(value)) {
        newSet.delete(value);
      } else {
        newSet.add(value);
      }
      setSelectedAnswers(newSet);
    } else {
      setSelectedAnswers(new Set([value]));
    }
  };

  const handleNext = () => {
    const answers = Array.from(selectedAnswers);
    setQuizAnswer(question.id.toString(), answers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswers(new Set());
    } else {
      completeQuiz();
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      const prevAnswers = quizAnswers[questions[currentQuestion - 1].id.toString()] || [];
      setSelectedAnswers(new Set(prevAnswers));
    }
  };

  const completeQuiz = () => {
    setIsCompleting(true);
    
    // Gather all style preferences
    const styles: StyleType[] = [];
    const colors: string[] = [];
    let budget: BudgetTier = '$$';
    const roomTypes: RoomType[] = [];

    Object.entries(quizAnswers).forEach(([qId, answers]) => {
      const q = questions.find(q => q.id.toString() === qId);
      if (!q) return;

      if (q.type === 'image-grid') {
        answers.forEach((a: string) => {
          const option = q.options.find(o => o.value === a);
          if (option && !styles.includes(option.value as StyleType)) {
            styles.push(option.value as StyleType);
          }
        });
      } else if (q.type === 'color-palette') {
        answers.forEach((a: string) => {
          const option = q.options.find(o => o.id === a);
          if (option) colors.push(option.color!);
        });
      } else if (q.type === 'budget') {
        budget = answers[0] as BudgetTier;
      } else if (q.type === 'room-type') {
        answers.forEach((a: string) => {
          const option = q.options.find(o => o.value === a);
          if (option) roomTypes.push(option.value as RoomType);
        });
      }
    });

    setTimeout(() => {
      setStyleProfile({ styles, colorPreferences: colors, budget, roomTypes });
      navigate('/dashboard');
    }, 2000);
  };

  const canProceed = selectedAnswers.size > 0;

  return (
    <div className="min-h-screen bg-surface/50 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-gradient-to-br from-primary/90 to-accent/90 z-0"
      />
      
      <div className="relative z-10 w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-white text-sm mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          {!isCompleting ? (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-elevated rounded-2xl shadow-2xl p-8"
            >
              <h2 className="text-2xl font-bold text-primary mb-6">{question.question}</h2>

              <div className={`grid ${
                question.type === 'color-palette' 
                  ? 'grid-cols-5 gap-4' 
                  : 'grid-cols-2 gap-4'
              }`}>
                {question.options.map((option) => {
                  const isSelected = selectedAnswers.has(option.id);
                  
                  if (question.type === 'color-palette') {
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        className={`aspect-square rounded-xl transition-all transform hover:scale-105 ${
                          isSelected 
                            ? 'ring-4 ring-accent scale-105' 
                            : 'ring-2 ring-transparent hover:ring-border'
                        }`}
                        style={{ backgroundColor: option.color }}
                      >
                        <span className="sr-only">{option.label}</span>
                      </button>
                    );
                  }

                  if (question.type === 'budget') {
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        className={`p-6 rounded-xl border-2 text-left transition-all ${
                          isSelected 
                            ? 'border-accent bg-accent/5' 
                            : 'border-border hover:border-accent/50'
                        }`}
                      >
                        <div className="text-2xl font-bold text-primary mb-1">{option.label}</div>
                        <div className="text-sm text-gray-500">{option.description}</div>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(option.value)}
                      className={`relative aspect-square rounded-xl overflow-hidden transition-all transform hover:scale-105 ${
                        isSelected 
                          ? 'ring-4 ring-accent scale-105' 
                          : 'ring-2 ring-transparent'
                      }`}
                    >
                      <img src={option.imageUrl} alt={option.label} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                        <span className="text-white font-semibold">{option.label}</span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="mt-8 flex justify-between items-center">
                <button
                  onClick={handleBack}
                  disabled={currentQuestion === 0}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    currentQuestion === 0 
                      ? 'text-gray-300 cursor-not-allowed' 
                      : 'text-primary hover:bg-surface'
                  }`}
                >
                  <ChevronLeft size={20} />
                  Back
                </button>

                <button
                  onClick={handleNext}
                  disabled={!canProceed}
                  className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                    canProceed 
                      ? 'bg-accent text-white hover:bg-opacity-90 hover:-translate-y-0.5' 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-elevated rounded-2xl shadow-2xl p-12 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-16 h-16 text-accent mx-auto mb-6" />
              </motion.div>
              <h2 className="text-2xl font-bold text-primary mb-2">
                Generating Your Style Profile...
              </h2>
              <p className="text-gray-600">
                Our AI is analyzing your preferences to create personalized recommendations.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
