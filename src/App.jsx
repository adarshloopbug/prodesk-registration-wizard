import React, { useState } from 'react';
import Step1PersonalInfo from './components/Step1PersonalInfo';
import Step2AccountDetails from './components/Step2AccountDetails';
import Step3ReviewSubmit from './components/Step3ReviewSubmit';
import SuccessScreen from './components/SuccessScreen';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = (stepData) => {
    if (stepData) {
      setFormData((prev) => ({ ...prev, ...stepData }));
    }
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    setCurrentStep('success');
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      dob: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
    setCurrentStep(1);
  };

  return (
    <div className="wizard-app-container">
      <header className="wizard-app-header">
        <div className="logo-container">
          <span className="logo-icon">PD</span>
          <h1 className="wizard-logo">
            PRO<span>DESK</span>
          </h1>
        </div>
        <p className="wizard-tagline">Secure SaaS Platform Onboarding</p>
      </header>

      <main className="wizard-card-wrapper">
        <div className="wizard-card">
          {/* Horizontal progress bar for all screen widths */}
          {currentStep !== 'success' && (
            <ProgressBar currentStep={currentStep} orientation="horizontal" />
          )}

          <div className="wizard-step-content">
            {currentStep === 1 && (
              <div className="step-view-wrapper">
                <h2 className="step-title">Tell us about yourself</h2>
                <p className="step-description">
                  Please enter your personal details. This information helps us verify your identity.
                </p>
                <Step1PersonalInfo data={formData} onNext={handleNext} />
              </div>
            )}

            {currentStep === 2 && (
              <div className="step-view-wrapper">
                <h2 className="step-title">Secure your account</h2>
                <p className="step-description">
                  Configure your primary email address and establish a strong cryptographic password.
                </p>
                <Step2AccountDetails
                  data={formData}
                  onNext={handleNext}
                  onBack={handleBack}
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="step-view-wrapper">
                <h2 className="step-title">Review your details</h2>
                <p className="step-description">
                  Double-check all variables prior to submitting your registration request.
                </p>
                <Step3ReviewSubmit
                  data={formData}
                  onSubmit={handleSubmit}
                  onBack={() => handleBack()}
                />
              </div>
            )}

            {currentStep === 'success' && (
              <SuccessScreen onReset={handleReset} />
            )}
          </div>
        </div>
      </main>

      <footer className="wizard-app-footer">
        <p>© 2026 ProDesk Technologies Inc. All rights reserved.</p>
        <div className="footer-links">
          <a href="#terms">Terms of Service</a>
          <span>•</span>
          <a href="#privacy">Privacy Protocol</a>
        </div>
      </footer>
    </div>
  );
}
