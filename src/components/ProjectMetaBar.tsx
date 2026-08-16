import React from 'react';
import { ProjectMeta } from '../types';
import { UserCheck, Building2, Calendar, MapPin, Layers } from 'lucide-react';

interface ProjectMetaBarProps {
  meta: ProjectMeta;
  onChange: (meta: ProjectMeta) => void;
  totalElements: number;
  isMobileView?: boolean;
}

export const ProjectMetaBar: React.FC<ProjectMetaBarProps> = ({
  meta,
  onChange,
  totalElements,
  isMobileView
}) => {
  const handleInputChange = (field: keyof ProjectMeta, value: string) => {
    onChange({
      ...meta,
      [field]: value
    });
  };

  if (isMobileView) {
    return (
      <div className="stitch-surface-panel p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-1">
          <Building2 className="w-5 h-5 text-amber-500" />
          <h2 className="text-base font-bold text-slate-800 tracking-tight">Datos del Proyecto</h2>
        </div>
        
        <div className="flex flex-col gap-3">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-3">
            <div className="bg-sky-100 p-2 rounded-lg shrink-0">
              <UserCheck className="w-4 h-4 text-sky-600" />
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Inspector de Obra</label>
              <input
                type="text"
                value={meta.inspectorName}
                onChange={(e) => handleInputChange('inspectorName', e.target.value)}
                placeholder="Nombre del inspector"
                className="w-full bg-transparent border-none p-0 text-sm font-bold text-slate-800 focus:ring-0 placeholder:text-slate-300 truncate"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-3">
            <div className="bg-amber-100 p-2 rounded-lg shrink-0">
              <Building2 className="w-4 h-4 text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contratista / Frente</label>
              <input
                type="text"
                value={meta.contractorName}
                onChange={(e) => handleInputChange('contractorName', e.target.value)}
                placeholder="Empresa o Frente"
                className="w-full bg-transparent border-none p-0 text-sm font-bold text-slate-800 focus:ring-0 placeholder:text-slate-300 truncate"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-1 items-center gap-3 min-w-0">
              <div className="bg-emerald-100 p-2 rounded-lg shrink-0 hidden sm:block">
                <Calendar className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Fecha</label>
                <input
                  type="date"
                  value={meta.inspectionDate}
                  onChange={(e) => handleInputChange('inspectionDate', e.target.value)}
                  className="w-full bg-transparent border-none p-0 text-sm font-bold text-slate-800 focus:ring-0 truncate"
                />
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-1 items-center gap-3 min-w-0">
              <div className="bg-purple-100 p-2 rounded-lg shrink-0 hidden sm:block">
                <MapPin className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Sector/Ubicación</label>
                <input
                  type="text"
                  value={meta.sectorLocation}
                  onChange={(e) => handleInputChange('sectorLocation', e.target.value)}
                  placeholder="Ej: Zona Norte"
                  className="w-full bg-transparent border-none p-0 text-sm font-bold text-slate-800 focus:ring-0 placeholder:text-slate-300 truncate"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs relative">
      <div>
        <label className="text-slate-500 font-semibold mb-1 flex items-center gap-1">
          <UserCheck className="w-3.5 h-3.5 text-sky-600" />
          <span>Inspector de Obra:</span>
        </label>
        <input
          type="text"
          value={meta.inspectorName}
          onChange={(e) => handleInputChange('inspectorName', e.target.value)}
          placeholder="Nombre del inspector"
          className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium text-slate-800"
        />
      </div>

      <div>
        <label className="text-slate-500 font-semibold mb-1 flex items-center gap-1">
          <Building2 className="w-3.5 h-3.5 text-amber-600" />
          <span>Contratista / Frente:</span>
        </label>
        <input
          type="text"
          value={meta.contractorName}
          onChange={(e) => handleInputChange('contractorName', e.target.value)}
          placeholder="Empresa o Frente"
          className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium text-slate-800"
        />
      </div>

      <div>
        <label className="text-slate-500 font-semibold mb-1 flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
          <span>Fecha de Inspección:</span>
        </label>
        <input
          type="date"
          value={meta.inspectionDate}
          onChange={(e) => handleInputChange('inspectionDate', e.target.value)}
          className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium text-slate-800"
        />
      </div>

      <div>
        <label className="text-slate-500 font-semibold mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-purple-600" />
            <span>Ubicación / Sector:</span>
          </span>
          <span className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded font-bold">
            <Layers className="w-3 h-3 text-emerald-600" />
            {totalElements} elem.
          </span>
        </label>
        <input
          type="text"
          value={meta.sectorLocation}
          onChange={(e) => handleInputChange('sectorLocation', e.target.value)}
          placeholder="Ej: Manzana A - Lotes 1 al 12"
          className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium text-slate-800"
        />
      </div>
    </div>
  );
};
