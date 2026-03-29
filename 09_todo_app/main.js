// user can create a task  --- Completed
// user can delete a task --- Completed
// user can search the particular task 
// user can update the task


let arrayValue = []
let resultElement = document.getElementById('result');

function renderTask(parameter){
    // reset result element
    resultElement.innerHTML = ""

    // passing parameter
    parameter.forEach((ele, idx)=>{
        resultElement.innerHTML += `<h1><input type="checkbox" onchage="toggleChange(${idx})"></input>${ele.name}</h1>
                                        <button onclick='deleteBtn(${idx})'>Delete</button>`
    })

}


// Create Todo

document.getElementById("addTodo").addEventListener('click', ()=>{
    let inputValue = document.getElementById('addItem').value

    let obj = {name: inputValue, isCompleted: false}

    arrayValue.push(obj)

    console.log(obj)
    
    renderTask(arrayValue)

    document.getElementById('addItem').value = ""
})


// Delete Todo

function deleteBtn(idx){
    arrayValue.splice(idx, 1)
    renderTask(arrayValue)
}

// Search

document.getElementById('searchTodo').addEventListener('keyup', ()=>{
    let searchValue = document.getElementById('searchTodo').value
    
    let searchTask = arrayValue.filter((ele)=>{
        return ele.name.includes(searchValue)
    })
    renderTask(searchTask)
})


//Toggle checkbox change

function toggleChange(idx){
    arrayValue = arrayValue.map((ele, position)=>{
        if(idx == position){
            ele.isCompleted = !ele.isCompleted
            return ele
        }else{
            return ele
        }
    })
}



