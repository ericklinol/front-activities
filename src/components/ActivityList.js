import { Table, Button, Popconfirm, DatePicker, Space } from 'antd';
import API from '../api/Api';
import React, { useState, useEffect } from "react";
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
dayjs.extend(isBetween);

export default function ActivityList({ reloadFlag }) {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [dateRange, setDateRange] = useState(null);

    const fetchAll = async () => {
        const res = await API.get('/activities/my-activities');
        setData(res.data);
        setFilteredData(res.data);
    };

    useEffect(() => { fetchAll(); }, [reloadFlag]);

    const remove = async (id) => {
        await API.delete(`/activities/${id}`);
        fetchAll();
    };
    const onDateChange = (dates) => {
        setDateRange(dates);

        if (!dates) {
            setFilteredData(data);
            return;
        }

        const [start, end] = dates;
        const filtered = data.filter(act => {
            if (!act.fecha) return false;
            const actDate = dayjs(act.fecha, 'YYYY-MM-DD');
            return actDate.isBetween(start.startOf('day'), end.endOf('day'), null, '[]');
        });
        setFilteredData(filtered);
    };

    const columns = [
        { title: 'Fecha', dataIndex: 'fecha', key: 'fecha' },
        { title: 'Título', dataIndex: 'titulo', key: 'titulo' },
        { title: 'Tipo', dataIndex: 'tipo', key: 'tipo' },
        { title: 'Horas', dataIndex: 'horas', key: 'horas' },
        {
            title: 'Acciones', key: 'acciones', render: (_, row) => (
                <Popconfirm title="Eliminar?" onConfirm={() => remove(row.id)}>
                    <Button danger size='small'>Eliminar</Button>
                </Popconfirm>
            )
        }
    ];

    return (
        <div>
            <Space style={{ marginBottom: 16 }}>
                <DatePicker.RangePicker
                    value={dateRange}
                    onChange={onDateChange}
                />
                <Button onClick={() => { setDateRange(null); setFilteredData(data); }}>Limpiar filtro</Button>
            </Space>

            <Table rowKey="id" dataSource={filteredData} columns={columns} />
        </div>
    );
}