// ===== Waveform bars: generate randomized heights/delays =====
function buildWaveform(el, count, minH, maxH){
  el.innerHTML = '';
  for(let i=0;i<count;i++){
    const bar = document.createElement('i');
    const h = Math.round(minH + Math.random()*(maxH-minH));
    bar.style.height = h + 'px';
    bar.style.animationDelay = (Math.random()*1.4).toFixed(2) + 's';
    bar.style.animationDuration = (1 + Math.random()*1.2).toFixed(2) + 's';
    el.appendChild(bar);
  }
}
document.querySelectorAll('.waveform').forEach(el=>{
  buildWaveform(el, parseInt(el.dataset.bars || '40', 10), 6, 46);
});
document.querySelectorAll('.wave-divider').forEach(el=>{
  buildWaveform(el, parseInt(el.dataset.bars || '60', 10), 4, 30);
});

// ===== Ticker: duplicate content for seamless loop =====
document.querySelectorAll('.ticker-track').forEach(track=>{
  track.innerHTML += track.innerHTML;
});

// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if(navToggle && mobileMenu){
  navToggle.addEventListener('click', ()=>{
    mobileMenu.classList.toggle('open');
  });
}

// ===== FAQ accordion =====
document.querySelectorAll('.acc-item').forEach(item=>{
  const trigger = item.querySelector('.acc-trigger');
  const panel = item.querySelector('.acc-panel');
  trigger.addEventListener('click', ()=>{
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item.open').forEach(o=>{
      if(o!==item){
        o.classList.remove('open');
        o.querySelector('.acc-panel').style.maxHeight = null;
      }
    });
    if(isOpen){
      item.classList.remove('open');
      panel.style.maxHeight = null;
    } else {
      item.classList.add('open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

// ===== Contact form (front-end only) =====
const contactForm = document.querySelector('#contact-form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    document.querySelector('.form-success').classList.add('show');
    contactForm.reset();
    document.querySelector('.form-success').scrollIntoView({behavior:'smooth', block:'center'});
  });
}
