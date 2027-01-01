const menu = [
  ["Espresso", 15000, "img/Espresso.jpg"],
  ["Iced Americano", 18000, "img/americano.jpg"],
  ["Cappuccino", 25000, "img/cappuccino.jpg"],
  ["Ice Latte", 25000, "img/latte.jpg"],
  ["Es Kopi Susu Mikupi", 20000, "img/es kopi susu.jpg"],
  ["Caramel Latte", 30000, "img/caramel.jpg"],
  ["Mocha", 28000, "img/Mocha.jpg"],
  ["Kopi Tubruk", 12000, "img/Kopi Tubruk.jpg"]
];
const cart = {};
const $ = id => document.getElementById(id);
const rp = x => "Rp" + x.toLocaleString("id-ID");
const total = () => Object.entries(cart).reduce((s, [i, q]) => s + menu[i][1] * q, 0);

function show(id) {
  for (const s of ["login", "menu", "cart", "struk"]) $(s).classList.toggle("hide", s !== id);
}

// Login demo di sisi browser, bukan untuk keamanan sungguhan
function login() {
  if ($("u").value === "admin" && $("p").value === "mikupi123") {
    $("nav").classList.remove("hide");
    show("menu");
    draw();
  } else {
    $("err").textContent = "Username atau password salah";
  }
}

function draw() {
  const q = $("q").value.toLowerCase();
  $("list").innerHTML = menu.map((m, i) => {
    if (!m[0].toLowerCase().includes(q)) return "";
    const gambar = m[2].endsWith(".jpg")
      ? `<img class="foto" src="${m[2]}" alt="${m[0]}">`
      : `<div class="foto icon">${m[2]}</div>`;
    return `<div class="box">${gambar}<b>${m[0]}</b><p>${rp(m[1])}</p><button onclick="add(${i},1)">+ Tambah</button></div>`;
  }).join("");
}

function add(i, d) {
  cart[i] = (cart[i] || 0) + d;
  if (cart[i] < 1) delete cart[i];
  render();
}

function render() {
  $("n").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("items").innerHTML = Object.entries(cart).map(([i, q]) =>
    `<div class="row"><span>${menu[i][0]}</span><button onclick="add(${i},-1)">-</button> ${q} <button onclick="add(${i},1)">+</button><b>${rp(menu[i][1] * q)}</b></div>`
  ).join("") || "Keranjang kosong";
  $("total").textContent = "Total: " + rp(total());
}

function pay() {
  const t = total(), b = Number($("bayar").value);
  if (!t) return $("msg").textContent = "Keranjang masih kosong";
  if (b < t) return $("msg").textContent = "Uang bayar kurang";
  const rows = Object.entries(cart).map(([i, q]) =>
    `<div class="row"><span>${menu[i][0]} x${q}</span>${rp(menu[i][1] * q)}</div>`).join("");
  $("struk").innerHTML = `<h2>Struk Toko Mikupi</h2><p id="who"></p>${rows}<hr>
    <p>Total: ${rp(t)}<br>Bayar: ${rp(b)}<br><b>Kembalian: ${rp(b - t)}</b></p>
    <button onclick="show('menu')">Pesanan baru</button>`;
  $("who").textContent = "Pelanggan: " + ($("nama").value || "-");
  for (const k in cart) delete cart[k];
  render();
  $("bayar").value = $("nama").value = $("msg").textContent = "";
  show("struk");
}

render();