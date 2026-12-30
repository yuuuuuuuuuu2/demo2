
const startScreen = document.getElementById("startScreen");
const resultScreen = document.getElementById("resultScreen");

const boxArea = document.getElementById("box-area");
const box = document.getElementById("box");

const resultArea = document.getElementById("result-area");
const resultImage = document.getElementById("resultImage");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const flashOverlay = document.getElementById("flashOverlay");

// 抽選画像
const fortunes = [
    "images/1.jpg",
    "images/2.jpg",
    "images/3.jpg",
    "images/4.jpg",
    "images/5.jpg",
    "images/6.jpg",
    "images/7.jpg",
    "images/8.jpg",
    "images/9.jpg",
    "images/10.jpg",
    "images/11.jpg",
    "images/12.jpg",
    "images/13.jpg",
    "images/14.jpg",
    "images/15.jpg",
    "images/16.jpg",
    "images/17.jpg",
    "images/18.jpg",
    "images/19.jpg",
    "images/20.jpg",
    "images/21.jpg",
    "images/22.jpg",
    "images/23.jpg",
    "images/24.jpg",
    "images/25.jpg",
    "images/26.jpg",
    "images/27.jpg",
    "images/28.jpg",
    "images/29.jpg",
    "images/30.jpg",
    "images/31.jpg",
    "images/32.jpg",
    "images/33.jpg",
    "images/34.jpg",
    "images/35.jpg",
    "images/36.jpg",
    "images/37.jpg",
    "images/38.jpg",
    "images/39.jpg",
    "images/40.jpg",
    "images/41.jpg",
    "images/42.jpg",
    "images/43.jpg",
    "images/44.jpg",
    "images/45.jpg",
    "images/46.jpg",
    "images/47.jpg",
    "images/48.jpg",
    "images/49.jpg",
    "images/50.jpg",
    "images/51.jpg",
    "images/52.jpg",
    "images/53.jpg",
    "images/54.jpg",
    "images/55.jpg",
    "images/56.jpg",
    "images/57.jpg",
    "images/58.jpg",
    "images/59.jpg",
    "images/60.jpg",
    "images/61.jpg",
    "images/62.jpg",
    "images/63.jpg",
    "images/64.jpg",
    "images/65.jpg",
    "images/66.jpg",
    "images/67.jpg",
    "images/68.jpg",
    "images/69.jpg",
    "images/70.jpg",
    "images/71.jpg",
    "images/72.jpg",
    "images/73.jpg",
    "images/74.jpg",
    "images/75.jpg"
];

// 画像を先に読み込む
fortunes.forEach(src => {
    const img = new Image();
    img.src = src;
});

// 今日の日付を取得
function getToday() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

// 今日すでに引いたか確認
function hasDrawnToday() {
    return localStorage.getItem("fortuneDate") === getToday();
}

// 前回の抽選結果
let lastResult = -1;

// 抽選中かどうか
let isDrawing = false;

// 初期状態でガチャ待機モーションをON
box.classList.add("idle");

// おみくじを引く
function drawFortune() {

    if (isDrawing) return;

    // 今日すでに引いていたら終了
    if (hasDrawnToday()) {
        alert("今日のおみくじはもう引いているよ！また明日引いてね！");
        return;
    }

    isDrawing = true;

    // 抽選権を先に保存（二重抽選防止）
    localStorage.setItem("fortuneDate", getToday());

    // 待機を止めて揺らす
    box.classList.remove("idle");
    box.classList.add("shake");

    // 2秒後に結果を決定
    setTimeout(() => {

        box.classList.remove("shake");
        box.classList.add("idle");

        let randomIndex;

        // 前回と同じ結果を避ける
        do {
            randomIndex = Math.floor(Math.random() * fortunes.length);
        } while (
            fortunes.length > 1 &&
            randomIndex === lastResult
        );

        lastResult = randomIndex;

        // 結果画像をセット
        resultImage.src = fortunes[randomIndex];

        // フラッシュ演出
        flashOverlay.classList.remove("active");
        void flashOverlay.offsetWidth;
        flashOverlay.classList.add("active");

        // 結果画面へ切り替え
        setTimeout(() => {

            startScreen.classList.add("hidden");
            resultScreen.classList.remove("hidden");

            resultArea.classList.remove("is-appearing");
            void resultArea.offsetWidth;
            resultArea.classList.add("is-appearing");

            isDrawing = false;

        }, 420);

    }, 2000);
}

// 箱をタップ
boxArea.addEventListener("click", drawFortune);

// 結果画像をタップして拡大
resultImage.addEventListener("click", () => {

    lightboxImage.src = resultImage.src;
    lightbox.classList.remove("hidden");

});

// 拡大画像をタップして閉じる
lightbox.addEventListener("click", () => {

    lightbox.classList.add("hidden");

});
