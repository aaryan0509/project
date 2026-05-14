export default function Forgot() {
    return ( <
        div className = "w-full max-w-md mx-auto p-8 glass-card rounded-xl mt-24" >
        <
        h2 className = "text-2xl font-semibold" > Reset password < /h2> <
        p className = "mt-2 text-sm text-slate-300" > Enter your account email and we 'll send a reset link.</p> <
        form className = "mt-6 space-y-4" >
        <
        input className = "w-full p-3 rounded-md bg-transparent border border-white/10"
        placeholder = "Email" / >
        <
        button className = "w-full py-3 rounded-full bg-primary-500" > Send reset link < /button> <
        /form> <
        /div>
    )
}