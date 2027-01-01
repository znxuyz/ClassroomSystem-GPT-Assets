# 第二年補充驗收

比對第一年 main 的 43f628d，僅參照清單與驗收方法。第二年沿用獨立原稿、作曲與路徑。第一年的 18 張圖集分布在 12 個月，三個樣板月各三張，其餘各一張。第二年原有 12 張主爆發、36 軌配樂、132 個獨立音效。

## 第 97 批　混音及接點

每月 previews 下的 audio 目錄可直接試聽。progressive 為 24 秒，從第 8、16 秒分別引入 energy 和 reveal。loop-joint 依序播放單層、兩層、三層的實際 WAV 尾接頭，接點在 3、9、15 秒，接點本身未淡化。mix-ssr 與 mix-ur 使用同一條 13 秒驗收時間軸，配樂增益 0.65、音效增益 0.56，第 6 秒爆發、第 8.5 秒揭曉。waveforms 為單次音效串聽雙聲道波形。metrics 記錄事件秒數與 Vorbis 解碼後四倍取樣估計峰值。以 python3 docs/Y2/audio_review.py 重建。試聽檔不作遊戲資產，事件時間與增益仍需實機調校。

|月份|漸進|循環|SSR|UR|波形|測量|
|---|---|---|---|---|---|---|
|Y2-01|[漸進](../../previews/Y2-01/audio/progressive.ogg)|[接點](../../previews/Y2-01/audio/loop-joint.ogg)|[SSR](../../previews/Y2-01/audio/mix-ssr.ogg)|[UR](../../previews/Y2-01/audio/mix-ur.ogg)|[波形](../../previews/Y2-01/audio/waveforms.png)|[數據](../../previews/Y2-01/audio/metrics.json)|
|Y2-02|[漸進](../../previews/Y2-02/audio/progressive.ogg)|[接點](../../previews/Y2-02/audio/loop-joint.ogg)|[SSR](../../previews/Y2-02/audio/mix-ssr.ogg)|[UR](../../previews/Y2-02/audio/mix-ur.ogg)|[波形](../../previews/Y2-02/audio/waveforms.png)|[數據](../../previews/Y2-02/audio/metrics.json)|
|Y2-03|[漸進](../../previews/Y2-03/audio/progressive.ogg)|[接點](../../previews/Y2-03/audio/loop-joint.ogg)|[SSR](../../previews/Y2-03/audio/mix-ssr.ogg)|[UR](../../previews/Y2-03/audio/mix-ur.ogg)|[波形](../../previews/Y2-03/audio/waveforms.png)|[數據](../../previews/Y2-03/audio/metrics.json)|
|Y2-04|[漸進](../../previews/Y2-04/audio/progressive.ogg)|[接點](../../previews/Y2-04/audio/loop-joint.ogg)|[SSR](../../previews/Y2-04/audio/mix-ssr.ogg)|[UR](../../previews/Y2-04/audio/mix-ur.ogg)|[波形](../../previews/Y2-04/audio/waveforms.png)|[數據](../../previews/Y2-04/audio/metrics.json)|
|Y2-05|[漸進](../../previews/Y2-05/audio/progressive.ogg)|[接點](../../previews/Y2-05/audio/loop-joint.ogg)|[SSR](../../previews/Y2-05/audio/mix-ssr.ogg)|[UR](../../previews/Y2-05/audio/mix-ur.ogg)|[波形](../../previews/Y2-05/audio/waveforms.png)|[數據](../../previews/Y2-05/audio/metrics.json)|
|Y2-06|[漸進](../../previews/Y2-06/audio/progressive.ogg)|[接點](../../previews/Y2-06/audio/loop-joint.ogg)|[SSR](../../previews/Y2-06/audio/mix-ssr.ogg)|[UR](../../previews/Y2-06/audio/mix-ur.ogg)|[波形](../../previews/Y2-06/audio/waveforms.png)|[數據](../../previews/Y2-06/audio/metrics.json)|
|Y2-07|[漸進](../../previews/Y2-07/audio/progressive.ogg)|[接點](../../previews/Y2-07/audio/loop-joint.ogg)|[SSR](../../previews/Y2-07/audio/mix-ssr.ogg)|[UR](../../previews/Y2-07/audio/mix-ur.ogg)|[波形](../../previews/Y2-07/audio/waveforms.png)|[數據](../../previews/Y2-07/audio/metrics.json)|
|Y2-08|[漸進](../../previews/Y2-08/audio/progressive.ogg)|[接點](../../previews/Y2-08/audio/loop-joint.ogg)|[SSR](../../previews/Y2-08/audio/mix-ssr.ogg)|[UR](../../previews/Y2-08/audio/mix-ur.ogg)|[波形](../../previews/Y2-08/audio/waveforms.png)|[數據](../../previews/Y2-08/audio/metrics.json)|
|Y2-09|[漸進](../../previews/Y2-09/audio/progressive.ogg)|[接點](../../previews/Y2-09/audio/loop-joint.ogg)|[SSR](../../previews/Y2-09/audio/mix-ssr.ogg)|[UR](../../previews/Y2-09/audio/mix-ur.ogg)|[波形](../../previews/Y2-09/audio/waveforms.png)|[數據](../../previews/Y2-09/audio/metrics.json)|
|Y2-10|[漸進](../../previews/Y2-10/audio/progressive.ogg)|[接點](../../previews/Y2-10/audio/loop-joint.ogg)|[SSR](../../previews/Y2-10/audio/mix-ssr.ogg)|[UR](../../previews/Y2-10/audio/mix-ur.ogg)|[波形](../../previews/Y2-10/audio/waveforms.png)|[數據](../../previews/Y2-10/audio/metrics.json)|
|Y2-11|[漸進](../../previews/Y2-11/audio/progressive.ogg)|[接點](../../previews/Y2-11/audio/loop-joint.ogg)|[SSR](../../previews/Y2-11/audio/mix-ssr.ogg)|[UR](../../previews/Y2-11/audio/mix-ur.ogg)|[波形](../../previews/Y2-11/audio/waveforms.png)|[數據](../../previews/Y2-11/audio/metrics.json)|
|Y2-12|[漸進](../../previews/Y2-12/audio/progressive.ogg)|[接點](../../previews/Y2-12/audio/loop-joint.ogg)|[SSR](../../previews/Y2-12/audio/mix-ssr.ogg)|[UR](../../previews/Y2-12/audio/mix-ur.ogg)|[波形](../../previews/Y2-12/audio/waveforms.png)|[數據](../../previews/Y2-12/audio/metrics.json)|

