const today = new Date();

const day = today.getDate();
const month = today.getMonth() + 1;

let currentSign;

switch(true) {
	case ((month === 3 && day >= 21) || (month === 4 && day <= 19)): {
		currentSign = 'Aries';
		break;
	}
	case ((month === 4 && day >= 20) || (month === 5 && day <= 20)): {
		currentSign = 'Taurus';
		break;
	}
	case ((month === 5 && day >= 21) || (month === 6 && day <= 21)): {
		currentSign = 'Gemini';
		break;
	}
	case ((month === 6 && day >= 22) || (month === 7 && day <= 22)): {
		currentSign = 'Cancer';
		break;
	}
	case ((month === 7 && day >= 23) || (month === 8 && day <= 22)): {
		currentSign = 'Leo';
		break;
	}
	case ((month === 8 && day >= 23) || (month === 9 && day <= 22)): {
		currentSign = 'Virgo';
		break;
	}
	case ((month === 9 && day >= 23) || (month === 10 && day <= 23)): {
		currentSign = 'Libra';
		break;
	}
	case ((month === 10 && day >= 24) || (month === 11 && day <= 21)): {
		currentSign = 'Scorpio';
		break;
	}
	case ((month === 11 && day >= 22) || (month === 12 && day <= 21)): {
		currentSign = 'Sagittarius';
		break;
	}
	case ((month === 12 && day >= 22) || (month === 1 && day <= 19)): {
		currentSign = 'Capricorn';
		break;
	}
	case ((month === 1 && day >= 20) || (month === 2 && day <= 18)): {
		currentSign = 'Aquarius';
		break;
	}
	case ((month === 2 && day >= 19) || (month === 3 && day <= 20)): {
		currentSign = 'Pisces';
		break;
	}
}
const header = document.querySelector(".popupSign");
header.textContent = currentSign;

const paragraph = document.querySelector(".popupPara");


fetch('/scripts/json/astrology.json')
  .then(response => response.json())
  .then(data => {
	signDesc = data[currentSign].description;
	paragraph.textContent = `${currentSign} is the current zodiac sign! ${signDesc}`;
  })
  .catch(error => console.error('JSON error: ', error));

const signElement = document.querySelector("#currentSign");
signElement.src = `/img/${currentSign}.svg`;

function popup() {
  const popup = document.querySelector(".popuptext");
  popup.classList.toggle("show");
}