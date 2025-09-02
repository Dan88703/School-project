function checkTriangle() {
    let a = parseFloat(document.getElementById("sideA").value);
    let b = parseFloat(document.getElementById("sideB").value);
    let c = parseFloat(document.getElementById("sideC").value);
    let resultDiv = document.getElementById("triangleResult");

    if (a <= 0 || b <= 0 || c <= 0) {
        resultDiv.innerHTML = "Wszystkie boki muszą mieć wartość większą od zera!";
        return;
    }

    if (a + b > c && a + c > b && b + c > a) {
        let p = (a + b + c) / 2; 
        let area = Math.sqrt(p * (p - a) * (p - b) * (p - c)); 
        resultDiv.innerHTML = `Pole trójkąta wynosi: ${area.toFixed(2)} cm²`;
    } else {
        resultDiv.innerHTML = "Podane długości boków nie tworzą trójkąta!";
    }
}

// Zad2
function askOracle() {
    let probability = Math.floor(Math.random() * 101); 
    let resultDiv = document.getElementById("oracleResult");
    resultDiv.innerHTML = `Prawdopodobieństwo, że tak się stanie, wynosi ${probability}%`;
    if (probability <= 33) {
        resultDiv.className = 'result red';
    } else if (probability <= 66) {
        resultDiv.className = 'result yellow';
    } else {
        resultDiv.className = 'result green';
    }
}

// Zad3
function swapLetters() {
    let word1 = document.getElementById("word1").value;
    let word2 = document.getElementById("word2").value;
    let swapped = word2.charAt(0) + word1.slice(1) + " " + word1.charAt(0) + word2.slice(1);
    document.getElementById("wordSwapResult").innerHTML = swapped;
}

// Zad4
function analyzeText() {
    let text = document.getElementById("textInput").value;
    let resultDiv = document.getElementById("textAnalysisResult");

    let hasMinSix = text.length >= 6;
    let hasKot = text.toLowerCase().includes("kot");
    let startsWithUpper = /^[A-Z]/.test(text);

    if (hasMinSix && hasKot && startsWithUpper) {
        resultDiv.innerHTML = "TAK";
    } else if (hasMinSix || hasKot || startsWithUpper) {
        resultDiv.innerHTML = "CZĘŚCIOWO";
    } else {
        resultDiv.innerHTML = "NIE";
    }
}