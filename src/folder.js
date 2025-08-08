export function createFolder(name)
{
    return{
        name: name, 
        items: [],
        addItem: function(item){
            if(item.priotity)
            {
                this.items.unshift(item)
            }
            else{
                this.items.push(item)
            }
        },
        removeItem: function(item){
        item_index=this.items.indexOf(item)
        if(item_index !== -1)
            {
                this.items.splice(item_index, 1)
            }
        },
        updateName: function(name){
            this.name=name;
        }
    }
}