function hitungZakat() {
    // Ambil data dari input
    let aktifEmas = document.getElementById("aktifEmas").checked;
    let jumlahEmas = Number(document.getElementById("jumlahEmas").value);
    let lamaKepemilikan = Number(document.getElementById("lamaKepemilikan").value);

    // Ketentuan zakat emas
    let nisab = 85;      // gram
    let zakatPersen = 0.025; // 2,5%

    let hasilZakat = document.getElementById("hasilZakat");
    let hukumLogika = document.getElementById("hukumLogika");
    let argumenLogis = document.getElementById("argumenLogis");

    // Logika If Else (Implikasi)
    if (aktifEmas && jumlahEmas >= nisab && lamaKepemilikan >= 1) {
        let zakat = jumlahEmas * zakatPersen;

        hasilZakat.innerHTML = "Wajib zakat.";
        hukumLogika.innerHTML =
            "Logika: Jika jumlah emas ≥ 85 gram DAN kepemilikan ≥ 1 tahun, maka wajib zakat.";
        argumenLogis.innerHTML =
            "Karena semua syarat terpenuhi, zakat emas yang harus dibayarkan adalah " +
            zakat.toFixed(2) +
            " gram.";
    } else {
        hasilZakat.innerHTML = "Tidak wajib zakat.";
        hukumLogika.innerHTML =
            "Logika: Jika salah satu syarat tidak terpenuhi, maka tidak wajib zakat.";
        argumenLogis.innerHTML =
            "Jumlah emas atau lama kepemilikan belum memenuhi syarat zakat.";
    }
}
