// script.js

// HTMLの要素を取得
const wordListTextArea = document.getElementById('word-list');
const cardCountInput = document.getElementById('card-count');
const startButton = document.getElementById('start-btn');
const statusText = document.getElementById('status-text');

// ブラウザの音声合成機能
const synth = window.speechSynthesis;

/**
 * 指定したテキストを読み上げる関数
 * @param {string} text - 読み上げるテキスト
 */
function speak(text) {
    return new Promise(resolve => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP'; // 言語を日本語に設定
        utterance.rate = 0.9;     // 読み上げ速度を少しゆっくりに
        utterance.onend = resolve; // 読み上げが終わったらPromiseを解決
        synth.speak(utterance);
    });
}

/**
 * 指定した時間だけ待機する関数 (ミリ秒)
 * @param {number} ms - 待機する時間
 */
function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 配列をシャッフルする関数（Fisher-Yatesアルゴリズム）
 * @param {Array} array - シャッフルしたい配列
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}


// 開始ボタンがクリックされたときの処理
startButton.addEventListener('click', async () => {
    // 読み上げ中にボタンを無効化
    startButton.disabled = true;
    startButton.textContent = '読み上げ中...';
    
    // 1. テキストエリアから単語リストを取得
    const words = wordListTextArea.value.split('\n').filter(word => word.trim() !== '');
    if (words.length === 0) {
        statusText.textContent = '単語を入力してください。';
        startButton.disabled = false;
        startButton.textContent = '読み上げ開始';
        return;
    }

    // 2. リストをシャッフルし、指定枚数を抽出
    shuffleArray(words);
    const selectedCount = parseInt(cardCountInput.value, 10);
    const readingList = words.slice(0, selectedCount);

    // 3. ループ処理で読み上げ
    statusText.textContent = '準備中...';
    await wait(1000);

    for (let i = 0; i < readingList.length; i++) {
        const word = readingList[i];
        statusText.textContent = `[${i + 1}/${readingList.length}] 次の札： ${word}`;
        
        await speak('いきます');
        await wait(500); // 0.5秒待つ
        
        await speak(word);
        await wait(500); // 0.5秒待つ

        await speak(word);
        
        statusText.textContent = `[${i + 1}/${readingList.length}] 読み上げました：「${word}」... 探してください`;
        
        await wait(10000); // 10秒待つ
    }
    
    statusText.textContent = 'すべての札を読み上げました。';
    await speak('終了です');

    // ボタンを元に戻す
    startButton.disabled = false;
    startButton.textContent = '読み上げ開始';
});