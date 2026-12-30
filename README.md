# Kryptos

Write a short message, encrypt it, and share it as a QR code. Anyone can scan the code, but only the person with the private key can read the note.


> **STATUS:** Early stage learning project. Please don't use it for real secrets yet

![Kryptos showing a scrambled note and its QR code](assets/result.png)
## What it does now

- Makes a new pair of keys each time the page opens
- Encrypts a short note with the public key
- Shows the scrambled note as text and as a QR code
- Unscrambles the note with the private key

Everything happens in the browser. Notes and keys are never sent anywhere.

## To try

1. Download or clone this repo.
2. Open `index.html` in a browser. Need to be online, because the QR code library loads from the internet.
3. Type a note and press **Encrypt**.
4. Press **Decrypt** to get it back.

Refreshing the page makes new keys, so notes from before the refresh can't be opened.

## How it works

### Encrypting

```
message -> numbers -> scrambled numbers -> text -> QR code
```

1. `TextEncoder` turns the note into numbers.
2. The public key scrambles the numbers.
3. The scrambled numbers are written as Base64, which is plain text.
4. The text is drawn as a QR code.

### Decrypting

```
scrambled numbers -> numbers -> message
```

1. The private key unscrambles the numbers.
2. `TextDecoder` turns the numbers back into the note.

For now, decrypting uses the scrambled numbers the page still has in memory. Reading them back from the QR code comes next.

The lock is RSA-OAEP with a 3,072-bit key, using the browser's built-in Web Crypto API. A note can be at most 318 bytes, which is about 318 plain letters, or fewer with emoji.

## Files

| File | What it's for |
| --- | --- |
| `index.html` | What's on the page |
| `index.js` | Keys, scrambling and QR code |
| `index.css` | Styling (not started yet) |

## What's next

- [ ] Turn scanned text back into a note
- [ ] Scan the code with a phone camera
- [ ] Keep the private key on the phone, behind a fingerprint or face check

## Built with

- HTML, CSS and JavaScript
- [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT license)
