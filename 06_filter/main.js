let fruits = ["apple", "orange", "banana", "mango"]

// let filteredFruits = fruits.filter((ele)=>{
//     return ele.includes('o')
// })

// console.log(filteredFruits)


document.getElementById('search').addEventListener('keyup', ()=>{
    document.getElementById('result').innerHTML = ""
    let serachValue = document.getElementById('search').value
    
    let filteredFruits = fruits.filter((ele)=>{
        return ele.includes(serachValue)
    })

    filteredFruits.forEach((ele)=>{
        document.getElementById('result').innerHTML += `<h1>${ele}</h1>`
    })
})