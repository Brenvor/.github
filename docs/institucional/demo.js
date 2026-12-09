'use strict';
for (const root of document.querySelectorAll('[data-demo]')) {
  const send=root.querySelector('[data-send]'), retry=root.querySelector('[data-retry]'), reset=root.querySelector('[data-reset]');
  const output=root.querySelector('[data-status]'), count=root.querySelector('[data-count]');
  const orderId='1042';
  const destination=new Set();
  let state='initial';
  function render(nextFocus) {
    output.textContent=root.dataset[state];
    count.textContent=String(destination.size);
    send.disabled=state!=='initial';
    retry.disabled=state==='initial';
    reset.disabled=state==='initial';
    if(nextFocus) nextFocus.focus();
  }
  send.addEventListener('click',()=>{destination.add(orderId);state='sent';render(retry);});
  retry.addEventListener('click',()=>{destination.add(orderId);state='retried';render();});
  reset.addEventListener('click',()=>{destination.clear();state='initial';render(send);});
  render();
}
