'use strict'
const encryptBtn = document.getElementById('encryptBtn')
const decryptBtn = document.getElementById('decryptBtn')
const inputText = document.getElementById('inputText')
const outputText = document.getElementById('outputText')
const qrImage = document.getElementById('qrImage')

let encryptedText = null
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

async function loadKeys()
{
    keys = await idbKeyval.get('keys')

    if(keys === undefined)
    {
        await makeKeys()  // make a new key
        await idbKeyval.set('keys', keys)  // set new key value
    }
}

function bufferToBase64(buffer)
{
    return new Uint8Array(buffer).toBase64()
}

function base64ToBytes(text)
{
    return Uint8Array.fromBase64(text)
}

// ENCRYPT msg w/ publicKey -> returns encrypted ArrayBuffer
async function encrypt(msg, publicKey)
{
    const encodedMsg = new TextEncoder().encode(msg)  //convert the msg to numbers
    const encryptedBuffer =  await crypto.subtle.encrypt({name: 'RSA-OAEP'}, publicKey, encodedMsg)

    return encryptedBuffer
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
            const encryptedBufferMsg = await encrypt(inputNote, keys.publicKey)
            encryptedText = bufferToBase64(encryptedBufferMsg)
            outputText.textContent = encryptedText
            qrImage.src = showQRcode(encryptedText)
        }
})

// Event Handler for clicking Decrypt btn
decryptBtn.addEventListener('click', async () => 
{
    if(encryptedText === null)
    {
        return
    }
    else
    {
        const decryptedText = await decrypt(base64ToBytes(encryptedText), keys.privateKey)  //decrypt msg w/ private key
        outputText.textContent = decryptedText   
    }
})

loadKeys()