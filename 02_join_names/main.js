document.getElementById('joinBtn').addEventListener('click', function(){
    let firstname = document.getElementById('firstName').value
    let lastname = document.getElementById('lastName').value

    if(firstname === "" || lastname === ""){
        document.getElementById('result').innerHTML = "Error"
        document.getElementById('result').style.color = "red"
    }else{
        document.getElementById('result').innerHTML = `${firstname} ${lastname}`
    }   
})