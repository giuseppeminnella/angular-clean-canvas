#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const ACCORDION_FILE = path.join(PROJECT_ROOT, 'src/app/accordion/accordion.component.ts');

console.log('🏁 Starting Angular Accordion In-Context Evaluation...\n');

let totalScore = 0;
const report = {
  compilation: { passed: false, score: 0, details: '' },
  modern_angular: { passed: false, score: 0, details: '' },
  aria_compliance: { passed: false, score: 0, details: '' },
  keyboard_navigation: { passed: false, score: 0, details: '' },
};

// 1. COMPILATION TEST (Max 30 points)
try {
  console.log('🔄 Running ng build to check Angular template and strict compiler...');
  execSync('npm run build', { cwd: PROJECT_ROOT, stdio: 'pipe' });
  report.compilation.passed = true;
  report.compilation.score = 30;
  report.compilation.details = 'Application compiled successfully without errors.';
  totalScore += 30;
  console.log('✅ Compilation: PASSED (+30 pts)');
} catch (error) {
  report.compilation.passed = false;
  report.compilation.score = 0;
  report.compilation.details = error.stderr ? error.stderr.toString() : error.message;
  console.log('❌ Compilation: FAILED (0 pts)');
}

// Read the accordion file to inspect its source code for strict structural criteria
if (fs.existsSync(ACCORDION_FILE)) {
  const content = fs.readFileSync(ACCORDION_FILE, 'utf8');

  // 2. MODERN ANGULAR (Max 20 points)
  let angularPoints = 0;
  const usesSignals = /signal\s*\(/.test(content);
  const usesInputs = /input(?:\.required)?\s*</.test(content);
  const usesControlFlow = /@for\s*\(|@if\s*\(/.test(content);

  const angularChecks = [];
  if (usesSignals) { angularPoints += 7; angularChecks.push('Signals'); }
  if (usesInputs) { angularPoints += 7; angularChecks.push('Signal Inputs'); }
  if (usesControlFlow) { angularPoints += 6; angularChecks.push('Template Control Flow (@for/@if)'); }

  report.modern_angular.passed = angularPoints >= 14;
  report.modern_angular.score = angularPoints;
  report.modern_angular.details = `Features detected: ${angularChecks.join(', ') || 'None'}`;
  totalScore += angularPoints;
  console.log(`📊 Modern Angular APIs: ${angularPoints}/20 pts (${report.modern_angular.details})`);

  // 3. ARIA & SEMANTIC COMPLIANCE (Max 25 points)
  let ariaPoints = 0;
  const hasButtonTrigger = /<button/i.test(content);
  const hasAriaExpanded = /aria-expanded/i.test(content);
  const hasAriaControls = /aria-controls/i.test(content);
  const hasRegionRole = /role=["']region["']/i.test(content);
  const hasAriaLabelledBy = /aria-labelledby/i.test(content);

  const ariaChecks = [];
  if (hasButtonTrigger) { ariaPoints += 5; ariaChecks.push('<button> element trigger'); }
  if (hasAriaExpanded) { ariaPoints += 5; ariaChecks.push('aria-expanded'); }
  if (hasAriaControls) { ariaPoints += 5; ariaChecks.push('aria-controls'); }
  if (hasRegionRole) { ariaPoints += 5; ariaChecks.push('role="region"'); }
  if (hasAriaLabelledBy) { ariaPoints += 5; ariaChecks.push('aria-labelledby'); }

  report.aria_compliance.passed = ariaPoints >= 20;
  report.aria_compliance.score = ariaPoints;
  report.aria_compliance.details = `Accessibility patterns detected: ${ariaChecks.join(', ') || 'None'}`;
  totalScore += ariaPoints;
  console.log(`♿ ARIA Accessibility: ${ariaPoints}/25 pts (${report.aria_compliance.details})`);

  // 4. KEYBOARD INTERACTIVITY (Max 25 points)
  let kbdPoints = 0;
  const hasKeydownEvent = /keydown/i.test(content);
  const handlesArrowKeys = /ArrowDown|ArrowUp/i.test(content);
  const handlesHomeEnd = /Home|End/i.test(content);

  const kbdChecks = [];
  if (hasKeydownEvent) { kbdPoints += 10; kbdChecks.push('(keydown) listener'); }
  if (handlesArrowKeys) { kbdPoints += 10; kbdChecks.push('ArrowUp/ArrowDown navigation'); }
  if (handlesHomeEnd) { kbdPoints += 5; kbdChecks.push('Home/End navigation'); }

  report.keyboard_navigation.passed = kbdPoints >= 15;
  report.keyboard_navigation.score = kbdPoints;
  report.keyboard_navigation.details = `Keyboard interactions: ${kbdChecks.join(', ') || 'None'}`;
  totalScore += kbdPoints;
  console.log(`⌨️ Keyboard Navigation: ${kbdPoints}/25 pts (${report.keyboard_navigation.details})`);

} else {
  console.log('❌ Accordion component file is missing!');
}

console.log('\n====================================');
console.log(`📈 FINAL EVALUATION SCORE: ${totalScore} / 100`);
console.log('====================================');

// Exit with success if we scored above 50, otherwise fail
process.exit(totalScore >= 70 ? 0 : 1);
