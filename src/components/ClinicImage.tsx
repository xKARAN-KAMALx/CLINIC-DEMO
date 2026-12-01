import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Karan Clinic',
  fallbackSubtitle = 'Multi-Specialty Care',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/50 to-slate-200 text-slate-700 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-teal-700/10 text-teal-800 flex items-center justify-center mb-3">
          <Stethoscope className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display font-semibold text-sm text-slate-900">{fallbackTitle}</p>
        <p className="text-xs text-slate-500 mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
