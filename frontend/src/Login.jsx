
import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [erreur, setErreur] = useState("");

    // Vérification des informations
    function connecter(e) {
        e.preventDefault();

        if (username === "admin" && password === "123456") {
            onLogin();
        } else {
            setErreur("Username ou mot de passe incorrect !");
        }
    }

    return (
        <div className="login-container">

            <div className="login-box">

                <div className="login-logo">🦷</div>

                <h1>Cabinet Dentaire</h1>

                <p>Bienvenue dans votre espace médical</p>

                <form onSubmit={connecter}>

                    <label>Username</label>

                    <input
                        type="text"
                        placeholder="Entrez votre username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Mot de passe</label>

                    <input
                        type="password"
                        placeholder="Entrez votre mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {erreur && (
                        <p className="login-error">{erreur}</p>
                    )}

                    <button type="submit">
                        Se connecter
                    </button>

                </form>

                <p className="login-footer">
                    © Cabinet Dentaire
                </p>

            </div>

        </div>
    );
}

export default Login;
