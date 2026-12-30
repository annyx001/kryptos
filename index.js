const encryptBtn = document.getElementById('encryptBtn')
const decryptBtn = document.getElementById('decryptBtn')
const inputText = document.getElementById('inputText')
const outputText = document.getElementById('outputText')
const qrImage = document.getElementById('qrImage')

let encryptedMsg = ''
let keys = null

// Helper functions-------------------------------------------------------------------------------
async function makeKeys()
{
    keys = await crypto.subtle.generateKey(
        {
            name: 'RSA-OAEP',
            modulusLength: 3072,
            publicExponent: new Uint8Array([1, 0, 1]),  
            hash: 'SHA-256'
        },
        false,
        ['encrypt', 'decrypt']
    )
}

function numbersToText(buffer)
{
    const numbers = new Uint8Array(buffer)
    let result = ''

    for (let i = 0; i < numbers.length; i++)
    {
        result += String.fromCharCode(numbers[i])
    }

    return btoa(result)
}

// ENCRYPT msg w/ publicKey
async function encrypt(msg, publicKey)
{
    const encodedMsg = new TextEncoder().encode(msg)  //convert the msg to numbers
    return await crypto.subtle.encrypt({name: 'RSA-OAEP'}, publicKey, encodedMsg)
}

// DECRYPT msg w/ privateKey
async function decrypt(msg, privateKey)
{
    const decryptedMsg = await crypto.subtle.decrypt({name: 'RSA-OAEP'}, privateKey, msg)
    return new TextDecoder().decode(decryptedMsg)  
}

// DISPLAY QR code 
function showQRcode(encryptedTxt)
{
    const qr = qrcode(0, 'L')
    qr.addData(encryptedTxt)
    qr.make()
    return qr.createDataURL(4)
}
// Helper functions-------------------------------------------------------------------------------------


// Event Handler for clicking Encrypt btn
encryptBtn.addEventListener('click', async () => 
{
    const inputNote = inputText.value   //Read from input textbox
    if (inputNote.trim() === '') 
        { 
            outputText.textContent = 'Please enter a note' 
        }
    else 
        {  
            encryptedMsg = await encrypt(inputNote, keys.publicKey)
            const encryptedText = numbersToText(encryptedMsg)
            outputText.textContent = encryptedText
            qrImage.src = showQRcode(encryptedText)
        }
})

// Event Handler for clicking Decrypt btn
decryptBtn.addEventListener('click', async () => 
{
    if(encryptedMsg === '')
    {
        return
    }
    else
    {
        const decryptedText = await decrypt(encryptedMsg, keys.privateKey)  //decrypt msg w/ private key
        outputText.textContent = decryptedText   
    }
})

makeKeys()