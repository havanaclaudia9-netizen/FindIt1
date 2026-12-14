let laporanBarang = JSON.parse(localStorage.getItem("laporanBarang")) || [];
function cariBarang() {

    // Mengambil kata yang diketik pengguna
    let input = document.getElementById("searchInput").value;

    // Mengambil semua kartu barang
    let barang = document.querySelectorAll(".item-card");

    // Mengubah huruf menjadi kecil
    input = input.toLowerCase();

    // Memeriksa setiap barang
    barang.forEach(function(item) {

        let namaBarang = item.textContent.toLowerCase();

        if (namaBarang.includes(input)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

}
function bukaForm() {
    let form = document.getElementById("formHilang");

    form.style.display = "block";

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function tutupForm() {
    document.getElementById("formHilang").style.display = "none";
}
function simpanLaporan() {

    let nama = document.getElementById("namaBarang").value;
    let kategori = document.getElementById("kategori").value;
    let lokasi = document.getElementById("lokasi").value;
    let tanggal = document.getElementById("tanggal").value;
    let deskripsi = document.getElementById("deskripsi").value;

    if (nama === "" || kategori === "" || lokasi === "" || tanggal === "" || deskripsi === "") {
        alert("Semua data harus diisi!");
        return;
    }

    let data = {
        nama: nama,
        kategori: kategori,
        status: "Hilang",
        lokasi: lokasi,
        tanggal: tanggal,
        deskripsi: deskripsi
    };

    laporanBarang.push(data);
    localStorage.setItem("laporanBarang", JSON.stringify(laporanBarang));

    tampilkanLaporan();

    alert("Laporan berhasil disimpan!");

    tutupForm();
}

function bukaFormDitemukan() {
    let form = document.getElementById("formDitemukan");

    form.style.display = "block";

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
function tutupFormDitemukan() {
    document.getElementById("formDitemukan").style.display = "none";
}
function simpanDitemukan() {

    let nama = document.getElementById("namaDitemukan").value;
    let kategori = document.getElementById("kategoriDitemukan").value;
    let lokasi = document.getElementById("lokasiDitemukan").value;
    let tanggal = document.getElementById("tanggalDitemukan").value;
    let deskripsi = document.getElementById("deskripsiDitemukan").value;

    if (nama === "" || kategori === "" || lokasi === "" || tanggal === "" || deskripsi === "") {
        alert("Semua data harus diisi!");
        return;
    }

    let data = {
        nama: nama,
        kategori: kategori,
        status: "Ditemukan",
        lokasi: lokasi,
        tanggal: tanggal,
        deskripsi: deskripsi
    };

    laporanBarang.push(data);
    localStorage.setItem("laporanBarang", JSON.stringify(laporanBarang));

    tampilkanLaporan();

    alert("Laporan barang ditemukan berhasil disimpan!");

    tutupFormDitemukan();
}
function filterBarang() {

    let pilihan = document.getElementById("filterStatus").value;
    let barang = document.querySelectorAll(".item-card");

    barang.forEach(function(item) {

        let isiBarang = item.textContent.toLowerCase();

        if (pilihan === "semua") {
            item.style.display = "block";
        } 
        else if (isiBarang.includes("status: " + pilihan)) {
            item.style.display = "block";
        } 
        else {
            item.style.display = "none";
        }

    });

}
function lihatDetail(kartu) {

    let judul = kartu.querySelector("h3").innerText;
    let isi = kartu.querySelectorAll("p");
    let detailTambahan = kartu.querySelector(".detail-info");

    let hasil = `
        <h3>${judul}</h3>
        <p>${isi[0].innerText}</p>
        <p>${isi[1].innerText}</p>
    `;

    if (detailTambahan) {
        hasil += detailTambahan.innerHTML;
    }

    document.getElementById("isiDetail").innerHTML = hasil;

    let kotakDetail = document.getElementById("detailBarang");
    kotakDetail.style.display = "block";

    kotakDetail.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function tutupDetail() {
    document.getElementById("detailBarang").style.display = "none";
}
function tampilkanLaporan() {

    let daftarBarang = document.querySelector(".item-list");

    daftarBarang.querySelectorAll(".laporan-baru").forEach(function(item) {
        item.remove();
    });

    laporanBarang.forEach(function(data) {

        let kartu = document.createElement("div");
        kartu.className = "item-card laporan-baru";
        kartu.onclick = function() {
            lihatDetail(kartu);
        };

        kartu.innerHTML = `
            <h3>${data.nama}</h3>
            <p>Kategori: ${data.kategori}</p>
            <p>Status: ${data.status}</p>
            <p>Lokasi: ${data.lokasi}</p>
            <p>Tanggal: ${data.tanggal}</p>
            <p>${data.deskripsi}</p>
        `;

        daftarBarang.prepend(kartu);

    });

}
tampilkanLaporan();