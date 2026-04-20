let tasks = []

document.getElementById('addTask').addEventListener('click', function() {

    let taskInput = document.getElementById('taskInput').value

    if (taskInput){
        tasks.push(taskInput).value = ''

        displayTasks()
    }
})


function displayTasks(){
    let taskList =  document.getElementById('taskList')

    taskListList.innerHTML = ''

    taskList.forEach((task,index) => {
        let li = document.createElement('li')


        li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center')

        li.innerHTML = `${task} <button class="btn btn-danger btn-sm" onclick="deleteTask(${index})">Delete</button>`


        taskList.appendChild(li)
    })
}