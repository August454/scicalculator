const display = document.getElementById('display');

// 1. เครื่องคิดเลข
function press(val) {
    if (display.value === '0') display.value = val;
    else display.value += val;
}
function clearAll() { display.value = '0'; }
function calculateResult() {
    try {
        let expr = display.value;
        const toRad = "(Math.PI/180)";
        let formatted = expr.replace(/sin\(/g, `Math.sin(${toRad}*`)
                            .replace(/cos\(/g, `Math.cos(${toRad}*`)
                            .replace(/tan\(/g, `Math.tan(${toRad}*`)
                            .replace(/sqrt\(/g, 'Math.sqrt(');
        let res = eval(formatted);
        display.value = Number.isInteger(res) ? res : parseFloat(res.toFixed(8));
    } catch (e) { display.value = 'Error'; setTimeout(clearAll, 1200); }
}

// 2. แยกตัวประกอบ (เลขยกกำลัง)
function checkPrimeFactors() {
    let num = parseInt(document.getElementById('primeInput').value);
    const resultDiv = document.getElementById('primeResult');
    if (isNaN(num) || num < 2) { resultDiv.innerText = "ใส่เลข > 1"; return; }
    
    let counts = {}, d = 2, temp = num;
    while (temp > 1) {
        while (temp % d === 0) { counts[d] = (counts[d] || 0) + 1; temp /= d; }
        d++;
        if (d * d > temp && temp > 1) { counts[temp] = (counts[temp] || 0) + 1; break; }
    }

    let resHTML = Object.keys(counts).sort((a,b) => a-b).map(base => {
        let p = counts[base];
        return p > 1 ? `${base}<sup>${p}</sup>` : base;
    }).join(' × ');
    resultDiv.innerHTML = resHTML;
}

// 3. แปลงฐานเลข
function runBaseConvert() {
    const val = document.getElementById('baseNumInput').value.trim();
    const from = parseInt(document.getElementById('baseFrom').value);
    const to = parseInt(document.getElementById('baseTo').value);
    const resDiv = document.getElementById('baseResult');
    
    if (!val) { resDiv.innerText = "ใส่ตัวเลขก่อน"; return; }
    try {
        let dec = parseInt(val, from);
        if (isNaN(dec)) { resDiv.innerText = "เลขไม่ตรงฐาน"; return; }
        resDiv.innerText = dec.toString(to).toUpperCase();
    } catch (e) { resDiv.innerText = "Error"; }
}