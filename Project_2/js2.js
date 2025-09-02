let text = "Nasze ceny , prosze wybrać  swój type :  1 noc = 200zl , 1 noc dzicko = 150px , rodzinna ot 1 - 3 dzieci + 2 dorosłch = 900zl , clasowa do 28czł = 3000zl(143zl z cłowieka) vip = 150% syn pryzedenda = za darmo "






let outputElement = document.getElementById("textTablica");

outputElement.style.cssText = `
  background-color: black;
  font-size: 40px;
  color: white;
`;


function showText(letterIndex) {
  if (letterIndex >= text.length) {
    return;
  }

  const letter = text[letterIndex];
  outputElement.textContent += letter;

  setTimeout(() => {
    showText(letterIndex + 1);
  }, 100);

  
}

showText(0);


function podsumowanie (){
  
let sur = document.getElementById('sur').value 

let name = document.getElementById('name').value 

let num = document.getElementById('num').value 
let numd = document.getElementById('numd').value 
let rod = document.getElementById('rod')
let noc = document.getElementById('nic').value 
let kl = document.getElementById('kl')
let solo = document.getElementById('solo')
let lop = document.getElementById('lop').value 
  
    if(lop == 'VIP' &&  solo.checked || rod.checked || kl.checked){
let sum = 1.5/noc * 200*num*numd
console.log(sum)

    }else if(lop == 'Standart' &&  solo.checked || rod.checked || kl.checked){
      let sum  = noc * num * numd*200
      console.log(sum)
    }else if(lop == 'SynPrezedenta'  &&  solo.checked){
      console.log('Zadarmo misiu')
    }
}

