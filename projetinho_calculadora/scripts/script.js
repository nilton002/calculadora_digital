 // Estado da calculadora
    const state = {
      current: '0',
      previous: null,
      operator: null,
      replace: true, // se o próximo número deve substituir o current (após operador/igual)
    };

    const display = document.getElementById('display');
    const keys = document.getElementById('keys');

    function setDisplay(value){
      // normaliza: troca ponto por vírgula só na UI
      display.textContent = toLocale(value);
      fitText();
    }

    function toLocale(v){
      // mostra "," no display, mas mantém ponto internamente
      return String(v).replace('.', ',');
    }
    function fromLocale(v){
      return String(v).replace(',', '.');
    }

    function fitText(){
      // Ajusta a fonte para nunca "estourar" a caixa
      const wrap = display.parentElement; // .display-wrap
      let size = parseFloat(getComputedStyle(display).fontSize);
      const max = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs-max')) || 40;
      const min = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs-min')) || 18;

      // Primeiro tenta crescer até o máximo, caso tenha espaço
      while (display.scrollWidth <= wrap.clientWidth && size < max){
        size += 1; display.style.fontSize = size + 'px';
        if (display.scrollWidth > wrap.clientWidth) { size -= 1; break; }
      }
      // Depois, se estiver passando, diminui até caber
      while (display.scrollWidth > wrap.clientWidth && size > min){
        size -= 1; display.style.fontSize = size + 'px';
      }
    }

    function inputNumber(n){
      if (state.replace || state.current === '0') {
        state.current = String(n);
        state.replace = false;
      } else {
        state.current += String(n);
      }
      setDisplay(state.current);
    }

    function inputDot(){
      if (state.replace) {
        state.current = '0.';
        state.replace = false;
      } else if (!state.current.includes('.')) {
        state.current += '.';
      }
      setDisplay(state.current);
    }

    function setOperator(op){
      if (state.operator && !state.replace) {
        compute();
      }
      state.previous = state.current;
      state.operator = op;
      state.replace = true;
    }

    function compute(){
      if (state.previous === null || state.operator === null) return;
      const a = parseFloat(state.previous);
      const b = parseFloat(state.current);
      let r = 0;
      switch(state.operator){
        case '+': r = a + b; break;
        case '-': r = a - b; break;
        case '*': r = a * b; break;
        case '/': r = b === 0 ? NaN : a / b; break;
      }
      // Limpa ruído de ponto flutuante (ex.: 0.30000000004)
      r = parseFloat(r.toFixed(12));
      state.current = String(r);
      state.previous = null;
      state.operator = null;
      state.replace = true;
      setDisplay(state.current);
    }

    function clearAll(){
      state.current = '0'; state.previous = null; state.operator = null; state.replace = true; setDisplay(state.current);
     
    }

    function delOne(){
      if (state.replace) return; // nada a apagar
      if (state.current.length <= 1) {
        state.current = '0'; state.replace = true;
      } else {
        state.current = state.current.slice(0, -1);
      }
      setDisplay(state.current);
    }

    function invertSign(){
      if (state.current === '0') return;
      if (state.current.startsWith('-')) state.current = state.current.slice(1);
      else state.current = '-' + state.current;
      setDisplay(state.current);
    }

    function percent(){
      const n = parseFloat(state.current);
      state.current = String(parseFloat((n / 100).toFixed(12)));
      setDisplay(state.current);
    }

    async function copyToClipboard(){
      const text = display.textContent;
      try{
        await navigator.clipboard.writeText(text);
        flashLED();
      }catch(e){
        alert('Não foi possível copiar :(');
      }
    }

    function flashLED(){
      const led = document.querySelector('.led');
      if (!led) return;
      const prev = led.style.backgroundColor;
      led.style.background = '#37d6a7';
      setTimeout(()=> led.style.background = prev || '#263146', 300);
    }

    // Delegação de eventos dos botões
    keys.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button');
      if (!btn) return;
      const n = btn.dataset.num;
      const op = btn.dataset.op;
      const action = btn.dataset.action;

      if (n !== undefined) return inputNumber(n);
      if (op) return setOperator(op);

      switch(action){
        case 'dot': return inputDot();
        case 'equals': return compute();
        case 'clear': return clearAll();
        case 'del': return delOne();
        case 'invert': return invertSign();
        case 'percent': return percent();
        case 'copy': return copyToClipboard();
      }
    });

    // Suporte ao teclado
    window.addEventListener('keydown', (e) => {
      const k = e.key;
      if (/^[0-9]$/.test(k)) return inputNumber(k);
      if (k === ',' || k === '.') return inputDot();
      if (k === 'Enter' || k === '=') return compute();
      if (k === 'Backspace') return delOne();
      if (k === 'Escape') return clearAll();
      if (['+','-','*','/'].includes(k)) return setOperator(k);
    });

    // Inicializa
    setDisplay(state.current);
    window.addEventListener('resize', fitText);