## 第 98 批　高稀有與環境序列

主爆發保留原路徑。高稀有 rare 在揭卡時單播，512 方格、8×8、24 fps，卡面中心 169×239 像素全透明。環境 ambient 在背景循環，128 方格、4×4、12 fps，使用同月核心的縮小圖案。兩者皆逐行播放。低動態設定建議省略兩層。各月僅取本月素材，生成方法見 [effects.cjs](effects.cjs)，在庫根以 Node.js 搭配 sharp、@napi-rs/canvas 和 ffmpeg 執行。預覽影片並列深淺底，CSV 內環境序列不適用卡面中心檢查。

|月份|軌跡|高稀有|環境|圖集與參數|
|---|---|---|---|---|
|Y2-01|巢環裂殼|[單播](../../previews/Y2-01/rare.mp4)|[循環](../../previews/Y2-01/ambient.mp4)|[特效](../../vfx/Y2-01/)|
|Y2-02|雙齒輪傳動|[單播](../../previews/Y2-02/rare.mp4)|[循環](../../previews/Y2-02/ambient.mp4)|[特效](../../vfx/Y2-02/)|
|Y2-03|藤瓣繞生|[單播](../../previews/Y2-03/rare.mp4)|[循環](../../previews/Y2-03/ambient.mp4)|[特效](../../vfx/Y2-03/)|
|Y2-04|雷雲折電|[單播](../../previews/Y2-04/rare.mp4)|[循環](../../previews/Y2-04/ambient.mp4)|[特效](../../vfx/Y2-04/)|
|Y2-05|九稜折光|[單播](../../previews/Y2-05/rare.mp4)|[循環](../../previews/Y2-05/ambient.mp4)|[特效](../../vfx/Y2-05/)|
|Y2-06|雙層鐘波|[單播](../../previews/Y2-06/rare.mp4)|[循環](../../previews/Y2-06/ambient.mp4)|[特效](../../vfx/Y2-06/)|
|Y2-07|滑板雙軌|[單播](../../previews/Y2-07/rare.mp4)|[循環](../../previews/Y2-07/ambient.mp4)|[特效](../../vfx/Y2-07/)|
|Y2-08|霓虹跑燈|[單播](../../previews/Y2-08/rare.mp4)|[循環](../../previews/Y2-08/ambient.mp4)|[特效](../../vfx/Y2-08/)|
|Y2-09|石刻方環|[單播](../../previews/Y2-09/rare.mp4)|[循環](../../previews/Y2-09/ambient.mp4)|[特效](../../vfx/Y2-09/)|
|Y2-10|南瓜糖旋|[單播](../../previews/Y2-10/rare.mp4)|[循環](../../previews/Y2-10/ambient.mp4)|[特效](../../vfx/Y2-10/)|
|Y2-11|發條彈簧|[單播](../../previews/Y2-11/rare.mp4)|[循環](../../previews/Y2-11/ambient.mp4)|[特效](../../vfx/Y2-11/)|
|Y2-12|極光波帷|[單播](../../previews/Y2-12/rare.mp4)|[循環](../../previews/Y2-12/ambient.mp4)|[特效](../../vfx/Y2-12/)|

