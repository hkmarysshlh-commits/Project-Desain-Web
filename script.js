const produkSeafood = [
    { id: 3, name: "Ikan Tuna", category: "Ikan", price: 60000, photo: "tuna",
      taste: "Gurih khas", texture: "Padat dan lembut",
      dishes: "Tuna bakar, tuna kuah kuning" },
    { id: 8, name: "Kerang Hijau", category: "Kerang", price: 25000, photo: "kerang-hijau",
      taste: "Gurih, sedikit manis", texture: "Kenyal dan lembut",
      dishes: "Kerang saus tiram, kerang rebus" },
    { id: 12, name: "Udang Windu", category: "Udang", price: 95000, photo: "udang-windu",
      taste: "Manis alami dan gurih", texture: "Padat dan kenyal",
      dishes: "Udang bakar, udang saus mentega" },
    { id: 16, name: "Cumi-cumi", category: "Cumi, Sotong & Gurita", price: 70000, photo: "cumi",
      taste: "Gurih, sedikit manis", texture: "Kenyal",
      dishes: "Cumi saus tiram, cumi goreng tepung" },
    { id: 19, name: "Kepiting Bakau", category: "Kepiting", price: 85000, photo: "kepiting-bakau",
      taste: "Manis dan gurih", texture: "Lembut dan berserat",
      dishes: "Kepiting saus padang, kepiting kukus" },
    { id: 22, name: "Lobster Pasir", category: "Lobster", price: 250000, photo: "lobster-pasir",
      taste: "Manis alami", texture: "Padat dan lembut",
      dishes: "Lobster bakar, lobster saus mentega" },
    { id: 1, name: "Ikan Tongkol", category: "Ikan", price: 25000, photo: "tongkol",
      taste: "Gurih kuat", texture: "Padat dan berserat",
      dishes: "Tongkol balado, tongkol suwir" },
    { id: 2, name: "Ikan Cakalang", category: "Ikan", price: 30000, photo: "cakalang",
      taste: "Gurih khas", texture: "Padat dan berserat",
      dishes: "Cakalang fufu, cakalang rica" },
    { id: 4, name: "Ikan Kembung", category: "Ikan", price: 22000, photo: "kembung",
      taste: "Gurih", texture: "Lembut, agak berminyak",
      dishes: "Kembung bakar, kembung goreng" },
    { id: 5, name: "Ikan Kakap Merah", category: "Ikan", price: 75000, photo: "kakap-merah",
      taste: "Manis dan gurih", texture: "Lembut dan berlapis",
      dishes: "Kakap asam manis, kakap kukus" },
    { id: 6, name: "Ikan Kerapu", category: "Ikan", price: 85000, photo: "kerapu",
      taste: "Gurih ringan", texture: "Tebal dan lembut",
      dishes: "Kerapu tim, kerapu bakar" },
    { id: 9, name: "Kerang Darah", category: "Kerang", price: 30000, photo: "kerang-darah",
      taste: "Gurih khas", texture: "Kenyal",
      dishes: "Kerang rebus, kerang balado" },
    { id: 10, name: "Tiram", category: "Kerang", price: 45000, photo: "tiram",
      taste: "Gurih dan agak asin", texture: "Lembut",
      dishes: "Tiram panggang, tiram kukus" },
    { id: 14, name: "Udang Rebon", category: "Udang", price: 35000, photo: "udang-rebon",
      taste: "Gurih kuat", texture: "Kecil dan lembut",
      dishes: "Rempeyek rebon, sambal rebon" },
    { id: 15, name: "Udang Jerbung", category: "Udang", price: 90000, photo: "udang-jerbung",
      taste: "Manis gurih", texture: "Kenyal dan lembut",
      dishes: "Udang bakar, udang asam manis" },
    { id: 17, name: "Sotong", category: "Cumi, Sotong & Gurita", price: 55000, photo: "sotong",
      taste: "Gurih ringan", texture: "Tebal dan kenyal",
      dishes: "Sotong bakar, sotong bumbu hitam" },
    { id: 18, name: "Gurita", category: "Cumi, Sotong & Gurita", price: 80000, photo: "gurita",
      taste: "Gurih khas", texture: "Kenyal",
      dishes: "Gurita bakar, tumis gurita" },
    { id: 20, name: "Rajungan", category: "Kepiting", price: 90000, photo: "rajungan",
      taste: "Manis dan gurih", texture: "Lembut",
      dishes: "Rajungan saus tiram, rajungan kukus" },
    { id: 23, name: "Lobster Batu", category: "Lobster", price: 300000, photo: "lobster-batu",
      taste: "Manis gurih", texture: "Padat",
      dishes: "Lobster panggang, lobster kukus" },
    { id: 24, name: "Lobster Mutiara", category: "Lobster", price: 350000, photo: "lobster-mutiara",
      taste: "Manis khas", texture: "Tebal dan lembut",
      dishes: "Lobster bakar, lobster saus bawang" },
];

