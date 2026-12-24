/**
 * Online Code Compiler Runner Engine (C++, Java, C#, PHP)
 * AI Free Calculator
 */

(function () {
  const codeEditor = document.getElementById('code-runner-input');
  const stdinInput = document.getElementById('code-runner-stdin');
  const runBtn = document.getElementById('code-runner-btn');
  const clearBtn = document.getElementById('code-runner-clear');
  const copyBtn = document.getElementById('code-runner-copy');
  const downloadBtn = document.getElementById('code-runner-download');
  const templateSelect = document.getElementById('code-runner-templates');
  const outputConsole = document.getElementById('code-runner-output');
  const statusBadge = document.getElementById('code-runner-status');
  const executionTimeEl = document.getElementById('code-runner-time');
  const languageMeta = document.body.getAttribute('data-tool-lang') || 'cpp';

  if (!codeEditor || !runBtn) return;

  // Tab key indent
  codeEditor.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = this.selectionStart;
      const end = this.selectionEnd;
      this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
      this.selectionStart = this.selectionEnd = start + 4;
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runBtn.click();
    }
  });

  if (templateSelect) {
    templateSelect.addEventListener('change', function () {
      if (window.__COMPILER_TEMPLATES && window.__COMPILER_TEMPLATES[this.value]) {
        codeEditor.value = window.__COMPILER_TEMPLATES[this.value];
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      codeEditor.value = '';
      outputConsole.textContent = 'Editor cleared. Execution unavailable; edit or download the source.';
      statusBadge.textContent = 'Editor only';
      statusBadge.className = 'text-xs px-2.5 py-1 rounded-full font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
      if (executionTimeEl) executionTimeEl.textContent = '0ms';
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(codeEditor.value).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = originalText), 2000);
      });
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      const extMap = { cpp: 'main.cpp', java: 'Main.java', csharp: 'Program.cs', php: 'index.php' };
      const filename = extMap[languageMeta] || 'source.txt';
      const blob = new Blob([codeEditor.value], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // Execution disabled until an isolated, resource-limited engine is verified.
  runBtn.disabled = true;
  runBtn.title = 'Execution temporarily unavailable';
  runBtn.textContent = 'Execution unavailable';
  const unavailable = 'Execution is unavailable. Edit, copy or download the source code and run it in a trusted local environment.';
  if (outputConsole) outputConsole.textContent = unavailable;
  if (statusBadge) statusBadge.textContent = 'Editor only';
})();
