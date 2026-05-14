import Link from 'next/link'

export default function Sidebar() {
    return ( <
        aside className = "w-64 p-4 hidden md:block" >
        <
        div className = "space-y-4" >
        <
        Link href = "/dashboard"
        className = "block py-2 px-3 rounded-md hover:bg-white/5" > Overview < /Link> <
        Link href = "/kanban"
        className = "block py-2 px-3 rounded-md hover:bg-white/5" > Kanban < /Link> <
        Link href = "/team"
        className = "block py-2 px-3 rounded-md hover:bg-white/5" > Team < /Link> <
        Link href = "/analytics"
        className = "block py-2 px-3 rounded-md hover:bg-white/5" > Analytics < /Link> <
        /div> <
        /aside>
    )
}