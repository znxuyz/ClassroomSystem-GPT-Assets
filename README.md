# 星藏・卡牌典藏

**兩年素材整合庫**　24 個月、48 支無聲影片、72 條配樂聲部、242 個單次音效。供試看、試聽與遊戲端導入。影片使用示意卡。遊戲規則、學生與教師系統不在本庫的變更範圍內。

[Claude 正式整合交接](docs/CLAUDE-INTEGRATION.md)　·　[24 月總表](docs/integration/months.csv)　·　[展示與驗證](docs/integration/QA.md)　·　[接收差異](docs/integration/IMPORT.md)

## 放映室

展示分支已驗證。GitHub Pages 尚未開通，建站憑證回覆 403。[開通步驟及測試紀錄](docs/integration/QA.md) · [展示包 ZIP](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/archive/refs/heads/showcase.zip)

使用 [展示分支](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/tree/showcase) 或在本分支根目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`。開啟 [本機放映室](http://127.0.0.1:8000/)，可用 `#Y1-01`、`#Y2-12-loop` 等網址定位。先選年份與月份，再點影片播放或跳至七個分鏡節點。背景播放會循環。低動態只顯示靜態圖。點卡包與標題看原尺寸。

配樂與影片分開控制。下拉選單提供單軌、事件音效和第二年試聽混音。三層合奏用同一音訊時鐘，可逐層開關。第二年另有 [13 秒演出驗收](docs/Y2/review.html)，可切 SSR／UR、低動態與靜音。建議使用支援 H.264、OGG 與 Web Audio 的新版瀏覽器。

## 找素材

|年份|逐月資訊|放映與重建|全年關鍵格|
|---|---|---|---|
|第一年|[驗收表](docs/Y1-ACCEPTANCE.md) · [原交接](docs/Y1-CLAUDE.md)|[影片索引](videos/Y1/README.md) · [原放映室](videos/Y1/index.html)|[十二月接觸表](videos/Y1/shots.jpg)|
|第二年|[原月度驗收](docs/Y2/README.md) · [配樂和特效補件](docs/Y2/supplement.md)|[時間軸、動作及腳本](videos/Y2/README.md)|[十二月接觸表](videos/Y2/shots.jpg)|

兩年原始清單共 [1,136 筆檔案](docs/integration/assets.csv)，含多種編碼與分件。演出參考另見 [逐片核驗](docs/integration/films.json)。音軌資料見 [解碼報告](docs/integration/audio.csv)。第一年原始頁與 README 保留在 [匯入提交](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/tree/8ba51e301765ab1084e2459baec7f921198a5539)。舊報告反映當時進度，兩年補件以本分支總表與驗證紀錄為準。

[與 year2-assets 比較](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/compare/year2-assets...integration/y1-y2)
