const greeting = document.getElementById('greeting');
const nameInput = document.getElementById('nameInput');
const nextBtn = document.getElementById('nextBtn');
const logDiv = document.querySelector('.log');

nextBtn.addEventListener('click', function () {

    const name = nameInput.value;
    if (name !== '') {
        greeting.remove();
        nameInput.remove();
        nextBtn.remove();


        const helloMessage = document.createElement('h2');
        helloMessage.textContent = 'Hello, ' + name;
        logDiv.appendChild(helloMessage);


        const passwordInput = document.createElement('input');
        passwordInput.type = 'password';
        passwordInput.placeholder = 'Enter your password';
        logDiv.appendChild(passwordInput);

        const loginButton = document.createElement('button');
        loginButton.textContent = 'Login';
        logDiv.appendChild(loginButton);
        let lodinOne = document.querySelector('.one');

        lodinOne.style.cssText = `
        width:113px; 
    height: 100%;  
    background-color: green;
    border-radius: 10px;
    
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    display: flex;
     align-items: center;
    justify-content: center;
        `


        loginButton.addEventListener('click', function () {
            const password = passwordInput.value;

            if (password !== '') {

                helloMessage.remove();
                passwordInput.remove();
                loginButton.remove();


                const checkMessage = document.createElement('p');
                checkMessage.textContent = "Please accept that you are not Roblox";
                logDiv.appendChild(checkMessage);


                const checkBox = document.createElement('input');
                checkBox.type = 'checkbox';
                logDiv.appendChild(checkBox);

                
                const nextButton = document.createElement('button');
                nextButton.textContent = 'Next';
                logDiv.appendChild(nextButton);
                lodinOne.style.cssText = `
                width:226px; 
            height: 100%;  
            background-color: green;
            border-radius: 10px;
            
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
            display: flex;
             align-items: center;
            justify-content: center;
                `

                nextButton.addEventListener('click', function () {
                    if (checkBox.checked) {
    
                        setTimeout(()=> {
                            checkMessage.remove();
                            checkBox.remove();
                            nextButton.remove();
                            window.location.href = 'https://www.google.com/webhp?hl=pl&sa=X&ved=0ahUKEwiD9Ja49Y-JAxXtc_EDHYWgHj0QPAgI';
                        },3000)
                        
                        lodinOne.style.cssText = `
                        width:340px; 
                    height: 100%;  
                    background-color: green;
                    border-radius: 10px;
                    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
                    display: flex;
                     align-items: center;
                    justify-content: center;`
                    } else {
                        alert("Please check the box to proceed.");
                    }
                });
            } else {
                alert('Please enter your password.');
            }
          
        });
    } else {
        alert('Please enter your name.');
    }
});
