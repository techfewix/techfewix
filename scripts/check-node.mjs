// React Router 8 needs Node >= 22.22; Vite 8 needs >= 20.19 / 22.12.
const [maj, min] = process.versions.node.split(".").map(Number);
if (maj < 22 || (maj === 22 && min < 22)) {
  console.error(`\nNode ${process.versions.node} is too old. This project needs Node 22.22+ (or 24 LTS).\nInstall the current LTS from https://nodejs.org (or run: nvm install 24 && nvm use) and try again.\n`);
  process.exit(1);
}
