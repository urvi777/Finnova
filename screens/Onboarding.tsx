import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { ONBOARDING_DATA } from '../constants';
import { Button } from '../components/ui';

export const Onboarding: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < ONBOARDING_DATA.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-dark-bg">
      <div className="flex-1 relative">
        {/* Simple image placeholder since swiping requires complex touch handling libraries, we simulate slides */}
        <div className="h-3/5 w-full bg-primary-50 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden rounded-b-[3rem]">
           <img 
            src={ONBOARDING_DATA[currentStep].image} 
            alt="Onboarding" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent"></div>
        </div>

        <div className="px-8 pt-10 pb-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 transition-all duration-300">
            {ONBOARDING_DATA[currentStep].title}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
            {ONBOARDING_DATA[currentStep].description}
          </p>
        </div>
      </div>

      <div className="px-8 pb-10 flex flex-col gap-8">
        {/* Indicators */}
        <div className="flex justify-center gap-2">
          {ONBOARDING_DATA.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-2 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-8 bg-primary-600' : 'w-2 bg-gray-300 dark:bg-gray-700'}`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
            <button 
                onClick={onFinish}
                className="text-gray-500 dark:text-gray-400 font-semibold px-4 py-2"
            >
                Skip
            </button>
            
            <Button 
                onClick={handleNext} 
                className="rounded-full w-14 h-14 flex items-center justify-center p-0"
            >
                {currentStep === ONBOARDING_DATA.length - 1 ? <Check size={24} /> : <ChevronRight size={24} />}
            </Button>
        </div>
      </div>
    </div>
  );
};
