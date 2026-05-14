export default function Assistant() {
    return ( <
        div className = "p-8 w-full" >
        <
        h1 className = "text-2xl font-semibold" > AI Assistant < /h1> <
        div className = "mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6" >
        <
        main className = "lg:col-span-2 glass-card p-6 rounded-xl" > Chat panel placeholder < /main> <
        aside className = "glass-card p-6 rounded-xl" > Context and memory < /aside> <
        /div> <
        /div>
    )
}