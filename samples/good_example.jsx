import { useRouter } from "next/router";

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = async () => {
        await login();
        // Clean: using router.navigate instead of router.push
        router.navigate("/dashboard");
    };

    const handleGoHome = () => {
        router.navigate("/");
    };

    return (
        <div>
            <h1>Login</h1>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleGoHome}>Go Home</button>
        </div>
    );
}
