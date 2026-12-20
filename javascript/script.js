function getChartTypes() {
	const uppercase = document.querySelector('#include_uppercase').checked;
	const lowercase = document.querySelector('#include_lowercase').checked;
	const number = document.querySelector('#include_number').checked;
	const specialCharacter = document.querySelector('#include_special_character').checked;

	const charTypes = [];

	if (uppercase) {
		charTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
	}

	if (lowercase) {
		charTypes.push('abcdefghijklmnopqrstuvwxyz');
	}

	if (number) {
		charTypes.push('0123456789');
	}
	if (specialCharacter) {
		charTypes.push('!@#$%¨&*()_+-=§´[]ªº°\\/\'":;,.');
	}

	return charTypes;
}

function getPasswordSize() {
	const size = document.querySelector('#size').value;
	if (isNaN(size) || size < 4 || size > 128) {
		message('Invalid size; enter a number between 3 and 128','rgba(217, 31, 68, 1.00)');

		// Toastify({
		// 	text: 'Tamanho inválido, digite um número entre 3 e 128',
		// 	duration: 3500,
		// 	style: {
		// 		background: 'rgba(217, 31, 68, 1.00)',
		// 		boxShadow: 'none'
		// 	}
		// }).showToast();
		// alert('Tamanho inválido, digite um número entre 3 e 128')
	}

	return size;
}

function generatePassword(size, charTypes) {
	let passwordGenerated = '';

	while (passwordGenerated.length < size) {
		passwordGenerated += randomCharType(charTypes);
	}

	return passwordGenerated;
}

function randomCharType(charTypes) {
	const randomIndex = Math.floor(Math.random() * charTypes.length);

	return charTypes[randomIndex][Math.floor(Math.random() * charTypes[randomIndex].length)];
}

function message(text, status = 'success') {
	Toastify({
		text: text,
		duration: 4100,
		style: {
			background: status === 'success' ? '#32CD32' : 'rgba(217, 31, 68, 1.00)',
			boxShadow: 'none',
		}
	}).showToast();
}

document.querySelector('#generate').addEventListener('click', function() {
	const size = getPasswordSize();
	const charTypes = getChartTypes();

	if(!size) {
		return;
	}
	if (!charTypes.length) {
		message('Select at least one character type!', '');
		return;
	}


	const passwordGenerated = generatePassword(size, charTypes);

	document.querySelector('#password_container').classList.add('show');
	document.querySelector('#password').textContent= passwordGenerated;

	// console.log(randomCharType(getChartTypes()));
	// console.log(generatePassword(getPasswordSize(), getChartTypes()));
});

document.querySelector('#copy').addEventListener('click', function() {
	navigator.clipboard.writeText(document.querySelector('#password').textContent);
	message('Password copied successfully!');
})
