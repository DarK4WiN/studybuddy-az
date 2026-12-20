import { Component, type ErrorInfo, type ReactNode } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

function getFallbackLang(): Language {
  try {
    const stored = window.localStorage.getItem('studybuddy_lang');
    if (stored === 'az' || stored === 'en' || stored === 'ru') return stored;
  } catch {
    // Ignore storage errors
  }
  return 'az';
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || '',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const t = TRANSLATIONS[getFallbackLang()].errors;
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-center">
            <h1 className="text-xl font-bold text-slate-900">{t.title}</h1>
            <p className="text-sm text-slate-600">{t.description}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#0B63F6] text-white text-sm font-semibold hover:bg-[#0952CC] cursor-pointer"
            >
              {t.reload}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
