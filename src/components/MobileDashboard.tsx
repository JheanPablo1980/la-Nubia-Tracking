import React from 'react';
import { ProjectMetaBar } from './ProjectMetaBar';
import { KpiMetrics } from './KpiMetrics';
import { SectorCards } from './SectorCards';
import { ProjectMeta, InspectionElement, FilterState, AreaSector, AuthUser } from '../types';

interface MobileDashboardProps {
  projectMeta: ProjectMeta;
  setProjectMeta: (meta: ProjectMeta) => void;
  elements: InspectionElement[];
  filter: FilterState;
  setFilter: (filter: FilterState) => void;
  areas: AreaSector[];
  onEditArea: (areaId: number) => void;
  onDeleteArea: (areaId: number) => void;
  onDeleteAllAreas: () => void;
  onStartDemarcating: () => void;
  currentUser: AuthUser | null;
}

export const MobileDashboard: React.FC<MobileDashboardProps> = ({
  projectMeta,
  setProjectMeta,
  elements,
  filter,
  setFilter,
  areas,
  onEditArea,
  onDeleteArea,
  onDeleteAllAreas,
  onStartDemarcating,
  currentUser
}) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const name = currentUser?.fullName?.split(' ')[0] || currentUser?.email?.split('@')[0] || 'Administrador';

  return (
    <div className="flex flex-col gap-5 pb-4 pt-4 px-3 stitch-surface-main">
       <div className="mb-2">
         <h1 className="text-2xl font-black text-slate-900 tracking-tight">{getGreeting()}, {name}</h1>
         <p className="text-sm text-slate-500 font-medium">Resumen general del proyecto</p>
       </div>
       
       <ProjectMetaBar 
         meta={projectMeta} 
         onChange={setProjectMeta} 
         totalElements={elements.length} 
         isMobileView 
       />
       
       <KpiMetrics 
         elements={elements} 
         filter={filter} 
         onFilterChange={setFilter} 
         isMobileView 
       />
       
       <SectorCards 
          areas={areas} 
          elements={elements} 
          onEditArea={onEditArea}
          onDeleteArea={onDeleteArea}
          onDeleteAllAreas={onDeleteAllAreas}
          onStartDemarcating={onStartDemarcating}
          isMobileView
       />
    </div>
  );
};
