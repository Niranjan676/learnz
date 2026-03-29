let numbers = [1, 2, 3, 4]

let processedArray = numbers.map((item)=>{
    document.getElementById('result').innerHTML += `<h1>${item * 2}</h1>`
})