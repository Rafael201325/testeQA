const fs = require('fs');
const path = require('path');

const pathsToClean = [
  path.join(__dirname, '..', 'cypress', 'reports'),
  path.join(__dirname, '..', 'cypress', 'screenshots'),
  path.join(__dirname, '..', 'cypress', 'videos'),
  path.join(__dirname, '..', 'cypress', 'downloads'),
];

pathsToClean.forEach((targetPath) => {
  fs.rmSync(targetPath, { recursive: true, force: true });
});

console.log('Evidencias e relatorios antigos removidos.');
