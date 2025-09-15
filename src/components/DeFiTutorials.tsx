import React, { useState } from 'react';
import { BookOpen, Play, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Modal } from './ui/Modal';
import { ProgressBar } from './ui/ProgressBar';
import { useAppContext } from '../contexts/AppContext';
import { DeFiTutorial, TutorialStep } from '../types';

export const DeFiTutorials: React.FC = () => {
  const { tutorials, updateTutorialProgress } = useAppContext();
  const [selectedTutorial, setSelectedTutorial] = useState<DeFiTutorial | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'lending': return <TrendingUp className="w-5 h-5" />;
      case 'borrowing': return <BookOpen className="w-5 h-5" />;
      case 'staking': return <Clock className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const handleStartTutorial = (tutorial: DeFiTutorial) => {
    setSelectedTutorial(tutorial);
    setCurrentStepIndex(0);
  };

  const handleNextStep = () => {
    if (!selectedTutorial) return;
    
    const currentStep = selectedTutorial.steps[currentStepIndex];
    updateTutorialProgress(selectedTutorial.id, currentStep.id);
    
    if (currentStepIndex < selectedTutorial.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setSelectedTutorial(null);
      setCurrentStepIndex(0);
    }
  };

  const getCompletedStepsCount = (tutorial: DeFiTutorial) => {
    return tutorial.steps.filter(step => step.completed).length;
  };

  const getTutorialProgress = (tutorial: DeFiTutorial) => {
    return (getCompletedStepsCount(tutorial) / tutorial.steps.length) * 100;
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">DeFi Learning Center</h1>
        <p className="text-text-secondary">Master DeFi concepts with interactive tutorials</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((tutorial) => {
          const progress = getTutorialProgress(tutorial);
          const completedSteps = getCompletedStepsCount(tutorial);
          
          return (
            <Card key={tutorial.id} variant="elevated" className="p-6 hover:shadow-overlay transition-all duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(tutorial.category)}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                    {tutorial.difficulty}
                  </span>
                </div>
                <div className="flex items-center text-text-secondary text-sm">
                  <Clock className="w-4 h-4 mr-1" />
                  {tutorial.estimatedTime}
                </div>
              </div>

              <h3 className="text-xl font-bold text-text-primary mb-2">{tutorial.title}</h3>
              <p className="text-text-secondary mb-4">{tutorial.description}</p>

              <div className="mb-4">
                <div className="flex justify-between text-sm text-text-secondary mb-2">
                  <span>Progress</span>
                  <span>{completedSteps}/{tutorial.steps.length} steps</span>
                </div>
                <ProgressBar progress={progress} />
              </div>

              <Button 
                onClick={() => handleStartTutorial(tutorial)}
                className="w-full"
                variant={progress === 100 ? 'secondary' : 'primary'}
              >
                {progress === 100 ? (
                  <>
                    <CheckCircle className="mr-2 w-4 h-4" />
                    Review Tutorial
                  </>
                ) : progress > 0 ? (
                  <>
                    <Play className="mr-2 w-4 h-4" />
                    Continue
                  </>
                ) : (
                  <>
                    <Play className="mr-2 w-4 h-4" />
                    Start Tutorial
                  </>
                )}
              </Button>
            </Card>
          );
        })}
      </div>

      <Modal
        isOpen={!!selectedTutorial}
        onClose={() => setSelectedTutorial(null)}
        title={selectedTutorial?.title}
        className="max-w-lg"
      >
        {selectedTutorial && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-sm text-text-secondary mb-2">
                Step {currentStepIndex + 1} of {selectedTutorial.steps.length}
              </div>
              <ProgressBar progress={((currentStepIndex + 1) / selectedTutorial.steps.length) * 100} />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-text-primary">
                {selectedTutorial.steps[currentStepIndex]?.title}
              </h3>
              <p className="text-text-secondary">
                {selectedTutorial.steps[currentStepIndex]?.description}
              </p>

              {selectedTutorial.steps[currentStepIndex]?.action && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-800 font-medium">Action Required:</p>
                  <p className="text-blue-700">{selectedTutorial.steps[currentStepIndex].action}</p>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setSelectedTutorial(null)}
              >
                Exit Tutorial
              </Button>
              <Button onClick={handleNextStep}>
                {currentStepIndex === selectedTutorial.steps.length - 1 ? 'Complete' : 'Next Step'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};