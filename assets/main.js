document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
const buttons=document.querySelectorAll('[data-filter]'),cards=document.querySelectorAll('[data-categories]'),status=document.getElementById('filter-status');
buttons.forEach(btn=>btn.addEventListener('click',()=>{
  buttons.forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
  btn.classList.add('active');btn.setAttribute('aria-pressed','true');
  const f=btn.dataset.filter;let shown=0;
  cards.forEach(c=>{const show=f==='all'||c.dataset.categories.split(' ').includes(f);c.hidden=!show;if(show)shown++});
  if(status)status.textContent=shown+' guide'+(shown===1?'':'s')+' shown';
}));