## 第 99 批　清單、重組與分鏡檢查

[十二月揭曉對照](reveal.jpg) · [離線檢查頁](review.html) · [逐月進度](progress.csv)

在倉庫根目錄執行 `python3 -m http.server 8080 --bind 127.0.0.1`，用支援 OGG 的瀏覽器開啟 http://127.0.0.1:8080/docs/Y2/review.html 。GitHub 檔案頁只顯示 HTML 原碼。檢查頁以第 97 批混音的時間為基準，支援月份、SSR／UR、拖曳、靜音及低動態切換。以 Chromium 測過十二個月份六個時間點的繪製、SSR 播放及低動態選項。此為 13 秒離線分鏡，使用簡化核心定位及卡包示意，未提供正式背景循環影片或電影分鏡影片。未測正式遊戲內讀卡、裝置記憶體和畫面時間。

各月 manifest.json 按倉庫根目錄記錄檔案位置、大小、SHA-256、Git blob、影像尺寸或音訊參數。共 817 筆，含 PNG、WebP、WAV、OGG、組裝與播放資料，格式版本分別計數。原畫、試聽、程式與預覽另由全年校驗清單涵蓋。清單採本庫自訂交接格式。月度清單檔可在加入素材至 Git 暫存區後用 `python3 docs/Y2/inventory.py --write` 重建，需 Pillow。用 `python3 docs/Y2/inventory.py HEAD` 核對指定 Git 樹。用 `node docs/Y2/rebuild.cjs` 加 sharp 重組場景、卡包，全年 12 組 RGBA 比對無差異。全庫離線驗證另見 audit.py。

|月度清單|整合時優先檢查|
|---|---|
|[Y2-01 蛋蛋孵化所](../../cards/Y2-01/manifest.json)|蛋殼受力方向與裂光同步|
|[Y2-02 怪奇混搭獸](../../cards/Y2-02/manifest.json)|漏斗進料遮擋和轉子方向|
|[Y2-03 變異花園](../../cards/Y2-03/manifest.json)|藤根與台座接點、花瓣遮卡|
|[Y2-04 雷雨天氣精靈](../../cards/Y2-04/manifest.json)|閃電接收點與低閃光模式|
|[Y2-05 寶石巨獸](../../cards/Y2-05/manifest.json)|晶簇生長和碎片高亮|
|[Y2-06 功夫動物](../../cards/Y2-06/manifest.json)|撞槌落點與鐘擺相位|
|[Y2-07 極限運動](../../cards/Y2-07/manifest.json)|翻板方向、四輪落地|
|[Y2-08 霓虹夜市](../../cards/Y2-08/manifest.json)|霓虹分段與蒸氣亮度|
|[Y2-09 古代遺跡守衛](../../cards/Y2-09/manifest.json)|石門轉軸與符文拼合|
|[Y2-10 南瓜怪物派對](../../cards/Y2-10/manifest.json)|笑口噴糖與正背面切換，沒有連續三維轉台|
|[Y2-11 玩具箱大冒險](../../cards/Y2-11/manifest.json)|發條方榫與七輪貼軌|
|[Y2-12 極光雪原](../../cards/Y2-12/manifest.json)|天空光層不可疊加兩次，校準仰角|

## 補件歷史

[第 97 批音訊](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/commit/47e45fd92586e18a4766726c7bb452855dbcbe58) · [第 98 批特效](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/commit/0e5647fdeba004c2b00634ba14a349b38ead20d5) · [第 99 批逐月清單與分鏡版本歷史](https://github.com/znxuyz/ClassroomSystem-GPT-Assets/commits/year2-assets/docs/Y2/review.html)

進度表的月份 SHA 對應原月度交付，全年補件以此歷史為準。
