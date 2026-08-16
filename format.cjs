const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(/showToast\('Trazos y marcas del plano limpiados'\); \}\}/g, "showToast('Trazos y marcas del plano limpiados');\n        }}");
code = code.replace(/setIsScheduleProgressModalOpen\(true\); \}\}/g, "setIsScheduleProgressModalOpen(true);\n        }}");
code = code.replace(/setIsMemoriaModalOpen\(true\); \}\}/g, "setIsMemoriaModalOpen(true);\n        }}");
code = code.replace(/setCollapsedModules\(prev => \(\{ \.\.\.prev, sectors: false, summaryTable: false \}\)\);\n          \}\}\}/g, "setCollapsedModules(prev => ({ ...prev, sectors: false, summaryTable: false }));\n          }\n        }}");
code = code.replace(/showToast\('Modo Administrador activado \(Edición y Configuración\)'\);\n          \}\}\}/g, "showToast('Modo Administrador activado (Edición y Configuración)');\n          }\n        }}");
code = code.replace(/showToast\('Plano anotado generado y descargado en PNG'\);\n          \}\}\}/g, "showToast('Plano anotado generado y descargado en PNG');\n          }\n        }}");

fs.writeFileSync('src/App.tsx', code);
