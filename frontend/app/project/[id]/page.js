import { useRouter } from 'next/router'

export default function ProjectPage({ params }) {
    const { id } = params || {}
    return ( <
        div className = "p-8 w-full" >
        <
        h1 className = "text-2xl font-semibold" > Project Workspace— { id } < /h1> <
        div className = "mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6" >
        <
        div className = "lg:col-span-2 glass-card p-6 rounded-xl" > Project timeline and Kanban placeholder < /div> <
        aside className = "glass-card p-6 rounded-xl" > AI Suggestions and team members < /aside> <
        /div> <
        /div>
    )
}