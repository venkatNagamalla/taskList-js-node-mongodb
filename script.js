const formEle = document.getElementById("form");
const inputEle = document.getElementById("input");
const addEle = document.getElementById("submit");
const loadingEle = document.getElementById("loading");
const taskContainer = document.getElementById("taskContainer")
let taskList = [];
let task = "";

const editTask = (id) => {
    alert("Edit functionality is not implemented yet")

}

const display = () => {
    if (taskList.length === 0) {
        taskContainer.innerHTML = "<h2>No tasks are available</h2>";
        loadingEle.style.display = "none";
    } else {
        displayTasks();
    }
};


const getTasks =  async () => {
     
     loadingEle.style.display = "block";

     const response = await fetch("https://taskappbackend-iof1.onrender.com/alltasks");
     const tasks = await response.json();
     taskList = [...tasks];
     
     display()
     
}

const addTask = async () => {
    const res = await fetch("https://taskappbackend-iof1.onrender.com/addTask", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ task })
    });

    if(res.ok){
        task = "";
        inputEle.value = "";
        getTasks()
    }
};


inputEle.addEventListener("input", (e)=>{
    task = e.target.value;
})

addEle.addEventListener("click", (e)=>{
    e.preventDefault()
    addTask()

})

const deleteTask = async (id) => {
     const res = await fetch(`https://taskappbackend-iof1.onrender.com/deleteTask/${id}`, {
         method: "DELETE"
     });
     if(res.ok){
         taskContainer.innerHTML = "";
         getTasks();
     }
}

const displayTasks = () => {
    loadingEle.style.display = "none";
    taskContainer.innerHTML = "";
    taskList.forEach((eachTask) => {
        const taskEle = document.createElement('li');
        taskEle.textContent = eachTask.task;
        taskEle.classList.add("list")
        taskContainer.appendChild(taskEle)

        const buttonsContainer = document.createElement("div");
        buttonsContainer.classList.add("buttons")
        taskEle.appendChild(buttonsContainer)

        const editButton = document.createElement("button");
        editButton.textContent = "E";
        editButton.classList.add("edit")
        editButton.addEventListener("click", ()=> editTask(eachTask._id) )
        buttonsContainer.appendChild(editButton)

        const delButton = document.createElement("button");
        delButton.textContent = "D";
        delButton.classList.add("del")
        delButton.addEventListener("click", async ()=> deleteTask(eachTask._id))
        buttonsContainer.appendChild(delButton)
    })
}


getTasks()
