# 光光老師的競賽訓練基地

學生科技競賽的靜態入口網站，提供搜尋、分類、本機收藏與三個賽事起始頁。教材目前建置中；頁面內建通用練習檢核與倒數工具，並非官方賽規。

## GitHub Pages 部署

1. 將此資料夾內的所有內容（包含 assets、contests 與 .nojekyll）上傳至 https://github.com/tmkedu/comptrain 的 main 分支根目錄。不要再包一層 comptrain 資料夾。
2. 在 Settings → Pages 設定 Deploy from a branch，選 main 與 / (root)，儲存。
3. 等待部署成功後開啟 https://tmkedu.github.io/comptrain/ 。此網址須先完成 Pages 設定。

## 本機預覽

可直接開啟 index.html；也可於專案目錄執行 `python -m http.server 8000`，再開啟 http://localhost:8000 。無 npm 相依套件與外部字型。

## 修改賽事

公開清單位於 assets/competitions.js。每筆資料的 id 必須唯一，url 使用 ./contests/資料夾/，category 決定篩選分類，tags 也會納入搜尋。color 可用 orange、green、blue。

新增賽事時複製 contests/_template，修改標題、說明、檢核與教材，再於清單新增資料。返回入口路徑為 ../../index.html。各頁共用 assets/style.css 與 assets/training.js。

目前首頁狀態文案固定標示「訓練內容建置中」。正式教材完成時，請同步調整 app.js 的狀態顯示與各賽事頁內容；competitions.js 的 status 欄位為維護備註，目前不控制畫面。

## 資料說明

收藏只儲存在本瀏覽器；不會同步、不會更新公開清單。檢核僅保留在當次頁面，重新整理即清除。計時器提供 1–180 分鐘自由練習，不代表正式比賽時限；瀏覽器關閉後不繼續保留。

教材發布前請查核當年度官方規則與資源授權。不要上傳學生個資、GitHub 權杖或未授權教材。

完整優化企劃見 [comptrain-optimized.md](./comptrain-optimized.md)。
