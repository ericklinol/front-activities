import { Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function HeaderBar() {
    const navigate = useNavigate();
    const user = localStorage.getItem("user");

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
                padding: "10px",
            }}
        >
            <h3 style={{ margin: 0 }}>Bienvenido {user} 👋</h3>
            <Button type="primary" danger onClick={handleLogout}>
                Logout
            </Button>
        </div>
    );
}
