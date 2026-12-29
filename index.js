const encryptBtn = document.getElementById('encryptBtn')
const decryptBtn = document.getElementById('decryptBtn')
const inputText = document.getElementById('inputText')
const outputText = document.getElementById('outputText')

let encryptedMsg = ''

function encrypt(note, key)
{
    let result = ''

    for(let i = 0; i < note.length; i++){
        const number = note.charCodeAt(i)
        const newLetter = String.fromCharCode(number + key)
        result += newLetter
    }

    return result
}

encryptBtn.addEventListener('click', () => 
{
    const inputNote = inputText.value
    if (inputNote.trim() === '') 
        { 
            outputText.textContent = 'Please enter a note' 
        }
    else 
        {  
            encryptedMsg = encrypt(inputNote, 3)
            outputText.textContent = encryptedMsg
        }
})

function decrypt(note, key)
{
    let result = ''
    for(let i = 0; i < note.length; i++)
    {
        const number = note.charCodeAt(i)
        const newLetter = String.fromCharCode(number - key)
        result += newLetter
    }

    return result
}
decryptBtn.addEventListener('click', () => 
{
    if(encryptedMsg.trim() === '' || encryptedMsg.trim() === 'Please enter a note')
    {
        return
    }
    else
    {
        const decryptedText = decrypt(encryptedMsg, 3)
        outputText.textContent = decryptedText
    }
})