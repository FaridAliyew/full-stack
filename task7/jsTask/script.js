let text = prompt("Sözünüzü daxil edin");

if (text) {
  let textArray = text.trim().split("");

  let result = textArray.map(soz => soz.toLowerCase());

  const gorulenler = new Set();
  let tapildi = false;
    
  for (const element of result) {
    if (gorulenler.has(element)) {
      alert(`Təkrarlanan simvol: ${element}`);
      tapildi = true;
    }
    gorulenler.add(element);
  }

  if (!tapildi) {
    alert("Təkrarlanan simvol tapılmadı.");
  }
}
