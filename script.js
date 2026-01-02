const questions = [
{q:"Kulit berfungsi utama sebagai …",o:["Respirasi","Proteksi","Pencernaan","Reproduksi"],a:1},
{q:"Lapisan kulit paling luar adalah …",o:["Dermis","Epidermis","Hipodermis","Subkutan"],a:1},
{q:"Lapisan kulit yang mengandung pembuluh darah …",o:["Epidermis","Dermis","Kutikula","Stratum korneum"],a:1},
{q:"Derivat kulit berasal dari lapisan …",o:["Dermis","Epidermis","Hipodermis","Otot"],a:1},
{q:"Fungsi rambut pada hewan adalah …",o:["Respirasi","Isolasi panas","Ekskresi","Pencernaan"],a:1},
{q:"Lapisan rambut yang mengandung pigmen …",o:["Medula","Korteks","Kutikula","Folikel"],a:1},
{q:"Otot penegak rambut disebut …",o:["Ciliaris","Arector pili","Biseps","Triseps"],a:1},
{q:"Kelenjar keringat berfungsi untuk …",o:["Ekskresi","Respirasi","Reproduksi","Pencernaan"],a:0},
{q:"Kelenjar minyak menghasilkan …",o:["Air","Sebum","Hormon","Keringat"],a:1},
{q:"Reseptor sentuhan terdapat pada …",o:["Epidermis","Dermis","Hipodermis","Otot"],a:1},
{q:"Stratum korneum tersusun dari sel …",o:["Hidup","Mati","Basah","Berlemak"],a:1},
{q:"Fungsi hipodermis adalah …",o:["Proteksi","Penyimpanan lemak","Respirasi","Sekresi"],a:1},
{q:"Kulit membantu mengatur suhu melalui …",o:["Keringat","Tulang","Saraf","Otot"],a:0},
{q:"Kulit melindungi tubuh dari …",o:["Bakteri","Suhu","Benturan","Semua benar"],a:3},
{q:"Kuku termasuk derivat kulit berupa …",o:["Keratin keras","Otot","Tulang","Lemak"],a:0},
{q:"Kulit menerima rangsang melalui …",o:["Saraf","Otot","Tulang","Kelenjar"],a:0},
{q:"Lapisan epidermis tersusun dari sel …",o:["Epitel","Otot","Saraf","Tulang"],a:0},
{q:"Folikel rambut berasal dari …",o:["Dermis","Epidermis","Hipodermis","Otot"],a:1},
{q:"Papila dermis berfungsi untuk …",o:["Nutrisi rambut","Gerak rambut","Warna rambut","Sekresi"],a:0},
{q:"Bulu pada burung berfungsi untuk …",o:["Isolasi","Terbang","Proteksi","Semua benar"],a:3},
{q:"Kulit berperan sebagai indera …",o:["Peraba","Pembau","Pendengar","Penglihatan"],a:0},
{q:"Kelenjar keringat termasuk kelenjar …",o:["Endokrin","Eksokrin","Campuran","Saraf"],a:1},
{q:"Kulit membentuk vitamin D di …",o:["Dermis","Epidermis","Hipodermis","Otot"],a:1},
{q:"Hipodermis banyak mengandung …",o:["Lemak","Saraf","Otot","Tulang"],a:0},
{q:"Kulit merupakan organ …",o:["Dalam","Terbesar","Kecil","Sekunder"],a:1}
];

let index = 0;
let score = 0;
let time = 20;
let timer;
let player = "";

questions.sort(() => Math.random() - 0.5);

function startQuiz() {
    player = document.getElementById("playerName").value;
    if (player === "") {
        alert("Masukkan nama peserta!");
        return;
    }
    document.getElementById("start").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    time = 20;
    document.getElementById("timer").innerText = "Waktu: " + time;

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Waktu: " + time;
        if (time === 0) submitAnswer();
    }, 1000);

    const q = questions[index];
    document.getElementById("question").innerText = q.q;

    let opt = "";
    q.o.forEach((x, i) => {
        opt += `<label><input type="radio" name="ans" value="${i}"> ${x}</label>`;
    });
    document.getElementById("options").innerHTML = opt;
    document.getElementById("feedback").innerText = "";
    document.getElementById("animation").innerHTML = "";
}

function submitAnswer() {
    clearInterval(timer);
    const selected = document.querySelector("input[name='ans']:checked");
    const anim = document.getElementById("animation");
    anim.className = "";

    if (selected && parseInt(selected.value) === questions[index].a) {
        score += 10;
        anim.innerText = "👏👏👏";
        anim.classList.add("clap");
        document.getElementById("soundTrue").play();
        document.getElementById("feedback").innerText = "Jawaban Benar!";
    } else {
        anim.innerText = "😢";
        anim.classList.add("sad");
        document.getElementById("soundFalse").play();
        document.getElementById("feedback").innerText = "Jawaban Salah!";
    }

    document.getElementById("score").innerText = "Skor: " + score;
    index++;

    setTimeout(() => {
        if (index < questions.length) {
            loadQuestion();
        } else {
            finishQuiz();
        }
    }, 1000);
}

function finishQuiz() {
    let data = JSON.parse(localStorage.getItem("ranking")) || [];
    data.push({ name: player, score });
    data.sort((a, b) => b.score - a.score);
    localStorage.setItem("ranking", JSON.stringify(data));
    showRanking();

    document.getElementById("quiz").innerHTML =
        `<h2>Kuis Selesai 🎓</h2><p>Skor Anda: <b>${score}</b></p>`;
}

function showRanking() {
    let data = JSON.parse(localStorage.getItem("ranking")) || [];
    const list = document.getElementById("rankList");
    list.innerHTML = "";

    data.forEach((p, i) => {
        let medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "";
        list.innerHTML += `<li>${medal} ${p.name} - ${p.score} poin</li>`;
    });
}

showRanking();
