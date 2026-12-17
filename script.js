// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const num = id => parseFloat(document.getElementById(id).value) || 0;
const set = (id, text) => { document.getElementById(id).textContent = text; };

// Monthly principal and interest for a loan amount
function monthlyPI(principal, annualRate, years) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  return r === 0 ? principal / n : principal * r / (1 - Math.pow(1 + r, -n));
}

// Payment calculator
const calc = document.getElementById('calc');
if (calc) {
  const update = () => {
    const principal = Math.max(num('price') - num('down'), 0);
    const pi = monthlyPI(principal, num('rate'), num('term') || 30);
    const ti = num('tax') / 12 + num('ins') / 12 + num('hoa');
    set('payment', money.format(pi + ti) + '/mo');
    set('pi', money.format(pi));
    set('ti', money.format(ti));
    set('loanAmount', money.format(principal));
  };
  calc.addEventListener('input', update);
  update();
}

// Affordability calculator: total debts at about 43% of gross monthly income
const afford = document.getElementById('afford');
if (afford) {
  const update = () => {
    const maxHousing = Math.max(num('a-income') / 12 * 0.43 - num('a-debts'), 0);
    const maxPI = Math.max(maxHousing - num('a-ti'), 0);
    const perDollar = monthlyPI(1, num('a-rate'), num('a-term') || 30);
    const loan = perDollar > 0 ? maxPI / perDollar : 0;
    set('a-price', money.format(loan + num('a-down')));
    set('a-payment', money.format(maxHousing) + '/mo');
  };
  afford.addEventListener('input', update);
  update();
}

document.getElementById('year').textContent = new Date().getFullYear();
