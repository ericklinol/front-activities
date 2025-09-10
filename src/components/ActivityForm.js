import { Form, Input, DatePicker, Button, InputNumber, Select, notification } from 'antd';
import React, { useState, useEffect } from "react";
import API from '../api/Api';

export default function ActivityForm({ onSaved }) {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const payload = {
                titulo: values.titulo,
                descripcion: values.descripcion,
                fecha: values.fecha ? values.fecha.format('YYYY-MM-DD') : null,
                tipo: values.tipo,
                horas: values.horas,
                observaciones: values.observaciones
            };

            const response = await API.post('/activities', payload);

            if (response.status === 200 || response.status === 201) {
                notification.success({
                    message: '¡Guardado exitoso!',
                    description: '✅ La actividad se registró correctamente.',
                    placement: 'topRight',
                });
            }

            form.resetFields();
            if (onSaved) onSaved();
        } catch (error) {
            notification.error({
                message: 'Error al guardar',
                description: '❌ No se pudo guardar la actividad. Intenta nuevamente.',
                placement: 'topRight'
            });
        } finally {
            setLoading(false);
        }
    };

    return (

        <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item name="titulo" label="Título" rules={[{ required: true, message: 'Ingresa un título' }]}>
                <Input />
            </Form.Item>

            <Form.Item name="descripcion" label="Descripción" rules={[{ required: true, message: 'Ingresa una descripción' }]}>
                <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item name="fecha" label="Fecha" rules={[{ required: true, message: 'Selecciona una fecha' }]}>
                <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item name="tipo" label="Tipo" rules={[{ required: true, message: 'Selecciona un tipo' }]}>
                <Select
                    options={[
                        { value: 'soporte', label: 'Soporte' },
                        { value: 'instalacion', label: 'Instalación' },
                        { value: 'mantenimiento', label: 'Mantenimiento' },
                        { value: 'administrativos', label: 'Administrativos' },
                        { value: 'reporte', label: 'Reporte' },
                        { value: 'proveedores', label: 'Proveedores' },
                    ]}
                />
            </Form.Item>

            <Form.Item name="horas" label="Horas" rules={[{ required: true, message: 'Indica las horas invertidas' }]}>
                <InputNumber min={0} step={0.25} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item name="observaciones" label="Observaciones">
                <Input.TextArea rows={2} />
            </Form.Item>

            <Form.Item style={{ textAlign: "center" }}>
                <Button type="primary" htmlType="submit">Guardar</Button>
            </Form.Item>
        </Form>

    );
}
