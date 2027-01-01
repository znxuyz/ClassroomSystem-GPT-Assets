# 跨庫接收紀錄

依 [Y2-IMPORT-Y1](../Y2-IMPORT-Y1.md) 接收。目的地為 znxuyz/ClassroomSystem-GPT-Assets 的 integration/y1-y2 分支。來源倉、year2-assets 與正式遊戲均保持原狀。

|核對點|版本|檔數|
|---|---|---:|
|[Y1 交付快照](https://github.com/znxuyz103111-wq/ClassroomSystem-GPT-Assets/tree/e7279490fb6bd5fd4ba4b33e88f57e580e65ca3d)|e7279490fb6bd5fd4ba4b33e88f57e580e65ca3d|1,109|
|[Y1 main 接收版](https://github.com/znxuyz103111-wq/ClassroomSystem-GPT-Assets/tree/cf55dbaeb01fdf67bffa5e057e3c28868ead677e)|cf55dbaeb01fdf67bffa5e057e3c28868ead677e|1,110|
|[目的地原版](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/tree/75ce299d4276b75d026c3d04eab52d630d6e3090)|75ce299d4276b75d026c3d04eab52d630d6e3090|1,714|
|[匯入提交](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/tree/8ba51e301765ab1084e2459baec7f921198a5539)|8ba51e301765ab1084e2459baec7f921198a5539|2,824|

Y1 快照至 main 的差異為 README.md 更新、docs/Y2-IMPORT-Y1.md 新增。從完整 main 工作樹逐檔傳輸，非展示分支。原始兩樹同路徑 0、異版衝突 0，新增 1,110。Y1 根目錄有 README、index、audio 419、cards 563、docs 4、tools 2、vfx 77、videos 43，沒有獨立 previews 目錄。原始圖、影片、重建程式、QA、音訊與分件均保留。匯入樹為 `705b95897d3c14a4c0b90672547a30ca3082ec6d`。後續導覽更新前保留 [Y1 首頁與說明原件](original/)，若要單獨執行請從匯入提交開啟，避免移位破壞相對路徑。目的庫原有 Y2 頁及其依賴不變。

## 可複核證據

- [source.tsv](source.tsv) 列出合併前兩樹的路徑、模式與 Git blob。[inventory.py](inventory.py) 驗證兩棵樹合併與目前路徑，另從磁碟逐筆計算月度檔案大小、Git blob 和 SHA-256。對照清單所有現有欄位，補存原先未列 SHA-256 的 Y1-01、04 共 57 筆，原 manifest 保持不動。
- [assets.csv](assets.csv) 共 1,136 個清單路徑，Y1 319、Y2 817。含不同編碼、靜態參考及分件。兩年 48 支影片另列於 [films.json](films.json)。原 Y1 24 個 SHA-256 與來源 checks.json 交叉驗證。
- 已重跑 Y1 的 y1_layer_check.py，03、06、07 的有損參考與無損四層 PSNR 分別為 35.16、38.43、32.54 dB，其餘受測月份 05、08–12 逐像素一致。另跑 Y2 audit.py，1,667 檔 SHA-256、月份格式和本地文件連結通過。此數與 1,714 的統計範圍不同，前者只取 cards、audio、previews、vfx 下的 Y2 路徑。
- [months.csv](months.csv) 可依月份查卡包、標題、影片、清單、圖集與音效尾碼。三軌取 OGG，各音效只取 WAV。原始兩年各保留自己的資料夾結構。
