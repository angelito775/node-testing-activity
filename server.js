const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

let medicines = [];
let pharmacyInformation = null;

medicines.push({
    id: 1,
    name: 'Aspirin',
    description: 'Pain reliever and anti-inflammatory drug',
    price: 10.99,
    quantity: 100
});
    

app.get('/', (req, res) => {
    res.send('Pharmacy Homepage');
});

app.get('/medicines', (req, res) => {
    res.json(medicines);
});


app.get('/medicines/:id', (req, res) => {
    const medicineId = parseInt(req.params.id);
    const medicine = medicines.find(m => m.id === medicineId);
    if (medicine) {
        res.json(medicine);
    } else {
        res.status(404).json({ message: 'Medicine not found' });
    }
});

app.get('/medicine/:name', (req, res) => {
    const medicineName = req.params.name;
    const medicine = medicines.find(m => m.name === medicineName);
    if (medicine) {
        res.json(medicine);
    } else {
        res.status(404).json({ message: 'Medicine not found' });
    }
});

app.post('/medicines', (req, res) => {
    medicines.push(req.body);
    res.json({ message: 'Medicine added successfully' });
});

app.put('/medicines/:id', (req, res) => {
    const medicineId = parseInt(req.params.id);
    const medicineIndex = medicines.findIndex(medicine => medicine.id === medicineId);
    if (medicineIndex !== -1) {
        medicines[medicineIndex] = { ...medicines[medicineIndex], ...req.body };
        res.json({ message: 'Medicine updated successfully' });
    } else {
        res.status(404).json({ message: 'Medicine not found' });
    }
});

app.delete('/medicines/:id', (req, res) => {
    const medicineId = parseInt(req.params.id);
    const medicineIndex = medicines.findIndex(medicine => medicine.id === medicineId);
    if (medicineIndex !== -1) {
        medicines.splice(medicineIndex, 1);
        res.json({ message: 'Medicine deleted successfully' });
    } else {
        res.status(404).json({ message: 'Medicine not found' });
    }
});

app.get('/about', (req, res) => {
    res.json(pharmacyInformation || {});
});

app.post('/about', (req, res) => {
    pharmacyInformation = req.body;
    res.json({ message: 'Pharmacy information saved successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
