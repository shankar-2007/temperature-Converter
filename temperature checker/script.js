function convertTemp() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unitSelect").value;
  let result = document.getElementById("result");
  let thermometer = document.getElementById("thermometer");

  if (temp === "" || isNaN(temp)) {
    result.innerHTML = "❌ Please enter a valid number!";
    thermometer.style.color = "black";
    return;
  }

  temp = parseFloat(temp);
  let converted = "";

  if (unit === "celsius") {
    converted = `${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
  } 
  else if (unit === "fahrenheit") {
    converted = `${((temp - 32) * 5/9).toFixed(2)} °C | ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
  } 
  else if (unit === "kelvin") {
    converted = `${(temp - 273.15).toFixed(2)} °C | ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
  }

  result.innerHTML = `✅ Converted: ${converted}`;

  // 🌡 Change thermometer color based on Celsius
  let celsiusTemp = (unit === "celsius") ? temp : 
                    (unit === "fahrenheit") ? ((temp - 32) * 5/9) : 
                    (temp - 273.15);

  if (celsiusTemp <= 0) thermometer.style.color = "blue";      // Cold
  else if (celsiusTemp > 0 && celsiusTemp < 30) thermometer.style.color = "green"; // Normal
  else thermometer.style.color = "red"; // Hot
}

// 🔄 Swap between Celsius <-> Fahrenheit <-> Kelvin
function swapUnits() {
  let unitSelect = document.getElementById("unitSelect");
  if (unitSelect.value === "celsius") unitSelect.value = "fahrenheit";
  else if (unitSelect.value === "fahrenheit") unitSelect.value = "kelvin";
  else unitSelect.value = "celsius";

  convertTemp();
}