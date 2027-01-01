# 展示與驗證紀錄

## 資產與影片

[接收差異](IMPORT.md) · [匯入遠端讀回](import-remote.json) · [循環片遠端讀回](loops-remote.json) · [兩年影片](films.json) · [音訊](audio.csv) · [逐月表](months.csv)

- 24 個月逐月驗證三個 48 kHz 立體聲聲部等長。解碼 72 條 OGG 配樂、242 個 WAV 事件音效與第二年 48 段試聽混音，共 362 檔。檢查有效長度、非靜音與線性取樣峰值，單檔最高約 0.58713。數值不涵蓋疊播削波、真峰值或主觀聽感。另查 24 組封口與本體拼回 RGBA、一致的標題尺寸及靜態海報。
- 48 支 MP4 全長解碼、單一 H.264 影像串流、yuv420p、24 fps。背景 1920×960、192 格，分鏡 1920×1080、240 格。合計 10,368 格，432 秒。每片檢查雜湊、時長、格數及連續格變化。Y1 的原 24 支未重製，逐支比對來源紀錄。
- 24 支背景的首尾接點採 192×96 RGB 平均絕對差，範圍約 0.14–2.75／255。Y2-04 降雨的接點差最大，約 2.75，片內最大單步變化約 5.85。接點非重複格。這項數值可找異常跳切，不能保證所有播放器無縫銜接。
- 已檢視 [Y1](../../videos/Y1/shots.jpg) 與 [Y2](../../videos/Y2/shots.jpg) 的月份關鍵格。Y2-07 以輪組落地位置校準圖集，08 依蒸籠蓋孔定位。正式遊戲卡面、裝置效能、字幕可讀性、長時間聽感、低閃光和聲畫同步另見 [Claude 交接](../CLAUDE-INTEGRATION.md)。

## 重驗

在整合庫根目錄執行。需要含匯入提交與 year2-assets 起點的 Git 歷史。Python 3 使用 NumPy、Pillow、SoundFile，另需 FFmpeg、ffprobe、ImageMagick、Node.js、sharp、Playwright、Chromium。影片重建版本詳見 [Y2 放映室](../../videos/Y2/README.md)。

```sh
python3 docs/integration/inventory.py
python3 tools/y1_layer_check.py
python3 docs/Y2/audit.py
python3 docs/integration/media.py
python3 docs/integration/films.py
python3 docs/integration/site.py ../new-showcase
node docs/integration/player-test.cjs docs
python3 docs/integration/package.py ../new-showcase
python3 docs/integration/remote.py HEAD main
git fetch origin showcase:showcase
python3 docs/integration/audit.py
python3 docs/integration/remote.py showcase showcase
```

可給 inventory.py 傳入 Y1 完整 clone 的路徑，比對 cf55dba 的全部來源。films.py 預設重新解碼，--resume 僅重用同 SHA-256 的既有紀錄。site.py 請指定獨立空目錄；完整素材、舊驗收頁與展示包保持分離。package.py 在臨時索引驗證白名單並輸出展示 Git 樹，不提交、不推送。remote.py 使用 Git 及 gh 讀回遠端分支和 GitHub 完整遞迴樹，比對提交、每個 path、檔案模式及 blob。最終提交本身的 SHA 在交付訊息，避免文件自我引用。

## 展示包

[桌面截圖](desktop.jpg) · [手機版截圖](mobile.jpg) · [瀏覽器測試](browser.txt) · [影片批次遠端核對](films-remote.json)

main 的 /docs 為發佈來源，沿用 showcase 的展示包並將素材連結更新至 main。原始展示包統計如下。白名單及容量驗證共 584 檔，763,697,458 bytes。482 個目錄項目含 48 影片、24 海報、24 卡包、24 標題、72 聲部、242 音效和 48 段試聽。另有 96 個互動頁依賴與 6 個網站檔。原 MP4、配樂與音效逐檔保留，第二年舊互動頁的圖集、核心與拆件採展示用縮圖。原始 4096 圖集、分層、素材來源、製作腳本和驗收記錄只從整合分支接收。

本機以支援 HTTP Range 的伺服器搭配 Chromium、Playwright 測試。24 個月份均載入正確標題、卡包、海報及選單，播放背景和分鏡，確認七個節點存在並實際跳至揭曉，試播單次音效，切換時影音停止。1366×850 與 375×850 測試年份、月份、合奏啟停、聲部開關、低動態、影片播放與水平溢出。Y2 互動頁十二月逐一載入並播放，交替切換 SSR、UR 和低動態。這是 Chromium 視窗模擬，未測真機 Safari 或 iPad。

## GitHub Pages 發布與回復

進入目的庫 Settings → Pages → Build and deployment，選 Deploy from a branch、main、/docs，按 Save。僅在 Pages 尚未設定時需要此操作。不要以整合庫或 year2-assets 的根目錄發布。部署後應使用 GitHub 顯示的網址逐一開啟首頁、#Y1-01、#Y2-07、#Y2-12-loop 和 docs/Y2/review.html#Y2-08，核對大小寫、影片 seek 與音訊手勢。若有問題，在 main 以新提交修正 docs 下的展示檔，避免強推或動到資產來源。也可下載展示分支 ZIP，在解壓後含 index.html 的目錄執行本機 HTTP 伺服器。

## 原 showcase 發布紀錄（合併前）

[展示分支遠端核對](showcase-remote.json) · [整合頁遠端核對](gallery-remote.json)

已在目的庫建立 showcase 並完整讀回，提交 ad938b71a8a138c9e4457d93645a8d81b7591587。GitHub Pages 建站 API 回覆 HTTP 403，Resource not accessible by integration，目的庫 has_pages 為 false。雲端瀏覽器也未能開啟設定頁。尚未公開上線或驗證公開播放。需有 Pages 管理權限的維護者依上方步驟啟用，無需重傳任何檔案。
