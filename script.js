// ===============================
// CONFIGURACIÓN: CAMBIA ESTOS DATOS
// ===============================
const WHATSAPP = ""; // Agrega aquí el WhatsApp del organizador si deseas habilitar contacto
const X_URL = "https://x.com/"; // Enlace genérico hasta configurar tus redes
const BANK_NUMBER = "";
const BANK_NAME = "";
// ===============================

const TOTAL = 10000;

/*
  NÚMEROS MARCADOS COMO VENDIDOS (configuración manual solicitada)
  ----------------------------------------------------------------
  Se muestran en rojo y no se pueden seleccionar.
  Esta lista no se sincroniza con pagos ni ventas reales.
*/
const RESERVED_NUMBERS = [100, 101, 102, 103, 105, 106, 107, 108, 110, 111, 112, 113, 115, 116, 117, 118, 120, 121, 122, 123, 125, 126, 127, 128, 130, 131, 132, 133, 135, 136, 137, 138, 150, 151, 152, 153, 155, 157, 160, 161, 162, 163, 166, 168, 170, 171, 172, 173, 175, 177, 180, 181, 182, 183, 186, 188, 200, 201, 202, 203, 205, 206, 207, 208, 210, 211, 212, 213, 215, 216, 217, 218, 220, 221, 222, 223, 225, 226, 227, 228, 230, 231, 232, 233, 235, 236, 237, 238, 250, 251, 252, 253, 255, 257, 260, 261, 262, 263, 266, 268, 270, 271, 272, 273, 275, 277, 280, 281, 282, 283, 286, 288, 300, 301, 302, 303, 305, 306, 307, 308, 310, 311, 312, 313, 315, 316, 317, 318, 320, 321, 322, 323, 325, 326, 327, 328, 330, 331, 332, 333, 335, 336, 337, 338, 350, 351, 352, 353, 355, 357, 360, 361, 362, 363, 366, 368, 370, 371, 372, 373, 375, 377, 380, 381, 382, 383, 386, 388, 500, 501, 502, 503, 505, 507, 510, 511, 512, 513, 515, 517, 520, 521, 522, 523, 525, 527, 530, 531, 532, 533, 535, 537, 550, 551, 552, 553, 555, 557, 570, 571, 572, 573, 575, 577, 700, 701, 702, 703, 705, 707, 710, 711, 712, 713, 715, 717, 720, 721, 722, 723, 725, 727, 730, 731, 732, 733, 735, 737, 750, 751, 752, 753, 755, 757, 770, 771, 772, 773, 775, 777, 800, 801, 802, 803, 806, 808, 810, 811, 812, 813, 816, 818, 820, 821, 822, 823, 826, 828, 830, 831, 832, 833, 836, 838, 860, 861, 862, 863, 866, 868, 880, 881, 882, 883, 886, 888, 1000, 1001, 1002, 1003, 1006, 1008, 1020, 1021, 1022, 1023, 1026, 1028, 1030, 1031, 1032, 1033, 1036, 1038, 1060, 1061, 1062, 1063, 1066, 1068, 1080, 1081, 1082, 1083, 1086, 1088, 1100, 1101, 1102, 1103, 1105, 1106, 1107, 1108, 1110, 1111, 1112, 1113, 1114, 1115, 1116, 1117, 1118, 1119, 1120, 1121, 1122, 1123, 1125, 1126, 1127, 1128, 1130, 1131, 1132, 1133, 1134, 1135, 1136, 1137, 1138, 1139, 1140, 1141, 1143, 1144, 1148, 1149, 1151, 1153, 1155, 1157, 1158, 1159, 1160, 1161, 1162, 1163, 1166];
const BLOCKED = new Set(RESERVED_NUMBERS);
const selected = new Set();


