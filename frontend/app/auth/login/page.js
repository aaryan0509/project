import Link from 'next/link'

export default function Login() {
    return ( <
        div className = "w-full max-w-md mx-auto p-8 glass-card rounded-xl mt-24" >
        <
        h2 className = "text-2xl font-semibold" > Welcome back < /h2> <
        form className = "mt-6 space-y-4" >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Email" / >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Password"
        type = "password" / >
        <
        button className = "w-full py-3 rounded-full bg-primary-500" > Log in < /button> <
        /form> <
        div className = "mt-4 flex justify-between text-sm" >
        <
        Link href = "/auth/forgot"
        className = "text-primary-300" > Forgot password ? < /Link> <
        Link href = "/auth/signup"
        className = "text-primary-300" > Sign up < /Link> <
        /div> <
        /div>
    )
}