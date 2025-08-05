import React, { useState, useEffect } from 'react';
import { addKursant, updateKursant } from '../api/kursants';

const KursantForm = ({ editing, onSave, onReset }) => {
    const [formData, setFormData] = useState({ name: '', age: '', militaryRank: '' });

    useEffect(() => {
        if (editing) {
            setFormData({
                name: editing.name,
                age: editing.age,
                militaryRank: editing.militaryRank,
            });
        }
    }, [editing]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editing) {
            await updateKursant(editing.id, formData);
        } else {
            await addKursant(formData);
        }
        onSave();
        setFormData({ name: '', age: '', militaryRank: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Ім'я"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
            />
            <input
                placeholder="Вік"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                required
            />
            <input
                placeholder="Військове звання"
                value={formData.militaryRank}
                onChange={(e) => setFormData({ ...formData, militaryRank: e.target.value })}
                required
            />
            <button type="submit">{editing ? 'Оновити' : 'Додати'}</button>
            {editing && <button onClick={onReset}>Скасувати</button>}
        </form>
    );
};

export default KursantForm;
