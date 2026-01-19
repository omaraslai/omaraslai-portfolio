'use client';

import { useState } from 'react';

interface CodeExecutorProps {
  code: string;
  language: 'python' | 'javascript';
}

export default function CodeExecutor({ code, language }: CodeExecutorProps) {
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string>('');

  const executeJavaScript = async () => {
    setIsRunning(true);
    setError('');
    setOutput('');

    try {
      // Capture console.log output
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        logs.push(args.map(arg =>
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      };

      // Execute the code
      const result = eval(code);

      // Restore console.log
      console.log = originalLog;

      const output = logs.length > 0 ? logs.join('\n') :
                     result !== undefined ? String(result) :
                     'Code executed successfully';

      setOutput(output);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  const executePython = async () => {
    setIsRunning(true);
    setError('');
    setOutput('');

    try {
      // Load Pyodide if not already loaded
      if (!(window as any).pyodide) {
        setOutput('Loading Python environment...');
        const pyodide = await (window as any).loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
        });
        (window as any).pyodide = pyodide;
      }

      const pyodide = (window as any).pyodide;

      // Capture stdout
      const result = await pyodide.runPythonAsync(`
import sys
from io import StringIO

sys.stdout = StringIO()
${code}
sys.stdout.getvalue()
      `);

      setOutput(result || 'Code executed successfully');
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  const executeCode = language === 'python' ? executePython : executeJavaScript;

  return (
    <div className="code-cell">
      <div className="code-cell-input">
        <span className="code-cell-label">
          In [{language === 'python' ? 'py' : 'js'}]:
        </span>
        <pre className="hljs">
          <code>{code}</code>
        </pre>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-2 bg-gray-50 dark:bg-gray-900">
        <button
          onClick={executeCode}
          disabled={isRunning}
          className="px-4 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isRunning ? 'Running...' : 'Run'}
        </button>
      </div>

      {(output || error) && (
        <div className="code-cell-output">
          <span className="code-cell-label">Out:</span>
          <pre className={`mt-2 whitespace-pre-wrap font-mono text-sm ${error ? 'text-red-600 dark:text-red-400' : ''}`}>
            {error || output}
          </pre>
        </div>
      )}
    </div>
  );
}