let keranjang = [];
let riwayat = [];
let semuaProduk = false;
let produkDipilih = null;
let totalHarga = 0;
let totalBerat = 0;

try {
    riwayat = JSON.parse(sessionStorage.getItem("segara-orders-v1")) || [];
} catch (error) {
    riwayat = [];
}

function simpanRiwayat() {
    try {
        sessionStorage.setItem("segara-orders-v1", JSON.stringify(riwayat));
    } catch (error) {
        return;
    }
}

function rupiah(harga) {
    return "Rp" + Math.round(harga).toLocaleString("id-ID");
}

function kg(berat) {
    return angkaBerat(berat).toLocaleString("id-ID") + " kg";
}

function angkaBerat(berat) {
    return Math.round(berat * 100) / 100;
}

function cariProduk(id) {
    for (let produk of produkSeafood) {
        if (produk.id == id) return produk;
    }
}

function teksAman(teks) {
    let span = document.createElement("span");
    span.textContent = teks || "-";
    return span.innerHTML;
}

function tanggalHariIni() {
    let tanggal = new Date();
    let bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
    let hari = String(tanggal.getDate()).padStart(2, "0");
    return tanggal.getFullYear() + "-" + bulan + "-" + hari;
}

function formatTanggal(tanggal) {
    return tanggal.split("-").reverse().join("/");
}

function deskripsiProduk(produk) {
    return "Rasa " + produk.taste.toLowerCase() + " dengan tekstur " +
        produk.texture.toLowerCase() + ". Cocok untuk " +
        produk.dishes.split(",")[0].toLowerCase() + ".";
}

