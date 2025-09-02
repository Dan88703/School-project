function konwertujWzrost() {
    let wzrost = document.getElementById("wzrost").value;
    if (wzrost < 0 || wzrost === "") return;
    let cale = wzrost / 2.54;
    cale = Math.round(cale * 100) / 100; // 2 miejsca po przecinku
    document.querySelector("button[onclick='konwertujWzrost()']").textContent = cale + " cali";
  }

  function konwertujWage() {
    let waga = document.getElementById("waga").value;
    if (waga < 0 || waga === "") return;
    let funty = waga * 2.20462;
    funty = Math.round(funty);
    document.querySelector("button[onclick='konwertujWage()']").textContent = funty + " funtów";
  }
  //zad2
  function start() {
    let liczby = [];
    for (let i = 0; i < 5; i++) {
      let liczba = parseInt(prompt("Podaj cyfrę (" + (i + 1) + " z 5):"));
      if (isNaN(liczba)) {
        alert("To nie jest liczba!");
        i--; 
      } else {
        liczby.push(liczba);
      }
    }
    document.getElementById("wynik").innerText = "Przed sortowaniem: " + liczby.join(", ");
    for (let i = 0; i < liczby.length - 1; i++) {
      for (let j = 0; j < liczby.length - 1 - i; j++) {
        if (liczby[j] > liczby[j + 1]) {
          let temp = liczby[j];
          liczby[j] = liczby[j + 1];
          liczby[j + 1] = temp;
        }
      }
    }
    document.getElementById("wynik").innerText += "\nPo sortowaniu: " + liczby.join(", ");
  }
//zad3
let wygrane = 0;
let remisy = 0;
let przegrane = 0;

function zad3(userChoice) {
  let choices = ["Kamień", "Papier", "Nożyce"];
  let komputer = Math.floor(Math.random() * 3);

  let wynikText = "Ty: " + choices[userChoice] + " | Komputer: " + choices[komputer] + " → ";

  if (userChoice === komputer) {
    wynikText += "Remis!";
    remisy++;
  } else if (
    (userChoice === 0 && komputer === 2) ||
    (userChoice === 1 && komputer === 0) ||
    (userChoice === 2 && komputer === 1)
  ) {
    wynikText += "Wygrana!";
    wygrane++;
  } else {
    wynikText += "Przegrana!";
    przegrane++;
  }

  document.getElementById("wynik").textContent = wynikText;
  console.log("Wygrane: " + wygrane + ", Remisy: " + remisy + ", Przegrane: " + przegrane);
}

//zad4
const zdjecia = ["zdj1.jpg", "zdj2.jpg", "zdj3.jpg"];
const opisy = ["Opis zdjęcia 1", "Opis zdjęcia 2", "Opis zdjęcia 3"];
let index = 0;

function zmienZdjecie() {
  index++;
  if (index >= zdjecia.length) {
    index = 0;
  }
  document.getElementById("zdjecie").src = zdjecia[index];
  document.getElementById("opis").textContent = opisy[index];
}


setInterval(zmienZdjecie, 5000);

window.onload = zmienZdjecie;

//zad5

let stanKonta = 1000;

function zatwierdz() {
  const nazwa = document.getElementById("nazwa").value;
  const kwota = parseFloat(document.getElementById("kwota").value);
  const typ = document.getElementById("typ").value;

  if (nazwa === "" || isNaN(kwota) || kwota <= 0) {
    alert("Wprowadź poprawne dane!");
    return;
  }

  if (typ === "odejmij" && kwota > stanKonta) {
    alert("Nie masz tylu środków!");
    return;
  }

  const lista = document.getElementById("lista");
  const li = document.createElement("li");
  li.textContent = `${nazwa} - ${typ === "dodaj" ? "+" : "-"}${kwota} zł`;
  lista.appendChild(li);

  if (typ === "dodaj") {
    stanKonta += kwota;
  } else {
    stanKonta -= kwota;
  }

  document.getElementById("konto").textContent = `Aktualny stan konta: ${stanKonta} zł`;

  
  document.getElementById("nazwa").value = "";
  document.getElementById("kwota").value = "";
}

//zad6
function sprawdzRok() {
    let rok = parseInt(document.getElementById("rok").value);
    let wynik = "";

    if (isNaN(rok)) {
      wynik = "Podaj poprawny rok!";
    } else if (rok % 4 !== 0) {
      wynik = "Rok " + rok + " jest zwykły (nieprzestępny)";
    } else if (rok % 100 !== 0) {
      wynik = "Rok " + rok + " jest przestępny";
    } else if (rok % 400 !== 0) {
      wynik = "Rok " + rok + " jest zwykły (nieprzestępny)";
    } else {
      wynik = "Rok " + rok + " jest przestępny";
    }

    document.getElementById("wynik").textContent = wynik;
  }

  //zad7
  function wyswietl() {
    const tekst = document.getElementById("tekst").value;
    const czcionka = document.getElementById("czcionka").value;
    const rozmiar = document.getElementById("rozmiar").value;

    const div = document.getElementById("wynik");
    div.className = czcionka; 
    div.style.fontSize = rozmiar + "px";
    div.textContent = tekst;
  }

  //zad8
  let duration = 4; 

  function przyspiesz() {
    duration = duration / 2;
    if (duration < 0.1) {
      duration = 0.1;
    }
    document.getElementById("animowanyDiv").style.animationDuration = duration + "s";
    console.log("Nowy czas animacji:", duration + "s");
  }
  //zad9
  function zmienFiltr() {
    const blur = document.getElementById("blur").value;
    const sepia = document.getElementById("sepia").value;
    const brightness = document.getElementById("brightness").value;

    const filtr = `blur(${blur}px) sepia(${sepia}) brightness(${brightness})`;

    document.getElementById("foto").style.filter = filtr;
  }

  //zad10
  window.onload = function() {
    const ostatnieBMI = localStorage.getItem("bmi");
    if (ostatnieBMI) {
      alert("Twoje ostatnie BMI: " + ostatnieBMI);
    }
  }

  function obliczBMI() {
    const wzrost = parseFloat(document.getElementById("wzrost").value);
    const waga = parseFloat(document.getElementById("waga").value);

    if (isNaN(wzrost) || isNaN(waga) || wzrost <= 0 || waga <= 0) {
      alert("Wprowadź poprawne dane!");
      return;
    }

    const wzrostM = wzrost / 100;
    const bmi = waga / (wzrostM * wzrostM);
    const zaokr = bmi.toFixed(2);

    document.getElementById("wynik").textContent = "Twoje BMI wynosi: " + zaokr;

    // Zapisz BMI do localStorage
    localStorage.setItem("bmi", zaokr);
  }