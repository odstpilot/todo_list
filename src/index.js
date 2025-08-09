import Templates from './templates.html';
import "./style.css";
import {createTodo} from "./todo.js";
import {createFolder} from "./folder.js"
const { format, parseISO } = require('date-fns');
let folder="default";
let editBool=false;
let editId;
let fileCreation=false;
let currentList=`localTodoList`  /*localTodoList This-week*/


const parser = new DOMParser();
const templateDoc = parser.parseFromString(Templates, 'text/html');
const template = templateDoc.getElementById("card-template");
const folder_template = templateDoc.getElementById("folder-template");


    
    const todoSection = document.getElementById("card-section");
    const folderSection = document.getElementById("side-bar");
    const todoForm = document.getElementById("todo-form");
     const folderForm = document.getElementById("folder-form");

    const openPopupBtn = document.getElementById('new-todo');
    const closePopupBtn = document.getElementById('closePopupBtn');
    const popupOverlay = document.getElementById('popupOverlay');
    const todoPopup=document.getElementById('todoPopup');
    const filePopup=document.getElementById('newFolderpopup');
    const filePopupColse=document.getElementById('closeFilePopupBtn');
    const todoNameForm=document.getElementById('title');
    const displayCurrentListName=document.getElementById('list-name');

    const newFileBtn = document.querySelector("#file-btn");  
    const dueSoonList = document.querySelector("#due-soon");  
     const localToDo = document.querySelector("#localTodoList");

    openPopupBtn.addEventListener('click', function() {
        popupOverlay.style.display = 'flex'; // Show the overlay and content
 
        todoPopup.style.display='block' 
     
        

    });

    closePopupBtn.addEventListener('click', function(e) {
         if (!todoForm.checkValidity()) {
            return;
        }
        
        e.preventDefault();
        if(editBool)
        {
          
            editBool=false;
            postEditedTodo(e.currentTarget);

        }
        else
        {
        const todo=newTodo()
        displayTodo(todo)
        addTodo(todo)
        }
        

        todoForm.reset();
        popupOverlay.style.display = 'none'; // Hide the overlay and content
        filePopup.style.display = 'none'; // Hide the overlay and content
        todoPopup.style.display = 'none'; // Hide the overlay and content
    });

    // Optional: Close popup when clicking outside the content
    popupOverlay.addEventListener('click', function(event) {
        if (event.target === popupOverlay) {
            todoForm.reset();
            folderForm.reset();
            popupOverlay.style.display = 'none';
        }
    });

    newFileBtn.addEventListener('click', function(e) {
         e.preventDefault();
        popupOverlay.style.display = 'flex'; // Show the overlay and content
        todoPopup.style.display = 'none'; // Hide the overlay and content
        filePopup.style.display='block'
        fileCreation=true;
    });

    filePopupColse.addEventListener('click', function(e) {
        if (!folderForm.checkValidity()) {
            return;
        }
         e.preventDefault();
         displayFolder(createNewFolder());
        folderForm.reset();
        popupOverlay.style.display = 'none'; // Hide the overlay and content
        filePopup.style.display = 'none'; // Hide the overlay and content
        todoPopup.style.display = 'none'; // Hide the overlay and content

    });
    dueSoonList.addEventListener('click', function(e) {
         e.preventDefault();
        currentList="This-week"
        loadTodos()
    });
    localToDo.addEventListener('click', function(e) {
         e.preventDefault();
        
        currentList="localTodoList"
        loadTodos()
    });
loadItems();

function loadItems()
{
    loadFolder()
    loadTodos()

    

}
function loadFolder()
{
    
    let folderList= JSON.parse(localStorage.getItem("folderList")) || {name_list:[createFolder(`localTodoList`)]}
   
     folderList.name_list.forEach(listname => {
        if(!(listname.name===`localTodoList`))
        {
      
             displayFolder(listname);
        }
    
    
        
    });
    localStorage.setItem(`folderList`, JSON.stringify(folderList));
}

