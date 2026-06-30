import React, { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, User, Mail, Calendar, Eye, EyeOff } from 'lucide-react';

export default function Step3ReviewSubmit({ data, onSubmit, onBack }) {
  const [showPasswordReview, setShowPasswordReview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate slight loading animation for enterprise quality
    setTimeout(() => {
      console.log('Final Registration Payload:', data);
      onSubmit();
    }, 800);
  };

  return (
    <div className="wizard-step-review">
      <div className="review-disclaimer">
        <ShieldCheck size={20} className="disclaimer-icon" />
        <p>Please review your details carefully before submitting.</p>
      </div>

      <div className="review-section">
        <h3 className="review-section-title">
          <User size={16} /> Personal Information
        </h3>
        <div className="review-grid">
          <div className="review-item">
            <span className="review-label">First Name</span>
            <span className="review-value">{data.firstName}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Last Name</span>
            <span className="review-value">{data.lastName}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Date of Birth</span>
            <span className="review-value">
              {data.dob ? new Date(data.dob).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }) : ''}
            </span>
          </div>
        </div>
      </div>

      <div className="review-section">
        <h3 className="review-section-title">
          <Mail size={16} /> Account Details
        </h3>
        <div className="review-grid">
          <div className="review-item full-width">
            <span className="review-label">Email Address</span>
            <span className="review-value">{data.email}</span>
          </div>
          <div className="review-item full-width password-review-item">
            <div>
              <span className="review-label">Password</span>
              <span className="review-value">
                {showPasswordReview ? data.password : '••••••••'}
              </span>
            </div>
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPasswordReview(!showPasswordReview)}
              aria-label={showPasswordReview ? 'Hide password' : 'Show password'}
            >
              {showPasswordReview ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="navigation-actions">
        <button
          type="button"
          className="btn btn-secondary btn-back"
          onClick={onBack}
          disabled={isSubmitting}
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          type="submit"
          className="btn btn-success btn-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="spinner"></span>
          ) : (
            <>
              <Check size={16} />
              Submit Registration
            </>
          )}
        </button>
      </form>
    </div>
  );
}
