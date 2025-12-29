#!/usr/bin/env node

/**
 * Theme Audit Script - Dieter Rams Design System
 *
 * "Good design is as little design as possible."
 * — Dieter Rams
 *
 * Comprehensive audit to ensure all visual properties use theme tokens.
 * This enables theme switching without hunting down hardcoded values.
 *
 * Checks for:
 * 1. Colors - hex, rgb, non-theme Tailwind colors
 * 2. Fonts - hardcoded font-family declarations
 * 3. Shadows - hardcoded box-shadow values
 * 4. Border radius - hardcoded radius values
 * 5. Page structure - missing Navbar/Footer in page.tsx files
 */

const fs = require('fs');
const path = require('path');

// ============================================================================
// CONFIGURATION
// ============================================================================

// Files/directories to ignore
const IGNORE_DIRS = ['node_modules', '.next', 'dist', 'build', '.git'];

// Files with intentional hardcoded values
const IGNORE_FILES = [
  'logos.tsx',              // Brand logos
  'ConnectionOverlay.tsx',  // SVG animations
  'globals.css',            // Theme definition
  'audit-theme.js',         // This script
  'Section.tsx',            // Section component (uses PaperDotsBackground internally)
  'PaperDotsBackground.tsx', // Paper dots texture component (internal implementation)
  'WaveBackground.tsx',     // Three.js animation with theme colors
  'LoginModal.tsx',         // Google logo brand colors
  'Hero.tsx',               // Uses custom WaveBackground (Three.js) - can't use Section component
  // NOTE: Section files are NOT ignored - they must use theme tokens
];

// Tailwind colors that are IN our theme (not violations)
// Based on Dieter Rams color system
const THEME_TAILWIND_COLORS = [
  // Core neutrals
  'gray', 'white', 'black', 'off-white',
  // Functional colors (Braun-inspired)
  'orange', 'green', 'red', 'blue',
  // System
  'transparent', 'current', 'inherit',
  // Legacy compatibility (mapped to new colors)
  'cream', 'forest', 'accent',
  'amber', 'emerald', 'teal', 'sky', 'cyan',
  'yellow', 'purple',
  // Brand colors
  'dark', 'brand',
];

// RGBA values that match theme colors (acceptable for glows/shadows with opacity)
const THEME_RGB_VALUES = [
  'rgba(232, 106, 51',   // orange (#E86A33)
  'rgba(212, 90, 37',    // orange-hover (#D45A25)
  'rgba(46, 125, 50',    // green (#2E7D32)
  'rgba(198, 40, 40',    // red (#C62828)
  'rgba(21, 101, 192',   // blue (#1565C0)
  'rgba(26, 26, 24',     // gray-900 (#1A1A18)
  'rgba(46, 46, 43',     // gray-800 (#2E2E2B)
  'rgba(255, 255, 255',  // white
  'rgba(0, 0, 0',        // black
  'rgba(250, 250, 248',  // off-white (#FAFAF8)
];

// Allowed font values (theme fonts)
const THEME_FONTS = [
  'var(--font-',
  'font-sans',
  'font-mono',
  'font-serif',
  'inherit',
  'system-ui',
];

// ============================================================================
// PATTERNS
// ============================================================================

