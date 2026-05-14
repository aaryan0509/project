export default function AvatarGroup({ users = [] }) {
    return ( <
        div className = "flex -space-x-2" > {
            users.slice(0, 5).map((u, i) => ( <
                div key = { i }
                className = "w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm border-2 border-black" > { u.initials || 'U' } < /div>
            ))
        } <
        /div>
    )
}