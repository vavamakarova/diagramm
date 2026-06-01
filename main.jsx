*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --color-bg: #f9f9f8;
  --color-surface: #ffffff;
  --color-surface-2: #f4f4f2;
  --color-border: rgba(0, 0, 0, 0.1);
  --color-border-strong: rgba(0, 0, 0, 0.2);
  --color-text: #1a1a1a;
  --color-text-2: #555;
  --color-text-3: #999;
  --color-accent: #378ADD;
  --color-accent-light: #E6F1FB;
  --color-success: #0F6E56;
  --color-success-light: #E1F5EE;
  --color-warning: #854F0B;
  --color-warning-light: #FAEEDA;
  --color-error: #A32D2D;
  --color-error-light: #FCEBEB;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #111110;
    --color-surface: #1c1c1b;
    --color-surface-2: #252524;
    --color-border: rgba(255, 255, 255, 0.1);
    --color-border-strong: rgba(255, 255, 255, 0.2);
    --color-text: #f0f0ee;
    --color-text-2: #aaa;
    --color-text-3: #666;
    --color-accent: #5ba3e8;
    --color-accent-light: #0c2a42;
    --color-success: #1D9E75;
    --color-success-light: #042c1d;
    --color-warning: #EF9F27;
    --color-warning-light: #2a1a04;
    --color-error: #E24B4A;
    --color-error-light: #2a0c0c;
  }
}

html, body, #root {
  height: 100%;
  overflow: hidden;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-text);
  background: var(--color-bg);
  -webkit-font-smoothing: antialiased;
}

button {
  font-family: inherit;
  cursor: pointer;
}

input, textarea, select {
  font-family: inherit;
  font-size: 13px;
  color: var(--color-text);
  background: var(--color-surface);
  border: 0.5px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color 0.15s;
}

input:focus, textarea:focus, select:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(55, 138, 221, 0.12);
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-border-strong); border-radius: 3px; }
