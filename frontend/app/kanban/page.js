export default function Kanban() {
    const columns = ['To Do', 'In Progress', 'Review', 'Completed']
    return ( <
        div className = "p-8 w-full" >
        <
        h1 className = "text-2xl font-semibold" > Kanban Board < /h1> <
        div className = "mt-6 flex gap-4 overflow-x-auto" > {
            columns.map(col => ( <
                div key = { col }
                className = "min-w-[280px] glass-card p-4 rounded-xl" >
                <
                h3 className = "font-medium" > { col } < /h3> <
                div className = "mt-3 space-y-3" > Task cards go here < /div> <
                /div>
            ))
        } <
        /div> <
        /div>
    )
}