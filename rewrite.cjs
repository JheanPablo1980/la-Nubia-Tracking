const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `        onClearCanvas={() => {
          setStrokes([]);
          setCurrentAreaPoints([]);
          showToast('Trazos y marcas del plano limpiados'); }}
        onExportPDF={() => window.print()}`;

const replacement = `        onClearCanvas={() => {
          setStrokes([]);
          setCurrentAreaPoints([]);
          showToast('Trazos y marcas del plano limpiados');
        }}
        onExportPDF={() => window.print()}`;

code = code.replace(target, replacement);
fs.writeFileSync('src/App.tsx', code);
