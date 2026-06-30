import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Calendar, AlertCircle } from 'lucide-react';

const step1Schema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { message: 'First name must be at least 2 characters' })
    .max(50, { message: 'First name must be under 50 characters' })
    .regex(/^[A-Za-z\s\-']+$/, { message: 'First name can only contain letters, spaces, hyphens or apostrophes' }),
  lastName: z
    .string()
    .trim()
    .min(2, { message: 'Last name must be at least 2 characters' })
    .max(50, { message: 'Last name must be under 50 characters' })
    .regex(/^[A-Za-z\s\-']+$/, { message: 'Last name can only contain letters, spaces, hyphens or apostrophes' }),
  dob: z
    .string()
    .min(1, { message: 'Date of Birth is required' })
    .refine(
      (val) => {
        const date = new Date(val);
        const today = new Date();
        return date < today && date > new Date('1900-01-01');
      },
      { message: 'Date of Birth must be in the past' }
    ),
});

export default function Step1PersonalInfo({ data, onNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      dob: data.dob || '',
    },
    mode: 'onChange',
  });

  const onSubmit = (formData) => {
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="wizard-step-form">
      <div className="form-group-row">
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <div className="input-icon-wrapper">
            <User className="input-icon" size={18} />
            <input
              id="firstName"
              type="text"
              {...register('firstName')}
              className={errors.firstName ? 'input-error' : ''}
            />
          </div>
          {errors.firstName && (
            <span className="error-message">
              <AlertCircle size={13} style={{ flexShrink: 0 }} />
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <div className="input-icon-wrapper">
            <User className="input-icon" size={18} />
            <input
              id="lastName"
              type="text"
              {...register('lastName')}
              className={errors.lastName ? 'input-error' : ''}
            />
          </div>
          {errors.lastName && (
            <span className="error-message">
              <AlertCircle size={13} style={{ flexShrink: 0 }} />
              {errors.lastName.message}
            </span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="dob">Date of Birth</label>
        <div className="input-icon-wrapper">
          <Calendar className="input-icon" size={18} />
          <input
            id="dob"
            type="date"
            {...register('dob')}
            className={errors.dob ? 'input-error' : ''}
          />
        </div>
        {errors.dob && (
          <span className="error-message">
            <AlertCircle size={13} style={{ flexShrink: 0 }} />
            {errors.dob.message}
          </span>
        )}
      </div>

      <div className="navigation-actions">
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
