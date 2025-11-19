/**
 * ProgressBar Component
 * Displays current step progress with visual indicators
 */

import { Check } from "lucide-react";

const ProgressBar = ({ currentStep, totalSteps, stepLabels }) => {
  const progressPercentage = (currentStep / (totalSteps - 1)) * 100;

  return (
    <div className="mb-8">
      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span className="text-xs font-semibold inline-block text-blue-600">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-blue-200">
          <div
            style={{ width: `${progressPercentage}%` }}
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out"
            role="progressbar"
            aria-valuenow={currentStep + 1}
            aria-valuemin="1"
            aria-valuemax={totalSteps}
          ></div>
        </div>

        <div className="flex justify-between mb-8">
          {stepLabels.map((label, step) => (
            <div key={step} className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                  step < currentStep
                    ? "bg-green-500 text-white"
                    : step === currentStep
                    ? "bg-blue-600 text-white ring-4 ring-blue-200"
                    : "bg-gray-200 text-gray-500"
                }`}
                aria-current={step === currentStep ? "step" : undefined}
              >
                {step < currentStep ? <Check className="w-5 h-5" /> : step + 1}
              </div>
              <div
                className={`text-xs mt-2 font-medium ${
                  step <= currentStep ? "text-gray-700" : "text-gray-400"
                }`}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
