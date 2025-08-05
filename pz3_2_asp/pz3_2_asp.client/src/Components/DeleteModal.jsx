import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const DeleteModal = ({ show, handleClose, onConfirm, kursantName }) => {
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Підтвердження видалення</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Ви впевнені, що хочете видалити курсанта <strong>{kursantName}</strong>?
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Скасувати
                </Button>
                <Button variant="danger" onClick={onConfirm}>
                    Видалити
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeleteModal;
