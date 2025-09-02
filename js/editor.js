(function () {
    const codeEditor = document.getElementById('codeEditor');
    const output = document.getElementById('output');

    const originalConsole = {
        log: console.log,
        error: console.error,
        warn: console.warn
    }

    function addToOutput(message, type = 'normal') {
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry log-${type}`;

        if (typeof message === 'object') {
            logEntry.textContent = JSON.stringify(message, null, 2);
        } else {
            logEntry.textContent = String(message);
        }

        output.appendChild(logEntry);
        output.scrollTop = output.scrollHeight;
    }

    console.log = function (...args) {
        originalConsole.log(...args);
        addToOutput(args.join(' '), 'normal');
    };

    console.error = function (...args) {
        originalConsole.error(...args);
        addToOutput('ERROR: ' + args.join(' '), 'error');
    };

    console.warn = function (...args) {
        originalConsole.warn(...args);
        addToOutput('WARNING: ' + args.join(' '), 'warn');
    };

    function runCode() {
        try {
            output.innerHTML = '';

            const code = codeEditor.value;
            if (code.trim()) {
                eval(code);
            }
        } catch (error) {
            addToOutput(error.message, 'error');
        }
    }

    function clearOutput() {
        output.innerHTML = '';
    }

    document.getElementById('runButton').addEventListener('click', runCode);
    document.getElementById('clearButton').addEventListener('click', clearOutput);
})()

