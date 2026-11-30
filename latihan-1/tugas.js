// let hari = new Date().getDay()
// console.log(hari)

// let sawal = prompt('saldo awal : ')
// let tambahan = prompt('tambahan : ')

// // hasil dari promp format datanya bukan angka sehingga dijadikan angka
// const sakhir = parseInt(sawal) + parseInt(tambahan)
// alert('saldo yang tersisa adalah' + sakhir)

let hari = new Date()
let hariKe = hari.getDay() // rumus js Date.getDay()
let namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'] 
console.log(namaHari[hariKe])
