const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const publicDir = path.resolve(__dirname, '../public');
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs><linearGradient id="orange"><stop stop-color="#ff6500"/><stop offset="1" stop-color="#bd4109"/></linearGradient></defs>
    <rect width="1200" height="630" fill="#f7f8fb"/>
    <circle cx="1120" cy="125" r="265" fill="#fff2e8"/>
    <circle cx="1165" cy="150" r="180" fill="none" stroke="#ff6500" stroke-opacity=".16" stroke-width="2"/>
    <circle cx="1165" cy="150" r="110" fill="none" stroke="#ff6500" stroke-opacity=".18" stroke-width="2"/>
    <path d="M890 185h88v83h75v95h92" fill="none" stroke="#061f46" stroke-opacity=".12" stroke-width="3"/>
    <g fill="#ff6500"><circle cx="890" cy="185" r="7"/><circle cx="978" cy="268" r="7"/><circle cx="1053" cy="363" r="7"/></g>
    <rect x="60" y="43" width="344" height="112" rx="18" fill="white"/>
    <text x="64" y="216" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#bd4109">BUILT AROUND YOUR BUSINESS</text>
    <text x="60" y="302" font-family="Arial, sans-serif" font-size="69" font-weight="700" letter-spacing="-2" fill="#061f46">Software, Web &amp;</text>
    <text x="60" y="385" font-family="Arial, sans-serif" font-size="69" font-weight="700" letter-spacing="-2" fill="url(#orange)">AI Development.</text>
    <text x="64" y="447" font-family="Arial, sans-serif" font-size="23" fill="#5e697e">Custom software · Mobile apps · CRM · AI automation</text>
    <rect y="538" width="1200" height="92" fill="#061f46"/>
    <text x="64" y="594" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="white">OrbisNexa Technologies</text>
    <path d="M1060 584h54m-15-15 15 15-15 15" fill="none" stroke="#ff6500" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const logo = await sharp(path.join(publicDir, 'logo.png')).resize({width:310,height:100,fit:'inside'}).png().toBuffer();
  await sharp(Buffer.from(artwork)).composite([{input:logo,left:77,top:50}]).png().toFile(path.join(publicDir, 'social-preview.png'));
  console.log('Created public/social-preview.png (1200 × 630).');
}

main().catch(error=>{console.error(error);process.exitCode=1;});
