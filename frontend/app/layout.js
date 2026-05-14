import './globals.css'

export const metadata = {
    title: 'AI Team Project Coordinator',
    description: 'AI-powered project management and collaboration platform',
}

export default function RootLayout({ children }) {
    return ( <
        html lang = "en" >
        <
        body >
        <
        div className = "min-h-screen flex" > { children } <
        /div> <
        /body> <
        /html>
    )
}