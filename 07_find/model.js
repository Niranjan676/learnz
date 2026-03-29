let fruits = ['test1@mail.com', 'test2@mail.com', 'test3@mail.com', 'test4@mail.com']

document.getElementById('checkBtn').addEventListener('click', function(){
    let email = document.getElementById('checkmail').value;
    let clarify = fruits.find((ele)=>{
        return ele === email
    })
    if(clarify === undefined){
        document.getElementById('result').innerHTML = "Email is not found"
    }else{
        document.getElementById('result').innerHTML = "Email address already exist"
    }
})