function loadTodos()
{
    if(currentList==="localTodoList")
    {
        displayCurrentListName.textContent=`Your todos`
    }
    else{
    displayCurrentListName.textContent=`${currentList}`
    }
 if(currentList==="This-week")
 {
    loadUpcomingTodos()
 
    return
 }
  
   todoSection.replaceChildren();
    let todoList= JSON.parse(localStorage.getItem(currentList)) || {list:[]}
    
    todoList.list.forEach(todoItem => {
        displayTodo(todoItem);
        
        
    });
   
}

function loadUpcomingTodos() {
    const today = new Date();
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(today.getDate() + 7);
    

    let folderList = JSON.parse(localStorage.getItem("folderList")) || { name_list: [] };
     
    todoSection.replaceChildren(); // Clear current display


    folderList.name_list.forEach(folderName => {
         
        let todoList = JSON.parse(localStorage.getItem(folderName.name)) || { list: [] };
          
        todoList.list.forEach(todo => {
           
             
            const todoDate = new Date(todo.date); // date is in YYYY-MM-DD
         
            if (todoDate <= sevenDaysFromNow) {
                displayTodo(todo); // Your existing display function
                
            }
        });
    });
}

function findTodo(name) {
    let folderList = JSON.parse(localStorage.getItem("folderList")) || { name_list: [] };

    for (const folderName of folderList.name_list) {
        let todoList = JSON.parse(localStorage.getItem(folderName.name)) || { list: [] };

        for (const todo of todoList.list) {
            if (name === todo.name) {
                
                return todo; 
            }
        }
    }
    return null;
}


function newTodo()
{
        const newTodo= createTodo(document.getElementById("title").value, document.getElementById("date").value,  "", currentList, document.getElementById("description").value)
        return newTodo;
}

function addTodo(todo)
{
    
    let todoList= JSON.parse(localStorage.getItem(currentList)) || {list:[]}
      todoList.list.push(todo);
    localStorage.setItem(currentList, JSON.stringify(todoList));
    
}

function displayTodo(todo)
{
    const content = template.content.cloneNode(true);
    const safeId = toIdSafeName(todo.name);
    content.getElementById("content-box").id = safeId;
    content.getElementById("card-title").innerHTML=`<h3 id="card-title">${todo.name}</h3>`;
    content.getElementById("card-discription").innerHTML=`<p id="card-discription">${todo.discription}</p>`;
    content.getElementById("card-date").innerHTML=`<p id="card-date">${formatDate(todo.date)}</p>`;
    const buttonid = `complete-${safeId}`;
    content.getElementById("complete").id = buttonid;
    content.getElementById("delete").id = buttonid;
    content.getElementById("edit").id = `${buttonid}edit`; 
        
 


    todoSection.appendChild(content.cloneNode(true));
   document.querySelectorAll(`#${buttonid}`).forEach(button => {
  button.addEventListener('click', function(e) {
    removeItem(e.currentTarget);
  
  });
});

document.getElementById(`${buttonid}edit`).addEventListener('click', function(e) {
    editTodo(e.currentTarget);
    
  
  });
  


}

function removeItem(button)
{

    const container = button.closest('.card')
    let folder_id=container.id;
    let id;
    let todoList= JSON.parse(localStorage.getItem(currentList)) || {list:[]}


    if(currentList===`This-week`)
   {
     todoList= JSON.parse(localStorage.getItem(findTodo(folder_id).folders))
     console.log(todoList.list)
     const id = todoList.list.findIndex(todo => toIdSafeName(todo.name) === folder_id);
     console.log(id)
     console.log(todoList.list[0])
     todoList.list.splice(id, 1)
     console.log(todoList.list[0])
    console.log(todoList.list)

    localStorage.setItem(findTodo(folder_id).folders, JSON.stringify(todoList));
   }
   else
   {

      id=todoList.list.indexOf(container.id);
    

    todoList.list.splice(id, 1)
    console.log(todoList.list)
    localStorage.setItem(currentList, JSON.stringify(todoList));
      }

    container.remove();


}


