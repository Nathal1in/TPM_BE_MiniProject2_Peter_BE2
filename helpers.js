export const validate = ({ name, quantity, location, email, status }) => {
    if (!name || !location || !email) throw new Error('Please complete all fields.');
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error('Enter a valid quantity.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email.');
    if (!['Lost', 'Found'].includes(status)) throw new Error('Invalid status.');
};
