import React from 'react';
import { CheckIcon } from '@heroicons/react/solid';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative">
            {index !== 0 && (
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="h-0.5 w-full bg-gray-300" />
              </div>
            )}
            <button
              type="button"
              className={`relative w-8 h-8 flex items-center justify-center ${
                currentStep > index ? 'bg-indigo-600' : 'bg-gray-200'
              } rounded-full group focus:outline-none`}
            >
              {currentStep > index ? (
                <CheckIcon className="w-5 h-5 text-white" aria-hidden="true" />
              ) : (
                <span className="text-sm font-medium text-gray-900">{index + 1}</span>
              )}
              <span className="sr-only">{step}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;