function tampilkanKatalog() {
    let kategori = document.getElementById("filter").value;
    let pencarian = document.getElementById("search").value.toLowerCase().trim();
    let hasil = [];
    for (let p of produkSeafood) {
        if ((kategori == "" || p.category == kategori) &&
            p.name.toLowerCase().includes(pencarian)) {
            hasil.push(p);
        }
    }

    let jumlah = hasil.length;
    if (!semuaProduk && kategori == "" && pencarian == "" && jumlah > 6) {
        jumlah = 6;
    }
    let daftar = "";
    for (let i = 0; i < jumlah; i++) {
        let p = hasil[i];
        daftar += `
            <div class="col-md-6 col-xl-4">
                <div class="card product-card h-100">
                    <div class="row g-0 h-100">
                        <div class="col-5">
                            <img src="assets/images/${p.photo}.jpg" class="img-fluid product-photo" alt="${p.name}">
                        </div>
                        <div class="col-7">
                            <div class="card-body d-flex flex-column h-100">
                                <span class="badge category-tag align-self-start">${p.category}</span>
                                <h3 class="card-title">${p.name}</h3>
                                <p class="card-text">${deskripsiProduk(p)}</p>
                                <div class="d-flex flex-wrap align-items-center justify-content-between gap-1 mt-auto">
                                    <span class="product-price">${rupiah(p.price)} <small>/ kg</small></span>
                                    <button type="button" class="btn btn-primary btn-sm"
                                        data-bs-toggle="modal" data-bs-target="#detailModal"
                                        onclick="tampilkanDetail(${p.id})">Detail</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
    }
    if (jumlah == 0) {
        daftar = '<p class="text-center text-secondary py-4">Tidak ada hasil laut yang sesuai.</p>';
    }
    document.getElementById("catalog").innerHTML = daftar;
    document.getElementById("resultCount").textContent =
        "Menampilkan " + jumlah + " dari " + hasil.length + " jenis seafood";
    document.getElementById("showMore").hidden = kategori != "" || pencarian != "" || hasil.length <= 6;
    document.getElementById("showMore").textContent =
        semuaProduk ? "Tampilkan Lebih Sedikit" : "Lihat Semua Seafood";
}

function pilihKategori() {
    semuaProduk = false;
    tampilkanKatalog();
}

function lihatSemua() {
    semuaProduk = !semuaProduk;
    tampilkanKatalog();
}

function tampilkanDetail(id) {
    let p = cariProduk(id);
    produkDipilih = p;
    document.getElementById("detailTitle").textContent = "Detail Produk: " + p.name;
    document.getElementById("detailFoto").src = "assets/images/" + p.photo + ".jpg";
    document.getElementById("detailFoto").alt = p.name;
    document.getElementById("detailHarga").textContent = rupiah(p.price) + " / kg";
    document.getElementById("detailKategori").textContent = p.category;
    document.getElementById("detailRasa").textContent = p.taste;
    document.getElementById("detailTekstur").textContent = p.texture;
    document.getElementById("detailOlahan").textContent = p.dishes;
}

function pesanProduk() {
    if (produkDipilih == null) return;
    document.getElementById("orderCategory").value = produkDipilih.category;
    isiJenisSeafood();
    document.getElementById("orderProduct").value = produkDipilih.id;
    document.getElementById("quantity").value = 1;
    hitungHarga();
    document.getElementById("detailModal").addEventListener("hidden.bs.modal", function () {
        document.getElementById("pemesanan").scrollIntoView({ behavior: "smooth" });
    }, { once: true });
}

function isiJenisSeafood() {
    let kategori = document.getElementById("orderCategory").value;
    let pilihan = "";
    for (let p of produkSeafood) {
        if (p.category == kategori) {
            pilihan += `<option value="${p.id}">${p.name}</option>`;
        }
    }
    document.getElementById("orderProduct").innerHTML = pilihan;
    hitungHarga();
}

function hitungHarga() {
    let produk = cariProduk(document.getElementById("orderProduct").value);
    let input = document.getElementById("quantity");
    let valid = validasiKolom(input) && produk != null;
    let subtotal = 0;
    if (valid) subtotal = produk.price * Number(input.value);
    document.getElementById("unitPrice").value = produk ? rupiah(produk.price) : "";
    document.getElementById("subtotal").textContent = rupiah(subtotal);
    document.getElementById("addOrder").disabled = !valid;
}

function tambahPesanan() {
    let produk = cariProduk(document.getElementById("orderProduct").value);
    let input = document.getElementById("quantity");
    if (!validasiKolom(input) || !produk) return;
    for (let kolom of document.querySelectorAll(".cart-qty")) {
        if (!validasiKolom(kolom)) {
            kolom.focus();
            return;
        }
    }

    let berat = Number(input.value);
    let item = null;
    for (let p of keranjang) {
        if (p.id == produk.id) item = p;
    }
    if (item != null) {
        if (item.weight + berat > 10000) {
            alert("Jumlah per jenis tidak boleh melebihi 10.000 kg.");
            return;
        }
        item.weight = angkaBerat(item.weight + berat);
    } else {
        keranjang.push({ id: produk.id, name: produk.name, price: produk.price, weight: berat });
    }
    document.getElementById("orderSuccess").classList.add("d-none");
    document.getElementById("cartFeedback").classList.add("d-none");
    tampilkanPesanan();
}

function hitungTotal() {
    totalHarga = 0;
    totalBerat = 0;
    for (let item of keranjang) {
        totalHarga += Math.round(item.price * item.weight);
        totalBerat += item.weight;
    }
    totalBerat = angkaBerat(totalBerat);
    document.getElementById("totalWeight").textContent = kg(totalBerat);
    document.getElementById("grandTotal").textContent = rupiah(totalHarga);
    document.getElementById("cartCount").textContent = "(" + keranjang.length + " jenis)";
}

function tampilkanPesanan() {
    let baris = "";
    for (let i = 0; i < keranjang.length; i++) {
        let item = keranjang[i];
        baris += `
            <tr>
                <td>${i + 1}</td>
                <td>${item.name}</td>
                <td>${rupiah(item.price)}</td>
                <td><input class="form-control form-control-sm cart-qty" type="number"
                    min="0.01" max="10000" step="0.01" required value="${item.weight}"
                    id="berat-${i}" aria-label="Berat ${item.name}" aria-describedby="berat-${i}Feedback"
                    oninput="ubahBerat(${i})">
                    <div id="berat-${i}Feedback" class="invalid-feedback" aria-live="polite"></div></td>
                <td id="subtotal-${i}">${rupiah(item.price * item.weight)}</td>
                <td><button type="button" class="btn btn-outline-danger btn-sm"
                    onclick="hapusPesanan(${i})">Hapus</button></td>
            </tr>`;
    }
    if (keranjang.length == 0) {
        baris = '<tr><td colspan="6" class="text-center text-secondary py-3">Belum ada pesanan. Pilih seafood dan klik Tambah Pesanan.</td></tr>';
    }
    document.getElementById("cartBody").innerHTML = baris;
    hitungTotal();
}

function ubahBerat(index) {
    let input = document.getElementById("berat-" + index);
    if (!validasiKolom(input)) return;
    keranjang[index].weight = Number(input.value);
    document.getElementById("subtotal-" + index).textContent =
        rupiah(keranjang[index].price * keranjang[index].weight);
    hitungTotal();
}

function hapusPesanan(index) {
    keranjang.splice(index, 1);
    tampilkanPesanan();
}

function validasiKolom(input) {
    let nilai = input.value.trim();
    let pesan = "";
    if (input.id == "customerName" && nilai == "") {
        pesan = "Nama pelanggan wajib diisi.";
    } else if (input.id == "customerEmail") {
        if (nilai == "") pesan = "Email wajib diisi.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nilai) || !input.validity.valid) {
            pesan = "Format email tidak valid.";
        }
    } else if (input.id == "phone") {
        if (nilai == "") pesan = "Nomor WhatsApp wajib diisi.";
        else if (!/^[0-9]+$/.test(input.value)) pesan = "Nomor WhatsApp hanya boleh berisi angka.";
        else if (nilai.length < 10 || nilai.length > 15) {
            pesan = "Nomor WhatsApp harus terdiri dari 10–15 angka.";
        }
    } else if (input.id == "address" && nilai == "") {
        pesan = "Alamat pengiriman wajib diisi.";
    } else if (input.id == "delivery") {
        if (nilai == "") pesan = "Tanggal pengiriman wajib diisi.";
        else if (nilai < tanggalHariIni()) pesan = "Tanggal pengiriman tidak boleh sebelum hari ini.";
    } else if (input.id == "payment" && nilai == "") {
        pesan = "Pilih metode pembayaran.";
    } else if (input.id == "orderCategory" && nilai == "") {
        pesan = "Pilih kategori seafood.";
    } else if (input.id == "orderProduct" && !cariProduk(nilai)) {
        pesan = "Pilih jenis seafood.";
    } else if (input.id == "agreement" && !input.checked) {
        pesan = "Centang persetujuan sebelum mengirim pesanan.";
    } else if (input.id == "quantity" || input.classList.contains("cart-qty")) {
        if (nilai == "") pesan = "Jumlah seafood wajib diisi.";
        else if (!input.validity.valid) pesan = "Masukkan jumlah 0,01–10.000 kg (maksimal 2 desimal).";
    }
    input.classList.toggle("is-invalid", pesan != "");
    document.getElementById(input.id + "Feedback").textContent = pesan;
    return pesan == "";
}

function validasiPesanan() {
    let kolomWajib = document.querySelectorAll("#orderForm [required]");
    let pertama = null;
    for (let input of kolomWajib) {
        if (!validasiKolom(input) && pertama == null) pertama = input;
    }
    let tidakAdaPesanan = keranjang.length == 0;
    document.getElementById("cartFeedback").classList.toggle("d-none", !tidakAdaPesanan);
    if (pertama != null) {
        pertama.focus();
        pertama.scrollIntoView({ block: "center", behavior: "smooth" });
        return false;
    }
    if (tidakAdaPesanan) {
        document.getElementById("addOrder").focus();
        document.getElementById("addOrder").scrollIntoView({ block: "center", behavior: "smooth" });
        return false;
    }
    return true;
}

function kirimPesanan() {
    let pesanan = {
        date: tanggalHariIni(),
        customer: document.getElementById("customerName").value.trim(),
        email: document.getElementById("customerEmail").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        delivery: document.getElementById("delivery").value,
        payment: document.getElementById("payment").value,
        notes: document.getElementById("notes").value.trim(),
        items: keranjang,
        weight: totalBerat,
        total: totalHarga
    };
    if (!validasiPesanan()) return false;

    riwayat.push(pesanan);
    simpanRiwayat();
    keranjang = [];
    document.getElementById("orderForm").reset();
    for (let input of document.querySelectorAll("#orderForm .is-invalid")) {
        input.classList.remove("is-invalid");
    }
    document.getElementById("cartFeedback").classList.add("d-none");
    isiJenisSeafood();
    tampilkanPesanan();
    tampilkanRiwayat();
    tampilkanNota(pesanan);
    return false;
}

function isiNota(pesanan, prefix) {
    let baris = "";
    for (let item of pesanan.items) {
        baris += `<tr>
            <td>${teksAman(item.name)}</td>
            <td class="text-end">${kg(item.weight)}</td>
            <td class="text-end">${rupiah(item.price * item.weight)}</td>
        </tr>`;
    }
    document.getElementById(prefix + "Baris").innerHTML = baris;
    document.getElementById(prefix + "Berat").textContent = kg(pesanan.weight);
    document.getElementById(prefix + "Total").textContent = rupiah(pesanan.total);
    document.getElementById(prefix + "Nama").textContent = pesanan.customer || "-";
    document.getElementById(prefix + "Email").textContent = pesanan.email || "-";
    document.getElementById(prefix + "Telepon").textContent = pesanan.phone || "-";
    document.getElementById(prefix + "Alamat").textContent = pesanan.address || "-";
    document.getElementById(prefix + "Tanggal").textContent = formatTanggal(pesanan.delivery);
    document.getElementById(prefix + "Bayar").textContent = pesanan.payment || "-";
    document.getElementById(prefix + "Catatan").textContent = pesanan.notes || "-";
}

function tampilkanNota(pesanan) {
    document.getElementById("namaBerhasil").textContent = pesanan.customer;
    isiNota(pesanan, "nota");
    let nota = document.getElementById("orderSuccess");
    nota.classList.remove("d-none");
    nota.scrollIntoView({ behavior: "smooth", block: "start" });
}

function tampilkanRiwayat() {
    let baris = "";
    for (let i = riwayat.length - 1; i >= 0; i--) {
        let p = riwayat[i];
        baris += `
            <tr>
                <td>${teksAman(p.customer)}</td>
                <td>${formatTanggal(p.delivery)}</td>
                <td>${kg(p.weight)}</td>
                <td>${rupiah(p.total)}</td>
                <td>
                    <button class="btn btn-outline-primary btn-sm" type="button"
                        data-bs-toggle="modal" data-bs-target="#receiptModal"
                        onclick="detailRiwayat(${i})">Detail</button>
                    <button class="btn btn-outline-danger btn-sm" type="button"
                        onclick="hapusRiwayat(${i})">Hapus</button>
                </td>
            </tr>`;
    }
    if (riwayat.length == 0) {
        baris = '<tr><td colspan="5" class="text-center text-secondary py-3">Belum ada riwayat pemesanan.</td></tr>';
    }
    document.getElementById("historyBody").innerHTML = baris;
}

function detailRiwayat(index) {
    isiNota(riwayat[index], "riwayatNota");
}

function hapusRiwayat(index) {
    if (confirm("Hapus pesanan ini?")) {
        riwayat.splice(index, 1);
        simpanRiwayat();
        document.getElementById("orderSuccess").classList.add("d-none");
        tampilkanRiwayat();
    }
}

function pilihMenu(link) {
    let links = document.querySelectorAll(".navbar .nav-link");
    for (let menuLink of links) {
        menuLink.classList.remove("active");
    }
    if (link.classList.contains("nav-link")) link.classList.add("active");
    let menu = document.getElementById("menu");
    if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
}

document.getElementById("delivery").min = tanggalHariIni();
document.getElementById("orderForm").addEventListener("input", function (event) {
    document.getElementById("orderSuccess").classList.add("d-none");
    if (event.target.required) validasiKolom(event.target);
});

isiJenisSeafood();
tampilkanKatalog();
tampilkanPesanan();
tampilkanRiwayat();
