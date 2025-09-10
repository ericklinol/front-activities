import React, { useState } from "react";
import { Card, Button, Space, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import ActivityList from "../components/ActivityList";
import HeaderBar from "../components/HeaderBar";
import "../css/ActivityCard.css";

const { Title } = Typography;

export default function ActivitiesPage() {
    const navigate = useNavigate();
    const [reloadFlag] = useState(0);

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
            {/* Header arriba */}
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
                <Title
                    level={2}
                    style={{ textAlign: "center", marginBottom: 30, color: "#001529" }}
                >
                    Lista de Actividades
                </Title>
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
                        onClick={() => navigate("/report")}
                    >
                        Reporte
                    </Button>
                </Space>
                <Card
                    style={{
                        width: "100%",
                        maxWidth: 900,
                        borderRadius: 12,
                        backgroundColor: "transparent",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                    }}
                    headStyle={{ fontWeight: 600, fontSize: 18 }}
                    bodyStyle={{ padding: 16 }}
                    hoverable
                >
                    <ActivityList reloadFlag={reloadFlag} />
                </Card>
            </div>
        </div>
    );
}
