
import { InputAdd } from "./components/InputAdd";
import { Header } from "./components/Header";
import { ListSummary } from "./components/ListSummary";
import { TodoItem } from "./components/TodoItem";
import { useState } from "react";

export interface ItemDaLista{
  id: string,
  label: string,
  complete: boolean
}

export function App(){
  const [list, setList] = useState<ItemDaLista[]>([])
  const handleToggle = (id: string) =>{
        console.log(id)
        setList(prev => prev.map(el => el.id === id ? {...el, complete: !el.complete} : el))
    
        
      }
    
      const handleRemove = (id: string) =>{
        setList(prev => prev.filter(el => el.id !== id))
      }
  
      

  return(
    <div>
      <Header title="Minha Lista de Tarefas"/>

      <ListSummary 
        total={list.length}
        concluidas={list.filter(el => el.complete).length}
        
      />

      <InputAdd
        onAdd={(valor) => setList(prev =>[...prev,
          {id: crypto.randomUUID().toString(), label: valor, complete: false}
         ])}
      />

          
        <ul >
          {list.map(item =>(
            <TodoItem
            
            key={item.id}
              item={item}
              onRemove={handleRemove}
              onToggle={handleToggle}
            />
        ))}
        </ul>

    </div>
  )
}