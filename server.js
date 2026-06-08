// Express（エクスプレス）という、サーバーを簡単に作れるJavaScriptの道具を読み込む
const express = require('express');
const app = express();
const PORT = 3000;

// ブログの記事データ（本来はデータベースに保存するものを、今回は分かりやすくここに用意！）
const blogPosts = [
    { id: 1, title: "JSで動的サイトに挑戦！", date: "2026年6月8日", content: "PHPからJavaScriptに変更して、モダンなサイト作りに挑戦中！" },
    { id: 2, title: "Renderに載せるぞ", date: "2026年6月9日", content: "このコードをそのままRenderにアップロードすれば、世界中に公開できるみたい。" }
];

// 誰かがサイトにアクセスしてきたときの処理
app.get('/', (req, res) => {
    // 記事データを使って、動的にHTMLを組み立てる
    let postsHtml = '';
    blogPosts.forEach(post => {
        postsHtml += `
            <article style="background: white; padding: 20px; margin: 20px 0; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                <h2 style="color: #4a90e2;">${post.title}</h2>
                <p style="color: #999; font-size: 0.9rem;">${post.date}</p>
                <p>${post.content}</p>
            </article>
        `;
    });

    // 最終的な画面（HTML）をブラウザに返す
    res.send(`
        <!DOCTYPE html>
        <html lang="ja">
        <head>
            <meta charset="UTF-8">
            <title>りなちゃんのJS動的ブログ</title>
        </head>
        <body style="background-color: #f5f7fa; font-family: sans-serif; padding: 20px;">
            <header style="text-align: center; padding: 20px; background: #4a90e2; color: white; border-radius: 8px;">
                <h1>りなちゃんのJS動的ブログ</h1>
            </header>
            <main style="max-width: 800px; margin: 0 auto;">
                ${postsHtml}
            </main>
        </body>
        </html>
    `);
});

// サーバーを起動する
app.listen(PORT, () => {
    console.log(`サーバーが起動したよ！ http://localhost:${PORT} で確認してね。`);
});