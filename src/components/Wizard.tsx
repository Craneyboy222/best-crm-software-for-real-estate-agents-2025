import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { label: string; content: JSX.Element }[];
}

export const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="p-4">
      <Stepper steps={steps.map(step => step.label)} currentStep={currentStep} />
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
      <div className="mt-4 flex justify-between">
        <button
          type="button"
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md"
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          type="button"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md"
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
        >
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;