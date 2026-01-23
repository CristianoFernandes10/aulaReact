import { useState } from "react"


interface InputAddProps{
    onAdd(valor:string):void;
}
export const InputAdd = (props:InputAddProps) =>{
    const [valor, setValor] = useState('')
    return(
        <div>
            <input onChange={(e) => setValor(e.target.value)} 
      value={valor} type="text" />
      
      <button
        onClick={() => {props.onAdd(valor);
          setValor('')  
        }}
      >Adicionar</button>


        </div>
    )
}