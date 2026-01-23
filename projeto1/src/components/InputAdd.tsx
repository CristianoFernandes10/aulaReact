import { useState } from "react"

interface InputAddProps{
    onAdd(valor:string): void,
    onLimpar(): void
}

export const InputAdd = ({onAdd, onLimpar}: InputAddProps)=>{

    const [valor, setValor] = useState('')

    return(
        <div>
            <input type="text" value={valor}
                onChange={(e) => setValor(e.target.value)}
            />
                
        
            <button
                onClick={() => {
                    if(valor.trim() === ""){
                        return
                    }
                    onAdd(valor)
                    setValor('')
                }
                }
            >Adicionar</button>

            <button
                onClick={onLimpar}>Limpar</button>
        </div>
    )
}