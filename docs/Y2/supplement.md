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
