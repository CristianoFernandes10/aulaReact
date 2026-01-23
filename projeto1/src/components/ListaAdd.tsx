import { type ItensDaLista } from "../App"

interface ListaAddProps{
    item: ItensDaLista,
    onDelete(id: string): void,
    onComplete(id: string): void
}



export const ListaAdd =({item, onDelete, onComplete}: ListaAddProps) =>{
    
    return(
        <li
            className={`tarefa-item ${item.complete ? 'concluida' : ""}`}
        >
            {item.label}
            
            <button
                onClick={() => onDelete(item.id)}
            >Deletar</button>

            <button onClick={() => onComplete(item.id)}>
                {item.complete ? "Desmarcar" : "Concluir"}
            </button>

        </li>
    )
}