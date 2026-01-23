import { useState } from "react"
import { TituloPagina } from "./Components/TituloPagina"
import { InputAdd } from "./Components/InputAdd"
import { ListaAdd } from "./Components/ListaAdd"

export interface ItensDaLista{
  id: string,
  label: string,
  complete: boolean
}
export function App(){

  const [lista, setLista] = useState<ItensDaLista[]>([])

  const qtdTarefas = lista.length

  const handleDelete = (id:string) => {
    setLista(prev => prev.filter(el => el.id !== id))}

  const handleComplete = (id: string) =>{
    setLista(prev => prev.map(el => el.id === id ? {...el,complete: !el.complete} : el))
  }

  const handleClear = () =>{
    setLista([])
  }

  return(
    <div>
      <TituloPagina 
        titulo={"To-Do List"}
        totalTarefas={qtdTarefas}
      />

      <InputAdd 
        onAdd={(valor) => setLista(prev=>[...prev,
          {id: crypto.randomUUID(), label: valor, complete:false}
        ])}
        onLimpar={handleClear}
      />

      <ul>
        {lista.map(item => (
          
        
          <ListaAdd 
    
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onComplete={handleComplete}
          />
        ) )}
      </ul>
    </div>
  )
}