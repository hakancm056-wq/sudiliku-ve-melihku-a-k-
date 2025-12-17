const canvas = document.getElementById("yilanOyunu");
const ctx = canvas.getContext("2d");
const skorElementi = document.getElementById("skor");

// Oyun Ayarları
let kutuBoyutu = 20; // Her bir kare 20 piksel
let yilan = [
    {x: canvas.width / 2, y: canvas.height / 2}, // Başlangıçta ortada
    {x: canvas.width / 2 - kutuBoyutu, y: canvas.height / 2},
    {x: canvas.width / 2 - (2 * kutuBoyutu), y: canvas.height / 2}
];
let yemek = {x: 0, y: 0}; // Yemek başlangıçta rastgele ayarlanacak
let dx = kutuBoyutu; // Yatay hız (sağ)
let dy = 0;          // Dikey hız (yok)
let skor = 0;
let oyunDevamEdiyor = true; // Oyunun devam edip etmediğini kontrol eder

// Başlangıçta yemeği yerleştir
yeniYemek();
// Oyunu başlat
anaDongu();

function anaDongu() {
    if (!oyunDevamEdiyor) return; // Oyun bittiyse dur

    setTimeout(function() {
        ekraniTemizle();
        yemegiCiz();
        yilaniIlerlet();
        yilaniCiz();
        
        if (oyunBittiMi()) {
            oyunDevamEdiyor = false;
            alert("OYUN BİTTİ! Skor: " + skor + "\nSudiş & Melihkuş Aşkı Devam Ediyor :)");
            // Oyunu sıfırla ve yeniden başlat
            document.location.reload(); // Sayfayı yenileyerek oyunu sıfırlar
            return;
        }
        anaDongu();
    }, 100); // Oyunun hızı (milisaniye, küçük değer daha hızlı)
}

function ekraniTemizle() {
    ctx.fillStyle = "#0d1a26"; // Oyun alanının arka plan rengi
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function yilaniCiz() {
    yilan.forEach((parca, index) => {
        if(index === 0) {
            ctx.fillStyle = "#2ecc71"; // Yılanın kafası (parlak yeşil)
            ctx.strokeStyle = "#27ae60"; // Kafa çerçevesi
        } else {
            ctx.fillStyle = "#27ae60"; // Yılanın gövdesi (koyu yeşil)
            ctx.strokeStyle = "#2ecc71"; // Gövde çerçevesi
        }
        ctx.fillRect(parca.x, parca.y, kutuBoyutu - 2, kutuBoyutu - 2);
        ctx.strokeRect(parca.x, parca.y, kutuBoyutu - 2, kutuBoyutu - 2);
    });
}

function yilaniIlerlet() {
    const kafa = {x: yilan[0].x + dx, y: yilan[0].y + dy};
    yilan.unshift(kafa); // Yeni kafayı ekle
    
    // Yılan yemek yedi mi?
    if (kafa.x === yemek.x && kafa.y === yemek.y) {
        skor += 10;
        skorElementi.innerText = skor;
        yeniYemek(); // Yeni yemek oluştur
    } else {
        yilan.pop(); // Yemek yemediysen kuyruğu sil
    }
}

function yeniYemek() {
    yemek.x = Math.floor(Math.random() * (canvas.width / kutuBoyutu)) * kutuBoyutu;
    yemek.y = Math.floor(Math.random() * (canvas.height / kutuBoyutu)) * kutuBoyutu;
    
    // Yemeğin yılanın üzerinde oluşmamasını sağla
    yilan.forEach(parca => {
        const yemekYilaninUstundeMi = parca.x === yemek.x && parca.y === yemek.y;
        if (yemekYilaninUstundeMi) yeniYemek(); // Tekrar dene
    });
}

function yemegiCiz() {
    ctx.fillStyle = "#e74c3c"; // Kırmızı yemek
    ctx.strokeStyle = "#c0392b"; // Kırmızı çerçeve
    ctx.fillRect(yemek.x, yemek.y, kutuBoyutu - 2, kutuBoyutu - 2);
    ctx.strokeRect(yemek.x, yemek.y, kutuBoyutu - 2, kutuBoyutu - 2);
}

function oyunBittiMi() {
    const kafa = yilan[0];

    // Yılan kendi vücuduna çarptı mı?
    for (let i = 4; i < yilan.length; i++) {
        if (kafa.x === yilan[i].x && kafa.y === yilan[i].y) return true;
    }

    // Yılan duvarlara çarptı mı?
    const duvaraCarpti = 
        kafa.x < 0 || 
        kafa.x >= canvas.width || 
        kafa.y < 0 || 
        kafa.y >= canvas.height;
    
    return duvaraCarpti;
}

// Klavye kontrolleri
document.addEventListener("keydown", e => {
    // Yön değişimi sırasında ters yöne gitmeyi engelle
    const yukariGidiyor = dy === -kutuBoyutu;
    const asagiGidiyor = dy === kutuBoyutu;
    const solaGidiyor = dx === -kutuBoyutu;
    const sagaGidiyor = dx === kutuBoyutu;

    if (e.key === "ArrowUp" && !asagiGidiyor) { dx = 0; dy = -kutuBoyutu; }
    if (e.key === "ArrowDown" && !yukariGidiyor) { dx = 0; dy = kutuBoyutu; }
    if (e.key === "ArrowLeft" && !sagaGidiyor) { dx = -kutuBoyutu; dy = 0; }
    if (e.key === "ArrowRight" && !solaGidiyor) { dx = kutuBoyutu; dy = 0; }
});