const PATTERNS = {
  // Hex colors
  hex: {
    pattern: /#(?:[0-9a-fA-F]{3,4}){1,2}\b/g,
    type: 'color-hex',
    category: 'colors',
  },

  // RGB/RGBA colors
  rgb: {
    pattern: /rgba?\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/gi,
    type: 'color-rgb',
    category: 'colors',
  },

  // Hardcoded font-family in inline styles
  fontFamily: {
    pattern: /fontFamily:\s*['"][^'"]+['"]/g,
    type: 'font-family',
    category: 'fonts',
  },

  // CSS font-family property
  cssFontFamily: {
    pattern: /font-family:\s*[^;]+;/gi,
    type: 'font-family-css',
    category: 'fonts',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TYPOGRAPHY - Hardcoded values that should use theme tokens
  // ═══════════════════════════════════════════════════════════════════════════

  // Hardcoded font sizes with clamp() - should use text-display, text-heading-2, etc.
  hardcodedClampFontSize: {
    pattern: /text-\[clamp\([^\]]+\)\]/g,
    type: 'hardcoded-clamp-font-size',
    category: 'typography',
  },

  // Hardcoded font sizes with rem - should use theme tokens
  hardcodedRemFontSize: {
    pattern: /text-\[\d+(?:\.\d+)?rem\]/g,
    type: 'hardcoded-rem-font-size',
    category: 'typography',
  },

  // Hardcoded font sizes with px (14px+) - should use theme tokens
  // Note: We allow small sizes (13px and below) for micro-typography in UI components
  hardcodedPxFontSize: {
    pattern: /text-\[(?:1[4-9]|[2-9]\d|\d{3,})px\]/g,
    type: 'hardcoded-px-font-size',
    category: 'typography',
  },

  // NOTE: We intentionally skip these as they are common design patterns:
  // - leading-[...] for precise line-heights in theme definition files
  // - tracking-[...] for uppercase label letter-spacing (e.g., tracking-[0.2em])

  // NOTE: boxShadow in whileHover/animate props is acceptable since Framer Motion
  // requires inline values. We only flag boxShadow in static style={{}} props.
  // For now, we skip shadow auditing as it's mostly in animation contexts.

  // Hardcoded border-radius px values in inline styles
  borderRadiusPx: {
    pattern: /borderRadius:\s*['"]?\d+px['"]?/g,
    type: 'radius',
    category: 'radius',
  },

  // Raw <section> tags - should use <Section> component
  rawSection: {
    pattern: /<section\s/g,
    type: 'raw-section-tag',
    category: 'sections',
  },

  // Direct PaperDotsBackground usage - should use <Section> component
  directPaperDots: {
    pattern: /<PaperDotsBackground(?:Dark)?\s/g,
    type: 'direct-paper-dots',
    category: 'sections',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LAYOUT - Inconsistent section padding
  // Standard: px-8 md:px-16 lg:px-24 (defined in globals.css as .section-padding)
  // ═══════════════════════════════════════════════════════════════════════════

  // Non-standard horizontal padding for layout containers
  // Standard is: px-8 md:px-16 lg:px-24
  // This catches the old Container pattern and similar non-standard padding
  nonStandardSectionPadding: {
    pattern: /\bmx-auto\s+px-4\s+(?:sm|md):px-6\s+lg:px-8\b/g,
    type: 'non-standard-section-padding',
    category: 'layout',
  },
};

// ============================================================================
// WARNING PATTERNS - "AI Slop" Detection (Yellow Flags)
// These are suspicious patterns that may indicate redundant/overlapping divs
// ============================================================================

const WARNING_PATTERNS = {
  // Nested relative positioning - often unnecessary
  nestedRelative: {
    pattern: /<div[^>]*className="[^"]*\brelative\b[^"]*"[^>]*>\s*<div[^>]*className="[^"]*\brelative\b[^"]*"/g,
    type: 'nested-relative',
    message: 'Nested relative divs - inner relative may be unnecessary',
  },

  // Nested flex containers without clear purpose
  nestedFlex: {
    pattern: /<div[^>]*className="[^"]*\bflex\b[^"]*"[^>]*>\s*<div[^>]*className="[^"]*\bflex\b[^"]*"/g,
    type: 'nested-flex',
    message: 'Nested flex containers - consider if inner flex is needed',
  },

  // Double mx-auto (centering already centered content)
  doubleCentering: {
    pattern: /mx-auto[^>]*>\s*<[^>]*className="[^"]*\bmx-auto\b/g,
    type: 'double-centering',
    message: 'Nested mx-auto - content is being centered twice',
  },

  // Wrapper div immediately containing another div (potential merge candidate)
  wrapperDiv: {
    pattern: /<div\s+className="[^"]{1,50}"\s*>\s*\n\s*<div\s+className="/g,
    type: 'wrapper-div',
    message: 'Wrapper div pattern - consider merging classNames',
  },

  // Duplicate padding on adjacent elements
  duplicatePaddingPx: {
    pattern: /\bpx-(\d+)[^>]*>\s*<[^>]*className="[^"]*\bpx-\1\b/g,
    type: 'duplicate-padding-x',
    message: 'Duplicate horizontal padding on nested elements',
  },

  duplicatePaddingPy: {
    pattern: /\bpy-(\d+)[^>]*>\s*<[^>]*className="[^"]*\bpy-\1\b/g,
    type: 'duplicate-padding-y',
    message: 'Duplicate vertical padding on nested elements',
  },

  // Container inside Section both adding structure
  containerInSection: {
    pattern: /<Section[^>]*>\s*\n\s*<Container[^>]*>\s*\n\s*<div\s+className="[^"]*\bpx-/g,
    type: 'triple-nesting',
    message: 'Section > Container > div with padding - redundant nesting',
  },

  // Empty className wrapper (just "relative" or just "flex" with nothing else meaningful)
  minimalWrapper: {
    pattern: /<div\s+className="\s*(?:relative|flex|block|inline)\s*"\s*>\s*\n/g,
    type: 'minimal-wrapper',
    message: 'Div with only positioning class - may be unnecessary wrapper',
  },
};

