const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X",
                    "Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v",
                    "w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^",
                    "&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let firstPasswordEl = document.getElementById("password-one")
let secondPasswordEl = document.getElementById("password-two")

function generatePassword() {
    let passwordLength = 15
    let passwordOne = ""
    let passwordTwo = ""

    for (let i = 0; i < passwordLength; i++) {
        let randomIndex1 = Math.floor(Math.random() * characters.length)
        let randomIndex2 = Math.floor(Math.random() * characters.length)
        
        // Concatenate random characters to form passwords
        passwordOne += characters[randomIndex1]
        passwordTwo += characters[randomIndex2]
    }

    // Display the generated passwords
    firstPasswordEl.textContent = passwordOne
    secondPasswordEl.textContent = passwordTwo
}

function copyPassword(passwordEl) {
    let textToCopy = document.getElementById(passwordEl).textContent

    if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert("Password copied to clipboard")
        })
    }
}