function editTodo(todo)
{
    const id = todo.closest('.card').id
    editBool=true;
   let todoList= JSON.parse(localStorage.getItem(currentList)) || {list:[]}
   if(currentList===`This-week`)
   {
    
     todoList= JSON.parse(localStorage.getItem(findTodo(id).folders)) || {list:[]}
   
   }
    todoList=todoList.list
    
    let todoItem=todoList.find(todo => toIdSafeName(todo.name) === id);


    editId=id
    popupOverlay.style.display = 'flex';
    todoPopup.style.display='block'
    document.getElementById('title').value = todoItem.name;
    document.getElementById('description').value = todoItem.discription;

}

function postEditedTodo(todo)
{
   let todoList= JSON.parse(localStorage.getItem(currentList)) || {list:[]}
   const id = todoNameForm.value
   if(currentList===`This-week`)
   {
    
     
     todoList= JSON.parse(localStorage.getItem(findTodo(id).folders)) || {list:[]}
  
   }
  
   let index=todoList.list.findIndex(list => list.name===editId)
   let editedTodo=newTodo()
  
    const content = document.getElementById(editId)
    content.id=editedTodo.name;
    content.querySelector("#card-title").innerHTML=`<h3 id="card-title">${editedTodo.name}</h3>`;
    content.querySelector("#card-discription").innerHTML=`<p id="card-discription">${editedTodo.discription}</p>`;
    content.querySelector("#card-date").innerHTML=`<p id="card-date">${formatDate(editedTodo.date)}</p>`;
    
    const buttonid=`complete-${editedTodo.name}`;
    content.querySelector(`#complete-${editId}`).id=buttonid;
    content.querySelector(`#complete-${editId}`).id=buttonid;
    content.querySelector(`#complete-${editId}edit`).id=`${buttonid}edit`;

    todoList.list[index]=editedTodo;
   
   
    localStorage.setItem(currentList, JSON.stringify(todoList));
    if(currentList===`This-week`)
    {
       localStorage.setItem(findTodo(id).folders, JSON.stringify(todoList))
    }
    todoList= JSON.parse(localStorage.getItem(findTodo(id).folders)) || {list:[]}





}

function createNewFolder()
{
   const folder=createFolder(document.getElementById("folder-title").value)
   let folderList= JSON.parse(localStorage.getItem("folderList")) || {name_list:[]}
   folderList.name_list.push(folder)
   localStorage.setItem("folderList", JSON.stringify(folderList));
    return folder;
}

function displayFolder(folder)
{
    const content = folder_template.content.cloneNode(true);
    content.getElementById("folder-name").innerHTML=` <p class="side-text" id="folder-name">${folder.name}</p>`
    content.getElementById("folder-id").id=folder.name

    folderSection.appendChild(content.cloneNode(true));
    document.getElementById(`${folder.name}`).querySelector(".side-btn").addEventListener('click', function(e) {
        e.preventDefault();
        changeDisplayFolder(e.currentTarget)
    loadTodos();
  
  });

   document.getElementById(`${folder.name}`).querySelector("#delete-folder").addEventListener('click', function(e) {
        e.preventDefault();
        const folderList= JSON.parse(localStorage.getItem("folderList")) || {name_list:[]}
          
             folderList.name_list.splice(folderList.name_list.findIndex(list => list===currentList), 1)
             localStorage.setItem(`folderList`, JSON.stringify(folderList));
             console.log(JSON.parse(localStorage.getItem("folderList")))
             const id = e.target.closest('.tab-cont').remove();
             loadFolder();

    
   })

}

function changeDisplayFolder(button)
{
    currentList = button.closest('.tab-cont').id
}

function formatDate(date)
{
   return format(parseISO(date), `MM/dd/yyyy`);
}

function toIdSafeName(name) {
    return name.trim().replace(/\s+/g, '-').replace(/[^a-zA-Z0-9\-_]/g, '');
}