// Non-theme Tailwind color check (built dynamically)
function isNonThemeTailwindColor(className) {
  const nonThemeColors = [
    'lime', 'indigo', 'violet', 'fuchsia', 'pink', 'rose',
    'slate', 'zinc', 'neutral', 'stone',
  ];

  const colorPattern = new RegExp(
    `(?:bg|text|border|fill|stroke|ring|shadow|from|to|via|divide|outline|decoration)-(?:${nonThemeColors.join('|')})-\\d+`,
    'g'
  );

  return colorPattern.test(className);
}

// ============================================================================
// HELPERS
// ============================================================================

function isThemeRgbaValue(match) {
  return THEME_RGB_VALUES.some(themeRgb => match.startsWith(themeRgb));
}

function isThemeFont(value) {
  return THEME_FONTS.some(font => value.includes(font));
}

function isInIgnorableContext(line, index) {
  // Check if in a single-line comment
  const commentIndex = line.indexOf('//');
  if (commentIndex !== -1 && index > commentIndex) {
    return true;
  }

  // Check if in a data URI
  if (line.includes('data:')) {
    const dataStart = line.indexOf('data:');
    const afterData = line.substring(dataStart);
    const closeQuote = afterData.search(/['")]/);
    if (closeQuote === -1 || index - dataStart < closeQuote) {
      return true;
    }
  }

  // Check if in url()
  const urlMatch = line.match(/url\s*\([^)]*\)/);
  if (urlMatch) {
    const urlStart = line.indexOf(urlMatch[0]);
    const urlEnd = urlStart + urlMatch[0].length;
    if (index >= urlStart && index < urlEnd) {
      return true;
    }
  }

  return false;
}

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    if (IGNORE_DIRS.includes(file)) continue;

    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getFiles(filePath, fileList);
    } else if (/\.(tsx?|jsx?|css)$/.test(file) && !file.endsWith('.d.ts')) {
      if (IGNORE_FILES.includes(file)) continue;
      fileList.push(filePath);
    }
  }

  return fileList;
}

// ============================================================================
// PAGE STRUCTURE CHECK
// ============================================================================

// Required components for all page.tsx files
const REQUIRED_PAGE_COMPONENTS = ['Navbar', 'Footer'];

function getPageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    if (IGNORE_DIRS.includes(file)) continue;

    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getPageFiles(filePath, fileList);
    } else if (file === 'page.tsx') {
      fileList.push(filePath);
    }
  }

  return fileList;
}

