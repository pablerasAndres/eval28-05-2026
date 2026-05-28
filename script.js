const $ = id => document.getElementById(id);
const calc = (p, por, cpc) => ({
    monto: p * (por / 100),
    clicks: (p * (por / 100)) / (cpc || 1)
});

$('btnCalcular').addEventListener('click', () => {
    const p = parseFloat($('presupuesto').value);
    const n = $('nombre').value;
    const res = $('resultado'), err = $('errores');

    res.innerHTML = err.innerHTML = "";

    if (!n) return err.textContent = "Ingrese cliente";
    if (isNaN(p) || p <= 0) return err.textContent = "Presupuesto incorrecto";

    const canales = Array.from({ length: 5 }, (_, i) => ({
        por: parseFloat($(`por${i+1}`).value) || 0,
        cpc: parseFloat($(`cpc${i+1}`).value) || 0
    }));

    if (canales.reduce((s, c) => s + c.por, 0) !== 100) 
        return err.textContent = "Porcentajes deben sumar 100";

    canales.forEach(({ por, cpc }, i) => {
        const { monto, clicks } = calc(p, por, cpc);
        const cat = por > 50 ? "Estrella" : por >= 20 ? "Principal" : por >= 10 ? "Secundario" : "Marginal";

        res.innerHTML += `
            <div class="canal-bloque">
                <h3>Canal ${i + 1}</h3>
                <p>Monto: $${monto.toFixed(2)} | Clicks: ${clicks.toFixed(2)}</p>
                <p>Categoría: Canal ${cat}</p>
            </div>`;
    });
});