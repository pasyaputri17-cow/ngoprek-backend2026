const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

let daftarMenu = [
    {id: 1, nama: "Nasi Goreng", harga: 10000, kategori: "Makanan"},
    {id: 2, nama: "bubur Ayam", harga: 5000, kategori: "Makanan"},
    {id: 3, nama: "kripik", harga: 1000, kategori: "Makanan"},
    {id: 4, nama: "jus", harga: 50000, kategori: "Minuman"},
    {id: 5, nama: "es doger", harga: 7000, kategori: "Minuman"},
    {id: 6, nama: "es teh", harga: 1000, kategori: "Minuman"},
    
];

let nextId = 7;

app.get('/', (req, res) => {
    res.json({
        pesan: "Selamat Datang di restoranku",
        panduan:{
            'GET /menu': 'Menampilkan daftar menu',
            'GET /menu/:id':'Menampilkan detail menu berdasarkan id',
            'POST /menu': 'Menambahkan menu baru',
            'PUT /menu/:id': 'Memperbarui menu berdasarkan id',
            'PATCH /menu/:id': 'Memperbarui bagian menu berdasarkan id',
            'DELETE /menu/:id': 'Menghapus menu berdasarkan id',
        },

    });

});

app.get('/menu', (req, res)=>{
    res.status(200).json({
        pesan: 'daftar menu yang ada di restoran kami',
        jumlah: daftarMenu.length,
        data: daftarMenu,
    });
});

app.get('/menu/:id', (req, res)=>{
    const id = Number(req.params.id);
    const menu = daftarMenu.find(menu => menu.id === id);

    if(!menu){
        res.status(404).json({
            pesan : 'Menu tidak ditemukan',
        });
    }
    res.status(200).json({
        pesan : 'Detail menu dengan id ' + id,
        data: menu,
    });
});

app.post('/menu', (req, res)=>{
    const {nama, harga, kategori} = req.body;

    if(!nama || !harga || !kategori){
        return res.status(400).json({
            pesan: 'Gagal! Field nama, harga, dan kategori harus diisi',
            contoh: {
                nama: 'Nasi Goreng',
                harga: 100000,
                kategori: 'Makanan'
            }
        });
    }

    const menuBaru = {
        id: nextId++,
        nama,
        harga,
        kategori,
    }
    daftarMenu.push(menuBaru);

    res.status(201).json({
        pesan: 'Menu baru berhasil ditambahkan',
        data: menuBaru,
    })
});

app.put('/menu/:id', (req, res)=>{
    const id = Number(req.params.id);
    const index = daftarMenu.findIndex(menu => menu.id === id);

    if(index === -1){
        return res.status(404).json({
            pesan: 'Menu dengan id ${id} tidak ditemukan',
        });
    }

    const {nama, harga, kategori} = req.body;

    if(!nama || !harga || !kategori){
        return res.status(400).json({
            pesan: 'Gagal! Field nama, harga, dan kategori harus diisi',
            contoh: {
                nama: 'Nasi Goreng',
                harga: 100000,
                kategori: 'Makanan'
            }
        });
    }
    daftarMenu[index] = {
        id,
        nama,
        harga,
        kategori,
    };

    res.status(200).json({
        pesan: 'Menu dengan id ${id} berhasil diupdate',
        data: daftarMenu[index],
    });
});

app.patch('/menu/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = daftarMenu.findIndex((m)=> m.id === id);
    if (index === -1){
        return res.status(404).json({
            pesan: 'Menu dengan id ${id} tidak ditemukan',
        });
    }
    const updates = req.body;

    if (Object.keys(updates).length === 0){
        return res.status(400).json({
            pesan: 'Kirim minimal satu field yang ingin di-update',
            contoh: {
                nama: 'Nasi Goreng'
            }
        })
    }
    daftarMenu[index] = {
        ...daftarMenu[index],
        ...updates,
        id,
    };
    console.log(daftarMenu[index]);
    res.status(200).json({
        pesan: 'Menu dengan id ${id} berhasil di-update',
        data: daftarMenu[index],
    })
});

app.delete('/menu/:id', (req, res)=> {
    const id = Number(req.params.id);
    const index = daftarMenu.findIndex(menu => menu.id === id);

    if (index === -1){
        return req.status(404).json({
            pesan: 'Menu dengan id ${id} tidak ditemukan',
        });
    }
    const dihapus = daftarMenu.splice(index, 1);
    return res.status(200).json({
        pesan: 'Menu dengan id ${id} berhasil dihapus',
        data: dihapus
    });
});
 
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:` + PORT);
});