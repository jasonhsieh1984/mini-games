/**
 * 街機大廳遊戲註冊設定檔 (Extensible Game Registry)
 * ---------------------------------------------------------
 * 未來要新增其他網頁遊戲或小工具時：
 * 1. 將新遊戲的 HTML 檔放入 `games/` 資料夾（例如 `games/snowcraft.html`）
 * 2. 在下方 `ARCADE_GAMES` 陣列中新增一筆物件即可自動出現在首頁大廳！
 */
window.ARCADE_GAMES = [
  {
    id: "curveball-3d",
    title: "3D 旋球反彈球",
    subtitle: "CURVEBALL 3D ARCADE",
    description: "黑底霓虹 3D 隧道對戰！滑動拍面拉出馬格努斯香蕉球，精準迎擊中央甜區觸發 SMASH 扣殺，挑戰 8 大關卡與 20 級加速。",
    path: "games/curveball.html",
    accentColor: "#39ff14",
    badge: "3D 街機運動",
    tags: ["甜區扣殺", "雙端碎玻璃", "8 關卡", "觸控/滑鼠"],
    iconSvg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
      <rect x="6" y="10" width="52" height="44" rx="4" stroke="#39ff14" stroke-width="2.5"/>
      <rect x="18" y="19" width="28" height="26" stroke="#39ff14" stroke-width="1.5" opacity="0.55"/>
      <line x1="6" y1="10" x2="18" y2="19" stroke="#39ff14" stroke-width="1.5" opacity="0.55"/>
      <line x1="58" y1="10" x2="46" y2="19" stroke="#39ff14" stroke-width="1.5" opacity="0.55"/>
      <line x1="6" y1="54" x2="18" y2="45" stroke="#39ff14" stroke-width="1.5" opacity="0.55"/>
      <line x1="58" y1="54" x2="46" y2="45" stroke="#39ff14" stroke-width="1.5" opacity="0.55"/>
      <circle cx="35" cy="31" r="7" fill="#ffaa00"/>
      <path d="M22 38 Q28 36 33 32" stroke="#ff7700" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "pomping-world",
    title: "泡泡兄弟",
    subtitle: "POMPING WORLD",
    description: "經典復古射擊分裂大氣球街機！發射鋼索魚叉將巨型氣球層層分裂消除，攀爬梯子躲避彈跳並收集雙發魚叉與時間凍結道具。",
    path: "games/bubble-pang.html",
    accentColor: "#ff5e3a",
    badge: "經典動作射擊",
    tags: ["4 階分裂", "五大道具", "6 大關卡", "半透明虛擬鍵"],
    iconSvg: `<svg viewBox="0 0 64 64" width="44" height="44" fill="none">
      <circle cx="24" cy="24" r="14" fill="#ff4757" stroke="#ff8a93" stroke-width="2"/>
      <circle cx="19" cy="19" r="3.5" fill="#ffffff" opacity="0.65"/>
      <circle cx="44" cy="31" r="9" fill="#ffa502" stroke="#ffd27d" stroke-width="1.8"/>
      <circle cx="41" cy="28" r="2.2" fill="#ffffff" opacity="0.65"/>
      <line x1="34" y1="56" x2="34" y2="36" stroke="#00f3ff" stroke-width="2.5" stroke-dasharray="3 2"/>
      <polygon points="34,31 30,37 38,37" fill="#00f3ff"/>
    </svg>`
  }
];
