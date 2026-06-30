import React from 'react';

export default function ProgressBar({ currentStep }) {
  // Steps description
  const steps = [
    { number: 1, label: 'Personal Info' },
    { number: 2, label: 'Account Details' },
    { number: 3, label: 'Review' },
  ];

  // Calculate percentage fill
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="progress-bar-container">
      <div className="progress-bar-header">
        <span className="progress-step-indicator">
          Step {currentStep} of {steps.length}
        </span>
        <span className="progress-current-label">
          {steps[currentStep - 1]?.label || 'Done'}
        </span>
      </div>

      <div className="progress-track-wrapper">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        
        <div className="progress-nodes">
          {steps.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;
            return (
              <div
                key={step.number}
                className={`progress-node ${
                  isCompleted ? 'node-completed' : ''
                } ${isActive ? 'node-active' : ''}`}
              >
                <div className="node-dot">
                  {isCompleted ? (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    step.number
                  )}
                </div>
                <span className="node-label">{step.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
