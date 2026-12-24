import { newYearCopy, newYearTarget } from './newyear.js';

// A small paper card counting down to local midnight on New Year's Eve.
// Driven from the book's animation loop so previews and ?ny= stay in sync.
export function createCountdown({ preview = false, onMidnight } = {}) {
  const target = preview ? Date.now() + 1200 : newYearTarget();
  const host = document.getElementById('atlas');
  const root = document.createElement('div');
  root.id = 'countdown';
  root.className = 'countdown';
  root.setAttribute('role', 'timer');
  root.setAttribute('aria-label', newYearCopy.countdownLabel);
  root.innerHTML = '<span class="countdown-label"></span><span class="countdown-clock"></span>';
  root.querySelector('.countdown-label').textContent = newYearCopy.countdownLabel;
  const clock = root.querySelector('.countdown-clock');

  const toast = document.createElement('div');
  toast.className = 'midnight-toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = '<strong></strong><span></span><small></small>';
  toast.querySelector('strong').textContent = newYearCopy.midnightTitle;
  toast.querySelector('span').textContent = newYearCopy.midnightSub;
  const note = toast.querySelector('small');
  note.textContent = newYearCopy.midnightTicketNote || '';
  note.hidden = !note.textContent;
  host.append(root, toast);

  let fired = false, lastText = '', toastTimer = 0;
  const pad = n => String(n).padStart(2, '0');

  function midnight() {
    if (fired) return;
    fired = true;
    root.classList.remove('imminent');
    root.classList.add('midnight');
    clock.textContent = '00:00:00';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 7000);
    onMidnight?.();
  }

  function update(now = Date.now()) {
    if (fired) return;
    const ms = target - now;
    if (ms <= 0) { midnight(); return; }
    const total = Math.floor(ms / 1000);
    const days = Math.floor(total / 86400);
    const hh = Math.floor(total % 86400 / 3600);
    const mm = Math.floor(total % 3600 / 60);
    const ss = total % 60;
    const text = days > 0
      ? days + newYearCopy.daysUnit + ' ' + pad(hh) + ':' + pad(mm) + ':' + pad(ss)
      : pad(hh) + ':' + pad(mm) + ':' + pad(ss);
    if (text !== lastText) {
      lastText = text;
      clock.textContent = text;
      root.classList.toggle('imminent', ms < 60000);
    }
  }

  update();
  return { el: root, toast, update, get fired() { return fired; } };
}
