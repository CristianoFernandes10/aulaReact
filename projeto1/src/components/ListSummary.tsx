
interface ListSummaryProps{
    total:number,
    concluidas: number
}
export const ListSummary = ({total, concluidas}: ListSummaryProps) =>{
    return(
        <div>
            <p>Total: {total}</p>
            <p>Total Concluidos: {concluidas}</p>
        </div>
    )
}