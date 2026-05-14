import Link from 'next/link'

export default function Signup() {
    return ( <
        div className = "w-full max-w-md mx-auto p-8 glass-card rounded-xl mt-24" >
        <
        h2 className = "text-2xl font-semibold" > Create account < /h2> <
        form className = "mt-6 space-y-4" >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Full name" / >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Email" / >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Password"
        type = "password" / >
        <
        button className = "w-full py-3 rounded-full bg-primary-500" > Sign up < /button> <
        /form> <
        p className = "mt-4 text-sm" > Already have an account ? < Link href = "/auth/login"
        className = "text-primary-500" > Log in < /Link></p >
        <
        /div>
    )
}