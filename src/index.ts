enum Category {
    Family = 'Family',
    Friends = 'Friends',
    Business = 'Business',
    Work = 'Work',
}

type Contact = {
    id: number;
    name: string;
    email: string;
    phone?: string;
    category?: Category | string;
};

const STORAGE_KEY = 'contactbook.contacts.v1';
const form = document.getElementById('contactForm') as HTMLFormElement;
const tbody = document.querySelector('#contactTable tbody') as HTMLTableSectionElement;

function loadContacts(): Contact[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) as Contact[];
    } catch (e) {
        console.error('Failed to load contacts', e);
        return [];
    }
}

function saveContacts(contacts: Contact[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

let editingId: number | null = null;

function renderContacts() {
    const contacts = loadContacts();
    if (!tbody) return;
    tbody.innerHTML = '';
    contacts.forEach(contact => {
        const row = document.createElement('tr');
        const nameCell = document.createElement('td');
        nameCell.textContent = contact.name;
        const emailCell = document.createElement('td');
        emailCell.textContent = contact.email;
        const phoneCell = document.createElement('td');
        phoneCell.textContent = contact.phone || '';
        const catCell = document.createElement('td');
        catCell.textContent = String(contact.category || '');
        const actionsCell = document.createElement('td');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => {
            (document.getElementById('name') as HTMLInputElement).value = contact.name;
            (document.getElementById('email') as HTMLInputElement).value = contact.email;
            (document.getElementById('phone') as HTMLInputElement).value = contact.phone || '';
            (document.getElementById('category') as HTMLSelectElement).value = String(contact.category || '');
            editingId = contact.id;
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            const updated = contacts.filter(c => c.id !== contact.id);
            saveContacts(updated);
            renderContacts();
        });

        actionsCell.appendChild(editBtn);
        actionsCell.appendChild(document.createTextNode(' '));
        actionsCell.appendChild(deleteBtn);

        row.appendChild(nameCell);
        row.appendChild(emailCell);
        row.appendChild(phoneCell);
        row.appendChild(catCell);
        row.appendChild(actionsCell);
        tbody.appendChild(row);
    });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('name') as HTMLInputElement;
    const phoneInput = document.getElementById('phone') as HTMLInputElement;
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const categorySelect = document.getElementById('category') as HTMLSelectElement;

    const contacts = loadContacts();
    if (editingId) {
        const idx = contacts.findIndex(c => c.id === editingId);
        if (idx !== -1) {
            const existing = contacts[idx] as Contact;
            contacts[idx] = {
                ...existing,
                name: nameInput.value,
                email: emailInput.value,
                phone: phoneInput.value,
                category: categorySelect.value,
            };
        }
        editingId = null;
    } else {
        const id = Date.now();
        contacts.push({
            id,
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            category: categorySelect.value,
        });
    }

    saveContacts(contacts);
    form.reset();
    renderContacts();
});

// initial load
renderContacts();