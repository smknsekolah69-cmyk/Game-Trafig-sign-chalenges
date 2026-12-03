const soal = [
    {
        gambar: "🛑",
        pilihan: ["Berhenti", "Belok kiri", "Parkir"],
        jawaban: "Berhenti"
    },
    {
        gambar: "⚠️",
        pilihan: ["Dilarang masuk", "Hati-hati", "Parkir"],
        jawaban: "Hati-hati"
    },
    {
        gambar: "🚫",
        pilihan: ["Dilarang masuk", "Jalan terus", "Rumah sakit"],
        jawaban: "Dilarang masuk"
    },
    {
        gambar: "🚸",
        pilihan: ["Tempat parkir", "Penyeberangan anak sekolah", "Belok kanan"],
        jawaban: "Penyeberangan anak sekolah"
    },
    {
        gambar: "🚲",
        pilihan: ["Jalur sepeda", "Dilarang berhenti", "Jalan tol"],
        jawaban: "Jalur sepeda"
    },
    {
        gambar: "🚦",
        pilihan: ["Lampu lalu lintas", "Tempat parkir", "Jalan buntu"],
        jawaban: "Lampu lalu lintas"
    },
    {
        gambar: "⬅️",
        pilihan: ["Belok kanan", "Belok kiri", "Dilarang berhenti"],
        jawaban: "Belok kiri"
    },
    {
        gambar: "➡️",
        pilihan: ["Belok kiri", "Jalan lurus", "Belok kanan"],
        jawaban: "Belok kanan"
    }
];

let nomor = 0;
let skor = 0;
let sudahMenjawab = false;

function tampilkanSoal() {
    sudahMenjawab = false;

    document.getElementById("nomor").innerText =
        "Soal " + (nomor + 1) + " dari " + soal.length;

    document.getElementById("gambar").innerText =
        soal[nomor].gambar;

    document.getElementById("hasil").innerText = "";
    document.getElementById("lanjut").disabled = true;

    let pilihan = document.getElementById("pilihan");
    pilihan.innerHTML = "";

    soal[nomor].pilihan.forEach(jawaban => {
        let tombol = document.createElement("button");

        tombol.innerText = jawaban;
        tombol.onclick = () => periksa(jawaban);

        pilihan.appendChild(tombol);
    });
}

function periksa(jawaban) {
    if (sudahMenjawab) return;

    sudahMenjawab = true;

    if (jawaban === soal[nomor].jawaban) {
        skor += 10;
        document.getElementById("hasil").innerText =
            "Benar! Jawaban kamu tepat.";
    } else {
        document.getElementById("hasil").innerText =
            "Salah! Jawaban yang benar: " +
            soal[nomor].jawaban;
    }

    document.getElementById("skor").innerText =
        "Skor: " + skor;

    document.getElementById("lanjut").disabled = false;
}

function berikutnya() {
    nomor++;

    if (nomor < soal.length) {
        tampilkanSoal();
    } else {
        document.querySelector(".container").innerHTML = `
            <h1>🎉 Permainan Selesai!</h1>
            <h2>Skor Akhir: ${skor}</h2>
            <p>Terima kasih sudah bermain!</p>
            <button onclick="location.reload()">
                Main Lagi
            </button>
        `;
    }
}

tampilkanSoal();