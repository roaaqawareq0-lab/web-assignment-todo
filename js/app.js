const STUDENT_ID = "12428075";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusDiv = document.getElementById("status");
const list = document.getElementById("task-list");
function setStatus(message, isError = false) {
  if (!statusDiv) return;
  statusDiv.textContent = message || "";
  statusDiv.style.color = isError ? "#d9363e" : "#666666";
}
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const title = input.value.trim();
if(!title) return;
setStatus("Adding task...");
const url=`${API_BASE}/add.php?stdid=${12428075}&key=${API_KEY}`;
fetch(url,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({title})})
.then(res=>{
if(!res.ok)throw new Error("Failed to add task");
return res.json();})
.then(data=>{
  if(data.success){
renderTask(data.task);
input.value= "";
setStatus("Task added");}  
else{
throw new Error(data.message||"Error adding task");
}
})
.catch(err =>{
    console.error(err);
    setStatus(err.message,true);
});
  });
}
function renderTask(task) {
const li =document.createElement("li");
li.className="task-item";
li.dataset.id=task.id;
const span =document.createElement("span");
span.textContent = task.title;
const btn =document.createElement("button");
btn.textContent = "Delete";
btn.style.marginLeft ="10px";

btn.addEventListener ("click",function(){
if(!confirm("Delete this task?")) return;
const deleteUrl=`${API_BASE}/delete.php?stdid=${12428075}&key=${API_KEY}&id=${task.id}`;
fetch(deleteUrl)
.then(res=> res.json())
.then(data=>{
if(data.success){
li.remove();
setStatus("Task deleted");
}
else{
throw new Error(data.message||"Error deleting task");
}
})
.catch(err => setStatus(err.message,true));
});
li.appendChild(span);
li.appendChild(btn);
list.appendChild(li);
}
document.addEventListener("DOMContentLoaded",async()=>{
setStatus("Loading tasks...");
try{
const res =await fetch(`${API_BASE}/get.php?stdid=${12428075}&key=${API_KEY}`);
const data =await res.json();
if(data.success&&Array.isArray(data.tasks)){
data.tasks.forEach(task =>renderTask(task));
setStatus("Tasks loaded");
}else{
throw new Error(data.message||"Error loading task");
}
}
catch (err){
setStatus(err.message,true)
}
}
);