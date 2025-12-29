function mudarFundo(valor) {
    var temp = parseFloat(valor);
    if (isNaN(temp)) {
        document.body.className = "ameno";
        return;
    }
    
    if (temp < 10) document.body.className = "frio";
    else if (temp > 30) document.body.className = "quente";
    else document.body.className = "ameno";
}

function mudarFundoF(valor) {
    var temp = parseFloat(valor);
    if (isNaN(temp)) {
        document.body.className = "ameno";
        return;
    }
    
    var celsius = (temp - 32) * 5/9;
    if (celsius < 10) document.body.className = "frio";
    else if (celsius > 30) document.body.className = "quente";
    else document.body.className = "ameno";
}

function mudarFundoK(valor) {
    var temp = parseFloat(valor);
    if (isNaN(temp)) {
        document.body.className = "ameno";
        return;
    }
    
    var celsius = temp - 273.15;
    if (celsius < 10) document.body.className = "frio";
    else if (celsius > 30) document.body.className = "quente";
    else document.body.className = "ameno";
}

function celsiusParaFahrenheit() {
    var celsius = parseFloat(document.getElementById("celsiusInput").value);
    
    if (isNaN(celsius)) {
        document.getElementById("resultCelsius").innerHTML = "Põe temperatura!";
        return;
    }
    
    var fahrenheit = (celsius * 9/5) + 32;
    document.getElementById("resultCelsius").innerHTML = 
        celsius + "°C = " + fahrenheit.toFixed(2) + "°F";
    
    console.log(celsius + "°C → " + fahrenheit.toFixed(2) + "°F");
}

function celsiusParaKelvin() {
    var celsius = parseFloat(document.getElementById("celsiusInput").value);
    
    if (isNaN(celsius)) {
        document.getElementById("resultCelsius").innerHTML = "Põe temperatura!";
        return;
    }
    
    var kelvin = celsius + 273.15;
    document.getElementById("resultCelsius").innerHTML = 
        celsius + "°C = " + kelvin.toFixed(2) + "K";
    
    console.log(celsius + "°C → " + kelvin.toFixed(2) + "K");
}

function fahrenheitParaCelsius() {
    var fahrenheit = parseFloat(document.getElementById("fahrenheitInput").value);
    
    if (isNaN(fahrenheit)) {
        document.getElementById("resultFahrenheit").innerHTML = "Põe temperatura!";
        return;
    }
    
    var celsius = (fahrenheit - 32) * 5/9;
    document.getElementById("resultFahrenheit").innerHTML = 
        fahrenheit + "°F = " + celsius.toFixed(2) + "°C";
    
    console.log(fahrenheit + "°F → " + celsius.toFixed(2) + "°C");
}

function fahrenheitParaKelvin() {
    var fahrenheit = parseFloat(document.getElementById("fahrenheitInput").value);
    
    if (isNaN(fahrenheit)) {
        document.getElementById("resultFahrenheit").innerHTML = "Põe temperatura!";
        return;
    }
    
    var kelvin = (fahrenheit - 32) * 5/9 + 273.15;
    document.getElementById("resultFahrenheit").innerHTML = 
        fahrenheit + "°F = " + kelvin.toFixed(2) + "K";
    
    console.log(fahrenheit + "°F → " + kelvin.toFixed(2) + "K");
}

function kelvinParaCelsius() {
    var kelvin = parseFloat(document.getElementById("kelvinInput").value);
    
    if (isNaN(kelvin)) {
        document.getElementById("resultKelvin").innerHTML = "Põe temperatura!";
        return;
    }
    
    if (kelvin < 0) {
        document.getElementById("resultKelvin").innerHTML = "Kelvin não pode ser negativo!";
        return;
    }
    
    var celsius = kelvin - 273.15;
    document.getElementById("resultKelvin").innerHTML = 
        kelvin + "K = " + celsius.toFixed(2) + "°C";
    
    console.log(kelvin + "K → " + celsius.toFixed(2) + "°C");
}

function kelvinParaFahrenheit() {
    var kelvin = parseFloat(document.getElementById("kelvinInput").value);
    
    if (isNaN(kelvin)) {
        document.getElementById("resultKelvin").innerHTML = "Põe temperatura!";
        return;
    }
    
    if (kelvin < 0) {
        document.getElementById("resultKelvin").innerHTML = "Kelvin não pode ser negativo!";
        return;
    }
    
    var fahrenheit = (kelvin - 273.15) * 9/5 + 32;
    document.getElementById("resultKelvin").innerHTML = 
        kelvin + "K = " + fahrenheit.toFixed(2) + "°F";
    
    console.log(kelvin + "K → " + fahrenheit.toFixed(2) + "°F");
}


function teclaEnter(event) {
    if (event.key === "Enter") {
        conversaoRapida();
    }
}
