// Relógio da capa: anda das 6 da tarde às 6 da manhã (1 hora do jogo a cada 4 s)
// e passa para a próxima noite, como no jogo.
(function () {
	const hora = document.getElementById("hora");
	const noite = document.getElementById("noite");
	let minutos = 18 * 60;
	let n = 1;
	function formatar(m) {
		const h24 = Math.floor(m / 60) % 24;
		const mm = m % 60;
		const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
		return String(h12).padStart(2, "0") + ":" + String(mm).padStart(2, "0") + (h24 < 12 ? " AM" : " PM");
	}
	setInterval(function () {
		minutos += 10;
		if (minutos >= 30 * 60) {
			minutos = 18 * 60;
			n = n % 6 + 1;
			noite.textContent = "NOITE " + n;
		}
		hora.textContent = formatar(minutos);
	}, 667);
})();

// Seções aparecendo ao rolar a página
(function () {
	const alvos = document.querySelectorAll(".capitulo, .carta, .pagina, .grade figure, .baixar, .creditos");
	if (!("IntersectionObserver" in window)) return;
	const obs = new IntersectionObserver(function (itens) {
		itens.forEach(function (i) {
			if (i.isIntersecting) {
				i.target.classList.add("visivel");
				obs.unobserve(i.target);
			}
		});
	}, { threshold: 0.15 });
	alvos.forEach(function (a) {
		a.classList.add("revelar");
		obs.observe(a);
	});
})();
