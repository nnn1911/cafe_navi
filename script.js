// JavaScript

console.log('Hello world!');

// お店データ一覧（ここを書き換えると自由にカスタマイズできます）
const shops = [
  {
    name: "カフェ　ハルモ",
    price: 1500,
    hasFukuoka: true,
    image: "images/cafe_harmo.jpg",
    comment: "夏の季節に登場するかき氷が有名なお店！桃や苺などのフルーツを贅沢に使ったかき氷は、見た目も味も大満足です。"
  },
  {
    name: "ホテルモントレ福岡",
    price: 5000,
    hasFukuoka: true,
    image: "images/monterey.jpg",
    comment: "比較的リーズナブルな価格でアフターヌーンティーを楽しめるホテル。様々なテーマで可愛いスイーツが楽しめます。"
  },
  {
    name: "cafe desique",
    price: 1600,
    hasFukuoka: false,
    image: "images/cafe_desique.jpg",
    comment: "韓国のコスメブランド「desique」のカフェ。韓国のみに店舗があるので旅行の際はぜひ！"
  },
  {
    name: "グランドハイアット福岡",
    price: 6600,
    hasFukuoka: true,
    image: "images/graudhyatt.jpg",
    comment: "作者のおすすめは、グランドハイアット福岡のアフターヌーンティー。季節ごとにテーマが変わるので、何度行っても楽しめます。"
  },
  {
    name: "ホテルイル・パラッツォ福岡",
    price: 3980,
    hasFukuoka: true,
    image: "images/il_palazzo.jpg",
    comment: "福岡で最安値のアフターヌーンティーが楽しめるホテル。リーズナブルな価格で、見た目も味も大満足です。"
  },
  {
    name: "LE CAFE V",
    price: 5000,
    hasFukuoka: false,
    image: "images/lecafe_v.jpg",
    comment: "東京銀座にあるルイヴィトンのカフェ。ルイヴィトンの世界観を楽しめるおしゃれなカフェです。"
  },
{
    name: "PIZZERIA & BAR  NOHGA",
    price: 1500,
    hasFukuoka: false,
    image: "images/nohga.jpg",
    comment: "東京秋葉原にあるおしゃれなカフェ＆バーのお店。可愛くて美味しいアイスがおすすめです！"
  },
  {
    name: "リッツカールトン福岡",
    price: 8000,
    hasFukuoka: true,
    image: "images/ritzcarlton.jpg",
    comment: "福岡で贅沢なアフターヌーンティーを楽しむならここ！価格は可愛くないですが、雰囲気も味もお値段以上で思い出になります。"
  },
  {
    name: "ワンフクオカホテル",
    price: 6000,
    hasFukuoka: true,
    image: "images/onefukuokahotel.jpg",
    comment: "福岡天神に新しくできたワンフクオカホテルのアフターヌーンティー。ホテルの最上階で食べるアフターヌーンティーは、景色も味も最高です。"
  },
];

const shopGrid = document.getElementById("shopGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// フォールバック用の簡易SVG画像（万が一外部画像が読み込めない場合用）
const fallbackSvg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="300" height="180" viewBox="0 0 300 180">
    <rect width="300" height="180" fill="#f2f2f2"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#999999" font-size="14" font-family="sans-serif">No Image</text>
  </svg>
`);

// カード描画関数
function renderShops(filterType) {
  shopGrid.innerHTML = "";

  const filtered = shops.filter(shop => {
    if (filterType === "all") return true;
    if (filterType === "2000") return shop.price <= 2000;
    if (filterType === "5000") return shop.price <= 5000;
    if (filterType === "10000") return shop.price <= 10000;
    if (filterType === "fukuoka") return shop.hasFukuoka === true;
    return true;
  });

  if (filtered.length === 0) {
    shopGrid.innerHTML = '<div class="empty-message">条件に一致するお店が見つかりませんでした。</div>';
    return;
  }

  filtered.forEach(shop => {
    const card = document.createElement("article");
    card.className = "shop-card";

    const fukuokaText = shop.hasFukuoka ? "福岡にお店あり" : "福岡店舗なし";
    const fukuokaClass = shop.hasFukuoka ? "shop-location" : "shop-location no-fukuoka";

    card.innerHTML = `
      <div class="shop-image-wrapper">
        <img class="shop-image" src="${shop.image}" alt="${shop.name}" onerror="this.onerror=null; this.src='${fallbackSvg}';">
      </div>
      <h2 class="shop-name">${shop.name}</h2>
      <p class="shop-price">¥${shop.price.toLocaleString()} <span>/ 人</span></p>
      <p class="${fukuokaClass}">${fukuokaText}</p>
      <p class="shop-comment">${shop.comment}</p>
    `;

    shopGrid.appendChild(card);
  });
}

// フィルターボタンのクリックイベント
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filterType = btn.getAttribute("data-filter");
    renderShops(filterType);
  });
});

// 初期表示
renderShops("all");

// カフェ曜日おみくじデータ
const cafeFortunes = [
  { day: "月曜日", message: "週の始まりに甘いラテで気合を入れよう！" },
  { day: "火曜日", message: "意外と穴場。ゆっくり読書できるカフェが吉◎" },
  { day: "水曜日", message: "週の折り返し！ご褒美スイーツでリフレッシュ。" },
  { day: "木曜日", message: "新作ドリンクや期間限定メニューにツキあり！" },
  { day: "金曜日", message: "夜カフェ日和。少し贅沢な時間を過ごせそう。" },
  { day: "土曜日", message: "お気に入りの一軒を開拓しに行くのがおすすめ！" },
  { day: "日曜日", message: "朝活モーニングで最高の休日をスタートしよう。" }
];

const fortuneBtn = document.getElementById("fortuneBtn");
const fortuneResult = document.getElementById("fortuneResult");
const fortuneMessage = document.getElementById("fortuneMessage");

fortuneBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * cafeFortunes.length);
  const picked = cafeFortunes[randomIndex];

  fortuneResult.textContent = picked.day;
  fortuneMessage.textContent = picked.message;
});