const availableEl = document.getElementById("availableCount");
const blockedEl = document.getElementById("blockedCount");
const progressPercentEl = document.getElementById("progressPercent");
const progressFillEl = document.getElementById("progressFill");
const progressChipEl = document.getElementById("progressChip");
const availableLabelEl = document.getElementById("availableLabel");
const blockedLabelEl = document.getElementById("blockedLabel");
function updateInventoryStats(){
  const blockedCount = BLOCKED.size;
  const availableCount = TOTAL - blockedCount;
  const percent = Math.round((blockedCount / TOTAL) * 100);
  if(availableEl) availableEl.textContent = availableCount.toLocaleString("es-CO");
  if(blockedEl) blockedEl.textContent = blockedCount.toLocaleString("es-CO");
  if(progressPercentEl) progressPercentEl.textContent = percent;
  if(progressFillEl) progressFillEl.style.width = percent + "%";
  if(progressChipEl) progressChipEl.textContent = availableCount.toLocaleString("es-CO") + " DISPONIBLES";
  if(availableLabelEl) availableLabelEl.textContent = "🟢 " + availableCount.toLocaleString("es-CO") + " disponibles";
  if(blockedLabelEl) blockedLabelEl.textContent = "🔴 " + blockedCount.toLocaleString("es-CO") + " marcados como vendidos";
}
updateInventoryStats();

const grid=document.getElementById("numbers");
const numberSearch=document.getElementById("numberSearch");
const resultsLabel=document.getElementById("resultsLabel");
let activeFilter="all";
const numberButtons=new Map();
const selectedCount=document.getElementById("selectedCount");
const selectedText=document.getElementById("selectedText");
const totalPrice=document.getElementById("totalPrice");
const reserveBtn=document.getElementById("reserveBtn");
const stickyCheckout=document.getElementById("stickyCheckout");
const stickyNumbers=document.getElementById("stickyNumbers");
const stickyCount=document.getElementById("stickyCount");
const stickyTotal=document.getElementById("stickyTotal");
const stickyPayBtn=document.getElementById("stickyPayBtn");

function fmt(n){return String(n).padStart(4,"0");}
function money(value){return "$"+value.toLocaleString("es-CO")+" COP";}

/* Promoción: 1 boleta = $50.000 COP; cada grupo de 5 = $95.000 COP.
   Los números adicionales fuera de grupos completos de 5 cuestan $50.000 cada uno. */
function calculatePrice(count){
  const groupsOfFive = Math.floor(count / 5);
  const remaining = count % 5;
  return groupsOfFive * 95000 + remaining * 50000;
}

function render(){
 const frag=document.createDocumentFragment();
 for(let n=1;n<=TOTAL;n++){
  const b=document.createElement("button");
  b.type="button";
  b.className="number "+(BLOCKED.has(n)?"unavailable":"available");
  b.textContent=fmt(n);
  if(BLOCKED.has(n)){
   b.disabled=true;b.title="Marcado como vendido";
  }else{
   b.title="Seleccionar número";
   b.addEventListener("click",()=>toggle(n,b));
  }
  numberButtons.set(n,b);
  frag.appendChild(b);
 }
 grid.appendChild(frag);
 applyNumberFilters();
}

function toggle(n,b){
 if(BLOCKED.has(n)) return;
 if(selected.has(n)){selected.delete(n);b.classList.remove("selected");}
 else{selected.add(n);b.classList.add("selected");}
 update();
 if(activeFilter==="selected") applyNumberFilters();
} 

function applyNumberFilters(){
 const query=(numberSearch?.value||"").replace(/\D/g,"").slice(0,4);
 let visible=0;
 numberButtons.forEach((button,n)=>{
   const isBlocked=BLOCKED.has(n);
   const matchesQuery=!query || fmt(n).includes(query);
   const matchesFilter=activeFilter==="all" ||
     (activeFilter==="available" && !isBlocked) ||
     (activeFilter==="blocked" && isBlocked) ||
     (activeFilter==="selected" && selected.has(n));
   const show=matchesQuery && matchesFilter;
   button.hidden=!show;
   if(show) visible++;
 });
 if(resultsLabel) resultsLabel.textContent=`Mostrando ${visible.toLocaleString("es-CO")} de 10.000 números`;
}

