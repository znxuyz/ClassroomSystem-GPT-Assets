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
