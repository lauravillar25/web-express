const WHATSAPP_NUMBER = "5493794020786";
const BASE_PRICE = 50000;
const EXTRA_PACK_PRICE = 15000;
const SHEETS_PRICE = 25000;

let extraPacks = 0;

const summaryList = document.getElementById("summary-list");
const totalAmount = document.getElementById("total-amount");
const extraPacksEl = document.getElementById("extra-packs");
const chkSheets = document.getElementById("chk-sheets");
const btnSendQuote = document.getElementById("btn-send-quote");

function formatARS(num) {
  return "$" + num.toLocaleString("es-AR");
}

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Direct WhatsApp links
const defaultMsg = "Hola! Vi la página de Catálogo Web Express y quiero consultar para armar el catálogo de mi negocio.";
document.getElementById("nav-wa").href = waLink(defaultMsg);
document.getElementById("footer-wa").href = waLink(defaultMsg);
document.getElementById("float-wa").href = waLink(defaultMsg);

function updateQuote() {
  let total = BASE_PRICE;
  let totalProducts = 20 + extraPacks * 10;

  let itemsHtml = `<li><span>Catálogo Express (20 prod.)</span><strong>${formatARS(BASE_PRICE)}</strong></li>`;
  let messageLines = [
    "Hola! Quiero pedir un presupuesto para mi *Catálogo Web Express*:",
    "• Paquete Base (hasta 20 productos): " + formatARS(BASE_PRICE)
  ];

  if (extraPacks > 0) {
    const packsCost = extraPacks * EXTRA_PACK_PRICE;
    total += packsCost;
    itemsHtml += `<li><span>+${extraPacks * 10} productos extra (${extraPacks} pack)</span><strong>${formatARS(packsCost)}</strong></li>`;
    messageLines.push(`• ${extraPacks} pack(s) de +10 productos extra: ${formatARS(packsCost)}`);
  }

  if (chkSheets.checked) {
    total += SHEETS_PRICE;
    itemsHtml += `<li><span>Buscador + Google Sheets</span><strong>${formatARS(SHEETS_PRICE)}</strong></li>`;
    messageLines.push(`• Buscador + Actualización por Google Sheets: ${formatARS(SHEETS_PRICE)}`);
  }

  messageLines.push(`*Total estimado (pago único): ${formatARS(total)}* (hasta ${totalProducts} productos).`);
  messageLines.push("¿Cómo seguimos para arrancar?");

  extraPacksEl.textContent = extraPacks;
  summaryList.innerHTML = itemsHtml;
  totalAmount.textContent = formatARS(total);
  btnSendQuote.href = waLink(messageLines.join("\n"));
}

document.getElementById("btn-minus").addEventListener("click", () => {
  if (extraPacks > 0) {
    extraPacks--;
    updateQuote();
  }
});

document.getElementById("btn-plus").addEventListener("click", () => {
  extraPacks++;
  updateQuote();
});

chkSheets.addEventListener("change", updateQuote);

updateQuote();
