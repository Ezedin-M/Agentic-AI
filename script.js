(function(){
  const displayMain = document.getElementById('displayMain');
  const displaySub = document.getElementById('displaySub');
  const geezToggle = document.getElementById('geezToggle');
  const geezField = document.getElementById('geezField');
  const normalField = document.getElementById('normalField');
  let expression = '';

  function updateDisplay(visual){
    if(typeof visual !== 'undefined'){
      displayMain.textContent = visual;
    } else {
      displayMain.textContent = expression === '' ? '0' : expression;
    }
  }

  function setSub(text){
    displaySub.textContent = text || '';
  }

  function append(char){
    if(expression === 'Error') expression = '';
    if(expression === '0' && char !== '.' && /\d/.test(char)) expression = char;
    else expression += char;
    updateDisplay();
    setSub('');
  }

  function clearAll(){ expression = ''; updateDisplay('0'); setSub(''); }
  function backspace(){ expression = expression.slice(0,-1); updateDisplay(); }
  function clearOutputs(){ if(geezField) geezField.value = ''; if(normalField) normalField.value = ''; }

  function safeEval(expr){
    expr = expr.replace(/[××]/g,'*').replace(/[÷∕]/g,'/');
    if(!/^[0-9+\-*/().\s%]*$/.test(expr)) throw new Error('Invalid characters');
    expr = expr.replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
    const fn = new Function('return (' + expr + ')');
    return fn();
  }

  // Ge'ez numeral mappings
  const GEEZ = {
    '\u1369':1,'\u136A':2,'\u136B':3,'\u136C':4,'\u136D':5,'\u136E':6,'\u136F':7,'\u1370':8,'\u1371':9,
    '\u1372':10,'\u1373':20,'\u1374':30,'\u1375':40,'\u1376':50,'\u1377':60,'\u1378':70,'\u1379':80,'\u137A':90,
    '\u137B':100,'\u137C':10000
  };

  const unitsRev = {
    1:'\u1369',2:'\u136A',3:'\u136B',4:'\u136C',5:'\u136D',6:'\u136E',7:'\u136F',8:'\u1370',9:'\u1371'
  };
  const tensRev = {
    10:'\u1372',20:'\u1373',30:'\u1374',40:'\u1375',50:'\u1376',60:'\u1377',70:'\u1378',80:'\u1379',90:'\u137A'
  };

  function numberToGeez(n){
    if(!isFinite(n)) return String(n);
    if(n === 0) return '0';
    let neg = n < 0;
    n = Math.abs(Math.trunc(n));
    let out = '';

    function below10000(num){
      let s = '';
      if(num >= 100){
        const h = Math.floor(num/100);
        if(h > 1) s += (h in unitsRev ? unitsRev[h] : numberToGeez(h)) + '\u137B';
        else s += '\u137B';
        num = num % 100;
      }
      if(num >= 10){
        const t = Math.floor(num/10)*10;
        if(t) s += (t in tensRev ? tensRev[t] : '');
        num = num % 10;
      }
      if(num >= 1){
        s += unitsRev[num];
      }
      return s;
    }

    if(n >= 10000){
      const block = Math.floor(n/10000);
      out += below10000(block) + '\u137C';
      n = n % 10000;
    }
    if(n > 0) out += below10000(n);
    return neg ? '-' + out : out;
  }

  function calculate(){
    if(expression.trim() === '') return;
    try{
      const result = safeEval(expression);
      expression = String(result);
      // Show geez if enabled
      if(geezToggle && geezToggle.checked && Number.isFinite(result)){
        const intPart = Math.trunc(result);
        const frac = Math.abs(result - intPart);
        if(frac === 0){
          const geez = numberToGeez(intPart);
          updateDisplay(geez);
          setSub(String(result));
          if(geezField) geezField.value = geez;
          if(normalField) normalField.value = String(result);
        } else {
          const geez = numberToGeez(intPart) + '.' + String(frac).slice(2);
          updateDisplay(geez);
          setSub(String(result));
          if(geezField) geezField.value = numberToGeez(intPart);
          if(normalField) normalField.value = String(result);
        }
      } else {
        updateDisplay(expression);
        setSub('');
        if(geezField) geezField.value = '';
        if(normalField) normalField.value = expression;
      }
    }catch(e){
      expression = 'Error';
      updateDisplay('Error');
      setSub('');
    }
  }

  document.querySelectorAll('.key').forEach(btn => {
    btn.addEventListener('click', e => {
      const v = btn.getAttribute('data-value');
      const action = btn.getAttribute('data-action');
      if(action === 'clear') { clearAll(); clearOutputs(); return; }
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
  setSub('');
  clearOutputs();
})();
