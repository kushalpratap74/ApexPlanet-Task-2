document.getElementById("myForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name=="" || email==""){
document.getElementById("message").innerHTML="All fields are required";
document.getElementById("message").style.color="red";
}

else if(!emailPattern.test(email)){
document.getElementById("message").innerHTML="Invalid Email";
document.getElementById("message").style.color="red";
}

else{
document.getElementById("message").innerHTML="Form Submitted Successfully";
document.getElementById("message").style.color="green";
}

});

function addTask(){

let task=document.getElementById("task");

if(task.value==""){
return;
}

let li=document.createElement("li");

li.innerHTML=task.value+" <button onclick='this.parentElement.remove()'>Delete</button>";

document.getElementById("list").appendChild(li);

task.value="";

}