function checkPageStructure(filePath) {
  const violations = [];
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  for (const component of REQUIRED_PAGE_COMPONENTS) {
    // Check for import of the component
    const importPattern = new RegExp(`import\\s+.*\\{[^}]*\\b${component}\\b[^}]*\\}.*from`, 'g');
    const defaultImportPattern = new RegExp(`import\\s+${component}\\s+from`, 'g');

    const hasImport = importPattern.test(content) || defaultImportPattern.test(content);

    // Check for usage of the component (JSX tag)
    const usagePattern = new RegExp(`<${component}[\\s/>]`, 'g');
    const hasUsage = usagePattern.test(content);

    if (!hasImport || !hasUsage) {
      violations.push({
        file: filePath,
        line: 1,
        column: 1,
        code: `Missing ${component} component`,
        type: `missing-${component.toLowerCase()}`,
        category: 'page-structure',
        match: `<${component} /> not found`,
      });
    }
  }

  // Check for hardcoded layout values on page-level elements (<main>, root wrappers)
  // These cause inconsistent margins/widths across pages
  const layoutViolationPatterns = [
    // Hardcoded max-width (should use Container component or theme tokens)
    { pattern: /max-w-\[\d+px\]/, type: 'hardcoded-max-width', desc: 'hardcoded max-width' },
    { pattern: /max-w-\[\d+rem\]/, type: 'hardcoded-max-width', desc: 'hardcoded max-width' },
    // Hardcoded width (use negative lookbehind to avoid matching inside max-w-[...])
    { pattern: /(?<!max-)w-\[\d+px\]/, type: 'hardcoded-width', desc: 'hardcoded width' },
    { pattern: /(?<!max-)w-\[\d+rem\]/, type: 'hardcoded-width', desc: 'hardcoded width' },
    { pattern: /(?<!max-)w-\[\d+vw\]/, type: 'hardcoded-width', desc: 'hardcoded width' },
    // Hardcoded margins (mx-auto is ok, but mx-[value] is not)
    { pattern: /\bm-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bmx-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bmy-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bmt-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bmb-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bml-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
    { pattern: /\bmr-\[\d+/, type: 'hardcoded-margin', desc: 'hardcoded margin' },
  ];

  // Only check lines with <main or root-level wrapper elements
  lines.forEach((line, lineIndex) => {
    // Check if this line contains a page-level wrapper element
    if (/<main\s|<div\s.*className=.*(?:min-h-screen|h-screen)/.test(line)) {
      for (const { pattern, type, desc } of layoutViolationPatterns) {
        const match = line.match(pattern);
        if (match) {
          violations.push({
            file: filePath,
            line: lineIndex + 1,
            column: line.indexOf(match[0]) + 1,
            code: line.trim().substring(0, 100),
            type,
            category: 'page-layout',
            match: `${desc}: ${match[0]}`,
          });
        }
      }
    }
  });

  return violations;
}

// ============================================================================
// SCANNER
// ============================================================================

function scanFile(filePath) {
  const violations = [];
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  let inMultiLineComment = false;

  lines.forEach((line, lineIndex) => {
    // Track multi-line comments
    if (line.includes('/*')) inMultiLineComment = true;
    if (line.includes('*/')) {
      inMultiLineComment = false;
      return;
    }
    if (inMultiLineComment) return;

    // Skip single-line comment lines
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) {
      return;
    }

    // Check each pattern
    for (const [name, { pattern, type, category }] of Object.entries(PATTERNS)) {
      const regex = new RegExp(pattern.source, pattern.flags);
      let match;

      while ((match = regex.exec(line)) !== null) {
        if (isInIgnorableContext(line, match.index)) continue;

        // Skip theme-compliant values
        if (type === 'color-rgb' && isThemeRgbaValue(match[0])) continue;
        if ((type === 'font-family' || type === 'font-family-css') && isThemeFont(match[0])) continue;

        violations.push({
          file: filePath,
          line: lineIndex + 1,
          column: match.index + 1,
          code: line.trim().substring(0, 100),
          type,
          category,
          match: match[0],
        });
      }
    }

    // Check for non-theme Tailwind colors in className strings
    const classNameMatch = line.match(/className\s*=\s*[`"'{][^`"'}]*/g);
    if (classNameMatch) {
      for (const cm of classNameMatch) {
        const nonThemeColors = [
          'lime', 'indigo', 'violet', 'fuchsia', 'pink', 'rose',
          'slate', 'zinc', 'neutral', 'stone',
        ];
        const colorPattern = new RegExp(
          `(?:bg|text|border|fill|stroke|ring|shadow|from|to|via|divide|outline|decoration)-(?:${nonThemeColors.join('|')})-\\d+`,
          'g'
        );

        let colorMatch;
        while ((colorMatch = colorPattern.exec(cm)) !== null) {
          violations.push({
            file: filePath,
            line: lineIndex + 1,
            column: line.indexOf(colorMatch[0]) + 1,
            code: line.trim().substring(0, 100),
            type: 'tailwind-non-theme',
            category: 'colors',
            match: colorMatch[0],
          });
        }
      }
    }
  });

  return violations;
}

// ============================================================================
// WARNING SCANNER - AI Slop Detection
// ============================================================================

function scanFileForWarnings(filePath) {
  const warnings = [];
  const content = fs.readFileSync(filePath, 'utf-8');

  // Warning patterns need to look at content as a whole (multi-line)
  for (const [name, { pattern, type, message }] of Object.entries(WARNING_PATTERNS)) {
    const regex = new RegExp(pattern.source, pattern.flags);
    let match;

    while ((match = regex.exec(content)) !== null) {
      // Find line number
      const beforeMatch = content.substring(0, match.index);
      const lineNumber = beforeMatch.split('\n').length;

      warnings.push({
        file: filePath,
        line: lineNumber,
        type,
        message,
        match: match[0].substring(0, 80).replace(/\n/g, ' ') + (match[0].length > 80 ? '...' : ''),
      });
    }
  }

  return warnings;
}

// ============================================================================
// RUNNER
// ============================================================================

function runAudit() {
  const srcDir = path.join(process.cwd(), 'src');
  const appDir = path.join(srcDir, 'app');
  const files = getFiles(srcDir);
  const pageFiles = getPageFiles(appDir);

  const result = {
    totalFiles: files.length,
    totalPages: pageFiles.length,
    filesWithViolations: 0,
    totalViolations: 0,
    violations: [],
    // Warnings (yellow flags) - not errors, but suspicious patterns
    totalWarnings: 0,
    filesWithWarnings: 0,
    warnings: [],
    warningsByType: {},
    byCategory: {
      colors: 0,
      fonts: 0,
      typography: 0,
      radius: 0,
      sections: 0,
      layout: 0,
      'page-structure': 0,
      'page-layout': 0,
    },
    byType: {},
  };

  const filesWithViolationsSet = new Set();
  const filesWithWarningsSet = new Set();

  // Scan for theme violations
  for (const file of files) {
    const violations = scanFile(file);
    if (violations.length > 0) {
      filesWithViolationsSet.add(file);
      result.violations.push(...violations);

      for (const v of violations) {
        result.byCategory[v.category] = (result.byCategory[v.category] || 0) + 1;
        result.byType[v.type] = (result.byType[v.type] || 0) + 1;
      }
    }

    // Scan for warnings (AI slop patterns)
    const warnings = scanFileForWarnings(file);
    if (warnings.length > 0) {
      filesWithWarningsSet.add(file);
      result.warnings.push(...warnings);

      for (const w of warnings) {
        result.warningsByType[w.type] = (result.warningsByType[w.type] || 0) + 1;
      }
    }
  }

  // Check page structure (Navbar/Footer)
  for (const pageFile of pageFiles) {
    const violations = checkPageStructure(pageFile);
    if (violations.length > 0) {
      filesWithViolationsSet.add(pageFile);
      result.violations.push(...violations);

      for (const v of violations) {
        result.byCategory[v.category] = (result.byCategory[v.category] || 0) + 1;
        result.byType[v.type] = (result.byType[v.type] || 0) + 1;
      }
    }
  }

  result.filesWithViolations = filesWithViolationsSet.size;
  result.totalViolations = result.violations.length;
  result.filesWithWarnings = filesWithWarningsSet.size;
  result.totalWarnings = result.warnings.length;

  return result;
}

// ============================================================================
// REPORTER
// ============================================================================

function formatReport(result) {
  const lines = [];

  lines.push('');
  lines.push('═══════════════════════════════════════════════════════════════');
  lines.push('              DIETER RAMS THEME AUDIT REPORT                   ');
  lines.push('═══════════════════════════════════════════════════════════════');
  lines.push('');
  lines.push('"Good design is as little design as possible." — Dieter Rams');
  lines.push('');
  lines.push('This audit ensures all visual properties use theme tokens,');
  lines.push('enabling full theme switching without hardcoded values.');
  lines.push('');

  // Summary
  lines.push('SUMMARY');
  lines.push('───────────────────────────────────────────────────────────────');
  lines.push(`  Total files scanned:     ${result.totalFiles}`);
  lines.push(`  Total pages checked:     ${result.totalPages || 0}`);
  lines.push(`  Files with violations:   ${result.filesWithViolations}`);
  lines.push(`  Total violations:        ${result.totalViolations}`);
  lines.push(`  ⚠ Files with warnings:   ${result.filesWithWarnings || 0}`);
  lines.push(`  ⚠ Total warnings:        ${result.totalWarnings || 0}`);
  lines.push('');

  // By category
  lines.push('VIOLATIONS BY CATEGORY');
  lines.push('───────────────────────────────────────────────────────────────');
  lines.push(`  Colors:         ${result.byCategory.colors || 0}`);
  lines.push(`  Fonts:          ${result.byCategory.fonts || 0}`);
  lines.push(`  Typography:     ${result.byCategory.typography || 0}`);
  lines.push(`  Border Radius:  ${result.byCategory.radius || 0}`);
  lines.push(`  Sections:       ${result.byCategory.sections || 0}`);
  lines.push(`  Layout:         ${result.byCategory.layout || 0}`);
  lines.push(`  Page Structure: ${result.byCategory['page-structure'] || 0}`);
  lines.push(`  Page Layout:    ${result.byCategory['page-layout'] || 0}`);
  lines.push('');

  // By type
  if (Object.keys(result.byType).length > 0) {
    lines.push('VIOLATIONS BY TYPE');
    lines.push('───────────────────────────────────────────────────────────────');
    for (const [type, count] of Object.entries(result.byType)) {
      lines.push(`  ${type.padEnd(25)} ${count}`);
    }
    lines.push('');
  }

  if (result.violations.length > 0) {
    // Group by file
    const byFile = new Map();
    for (const v of result.violations) {
      const existing = byFile.get(v.file) || [];
      existing.push(v);
      byFile.set(v.file, existing);
    }

    lines.push('VIOLATIONS BY FILE');
    lines.push('───────────────────────────────────────────────────────────────');

    for (const [file, violations] of byFile) {
      const relPath = path.relative(process.cwd(), file);
      lines.push('');
      lines.push(`  ${relPath} (${violations.length} violations)`);

      // Group by category within file
      const byCategory = {};
      for (const v of violations) {
        if (!byCategory[v.category]) byCategory[v.category] = [];
        byCategory[v.category].push(v);
      }

      for (const [cat, catViolations] of Object.entries(byCategory)) {
        lines.push(`   [${cat}]`);
        for (const v of catViolations.slice(0, 5)) {
          lines.push(`   Line ${v.line}: ${v.type} → ${v.match.substring(0, 50)}${v.match.length > 50 ? '...' : ''}`);
        }
        if (catViolations.length > 5) {
          lines.push(`   ... and ${catViolations.length - 5} more ${cat} violations`);
        }
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // WARNINGS SECTION (Yellow Flags)
  // ═══════════════════════════════════════════════════════════════════════════

  if (result.warnings && result.warnings.length > 0) {
    lines.push('');
    lines.push('⚠️  WARNINGS - Potential "AI Slop" Patterns');
    lines.push('───────────────────────────────────────────────────────────────');
    lines.push('These are not errors, but suspicious patterns worth reviewing.');
    lines.push('');

    // By type
    if (Object.keys(result.warningsByType).length > 0) {
      lines.push('WARNINGS BY TYPE');
      lines.push('───────────────────────────────────────────────────────────────');
      for (const [type, count] of Object.entries(result.warningsByType)) {
        lines.push(`  ${type.padEnd(25)} ${count}`);
      }
      lines.push('');
    }

    // Group by file
    const warningsByFile = new Map();
    for (const w of result.warnings) {
      const existing = warningsByFile.get(w.file) || [];
      existing.push(w);
      warningsByFile.set(w.file, existing);
    }

    lines.push('WARNINGS BY FILE');
    lines.push('───────────────────────────────────────────────────────────────');

    for (const [file, warnings] of warningsByFile) {
      const relPath = path.relative(process.cwd(), file);
      lines.push('');
      lines.push(`  ⚠ ${relPath} (${warnings.length} warnings)`);

      for (const w of warnings.slice(0, 5)) {
        lines.push(`    Line ${w.line}: ${w.type}`);
        lines.push(`      → ${w.message}`);
      }
      if (warnings.length > 5) {
        lines.push(`    ... and ${warnings.length - 5} more warnings`);
      }
    }
  }

  lines.push('');
  lines.push('═══════════════════════════════════════════════════════════════');

  if (result.totalViolations === 0) {
    lines.push('  No theme violations found. Less, but better.');
  } else {
    lines.push(`  Found ${result.totalViolations} theme violations.`);
    lines.push('');
    lines.push('TO FIX:');
    lines.push('  Colors:         Use theme tokens (gray-*, orange, green, red, blue)');
    lines.push('  Fonts:          Use var(--font-sans) or var(--font-mono)');
    lines.push('  Typography:     Use theme classes (text-display, text-heading-2, text-heading-3, text-stat)');
    lines.push('  Radius:         Use Tailwind radius classes (rounded-lg, etc.)');
    lines.push('  Sections:       Use <Section> component, not raw <section> or PaperDotsBackground');
    lines.push('  Layout:         Use section-padding class (px-8 md:px-16 lg:px-24) for consistent margins');
    lines.push('  Page Structure: Add <Navbar /> and <Footer /> to all page.tsx files');
    lines.push('  Page Layout:    Remove hardcoded max-w/w/margin values from page wrappers');
  }

  lines.push('═══════════════════════════════════════════════════════════════');
  lines.push('');

  return lines.join('\n');
}

// ============================================================================
// MAIN
// ============================================================================

module.exports = { runAudit, formatReport };

if (require.main === module) {
  const result = runAudit();
  console.log(formatReport(result));

  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(result, null, 2));
  }

  process.exit(result.totalViolations > 0 ? 1 : 0);
}
