import { type ItemDaLista } from "../App"

interface TodoItemProps{
    
    item: ItemDaLista
    onRemove(id:string): void,
    onToggle(id:string): void
}


export const TodoItem = ({item, onRemove, onToggle}: TodoItemProps) =>{
    
    
    return(
        
            <li 
            className={`tarefa-item ${item.complete ? 'concluida' : ""}`}
            key={item.id}>
              {item.label}
              
              <button
                onClick={() => onRemove(item.id)
                  
                }
                  >Remover</button>


              <button onClick={() => onToggle(item.id)
              
              }
                >{item.complete ? "Desmarcar" : "Concluir"}</button>
            
              
              </li>
       
    )
}