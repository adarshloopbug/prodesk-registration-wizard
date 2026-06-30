import React from 'react';
import { CheckCircle, Sparkles, RotateCcw } from 'lucide-react';

export default function SuccessScreen({ onReset }) {
  return (
    <div className="success-screen-wrapper">
      <div className="success-animation-container">
        <div className="success-checkmark-glow"></div>
        <CheckCircle size={72} strokeWidth={1.5} className="success-icon" />
      </div>

      <div className="success-header">
        <h2>Registration Complete</h2>
        <p className="success-subtitle">
          Your enterprise SaaS tenant has been provisioned and secured.
        </p>
      </div>

      <div className="success-details-card">
        <div className="detail-row">
          <Sparkles className="detail-icon" size={20} />
          <span>
            <strong>Tenant Node:</strong> prodesk-eu-prod-04<br />
            <strong>Status:</strong> Online / Healthy<br />
            Welcome! The console logs contain your registered telemetry payload.
          </span>
        </div>
      </div>

      <button onClick={onReset} className="btn btn-secondary btn-reset">
        <RotateCcw size={16} />
        Start New Onboarding
      </button>
    </div>
  );
}
