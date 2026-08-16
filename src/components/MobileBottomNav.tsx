import React from 'react';
import { LayoutGrid, Map as MapIcon, ClipboardList, Plus, Building2, Pencil, Edit3, Layers, Ruler } from 'lucide-react';

interface MobileBottomNavProps {
  appMode: 'admin' | 'field';
  activeTab: string;
  fieldMobileTab: 'both' | 'canvas' | 'bitacora';
  onSelectTab: (tab: 'dashboard' | 'planos' | 'bitacora' | 'both' | 'sectores' | 'medir') => void;
  
  // Admin only props
  onOpenQuickAdd?: () => void;
  
  // Field only props
  fieldActiveView?: 'planos' | 'bitacora' | 'editar' | 'medir';
  hasSelectedElement?: boolean;
  onOpenQuickEdit?: () => void;
  activeLayer?: 'civil' | 'electrica';
  onChangeActiveLayer?: (layer: 'civil' | 'electrica') => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  appMode,
  activeTab,
  fieldMobileTab,
  onSelectTab,
  onOpenQuickAdd,
  fieldActiveView = 'planos',
  hasSelectedElement = false,
  onOpenQuickEdit,
  activeLayer = 'civil',
  onChangeActiveLayer
}) => {
  if (appMode === 'field') {
    return (
      <nav className="stitch-mobile-nav lg:hidden">
        <button
          onClick={() => onSelectTab('planos')}
          className={`stitch-mobile-nav-item ${fieldActiveView === 'planos' ? 'active' : ''}`}
        >
          <Pencil className="stitch-mobile-nav-item-icon" />
          <span className="stitch-mobile-nav-item-label">Plano</span>
        </button>

        <button
          onClick={() => onSelectTab('bitacora')}
          className={`stitch-mobile-nav-item ${fieldActiveView === 'bitacora' ? 'active' : ''}`}
        >
          <ClipboardList className="stitch-mobile-nav-item-icon" />
          <span className="stitch-mobile-nav-item-label">Bitácora</span>
        </button>

        <button
          onClick={() => {
            if (onOpenQuickEdit) onOpenQuickEdit();
            else onSelectTab('bitacora');
          }}
          className={`stitch-mobile-nav-item ${fieldActiveView === 'editar' || hasSelectedElement ? 'active' : ''}`}
        >
          <div className="relative">
            <Edit3 className="stitch-mobile-nav-item-icon" />
            {hasSelectedElement && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse ring-2 ring-slate-950"></span>
            )}
          </div>
          <span className="stitch-mobile-nav-item-label">Editar</span>
        </button>

        <button
          onClick={() => onChangeActiveLayer && onChangeActiveLayer(activeLayer === 'civil' ? 'electrica' : 'civil')}
          className="stitch-mobile-nav-item"
        >
          <div className="relative">
            <Layers className={`stitch-mobile-nav-item-icon ${activeLayer === 'civil' ? 'text-amber-500' : 'text-cyan-500'}`} />
            <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
              activeLayer === 'civil' ? 'bg-amber-400' : 'bg-cyan-400'
            }`}></span>
          </div>
          <span className="stitch-mobile-nav-item-label">{activeLayer === 'civil' ? 'Civil' : 'Eléctrica'}</span>
        </button>

        <button
          onClick={() => onSelectTab('medir')}
          className={`stitch-mobile-nav-item ${fieldActiveView === 'medir' ? 'active' : ''}`}
        >
          <Ruler className="stitch-mobile-nav-item-icon" />
          <span className="stitch-mobile-nav-item-label">Medir</span>
        </button>
      </nav>
    );
  }

  // Admin Mode Nav
  const isDashboardActive = activeTab === 'dashboard' && fieldMobileTab === 'both';
  const isPlanosActive = activeTab === 'planos' || (fieldMobileTab === 'canvas' && activeTab !== 'dashboard');
  const isBitacoraActive = activeTab === 'bitacora' || (fieldMobileTab === 'bitacora' && activeTab !== 'dashboard');
  const isSectoresActive = activeTab === 'sectores';

  return (
    <nav className="stitch-mobile-nav lg:hidden">
      <button
        onClick={() => onSelectTab('dashboard')}
        className={`stitch-mobile-nav-item ${isDashboardActive ? 'active' : ''}`}
      >
        <LayoutGrid className="stitch-mobile-nav-item-icon" />
        <span className="stitch-mobile-nav-item-label">Panel</span>
      </button>

      <button
        onClick={() => onSelectTab('planos')}
        className={`stitch-mobile-nav-item ${isPlanosActive ? 'active' : ''}`}
      >
        <MapIcon className="stitch-mobile-nav-item-icon" />
        <span className="stitch-mobile-nav-item-label">Planos</span>
      </button>

      <button
        onClick={onOpenQuickAdd}
        className="relative -top-4 w-12 h-12 rounded-full bg-slate-900 text-white flex flex-col items-center justify-center shadow-lg hover:bg-slate-800 active:scale-95 transition-all border-4 border-white shrink-0 z-10"
      >
        <Plus className="w-5 h-5 stroke-[3]" />
      </button>

      <button
        onClick={() => onSelectTab('bitacora')}
        className={`stitch-mobile-nav-item ${isBitacoraActive ? 'active' : ''}`}
      >
        <ClipboardList className="stitch-mobile-nav-item-icon" />
        <span className="stitch-mobile-nav-item-label">Bitácora</span>
      </button>

      <button
        onClick={() => onSelectTab('sectores')}
        className={`stitch-mobile-nav-item ${isSectoresActive ? 'active' : ''}`}
      >
        <Building2 className="stitch-mobile-nav-item-icon" />
        <span className="stitch-mobile-nav-item-label">Sectores</span>
      </button>
    </nav>
  );
};
