// Form Validation

document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    if(name === "" || email === ""){
        message.innerHTML = "Please fill all fields";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "Form Submitted Successfully";
    message.style.color = "green";
});


// To-Do List

function addTask(){

    let taskInput = document.getElementById("taskInput");

    if(taskInput.value === ""){
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
        taskInput.value +
        ' <button onclick="this.parentElement.remove()">Delete</button>';

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}