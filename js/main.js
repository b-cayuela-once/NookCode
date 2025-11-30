// Asegura año en footer y navegación suave
document.addEventListener('DOMContentLoaded', function(){
	// Año en footer
	const y = new Date().getFullYear();
	const el = document.getElementById('year');
	if(el) el.textContent = y;

	// Smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click', function(e){
			const target = document.querySelector(this.getAttribute('href'));
			if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
		});
	});

	// Basic client-side form validation (optional)
	const form = document.getElementById('contactForm');
	if(form){
		form.addEventListener('submit', function(e){
			// Let Netlify handle the form; simple check example
			const nombre = form.querySelector('input[name="nombre"]');
			if(nombre && nombre.value.trim().length < 2){
				e.preventDefault();
				alert('Por favor ingresa tu nombre completo.');
				nombre.focus();
			}
		});
	}
});
