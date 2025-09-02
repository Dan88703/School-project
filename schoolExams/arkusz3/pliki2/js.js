const wpiszTekst = document.getElementById('text');
const chat = document.getElementById('chat');

function wyslanieWiadomosci() {
    const newOdp = document.createElement('div');
    newOdp.classList.add('odpJ');
    
    const img = document.createElement('img');
    img.src = './Jolka.jpg';  

    newOdp.appendChild(img);
    newOdp.appendChild(document.createTextNode(wpiszTekst.value)); 

    chat.appendChild(newOdp);
    newOdp.scrollIntoView(); 
}

function generuj(){
    const odp = ["Świetnie!",
"Kto gra główną rolę?",
"Lubisz filmy Tego reżysera?",
"Będę 10 minut wcześniej",
"Może kupimy sobie popcorn?",
"Ja wolę Colę",
"Zaproszę jeszcze Grześka",
"Tydzień temu też byłem w kinie na Diunie",
"Ja funduję bilety"]

const newOdpK = document.createElement('div');
newOdpK.classList.add('odpK');

const img = document.createElement('img');
img.src = './Krzysiek.jpg'; 
let x = Math.floor(Math.random() * odp.length) 
const creatNode = document.createTextNode(odp[x])
newOdpK.appendChild(creatNode);
newOdpK.appendChild(img);
chat.appendChild(newOdpK); 
newOdpK.scrollIntoView();
}
