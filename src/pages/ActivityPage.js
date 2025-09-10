import { Card, Button, Typography, Space } from "antd";
import { useNavigate } from "react-router-dom";
import ActivityForm from "../components/ActivityForm";
import HeaderBar from "../components/HeaderBar";
import "../css/ActivityCard.css";

const { Title } = Typography;

export default function ActivityPage() {
    const navigate = useNavigate();

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            backgroundColor: "#f0f2f5",
            backgroundImage: "url('https://www.itcsystem.es/wp-content/uploads/2023/07/soporte-tecnico.jpg')",
            padding: 20
        }}>
            <HeaderBar />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <Title level={2} style={{ textAlign: "center", marginBottom: 30, color: '#001529' }}>
                    Registro de Actividades
                </Title>

                <Space size="large" style={{ marginBottom: 30 }}>
                    <Button type="primary" size="large" onClick={() => navigate("/activities")}>
                        Actividades
                    </Button>
                    <Button type="default" size="large" onClick={() => navigate("/report")}>
                        Reporte
                    </Button>
                </Space>

                <Card className="activity-card" hoverable>
                    <ActivityForm />
                </Card>
            </div>
        </div>
    );
}
