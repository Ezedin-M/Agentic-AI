(function(){
  const display = document.getElementById('display');
  let expression = '';

  function updateDisplay(){
    display.textContent = expression === '' ? '0' : expression;
  }

  function append(char){
    if(expression === 'Error') expression = '';
    // prevent multiple leading zeros
    if(expression === '0' && char !== '.' && /\d/.test(char)) expression = char;
    else expression += char;
    updateDisplay();
  }

  function clearAll(){ expression = ''; updateDisplay(); }
  function backspace(){ expression = expression.slice(0,-1); updateDisplay(); }

  function safeEval(expr){
    // Replace visual operators if any
    expr = expr.replace(/[××]/g,'*').replace(/[÷∕]/g,'/');
    // Disallow anything but digits, operators, parentheses and dot
    if(!/^[0-9+\-*/().\s]*$/.test(expr)) throw new Error('Invalid characters');
    // Simple percent handling: convert `number%` to `(number/100)`
    expr = expr.replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
    // Evaluate with Function constructor (safer than eval and still minimal)
    // eslint-disable-next-line no-new-func
    const fn = new Function('return (' + expr + ')');
    return fn();
  }

  function calculate(){
    if(expression.trim() === '') return;
    try{
      const result = safeEval(expression);
      expression = String(result);
    }catch(e){
      expression = 'Error';
    }
    updateDisplay();
  }

  document.querySelectorAll('.key').forEach(btn => {
    btn.addEventListener('click', e => {
      const v = btn.getAttribute('data-value');
      const action = btn.getAttribute('data-action');
      if(action === 'clear') return clearAll();
      if(action === 'backspace') return backspace();
      if(action === 'equals') return calculate();
      if(action === 'percent') return append('%');
      if(v) append(v);
    });
  });

  // Keyboard support
  window.addEventListener('keydown', e => {
    const key = e.key;
    if(key === 'Enter') { e.preventDefault(); return calculate(); }
    if(key === 'Backspace') { e.preventDefault(); return backspace(); }
    if(key === 'Escape') { e.preventDefault(); return clearAll(); }
    if(/^[0-9]$/.test(key)) return append(key);
    if(key === '.') return append('.');
    if(key === '+' || key === '-' || key === '*' || key === '/') return append(key);
    if(key === '%') return append('%');
  });

  // Initialize
  updateDisplay();
})();
