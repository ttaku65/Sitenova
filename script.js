const toggle=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');if(toggle&&links){toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(el=>observer.observe(el));}else{revealItems.forEach(el=>el.classList.add('visible'));}const form=document.querySelector('#project-form');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('New project enquiry — Sitenova');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nBusiness: ${d.get('business')}\nBudget: ${d.get('budget')}\nProject: ${d.get('message')}`);const status=document.querySelector('.form-status');if(status)status.textContent='Opening your email app with your enquiry details.';window.location.href=`mailto:hello@sitenova.eu?subject=${subject}&body=${body}`;});}document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const previewProjects={
  tyche:{name:'TYCHE Beauty Bar',url:'https://ttaku65.github.io/Tyche-Beauty-Bar-/',address:'ttaku65.github.io/Tyche-Beauty-Bar-/'},
  elt:{name:'El Tiempo',url:'https://ttaku65.github.io/el-tiempo-bar-bistro/',address:'ttaku65.github.io/el-tiempo-bar-bistro/'},
  mojo:{name:'MOJO Restaurant',url:'https://ttaku65.github.io/Mojo-Restaurant/',address:'ttaku65.github.io/Mojo-Restaurant/'}
};
const previewTabs=document.querySelectorAll('[data-preview]');
const previewFrame=document.querySelector('#project-preview-frame');
const previewLink=document.querySelector('#preview-open-link');
const previewAddress=document.querySelector('#preview-address');
const previewPlaceholder=document.querySelector('#preview-placeholder');
previewTabs.forEach(tab=>tab.addEventListener('click',()=>{
  const project=previewProjects[tab.dataset.preview];
  if(!project||!previewFrame)return;
  previewTabs.forEach(item=>{const selected=item===tab;item.classList.toggle('active',selected);item.setAttribute('aria-selected',String(selected));});
  previewPlaceholder.innerHTML=`<span class="eyebrow">Live website preview</span><strong>${project.name}</strong><p>Loading the live project inside Sitenova.</p>`;
  previewFrame.src=project.url;
  previewLink.href=project.url;
  previewAddress.textContent=project.address;
}));
