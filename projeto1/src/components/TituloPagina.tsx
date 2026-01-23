interface TituloProps{
    titulo: string, 
    totalTarefas:number
}

export const TituloPagina = ({titulo, totalTarefas}: TituloProps) =>{
    return(
        <div>
            <h1>{titulo}</h1>
            <p>
                {totalTarefas ? `Você possui ${totalTarefas} ${totalTarefas > 1 ? "tarefas pendentes." : "tarefa pendente"}` : 'Você não possui tarefas pendentes'}
            </p>
        </div>
    )
}

