//zad1
// const butCm = document.getElementById('wzCm')
// const butKg = document.getElementById('wzKg')

// butCm.addEventListener('click', () => {
//     const cm = document.getElementById('cm')
//     let cal =  cm.value / 2.54 
//     butCm.innerText = `${Math.floor(cal)} cl`
// })

// butKg.addEventListener('click', () => {
//     const kg = document.getElementById('kg')
//     let cal =  kg.value / 2.54 
//     butKg.innerText = `${Math.floor(cal)} cl`
// })

//zad2


// function buble(arr) {
//     let n = arr.length;
//     let swapped;
//     let steps = 0;
//     do {
//         swapped = false;
//         for (let i = 0; i < n - 1; i++) {
//             console.log(steps++, arr);
//             if (arr[i] > arr[i + 1]) {
//                 let temp = arr[i];
//                 arr[i] = arr[i + 1];
//                 arr[i + 1] = temp;
//                 swapped = true;
//             }
//         }
//         n--;
//     } while (swapped);
//     return arr;
// }

// let numbers = [64, 25, 12, 22, 11];
// buble(numbers);

// zad3

const knp = document.querySelectorAll('.w')

    function zad3(n){
    let a = Math.floor(Math.random() * 3) + 1
    let randomC = ['kamień', 'nożnicy', 'papier']

    if(n == 1 && a == 1 || n == 2 && a == 2 || n == 3 && a == 3){
        const res = document.querySelector('.result')
        res.innerText = `remis`
    }else if(n == 1 && a == 3 ){
         const res = document.querySelector('.result')
        res.innerText = `użytkownik WIN. Robot ${randomC[a]}`
    }else if(n == 2 && a == 3 ){
        const res = document.querySelector('.result')
       res.innerText = `użytkownik PRZEGRAŁ. Robot ${randomC[a]}`
   }else if (n == 3 && a == 2){
        const res = document.querySelector('.result')
        res.innerText = `użytkownik WIN. Robot ${randomC[a]}`
   }else{
    const res = document.querySelector('.result')
        res.innerText = `użytkownik PRZEGRAŁ. Robot ${randomC[a]}`
   }

}