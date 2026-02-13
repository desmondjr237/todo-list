const addBtn = document.getElementById("add-btn");
const form = document.getElementById("form");
const cancelBtn = document.getElementById("cancel");
const addTaskBtn = document.getElementById("add-task");
const title = document.getElementById("text");
const taskDate = document.getElementById("dateInput");
const descriptionInput = document.getElementById("textarea");
const taskArea = document.querySelector(".taskarea");
const updateBtn = document.getElementById("updatebtn")
const taskArray = JSON.parse(localStorage.getItem("task"))|| [];
displayTask();


addBtn.addEventListener("click", () => {
  form.hidden = false;
  taskArea.hidden = true;
  addBtn.setAttribute("hidden", "true");
  cancelBtn.removeAttribute("hidden");
  addTaskBtn.removeAttribute("hidden");
});


cancelBtn.addEventListener("click", () => {
  form.setAttribute("hidden", "true");
  taskArea.hidden = false;
  addBtn.removeAttribute("hidden");
  cancelBtn.setAttribute("hidden", "true");
  addTaskBtn.setAttribute("hidden", "true");
});


addTaskBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const validateTask = title.value === "" || taskDate.value === "" || descriptionInput.value === "";
  
  if (validateTask) {
    alert("Please insert a task");
    return;
  }


  form.hidden = true;
  taskArea.hidden = false;
  addBtn.removeAttribute("hidden");
  cancelBtn.setAttribute("hidden", "true");
  addTaskBtn.setAttribute("hidden", "true");

  const taskObj = {
    id: Date.now(),
    title: title.value,
    date: taskDate.value,
    description: descriptionInput.value
  };

  taskArray.push(taskObj);
  displayTask();
  saveTask();
});
 function clearTask(task){
    title.value = "";
  taskDate.value = "";
  descriptionInput.value = "";
  }

function displayTask() {
  taskArea.innerHTML = "";
 
  taskArray.forEach((task,index) => {
    const taskWrapper = document.createElement("div"); taskWrapper.classList.add("taskwrapper");
    //id
    const taskId = task.id;
     taskWrapper.setAttribute("id",`${taskId}`)
     // title
    const titleDisplay = document.createElement("p");
    titleDisplay.innerHTML = `<strong>TITLE</strong>: ${task.title}`;
    taskWrapper.appendChild(titleDisplay);

    // Date
    const dateDisplay = document.createElement("p");
    dateDisplay.innerHTML = `<strong>DATE</strong>: ${task.date}`;
    taskWrapper.appendChild(dateDisplay);

    // Description
    const descriptionDisplay = document.createElement("p");
    descriptionDisplay.innerHTML = `<strong>DESCRIPTION</strong>: ${task.description}`;
    taskWrapper.appendChild(descriptionDisplay);
    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("class","btn1")
    deleteBtn.textContent = "delete"
    taskWrapper.appendChild(deleteBtn)
    // edit button
     const editBtn = document.createElement("button");
    editBtn.setAttribute("class","btn2")
    editBtn.textContent = "edit"
    taskWrapper.appendChild(editBtn)
    //append the tasl
    taskArea.appendChild(taskWrapper)
})
clearTask();
}
let currentEditTaskId = null;
updateBtn.addEventListener("click",()=>{
const taskUpdate = taskArray.findIndex(task => task.id === currentEditTaskId)
     if(taskUpdate === -1) return;
  taskArray[taskUpdate].title = title.value;
  taskArray[taskUpdate].date = taskDate.value;
   taskArray[taskUpdate].description = descriptionInput.value;
   form.setAttribute("hidden", "true");
  taskArea.hidden = false;
  addBtn.removeAttribute("hidden");
  cancelBtn.hidden = true;
  updateBtn.hidden = false;
  currentEditTaskId = null;
  displayTask()
  clearTask()
  saveTask();
})
function editTask(e){
  if(e.target.classList.contains("btn2")){
  const taskId = Number(e.target.parentElement.id);
  currentEditTaskId = taskId;
    const index = taskArray.findIndex(task => task.id === taskId);
     form.hidden = false;
  taskArea.hidden = true;
  addBtn.setAttribute("hidden", "true");
  cancelBtn.removeAttribute("hidden");
  updateBtn.removeAttribute("hidden");
   title.value = taskArray[index].title
   taskDate.value = taskArray[index].date
  descriptionInput.value = taskArray[index].description;
  }
}
taskArea.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn1")) {
    const taskId = Number(e.target.parentElement.id);
    const index = taskArray.findIndex(task => task.id === taskId);
    if (index !== -1) {
      taskArray.splice(index, 1);
      displayTask();
      saveTask();
    }
  }
  else if(e.target.classList.contains("btn2")){
    editTask(e)
  }
}); 
function saveTask(){
  localStorage.setItem('task',JSON.stringify(taskArray))
}