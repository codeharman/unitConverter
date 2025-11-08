const text = document.querySelector('.input');
const button = document.querySelector('.convert');
const length = document.querySelector('.length');
const mass = document.querySelector('.mass');
const volume = document.querySelector('.volume');

function conversion() {
  const convert = parseFloat(text.value);

  if(isNaN(convert) || text.value.trim() === '') {
    alert('❌ Please enter a valid number!');
    return;
  } else {
    const volumeCon = `${convert} Volume = ${(convert * 0.26).toFixed(2)} Liters | ${convert} mass = ${(convert * 0.26 * 2).toFixed(2)} Gallons`
    const lengthCon = `${convert} Length = ${(convert * 3.28).toFixed(2)} Meter | ${convert} mass = ${(convert * 5 * 3.28).toFixed(2)} Feet`
    const massCon = `${convert} mass = ${(convert * 0.45).toFixed(2)} Kg | ${convert} mass = ${(convert * 2.20).toFixed(2)} pounds`
    mass.textContent = massCon
    length.textContent = lengthCon
    volume.textContent = volumeCon
  }
}

button.addEventListener('click', conversion)