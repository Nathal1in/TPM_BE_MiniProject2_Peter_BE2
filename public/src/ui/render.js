export const renderItems = (items, editItem, removeItem) => {
    const table = document.querySelector('#items');
    table.replaceChildren();
    if (items.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 7;
        cell.textContent = 'No items reported yet.';
        row.append(cell);
        table.append(row);
    }
    items.forEach(({ id, name, quantity, status, location, email, category }) => {
        const row = document.createElement('tr');
        [name, quantity, category.name, status, location, email].forEach(value => {
            const cell = document.createElement('td');
            cell.textContent = value;
            row.append(cell);
        });
        const actions = document.createElement('td');
        const edit = document.createElement('button');
        edit.textContent = 'Edit';
        edit.onclick = () => editItem(id);
        const remove = document.createElement('button');
        remove.textContent = 'Delete';
        remove.onclick = () => removeItem(id);
        actions.append(edit, remove);
        row.append(actions);
        table.append(row);
    });
};
