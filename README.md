# Retro Web Arcade Hub (GitHub Pages 靜態街機合集)

這是一個純前端（HTML / CSS / JavaScript）、**完全不需要伺服器**的網頁遊戲合集，可直接上傳至 **GitHub Pages** 免費上線，並支援手機瀏覽器半透明虛擬按鍵與電腦鍵盤滑鼠操作。

## 檔案結構

```text
arcade-hub/
├── index.html             # 街機主選單大廳（自動讀取 games/registry.js）
├── README.md              # 部署與擴充說明
└── games/
    ├── registry.js        # 遊戲清單註冊檔（擴充新遊戲只需修改這裡）
    ├── curveball.html     # 3D 旋球反彈球 (Curveball 3D)
    └── bubble-pang.html   # 泡泡兄弟 (Pomping World)
```

## 如何快速上架到 GitHub Pages

1. 解壓縮此 ZIP 檔，取得資料夾內的 `index.html`、`README.md` 與 `games/` 資料夾。
2. 在 GitHub 建立一個新的公開儲存庫（Public Repository），將上述所有檔案與 `games/` 資料夾上傳至儲存庫根目錄。
3. 進入該儲存庫的 **Settings** $ightarrow$ **Pages** $ightarrow$ 在 **Branch** 選擇 `main` 並點擊 **Save**。
4. 等待約 1 分鐘即可獲得專屬網址（`https://你的帳號.github.io/專案名稱/`）分享給朋友遊玩。

## 如何擴充加入其他新遊戲？

主選單採用資料驅動設計，未來想加入其他網頁遊戲時：
1. 將新遊戲的單檔 HTML 放進 `games/` 資料夾（例如 `games/snowcraft.html`）。
2. 打開 `games/registry.js`，在 `window.ARCADE_GAMES` 陣列中複製一筆物件並修改 `id`、`title`、`path` 等欄位，重新整理首頁即會自動產生新的遊戲卡片。
