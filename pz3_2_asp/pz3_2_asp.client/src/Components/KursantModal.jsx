import React, { useEffect, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const KursantModal = ({ show, handleClose, onSave, editing }) => {
    const [formData, setFormData] = useState({ name: '', age: '', militaryRank: '' });

    useEffect(() => {
        if (editing) {
            setFormData({
                name: editing.name,
                age: editing.age,
                militaryRank: editing.militaryRank,
            });
        } else {
            setFormData({ name: '', age: '', militaryRank: '' });
        }
    }, [editing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Form onSubmit={handleSubmit}>
                <Modal.Header closeButton>
                    <Modal.Title>{editing ? 'Редагувати курсантa' : 'Додати курсантa'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group className="mb-3" controlId="formName">
                        <Form.Label>Ім'я</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            autoFocus
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formAge">
                        <Form.Label>Вік</Form.Label>
                        <Form.Control
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            required
                            min={0}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formRank">
                        <Form.Label>Військове звання</Form.Label>
                        <Form.Control
                            type="text"
                            name="militaryRank"
                            value={formData.militaryRank}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Скасувати
                    </Button>
                    <Button variant="primary" type="submit">
                        {editing ? 'Зберегти' : 'Додати'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default KursantModal;
