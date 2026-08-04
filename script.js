let todoList = [];

showItems();

function addItems() {
    let inputElement = document.querySelector('.input')
    let showNumbers = document.querySelector('.button2')
    let inputItem = inputElement.value;

    if(inputItem.trim() !== "") {
        todoList.push({list: inputItem});
    }

    inputElement.value = "";
    showNumbers.innerHTML = `${todoList.length} items total`

    showItems();
}

function showItems() {
    let container = document.querySelector('.container-list');
    let newHtml = '';

    for(let i=0; i<todoList.length; i++) {

        let {list} = todoList[i];
        newHtml += `<div class="task-item"> 
        <input type="checkbox" class="checkbox">
        <span class="tasks">${list}</span>
        </div>`
    }
    container.innerHTML = newHtml;
}

const clearButton = document.querySelector('.button3');
clearButton.addEventListener('click', () => {
    todoList = [];
    showItems();
})
