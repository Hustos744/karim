import React, { useState } from 'react';
import KursantList from './components/KursantList';
import KursantModal from './components/KursantModal';
import DeleteModal from './components/DeleteModal';
import { addKursant, updateKursant, deleteKursant } from './api/kursants';


const App = () => {
    const [editing, setEditing] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const [reloadFlag, setReloadFlag] = useState(false);
    const triggerReload = () => setReloadFlag(!reloadFlag);

    const handleAdd = () => {
        setEditing(null);
        setShowModal(true);
    };

    const handleEdit = (kursant) => {
        setEditing(kursant);
        setShowModal(true);
    };

    const handleSave = async (formData) => {
        try {
            if (editing) {
                await updateKursant(editing.id, formData);
            } else {
                await addKursant(formData);
            }
            setShowModal(false);
            triggerReload();
        } catch (error) {
            alert(error.message);
        }
    };

    const handleDeleteRequest = (kursant) => {
        setDeleteTarget(kursant);
        setShowDeleteModal(true);
    };

    const handleDeleteConfirm = async () => {
        if (deleteTarget) {
            await deleteKursant(deleteTarget.id);
            setShowDeleteModal(false);
            triggerReload();
        }
    };

    return (
        <div className="container mt-4">
            <h1>Управління курсантами</h1>
            <button className="btn btn-primary mb-3 w-100" onClick={handleAdd}>
                Додати курсантa
            </button>

            <KursantList
                key={reloadFlag}
                onEdit={handleEdit}
                onDeleteRequest={handleDeleteRequest}
            />

            <KursantModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                onSave={handleSave}
                editing={editing}
            />

            <DeleteModal
                show={showDeleteModal}
                handleClose={() => setShowDeleteModal(false)}
                onConfirm={handleDeleteConfirm}
                kursantName={deleteTarget?.name}
            />
        </div>
    );
};

export default App;