function update(){
 const nums=[...selected].sort((a,b)=>a-b);
 const count=nums.length;
 const price=calculatePrice(count);

 selectedCount.textContent=count;
 selectedText.textContent=count
  ? "🎟️ Números seleccionados: "+nums.map(fmt).join(", ")
  : "Aún no has seleccionado números.";

 totalPrice.textContent=money(price);
 reserveBtn.textContent=count
  ? "VER RESUMEN"
  : "VER RESUMEN";
 reserveBtn.disabled=!count;

 // Barra inferior: aparece automáticamente cuando hay una selección.
 if(stickyCheckout){
   stickyCheckout.classList.toggle("show", count>0);
   stickyNumbers.textContent=count
     ? nums.map(fmt).join(", ")
     : "Selecciona tus números";
   stickyCount.textContent=count;
   stickyTotal.textContent=money(price);
   stickyPayBtn.disabled=!count;
   stickyPayBtn.textContent=count ? "VER RESUMEN" : "VER RESUMEN";
 }


}

function openPaymentModal(){
 if(!selected.size){
   alert("🎟️ Selecciona al menos un número disponible.");
   return;
 }
 const nums=[...selected].sort((a,b)=>a-b);
 const price=calculatePrice(nums.length);
 const modalNumbers = document.getElementById('modalNumbers');
 const modalCount = document.getElementById('modalCount');
 const modalTotal = document.getElementById('modalTotal');
 const paymentModal = document.getElementById('paymentModal');
 if(!modalNumbers || !modalCount || !modalTotal || !paymentModal){
   alert('No se pudo abrir el resumen de selección. Recarga la página e inténtalo de nuevo.');
   return;
 }
 // Escribe el resumen completo antes de mostrar el modal.
 modalNumbers.textContent = nums.map(fmt).join(', ');
 modalCount.textContent = String(nums.length);
 modalTotal.textContent = money(price);

 paymentModal.classList.add('show');
 paymentModal.setAttribute('aria-hidden','false');
 document.body.classList.add('modal-open');
}

function closePaymentModal(){
 document.getElementById('paymentModal').classList.remove('show');
 document.getElementById('paymentModal').setAttribute('aria-hidden','true');
 document.body.classList.remove('modal-open');
}

document.getElementById('closePaymentModal').onclick=closePaymentModal;
document.getElementById('paymentModalBackdrop').onclick=closePaymentModal;

document.addEventListener('keydown',(e)=>{
 if(e.key==='Escape') closePaymentModal();
});

document.getElementById("clearBtn").onclick=()=>{
 selected.clear();
 document.querySelectorAll(".number.selected").forEach(x=>x.classList.remove("selected"));
 update();
 applyNumberFilters();
};

numberSearch?.addEventListener("input",applyNumberFilters);
document.querySelectorAll(".filter-tab").forEach(tab=>{
 tab.addEventListener("click",()=>{
   activeFilter=tab.dataset.filter;
   document.querySelectorAll(".filter-tab").forEach(item=>item.classList.toggle("active",item===tab));
   applyNumberFilters();
 });
});

document.querySelectorAll('[data-copy]').forEach(button=>{
 button.addEventListener('click', async ()=>{
   const value=button.dataset.copy || '';
   try{
     await navigator.clipboard.writeText(value);
     const original=button.textContent;
     button.textContent='COPIADO';
     button.classList.add('copied');
     setTimeout(()=>{button.textContent=original;button.classList.remove('copied');},1600);
   }catch(error){
     alert('No se pudo copiar automáticamente. Puedes copiar el número: '+value);
   }
 });
});

reserveBtn.onclick=openPaymentModal;
stickyPayBtn.onclick=openPaymentModal;
document.querySelectorAll('.socials a:first-child, .footer-links a:first-child').forEach(a=>a.href=X_URL);
update();
render();
