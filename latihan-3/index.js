// // const arraySaya = ['pop', 'mie', 'ayam', 'load']
// // console.log(arraySaya)

// // const arrayKamu = []
// // arrayKamu[0] = 'd'
// // arrayKamu[1] = 'h'
// // arrayKamu[2] = 'i'
// // console.log(arrayKamu)

// // const arrayKita = new Array()
// // arrayKita[0] = '📸'
// // arrayKita[3] = '🎮'
// // arrayKita[1] = '❌'

// // console.log(arrayKita[1])

// const buah = ['🍌', '🍑', '🍉', '🍊', '🍎']
// const buah2 = buah.includes('🍊')

// if (buah2) {
//   const posisiBuah = buah.indexOf('🍊')
//   const indexBefore = posisiBuah - 1
//   const indexAfter = posisiBuah + 1
//   const before = buah[indexBefore]
//   const after = buah[indexAfter]
//   console.log(`buah sebelum semangka adalah  ${before}`)
//   console.log(`buah setelah peach adalah  ${after}`)
//   console.log(`buah ini berada di urutan posisi ke ${posisiBuah}`)
//   const buahAwal = buah.shift()
//   console.log(`buah awal adalah ${buahAwal}`)
//   const buahAkhir = buah.pop()
//   console.log(`buah akhir adalah ${buahAkhir}`)
// } else {
//   console.log('i dont know about care')
// }

// console.log(buah2)

// const arrayNew = []
// arrayNew['bmw'] = ['mobil']
// arrayNew['honda'] = ['motor']

// console.log(arrayNew['honda'])

// const arrayOrigin = ['🍊', '🍌', '🍐', '🍊', '🍎', '🍉', '🍑', '🍇']
// // const newArraySaya = arrayOrigin.slice()
// // const newArraySaya = Array.from(arrayOrigin)
// const newArraySaya = JSON.parse(JSON.stringify(arrayOrigin))

// arrayOrigin[0] = '🎮'

// console.log({arrayOrigin})
// console.log({newArraySaya})

const arrayOrigin = ['🍊', 10, {bmw: true}, ['eat']]
// const newArraySaya = arrayOrigin.slice()
// const newArraySaya = Array.from(arrayOrigin)
const newArraySaya = JSON.parse(JSON.stringify(arrayOrigin))

arrayOrigin[0] = '🎮'
