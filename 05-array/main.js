let a = ["apple", "orange", "grapes", "mango"]

a.forEach(function(_, idx){
    document.getElementById('result').innerHTML += `<h1>${idx + 1}</h1>`
})