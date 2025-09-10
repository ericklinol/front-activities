import { Button, Typography, Space } from "antd";
import ReportGenerator from "../components/ReportGenerator";
import HeaderBar from "../components/HeaderBar";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;

export default function ReportPage() {
    const navigate = useNavigate();

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                backgroundColor: "#f0f2f5",
                backgroundImage:
                    "url('https://www.itcsystem.es/wp-content/uploads/2023/07/soporte-tecnico.jpg')",
                padding: 20,
            }}
        >
            {/* Header arriba a la derecha */}
            <HeaderBar />

            {/* Contenido centrado */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flex: 1,
                }}
            >
                <Title level={3}>Generar Reporte</Title>
                <Space size="large" style={{ marginBottom: 30 }}>
                    <Button
                        type="primary"
                        size="large"
                        onClick={() => navigate("/activity")}
                    >
                        Ingresar Actividad
                    </Button>
                    <Button
                        type="default"
                        size="large"
                        onClick={() => navigate("/activities")}
                    >
                        Actividades
                    </Button>
                </Space>
                <div
                    style={{
                        padding: 24,
                        backgroundColor: "#fff",
                        borderRadius: 8,
                    }}
                >
                    <ReportGenerator />
                </div>
            </div>
        </div>
    );
}
