import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
    return ( <
        main className = "w-full p-12" >
        <
        section className = "max-w-6xl mx-auto text-center" >
        <
        motion.h1 className = "text-4xl sm:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
        initial = {
            { opacity: 0, y: -20 } }
        animate = {
            { opacity: 1, y: 0 } }
        transition = {
            { duration: 0.6 } } >
        AI Team Project Coordinator <
        /motion.h1> <
        p className = "mt-6 text-lg text-slate-300" > Smart project management with autonomous AI agents
        for teams and students. < /p> <
        div className = "mt-8 flex justify-center gap-4" >
        <
        Link href = "/auth/signup"
        className = "px-6 py-3 rounded-full bg-primary-500 hover:bg-primary-700" > Get Started < /Link> <
        Link href = "/dashboard"
        className = "px-6 py-3 rounded-full border border-white/10" > Go to Dashboard < /Link> <
        /div> <
        /section> <
        /main>
    )
}