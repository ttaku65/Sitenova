const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('span').textContent=open?'−':'+';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='+';}));}
const form=document.getElementById('enquiry-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Sitenova project enquiry — '+(d.get('business')||d.get('name')));const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nBusiness: ${d.get('business')||'Not provided'}\nBudget: ${d.get('budget')}\n\nProject details:\n${d.get('details')}`);window.location.href=`mailto:hello@sitenova.eu?subject=${subject}&body=${body}`;});}
const intro = document.getElementById("intro");
const enterButton = document.getElementById("enter-site");

if (intro && enterButton) {
  enterButton.addEventListener("click", () => {
    intro.classList.add("exit");
  });
}
