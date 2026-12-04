const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const form=document.querySelector('#project-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('New project enquiry — Sitenova');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nBusiness: ${d.get('business')}\nBudget: ${d.get('budget')}\nProject: ${d.get('message')}`);window.location.href=`mailto:hello@sitenova.eu?subject=${subject}&body=${body}`;const status=document.querySelector('.form-status');if(status)status.textContent='Your email app should open with your enquiry ready to send.';});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
