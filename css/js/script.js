// pastikan dijalankan setelah HTML siap
window.addEventListener("DOMContentLoaded", function() {
    // fungsi untuk update jam
    function updateJam() {
        const now = new Date();
        let jam = now.getHours().toString().padStart(2, '0');
        let menit = now.getMinutes().toString().padStart(2, '0');
        let detik = now.getSeconds().toString().padStart(2, '0');

        // ambil elemen #jam
        const el = document.getElementById("jam");
        if(el){
            el.textContent = `${jam}:${menit}:${detik}`;
        }
    }

    // jalankan sekali langsung
    updateJam();
    // update setiap detik
    setInterval(updateJam, 1000);
});