
console.log("working")

export function createTodo(name, date, priority, folders, discription)
 {
    console.log(name)
   return{
    name: name, 
    date: date,
    priority: priority, 
    folders: folders, 
    discription: discription,
    
    updateTodo: function(name, date, priority, folders, discription) 
    {
        this.name= name
        this.date= date
        this.priority= priority
        this.folders= folders
        this.discription=discription
    }
    }
}

function test(){   console.log("testing")}


