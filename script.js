const form = document.getElementById("formTransaksi");
const tabelBody = document.querySelector("#tabelTransaksi tbody");

let keuangan = {
    pemasukan: 0,
    pengeluaran: 0,
    tabungan: 0,
    investasi: 0
};

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let deskripsi = document.getElementById("deskripsi").value;
    let jumlah = parseFloat(document.getElementById("jumlah").value);
    let kategori = document.getElementById("kategori").value;

    // Tambah ke tabel
    let row = tabelBody.insertRow();
    row.insertCell(0).innerText = deskripsi;
    row.insertCell(1).innerText = "Rp " + jumlah.toLocaleString();
    row.insertCell(2).innerText = kategori;

    // Update data
    keuangan[kategori] += jumlah;

    // Reset form
    form.reset();

    // Update Circle Bar
    updateCircle();
});

function updateCircle() {
    let total = keuangan.pemasukan + keuangan.pengeluaran + keuangan.tabungan + keuangan.investasi;
    for (let key in keuangan) {
        let persen = total > 0 ? Math.round((keuangan[key] / total) * 100) : 0;
        let circle = document.getElementById("circle" + capitalize(key));
        let label = document.getElementById("label" + capitalize(key));
        circle.style.setProperty("--percent", (persen * 3.6) + "deg");
        label.innerText = persen + "%";
    }
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}