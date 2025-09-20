let tasks=[]

let userInput=document.querySelector("input")
let btn=document.querySelector("button")


function renderTask(){

    let ul=document.querySelector("ul")
    ul.innerHTML=" "

    tasks.forEach((value,index)=>{
    let li=document.createElement("li")
    let checkbox=document.createElement("input")
    
    checkbox.type="checkbox"
    checkbox.checked = value.completed
    checkbox.onchange= ()=>{
        toggleChange(value)

    }

    let span=document.createElement("span")
    span.textContent=value.task


    let editBtn=document.createElement("button")
    editBtn.textContent="Edit"
    editBtn.onclick=()=>{
        editButton(value)

    }


    let dltBtn=document.createElement("button")
    dltBtn.textContent="Delete"
    dltBtn.onclick=()=>{
        deleteButton(value)

    }


    li.append(checkbox)
    li.append(span)
    li.append(editBtn)
    li.append(dltBtn)
    ul.append(li)


    })
  
}
btn.addEventListener("click",()=>{


    let newTask=userInput.value.trim()
    if(newTask){
        tasks.push({task:newTask,completed:false})
    }
    userInput.value=" "

    renderTask()
})
  
function toggleChange(x){
    x.completed= !x.completed
    renderTask()

}
function editButton(x){
   let editText=prompt("edit : ",x.task)
   x.task=editText
   renderTask()
}
function deleteButton(x){
tasks.splice(x,1)
renderTask()

}


