const brightnessToggle = document.querySelector(`#brightnessToggle`);
const currentSignElement = document.querySelector(`#currentSign`);

brightnessToggle.addEventListener("click", () => {
	if (brightnessToggle.src.includes(`/img/lightmode.svg`)) {
		brightnessToggle.src = `/img/darkmode.svg`;
		const images = Array.from(document.querySelectorAll("img"));
		for (const image of images) {
			if (!(image.classList.contains("soulnestLogo"))) {
				image.style.filter = 'invert(80%)';
				console.log(image.style.filter)
			}
		}
	}
	else {
		brightnessToggle.src = `/img/lightmode.svg`;
		brightnessToggle.style.filter = '';
		const images = Array.from(document.querySelectorAll("img"));
		for (const image of images) {
			image.style.filter = '';
		}
	}
	switchTheme();
})

function switchTheme() {
	const x = document.querySelector('html');
	if (brightnessToggle.src.includes(`/img/lightmode.svg`)) {
		x.style.setProperty('--primary', 'rgb(233, 235, 255)');
		x.style.setProperty('--text', '#001c41');
		localStorage.setItem("selectedTheme", "light");
	}
	else {
		x.style.setProperty('--primary', 'rgb(3, 0, 15)');
		x.style.setProperty('--text', 'rgb(233, 235, 255)');
		localStorage.setItem("selectedTheme", "dark");
	}
}

document.addEventListener("DOMContentLoaded", () => {
	const savedValue = localStorage.getItem("selectedTheme");
	if (savedValue) {
		if (savedValue === "light") {
			brightnessToggle.src = `/img/lightmode.svg`;
			brightnessToggle.style.filter = '';
			const images = Array.from(document.querySelectorAll("img"));
			for (const image of images) {
				image.style.filter = '';
			}
		}
		else if (savedValue === "dark") {
			brightnessToggle.src = `/img/darkmode.svg`;
			const images = Array.from(document.querySelectorAll("img"));
			for (const image of images) {
				if (!(image.classList.contains("soulnestLogo"))) {
					image.style.filter = 'invert(80%)';
					console.log(image.style.filter)
				}
			}
		}
	}
	switchTheme();
});