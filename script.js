let tasks = []

document.getElementById('addTaskBtn').addEventListener('click', function() {

    let taskInput = document.getElementById('taskInput').value

    if (taskInput){
        tasks.push(taskInput).value = ''

        displayTasks()
    }
})





























let playerScore = 0;

const choices = [];

function getComputerChoice() {
  return Math.floor(Math.random() * 3);
}

function playRound(playerChoice) {
 






  document.getElementById("player-score").textContent = playerScore;
 

 
  document.getElementById("result").textContent = resultText;

 
  if (playerScore === 3) {
    document.getElementById("result").textContent = "🎉 Player Wins the Game!";
  }
  
}

function resetGame() {
  playerScore = 0;
 

  document.getElementById("player-score").textContent = 0;
 

}








































function displayTasks(){

    let taskList =  document.getElementById('taskList')

    taskList.innerHTML = ''

    tasks.forEach((task,index) => {
        let li = document.createElement('li')


        li.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center')

        li.innerHTML = `${task} <button class="btn btn-danger btn-sm" onclick="removeTask(${index})"></button>`


        taskList.appendChild(li)
    })
}



function removeTask(index){
    tasks.splice(index, 1)
    displayTasks()
}


document.getElementById('clearTaskBtn').addEventListener('click', function() { 
    tasks = []
    displayTasks()
})

