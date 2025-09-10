import { Form, Input, Button, notification, Card, Typography } from "antd";
import { loginUser } from "../api/Api";
import { useNavigate } from "react-router-dom";
import "../css/ActivityCard.css";
const { Title } = Typography;

export default function LoginForm() {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const res = await loginUser(values);
            notification.success({
                message: "Login exitoso",
                description: res.data,
                placement: "topRight",
            });

            localStorage.setItem("user", values.username);
            form.resetFields();
            navigate("/activity");
        } catch (error) {
            notification.error({
                message: "Error de login",
                description: "❌ Usuario o contraseña incorrectos",
                placement: "topRight",
            });
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundImage: "url('https://www.itcsystem.es/wp-content/uploads/2023/07/soporte-tecnico.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <Card className="activity-card" hoverable style={{ maxWidth: 400, width: "100%", textAlign: "center", padding: "20px", borderRadius: "16px", boxShadow: "0 8px 24px rgba(0,0,0,0.3)", backgroundColor: "rgba(255,255,255,0.9)" }}>
                <Title level={2} style={{ marginBottom: "20px", color: "#1d4ed8" }}>
                    🔧 Soporte Técnico
                </Title>
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        name="username"
                        label="Usuario"
                        rules={[{ required: true, message: "Ingresa tu usuario" }]}
                    >
                        <Input placeholder="Ingresa tu usuario" />
                    </Form.Item>
                    <Form.Item
                        name="password"
                        label="Contraseña"
                        rules={[{ required: true, message: "Ingresa tu contraseña" }]}
                    >
                        <Input.Password placeholder="Ingresa tu contraseña" />
                    </Form.Item>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <Button type="primary" htmlType="submit">
                            Iniciar sesión
                        </Button>
                        <Button
                            type="default"
                            onClick={() => navigate("/register")}
                        >
                            Registrarse
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
}
