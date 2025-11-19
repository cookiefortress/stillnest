const brightnessToggle = document.querySelector(`#brightnessToggle`);
const currentSignElement = document.querySelector(`#currentSign`);

brightnessToggle.addEventListener("click", () => {
	if (brightnessToggle.src.includes(`/img/lightmode.svg`)) {
		brightnessToggle.src = `/img/darkmode.svg`;
		const images = Array.from(document.querySelectorAll("img"));
		for (const image of images) {
			if (!(image.classList.contains("stillnestLogo"))) {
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
		x.style.setProperty('--background', '#D5E5D5');
		x.style.setProperty('--backgroundGradientOne', '#c6bac6');
		x.style.setProperty('--backgroundGradientTwo', '#c8d3c2');
		x.style.setProperty('--shadow', 'black');
		x.style.setProperty('--text', '#001c41');
		localStorage.setItem("selectedTheme", "light");
	}
	else {
		x.style.setProperty('--background', 'rgb(3, 0, 15)');
		x.style.setProperty('--backgroundGradientOne', 'rgba(32, 3, 51, 1)');
		x.style.setProperty('--backgroundGradientTwo', 'rgba(52, 4, 52, 1)');
		x.style.setProperty('shadow', 'whitesmoke');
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
				if (!(image.classList.contains("stillnestLogo"))) {
					image.style.filter = 'invert(80%)';
					console.log(image.style.filter)
				}
			}
		}
	}
	switchTheme();
});