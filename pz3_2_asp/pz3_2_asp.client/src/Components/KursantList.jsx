import React, { useEffect, useState } from 'react';
import { getKursants, deleteKursant } from '../api/kursants';
import { Button, Pagination, Table } from 'react-bootstrap';

const KursantList = ({ onEdit, onDeleteRequest }) => {
    const [kursants, setKursants] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 18;

    const fetchData = async () => {
        try {
            const data = await getKursants();
            setKursants(data);
        } catch (error) {
            alert('Помилка при завантаженні курсантів: ' + error.message);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Ви впевнені, що хочете видалити цього курсантa?')) {
            await deleteKursant(id);
            fetchData();
        }
    };

    // Пагінація
    const pageCount = Math.ceil(kursants.length / itemsPerPage);
    const displayedItems = kursants.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Функції переходу сторінок
    const goPrev = () => {
        setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
    };
    const goNext = () => {
        setCurrentPage((prev) => (prev < pageCount ? prev + 1 : prev));
    };

    return (
        <>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Ім'я</th>
                        <th>Вік</th>
                        <th>Військове звання</th>
                        <th style={{ minWidth: '120px' }}>Дії</th>
                    </tr>
                </thead>
                <tbody>
                    {displayedItems.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center">Курсантів не знайдено</td>
                        </tr>
                    ) : (
                        displayedItems.map((k) => (
                            <tr key={k.id}>
                                <td>{k.name}</td>
                                <td>{k.age}</td>
                                <td>{k.militaryRank}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => onEdit(k)}
                                    >
                                        ✏️ Редагувати
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() => onDeleteRequest(k)}
                                    >
                                        🗑️ Видалити
                                    </Button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>

            {pageCount > 1 && (
                <Pagination className="justify-content-center">
                    <Pagination.Prev onClick={goPrev} disabled={currentPage === 1}>
                        Попередня
                    </Pagination.Prev>

                    {[...Array(pageCount)].map((_, idx) => {
                        const pageNum = idx + 1;
                        return (
                            <Pagination.Item
                                key={pageNum}
                                active={pageNum === currentPage}
                                onClick={() => setCurrentPage(pageNum)}
                            >
                                {pageNum}
                            </Pagination.Item>
                        );
                    })}

                    <Pagination.Next onClick={goNext} disabled={currentPage === pageCount}>
                        Наступна
                    </Pagination.Next>
                </Pagination>
            )}
        </>
    );
};

export default KursantList;
