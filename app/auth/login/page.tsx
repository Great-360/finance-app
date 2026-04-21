import { useState } from "react"

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");   
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
      

        try {
              const {data} : any= await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email, password})
              })
              localStorage.setItem("token", data.token);

        } catch (error) {
            setError("Invalid email or password");
        }
    }
    return (
        <div>
            <h1>Login</h1>
            {error && <p className="text-red-500">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>

            </form>
        </div>
    )
}