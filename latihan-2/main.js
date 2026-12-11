document.title = 'latihan dasar javascript'

// const body = document.body

// const h1 = document.createElement('h1')
// h1.textContent = '<marquee>latihan dasar javascript dasar</marquee>'

// const namaSaya = document.createElement('p')
// namaSaya.innerHTML =  'nama saya dikaa'

// const namaKamu = document.createElement('b')
// namaKamu.innerHTML = '<marquee>nama kamu siapa? dims guy</marquee>'

// body.append(namaKamu)

// body.append(namaSaya)

// body.append(h1)

const body = document.body
const btn = document.getElementById('btn')
const btn2 = document.querySelector('.btn2')

const defaultText = 'klik sayaaa'
btn.textContent = defaultText

btn.style.border = 'none'
btn.style.padding = '10px'
btn.style.backgroundColor = 'red'
btn.style.color = 'white'
btn.style.fontSize = '24px'

btn2.style.border = 'none'
btn2.style.padding = '10px'
btn2.style.backgroundColor = 'blue'
btn2.style.color = 'white'
btn2.style.fontSize = '24px'

function clickButton() {
  btn.style.backgroundColor = 'blue'
  const newText = document.createElement('p')
  newText.textContent = 'haloo nama saya'
  body.append(newText)
}

function ubahText() {
  btn.textContent = 'Text Berubah!'
}

function oriText() {
  btn.textContent = defaultText
  btn.style.backgroundColor = 'red'
}

function onNewText() {
  btn.textContent = 'sudah di klikk!'
}



function onColor() {
  btn2.style.backgroundColor = 'red'
  const newText = document.createElement('p')
  newText.textContent = 'haloo nama saya dika'
  body.append(newText)
  newText.style.color = 'green'
}
