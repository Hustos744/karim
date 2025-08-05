const API_BASE = 'http://localhost:5212/api/Kursants';

export async function getKursants() {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch kursants');
    return res.json();
}

export async function addKursant(kursant) {
    const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(kursant),
    });
    if (!res.ok) throw new Error('Failed to add kursant');
    return res.json();
}

export async function updateKursant(id, kursant) {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(kursant),
    });
    if (!res.ok) throw new Error('Failed to update kursant');
    return res;
}

export async function deleteKursant(id) {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete kursant');
    return res;
}
