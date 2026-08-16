import React from 'react';
import { Menu, Shield, HardHat, User, UserCheck, Sparkles } from 'lucide-react';
import { AuthUser } from '../types';

interface MobileTopBarProps {
  title?: string;
  subtitle?: string;
  currentUser: AuthUser | null;
  appMode: 'admin' | 'field';
  syncStatus: 'synced' | 'syncing' | 'offline';
  onOpenMenu: () => void;
  onOpenAuth: () => void;
  onOpenAiRecognition?: () => void;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  title = 'Control de Obra',
  subtitle = 'La Nubia',
  currentUser,
  appMode,
  syncStatus,
  onOpenMenu,
  onOpenAuth,
  onOpenAiRecognition
}) => {
  return (
    <header className="stitch-glass-header px-4 py-3 flex items-center justify-between lg:hidden shadow-sm -mt-2 -mx-2 sm:-mt-4 sm:-mx-4 mb-2 sm:mb-4 border-b border-slate-200">
      {/* Left: User Avatar & Status */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onOpenAuth}
          className="relative w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 active:scale-95 transition-transform shadow-sm"
        >
          {currentUser ? (
            <UserCheck className="w-5 h-5 text-indigo-600" />
          ) : (
            <User className="w-5 h-5 text-slate-400" />
          )}
          {/* Status Indicator */}
          <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
            syncStatus === 'synced' ? 'bg-emerald-500' : 
            syncStatus === 'syncing' ? 'bg-amber-500 animate-pulse' : 
            'bg-rose-500'
          }`} />
        </button>

        <div className="flex flex-col">
          <h1 className="text-sm font-extrabold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`stitch-badge text-[9px] px-1.5 py-0 ${appMode === 'field' ? 'stitch-badge-warning' : 'stitch-badge-brand'}`}>
              {appMode === 'field' ? <HardHat className="w-3 h-3 mr-0.5 inline" /> : <Shield className="w-3 h-3 mr-0.5 inline" />}
              {appMode === 'field' ? 'CAMPO' : 'ADMIN'}
            </span>
            <span className="text-[10px] text-slate-500 font-medium truncate">
              {subtitle}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {onOpenAiRecognition && appMode === 'admin' && (
          <button
            onClick={onOpenAiRecognition}
            className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm active:scale-95 transition-transform"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={onOpenMenu}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-transform"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
