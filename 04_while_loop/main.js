document.getElementById('startBtn').addEventListener('click', function(){
    document.getElementById('result').innerHTML = ""
    let inputvalue = document.getElementById('input').value;
    let currentvlaue = 1

    while(currentvlaue <= inputvalue){
        document.getElementById('result').innerHTML += `<h1>Lap ${currentvlaue} is completed<\h1>`
        currentvlaue++
    }
    console.log("You won")
})