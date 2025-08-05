import React, { useEffect, useState } from 'react';
import {
    getKursants,
    createKursant,
    updateKursant,
    deleteKursant
} from '../api/grpcClient';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../KursantTable.css';

const emptyForm = {
    name: '',
    age: '',
    militaryRank: '',
};

const PAGE_SIZE = 10;

const KursantTable = () => {
    const [kursants, setKursants] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    const fetchData = async () => {
        try {
            const data = await getKursants();
            setKursants(data);
        } catch (err) {
            toast.error('Помилка завантаження курсантів');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await updateKursant(editingId, form);
                toast.success('Курсанта оновлено!');
            } else {
                await createKursant(form);
                toast.success('Курсанта додано!');
            }
            setForm(emptyForm);
            setIsEditing(false);
            setEditingId(null);
            fetchData();
        } catch (err) {
            toast.error('Помилка збереження даних');
        }
    };

    const handleEdit = (kursant) => {
        setForm({
            name: kursant.name,
            age: kursant.age,
            militaryRank: kursant.militaryRank,
        });
        setIsEditing(true);
        setEditingId(kursant.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Ви впевнені, що хочете видалити курсанта?')) {
            try {
                await deleteKursant(id);
                toast.success('Курсанта видалено!');
                fetchData();
            } catch (err) {
                toast.error('Помилка видалення курсанта');
            }
        }
    };

    const handleCancel = () => {
        setForm(emptyForm);
        setIsEditing(false);
        setEditingId(null);
    };

    const totalPages = Math.ceil(kursants.length / PAGE_SIZE);
    const paginatedKursants = kursants.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="container">
            <ToastContainer />
            <h2 className="title">Курсанти</h2>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Ім'я"
                    value={form.name}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="age"
                    type="number"
                    placeholder="Вік"
                    value={form.age}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="militaryRank"
                    placeholder="Військове звання"
                    value={form.militaryRank}
                    onChange={handleInputChange}
                    required
                />
                <div className="form-buttons">
                    <button type="submit" className="btn primary">
                        {isEditing ? 'Оновити' : 'Додати'}
                    </button>
                    {isEditing && (
                        <button type="button" className="btn cancel" onClick={handleCancel}>
                            Скасувати
                        </button>
                    )}
                </div>
            </form>

            <table className="kursant-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Ім'я</th>
                    <th>Вік</th>
                    <th>Звання</th>
                    <th>Дата створення</th>
                    <th>Дії</th>
                </tr>
                </thead>
                <tbody>
                {paginatedKursants.map((k) => (
                    <tr key={k.id}>
                        <td>{k.id}</td>
                        <td>{k.name}</td>
                        <td>{k.age}</td>
                        <td>{k.militaryRank}</td>
                        <td>{k.createdAt}</td>
                        <td>
                            <button className="btn edit" onClick={() => handleEdit(k)}>Редагувати</button>
                            <button className="btn delete" onClick={() => handleDelete(k.id)}>Видалити</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className="pagination">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i + 1}
                        className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                        onClick={() => handlePageChange(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default KursantTable;
