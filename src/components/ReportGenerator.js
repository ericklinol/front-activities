import { DatePicker, Button, Space, message } from 'antd';
import API from '../api/Api';
import { useState } from "react";

export default function ReportGenerator() {
    const [dates, setDates] = useState(null);

    const onGenerate = async (type) => {
        if (!dates) {
            message.warning("Selecciona un rango de fechas primero");
            return;
        }

        const desde = dates[0].format('YYYY-MM-DD');
        const hasta = dates[1].format('YYYY-MM-DD');

        try {
            const response = await API.get(`/activities/report/${type}`, {
                params: { desde, hasta },
                responseType: 'blob'
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;

            let extension = "bin";
            if (type === "pdf") extension = "pdf";
            else if (type === "excel") extension = "xlsx";
            else if (type === "word") extension = "docx";

            link.setAttribute('download', `actividades.${extension}`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            message.error("Error al generar el archivo");
        }
    };

    return (
        <div style={{ display: 'flex', gap: 8 }}>
            <DatePicker.RangePicker
                value={dates}
                onChange={(vals) => setDates(vals)}
            />
            <Space>
                <Button type="primary" onClick={() => onGenerate('pdf')}>
                    Descargar PDF
                </Button>
                <Button type="default" onClick={() => onGenerate('excel')}>
                    Descargar Excel
                </Button>
                <Button type="dashed" onClick={() => onGenerate('word')}>
                    Descargar Word
                </Button>
            </Space>
        </div>
    );
}
