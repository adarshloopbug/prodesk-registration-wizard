import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, AlertCircle } from 'lucide-react';

const step2Schema = z
  .object({
    email: z
      .string()
      .min(1, { message: 'Email is required' })
      .refine((val) => val.includes('@'), {
        message: "Email lacks an '@' symbol",
      })
      .refine(
        (val) => {
          // simple check for email format after @ check
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val);
        },
        { message: 'Please enter a valid email address (e.g., user@example.com)' }
      ),
    password: z
      .string()
      .min(8, { message: 'Password must be at least 8 characters long' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Confirm Password must match the primary password',
    path: ['confirmPassword'],
  });

export default function Step2AccountDetails({ data, onNext, onBack }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      email: data.email || '',
      password: data.password || '',
      confirmPassword: data.confirmPassword || '',
    },
    mode: 'onChange',
  });

  const onSubmit = (formData) => {
    onNext(formData);
  };

  const handleBackClick = () => {
    // Pass current input values back to parent so they persist if we click back
    onBack(getValues());
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="wizard-step-form">
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <div className="input-icon-wrapper">
          <Mail className="input-icon" size={18} />
          <input
            id="email"
            type="text"
            {...register('email')}
            className={errors.email ? 'input-error' : ''}
          />
        </div>
        {errors.email && (
          <span className="error-message">
            <AlertCircle size={13} style={{ flexShrink: 0 }} />
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <div className="input-icon-wrapper">
          <Lock className="input-icon" size={18} />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            {...register('password')}
            className={errors.password ? 'input-error' : ''}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && (
          <span className="error-message">
            <AlertCircle size={13} style={{ flexShrink: 0 }} />
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <div className="input-icon-wrapper">
          <Lock className="input-icon" size={18} />
          <input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            {...register('confirmPassword')}
            className={errors.confirmPassword ? 'input-error' : ''}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.confirmPassword && (
          <span className="error-message">
            <AlertCircle size={13} style={{ flexShrink: 0 }} />
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <div className="navigation-actions">
        <button
          type="button"
          className="btn btn-secondary btn-back"
          onClick={handleBackClick}
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          type="submit"
          className="btn btn-primary btn-next"
          disabled={!isValid}
        >
          Next Step
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </form>
  );
}
