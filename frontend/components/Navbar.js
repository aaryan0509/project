import Link from 'next/link'

export default function Navbar() {
    return ( <
        header className = "w-full glass-card p-4 flex items-center justify-between" >
        <
        div className = "flex items-center gap-3" >
        <
        div className = "w-10 h-10 rounded-md bg-gradient-to-r from-indigo-500 to-pink-500" / >
        <
        span className = "font-semibold text-lg" > AI Coordinator < /span> <
        /div> <
        nav className = "flex items-center gap-4" >
        <
        Link href = "/dashboard" > Dashboard < /Link> <
        Link href = "/kanban" > Kanban < /Link> <
        Link href = "/assistant" > Assistant < /Link> <
        /nav> <
        /header>
    )
}