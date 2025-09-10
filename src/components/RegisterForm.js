import { Form, Input, Button, notification, Card, Typography } from "antd";
import { registerUser } from "../api/Api";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

export default function RegisterForm() {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            await registerUser(values);
            notification.success({
                message: "Usuario registrado",
                description: "✅ El usuario se creó correctamente",
                placement: "topRight",
            });
            form.resetFields();
        } catch (error) {
            notification.error({
                message: "Error al registrar",
                description: "❌ No se pudo registrar el usuario",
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
                backgroundImage:
                    "url('https://www.itcsystem.es/wp-content/uploads/2023/07/soporte-tecnico.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <Card className="activity-card" hoverable style={{ maxWidth: 400, width: "100%", textAlign: "center", padding: "20px", borderRadius: "16px", boxShadow: "0 8px 24px rgba(0,0,0,0.3)", backgroundColor: "rgba(255,255,255,0.9)" }}>

                <Title level={3} style={{ marginBottom: "10px", color: "#1d4ed8" }}>
                    🔧 Registro de Usuario
                </Title>
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        name="username"
                        label="Usuario"
                        rules={[{ required: true, message: "Ingresa un usuario" }]}
                    >
                        <Input placeholder="Ingresa tu usuario" />
                    </Form.Item>
                    <Form.Item
                        name="password"
                        label="Contraseña"
                        rules={[{ required: true, message: "Ingresa una contraseña" }]}
                    >
                        <Input.Password placeholder="Ingresa tu contraseña" />
                    </Form.Item>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <Button type="primary" htmlType="submit">
                            Registrar
                        </Button>
                        <Button type="default" onClick={() => navigate("/")}>
                            Volver al Login
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
}
