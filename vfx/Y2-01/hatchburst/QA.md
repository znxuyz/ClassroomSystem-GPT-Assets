# Hatchburst
第 1–11 格在完整蛋上疊裂縫，完整蛋寬約 102px（有效區），以受力點對齊 atlas 格心。12–13 格淡出原蛋，改由序列內的五片接手，勿另疊碎片。20 格主峰，25 格後由最上層揭卡，卡片置於特效之前。普通透明混合優先。亮底禁用強加色，0.26 會過曝。省電可僅用核心分件與裂光。正常動畫不循環。

source 內 node burst.cjs、node preview.cjs。需 @napi-rs/canvas、sharp、FFmpeg 和同庫核心 PNG。frames.csv 為從 1 起算的 alpha 總和、外圈 alpha 最大值和 RGBA 雜湊。預覽上排 normal、下排 lighter（深 26%、淺 4.5%）。遊戲實際遮擋與混色待測。
