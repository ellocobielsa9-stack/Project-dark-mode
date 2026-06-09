const btn=document.getElementById('btn-mode');
const pages=document.getElementById('pages');

btn.addEventListener('click', function(){

if (pages.classList.contains('dark')){
// Pasar a Claro
pages.classList.remove('dark');
pages.classList.add('light');
btn.textContent = '💀 Modo oscuro';
}
else{
// Pasar a Oscuro
pages.classList.remove('light');
pages.classList.add('dark');
btn.textContent = '🔆 Modo claro';
}



});