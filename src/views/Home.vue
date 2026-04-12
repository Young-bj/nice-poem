<template>
  <div class="home" :class="['bg-' + currentBackground]">
    <div class="background-layer">
      <!-- 宝石背景元素 -->
      <template v-if="currentBackground === 'gem'">
        <div class="gem-ruby"></div>
        <div class="gem-ruby"></div>
        <div class="gem-sapphire"></div>
        <div class="gem-sapphire"></div>
        <div class="gem-emerald"></div>
        <div class="gem-emerald"></div>
        <div class="gem-amethyst"></div>
        <div class="gem-amethyst"></div>
        <div class="gem-diamond"></div>
        <div class="gem-diamond"></div>
      </template>
      
      <!-- 昆虫背景SVG -->
      <svg v-if="currentBackground === 'insect'" class="insects-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <!-- 蝴蝶渐变 -->
          <linearGradient id="butterfly1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ff6b35;stop-opacity:0.9" />
            <stop offset="50%" style="stop-color:#f7931e;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#ffcc00;stop-opacity:0.7" />
          </linearGradient>
          <linearGradient id="butterfly2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#00b4db;stop-opacity:0.9" />
            <stop offset="50%" style="stop-color:#0083b0;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#00d2ff;stop-opacity:0.7" />
          </linearGradient>
          <!-- 甲虫渐变 -->
          <radialGradient id="beetle1" cx="30%" cy="30%">
            <stop offset="0%" style="stop-color:#4a90e2;stop-opacity:0.95" />
            <stop offset="50%" style="stop-color:#2c5aa0;stop-opacity:0.9" />
            <stop offset="100%" style="stop-color:#1a365d;stop-opacity:0.95" />
          </radialGradient>
          <radialGradient id="beetle2" cx="40%" cy="20%">
            <stop offset="0%" style="stop-color:#e74c3c;stop-opacity:0.95" />
            <stop offset="60%" style="stop-color:#c0392b;stop-opacity:0.9" />
            <stop offset="100%" style="stop-color:#922b21;stop-opacity:0.95" />
          </radialGradient>
          <!-- 蜜蜂渐变 -->
          <linearGradient id="bee1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#ffd700;stop-opacity:0.9" />
            <stop offset="25%" style="stop-color:#ffa500;stop-opacity:0.9" />
            <stop offset="50%" style="stop-color:#000000;stop-opacity:0.95" />
            <stop offset="75%" style="stop-color:#ffd700;stop-opacity:0.9" />
            <stop offset="100%" style="stop-color:#ffa500;stop-opacity:0.9" />
          </linearGradient>
          <!-- 蜻蜓渐变 -->
          <linearGradient id="dragonfly1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#a8e6cf;stop-opacity:0.7" />
            <stop offset="50%" style="stop-color:#88d8a3;stop-opacity:0.6" />
            <stop offset="100%" style="stop-color:#a8e6cf;stop-opacity:0.7" />
          </linearGradient>
          <!-- 瓢虫渐变 -->
          <radialGradient id="ladybug1" cx="35%" cy="25%">
            <stop offset="0%" style="stop-color:#ff4757;stop-opacity:0.95" />
            <stop offset="70%" style="stop-color:#c0392b;stop-opacity:0.9" />
            <stop offset="100%" style="stop-color:#8b0000;stop-opacity:0.95" />
          </radialGradient>
          <!-- 飞蛾渐变 -->
          <linearGradient id="moth1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#d4a5a5;stop-opacity:0.8" />
            <stop offset="50%" style="stop-color:#c9b1b1;stop-opacity:0.7" />
            <stop offset="100%" style="stop-color:#b8a0a0;stop-opacity:0.6" />
          </linearGradient>
        </defs>
        
        <!-- 帝王蝶 1 -->
        <g class="insect butterfly" transform="translate(200, 150) rotate(15)">
          <!-- 左翅膀 -->
          <path d="M0,0 Q-40,-60 -30,-100 Q-20,-130 0,-140 Q20,-130 30,-100 Q40,-60 0,0" fill="url(#butterfly1)"/>
          <path d="M0,0 Q-35,-40 -25,-70 Q-15,-90 0,-95" fill="none" stroke="#000" stroke-width="2" opacity="0.3"/>
          <circle cx="-20" cy="-90" r="3" fill="#000" opacity="0.5"/>
          <circle cx="-15" cy="-75" r="2" fill="#000" opacity="0.4"/>
          <!-- 右翅膀 -->
          <path d="M0,0 Q40,-60 30,-100 Q20,-130 0,-140 Q-20,-130 -30,-100 Q-40,-60 0,0" fill="url(#butterfly1)"/>
          <circle cx="20" cy="-90" r="3" fill="#000" opacity="0.5"/>
          <circle cx="15" cy="-75" r="2" fill="#000" opacity="0.4"/>
          <!-- 身体 -->
          <ellipse cx="0" cy="-50" rx="6" ry="50" fill="#2c3e50"/>
          <!-- 触角 -->
          <path d="M-3,-95 Q-10,-115 -15,-120" fill="none" stroke="#2c3e50" stroke-width="2"/>
          <path d="M3,-95 Q10,-115 15,-120" fill="none" stroke="#2c3e50" stroke-width="2"/>
        </g>
        
        <!-- 蓝闪蝶 -->
        <g class="insect butterfly" transform="translate(1600, 200) rotate(-20)">
          <path d="M0,0 Q-50,-70 -40,-120 Q-25,-160 0,-170 Q25,-160 40,-120 Q50,-70 0,0" fill="url(#butterfly2)"/>
          <path d="M0,0 Q-50,-70 -40,-120 Q-25,-160 0,-170 Q25,-160 40,-120 Q50,-70 0,0" fill="url(#butterfly2)" transform="scale(-1,1)"/>
          <ellipse cx="0" cy="-60" rx="8" ry="60" fill="#1a1a2e"/>
          <path d="M-4,-115 Q-12,-140 -18,-145" fill="none" stroke="#1a1a2e" stroke-width="2"/>
          <path d="M4,-115 Q12,-140 18,-145" fill="none" stroke="#1a1a2e" stroke-width="2"/>
        </g>
        
        <!-- 蓝色甲虫 -->
        <g class="insect beetle" transform="translate(400, 400)">
          <!-- 鞘翅 -->
          <ellipse cx="0" cy="0" rx="45" ry="60" fill="url(#beetle1)"/>
          <!-- 分割线 -->
          <line x1="0" y1="-55" x2="0" y2="55" stroke="#1a365d" stroke-width="2"/>
          <!-- 头部 -->
          <ellipse cx="0" cy="-50" rx="20" ry="15" fill="#2c5aa0"/>
          <!-- 腿部 -->
          <path d="M-40,-20 L-60,-10 L-65,10" fill="none" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
          <path d="M40,-20 L60,-10 L65,10" fill="none" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
          <path d="M-42,20 L-62,35 L-58,55" fill="none" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
          <path d="M42,20 L62,35 L58,55" fill="none" stroke="#1a365d" stroke-width="4" stroke-linecap="round"/>
          <!-- 触角 -->
          <path d="M-10,-60 Q-20,-80 -25,-85" fill="none" stroke="#1a365d" stroke-width="2"/>
          <path d="M10,-60 Q20,-80 25,-85" fill="none" stroke="#1a365d" stroke-width="2"/>
        </g>
        
        <!-- 红色甲虫 -->
        <g class="insect beetle" transform="translate(1400, 500) rotate(30)">
          <ellipse cx="0" cy="0" rx="40" ry="55" fill="url(#beetle2)"/>
          <line x1="0" y1="-50" x2="0" y2="50" stroke="#922b21" stroke-width="2"/>
          <ellipse cx="0" cy="-45" rx="18" ry="14" fill="#c0392b"/>
          <path d="M-8,-55 Q-15,-70 -18,-75" fill="none" stroke="#922b21" stroke-width="2"/>
          <path d="M8,-55 Q15,-70 18,-75" fill="none" stroke="#922b21" stroke-width="2"/>
        </g>
        
        <!-- 蜜蜂 -->
        <g class="insect bee" transform="translate(900, 300)">
          <!-- 翅膀 -->
          <ellipse cx="-25" cy="-20" rx="30" ry="45" fill="rgba(255,255,255,0.4)" transform="rotate(-30)"/>
          <ellipse cx="25" cy="-20" rx="30" ry="45" fill="rgba(255,255,255,0.4)" transform="rotate(30)"/>
          <!-- 身体 -->
          <ellipse cx="0" cy="0" rx="22" ry="35" fill="url(#bee1)"/>
          <!-- 条纹细节 -->
          <line x1="-20" y1="-15" x2="20" y2="-15" stroke="#000" stroke-width="3" opacity="0.8"/>
          <line x1="-21" y1="0" x2="21" y2="0" stroke="#000" stroke-width="3" opacity="0.8"/>
          <line x1="-18" y1="15" x2="18" y2="15" stroke="#000" stroke-width="3" opacity="0.8"/>
          <!-- 头部 -->
          <circle cx="0" cy="-32" r="14" fill="#333"/>
          <!-- 眼睛 -->
          <ellipse cx="-6" cy="-35" rx="4" ry="5" fill="#000"/>
          <ellipse cx="6" cy="-35" rx="4" ry="5" fill="#000"/>
          <!-- 触角 -->
          <path d="M-5,-42 Q-10,-55 -12,-60" fill="none" stroke="#333" stroke-width="2"/>
          <path d="M5,-42 Q10,-55 12,-60" fill="none" stroke="#333" stroke-width="2"/>
          <!-- 腿部 -->
          <path d="M-20,-10 L-35,-5 L-38,10" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M20,-10 L35,-5 L38,10" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M-20,15 L-35,25 L-32,40" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M20,15 L35,25 L32,40" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
        </g>
        
        <!-- 蜻蜓 -->
        <g class="insect dragonfly" transform="translate(1200, 700)">
          <!-- 翅膀 -->
          <ellipse cx="-40" cy="-30" rx="60" ry="15" fill="url(#dragonfly1)" transform="rotate(-20)"/>
          <ellipse cx="40" cy="-30" rx="60" ry="15" fill="url(#dragonfly1)" transform="rotate(20)"/>
          <ellipse cx="-35" cy="30" rx="50" ry="12" fill="url(#dragonfly1)" transform="rotate(-15)"/>
          <ellipse cx="35" cy="30" rx="50" ry="12" fill="url(#dragonfly1)" transform="rotate(15)"/>
          <!-- 翅膀纹理 -->
          <line x1="-80" y1="-30" x2="0" y2="-30" stroke="#4a7c59" stroke-width="1" opacity="0.5"/>
          <line x1="80" y1="-30" x2="0" y2="-30" stroke="#4a7c59" stroke-width="1" opacity="0.5"/>
          <!-- 身体 -->
          <ellipse cx="0" cy="0" rx="8" ry="70" fill="#2d5a3d"/>
          <!-- 腹部环节 -->
          <line x1="-7" y1="-20" x2="7" y2="-20" stroke="#1a3d2e" stroke-width="1"/>
          <line x1="-7" y1="0" x2="7" y2="0" stroke="#1a3d2e" stroke-width="1"/>
          <line x1="-6" y1="20" x2="6" y2="20" stroke="#1a3d2e" stroke-width="1"/>
          <line x1="-5" y1="40" x2="5" y2="40" stroke="#1a3d2e" stroke-width="1"/>
          <!-- 头部 -->
          <ellipse cx="0" cy="-65" rx="12" ry="10" fill="#2d5a3d"/>
          <!-- 大眼睛 -->
          <ellipse cx="-8" cy="-68" rx="6" ry="8" fill="#4a7c59"/>
          <ellipse cx="8" cy="-68" rx="6" ry="8" fill="#4a7c59"/>
        </g>
        
        <!-- 七星瓢虫 -->
        <g class="insect ladybug" transform="translate(600, 800) rotate(-10)">
          <!-- 鞘翅 -->
          <ellipse cx="0" cy="0" rx="35" ry="45" fill="url(#ladybug1)"/>
          <!-- 分割线 -->
          <line x1="0" y1="-40" x2="0" y2="40" stroke="#333" stroke-width="2"/>
          <!-- 七星斑点 -->
          <circle cx="-12" cy="-25" r="4" fill="#000" opacity="0.8"/>
          <circle cx="12" cy="-25" r="4" fill="#000" opacity="0.8"/>
          <circle cx="-15" cy="0" r="4" fill="#000" opacity="0.8"/>
          <circle cx="15" cy="0" r="4" fill="#000" opacity="0.8"/>
          <circle cx="-12" cy="25" r="4" fill="#000" opacity="0.8"/>
          <circle cx="12" cy="25" r="4" fill="#000" opacity="0.8"/>
          <circle cx="0" cy="-10" r="3" fill="#000" opacity="0.8"/>
          <!-- 头部 -->
          <ellipse cx="0" cy="-38" rx="18" ry="12" fill="#333"/>
          <!-- 腿部 -->
          <path d="M-30,-15 L-45,-10 L-48,5" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M30,-15 L45,-10 L48,5" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M-32,15 L-47,25 L-44,40" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
          <path d="M32,15 L47,25 L44,40" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
        </g>
        
        <!-- 飞蛾 -->
        <g class="insect moth" transform="translate(300, 600) rotate(45)">
          <!-- 翅膀 -->
          <path d="M0,0 Q-60,-80 -40,-140 Q-20,-180 0,-190 Q20,-180 40,-140 Q60,-80 0,0" fill="url(#moth1)"/>
          <path d="M0,0 Q60,-80 40,-140 Q20,-180 0,-190 Q-20,-180 -40,-140 Q-60,-80 0,0" fill="url(#moth1)"/>
          <!-- 翅膀纹理 -->
          <path d="M0,-20 Q-30,-60 -20,-100" fill="none" stroke="#8b7355" stroke-width="1" opacity="0.4"/>
          <path d="M0,-20 Q30,-60 20,-100" fill="none" stroke="#8b7355" stroke-width="1" opacity="0.4"/>
          <circle cx="0" cy="-100" r="8" fill="#5d4e37" opacity="0.3"/>
          <!-- 身体 -->
          <ellipse cx="0" cy="-70" rx="10" ry="70" fill="#6b5b4f"/>
          <!-- 头部 -->
          <ellipse cx="0" cy="-130" rx="12" ry="10" fill="#5d4e37"/>
          <!-- 羽毛状触角 -->
          <path d="M-6,-135 Q-20,-160 -30,-165" fill="none" stroke="#5d4e37" stroke-width="2"/>
          <path d="M-10,-155 L-25,-160" fill="none" stroke="#5d4e37" stroke-width="1"/>
          <path d="M-12,-150 L-28,-152" fill="none" stroke="#5d4e37" stroke-width="1"/>
          <path d="M6,-135 Q20,-160 30,-165" fill="none" stroke="#5d4e37" stroke-width="2"/>
          <path d="M10,-155 L25,-160" fill="none" stroke="#5d4e37" stroke-width="1"/>
          <path d="M12,-150 L28,-152" fill="none" stroke="#5d4e37" stroke-width="1"/>
        </g>
        
        <!-- 更多蝴蝶 -->
        <g class="insect butterfly" transform="translate(1700, 600) rotate(10)">
          <path d="M0,0 Q-35,-50 -25,-85 Q-15,-110 0,-120 Q15,-110 25,-85 Q35,-50 0,0" fill="#9b59b6" opacity="0.8"/>
          <path d="M0,0 Q35,-50 25,-85 Q15,-110 0,-120 Q-15,-110 -25,-85 Q-35,-50 0,0" fill="#9b59b6" opacity="0.8"/>
          <ellipse cx="0" cy="-50" rx="5" ry="45" fill="#2c3e50"/>
        </g>
        
        <!-- 小蜜蜂 -->
        <g class="insect bee" transform="translate(1100, 150) scale(0.7)">
          <ellipse cx="-20" cy="-15" rx="25" ry="35" fill="rgba(255,255,255,0.3)" transform="rotate(-25)"/>
          <ellipse cx="20" cy="-15" rx="25" ry="35" fill="rgba(255,255,255,0.3)" transform="rotate(25)"/>
          <ellipse cx="0" cy="0" rx="18" ry="30" fill="url(#bee1)"/>
          <line x1="-16" y1="-12" x2="16" y2="-12" stroke="#000" stroke-width="2.5" opacity="0.8"/>
          <line x1="-17" y1="0" x2="17" y2="0" stroke="#000" stroke-width="2.5" opacity="0.8"/>
          <line x1="-15" y1="12" x2="15" y2="12" stroke="#000" stroke-width="2.5" opacity="0.8"/>
          <circle cx="0" cy="-28" r="12" fill="#333"/>
        </g>
        
        <!-- 萤火虫 -->
        <g class="insect firefly" transform="translate(800, 900)">
          <!-- 发光腹部 -->
          <ellipse cx="0" cy="15" rx="10" ry="20" fill="#ffff00" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite"/>
          </ellipse>
          <!-- 身体 -->
          <ellipse cx="0" cy="-10" rx="6" ry="25" fill="#2d5016"/>
          <!-- 翅膀 -->
          <ellipse cx="-15" cy="-15" rx="20" ry="30" fill="rgba(200,255,200,0.3)" transform="rotate(-35)"/>
          <ellipse cx="15" cy="-15" rx="20" ry="30" fill="rgba(200,255,200,0.3)" transform="rotate(35)"/>
          <!-- 头部 -->
          <ellipse cx="0" cy="-30" rx="8" ry="6" fill="#2d5016"/>
          <!-- 发光效果 -->
          <circle cx="0" cy="15" r="30" fill="radial-gradient(circle, rgba(255,255,0,0.3) 0%, transparent 70%)">
            <animate attributeName="r" values="30;25;30" dur="2s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
      
      <!-- 水墨画背景SVG -->
      <svg v-if="currentBackground === 'ink'" class="ink-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <!-- 水墨渐变 -->
          <linearGradient id="inkGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#000000;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />
          </linearGradient>
          <linearGradient id="inkGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" style="stop-color:#333333;stop-opacity:0.6" />
            <stop offset="100%" style="stop-color:#333333;stop-opacity:0" />
          </linearGradient>
          <radialGradient id="inkBlur" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:#000000;stop-opacity:0.3" />
            <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />
          </radialGradient>
          <!-- 梅花渐变 -->
          <radialGradient id="plumBlossom" cx="30%" cy="30%">
            <stop offset="0%" style="stop-color:#ff6b6b;stop-opacity:0.9" />
            <stop offset="70%" style="stop-color:#c0392b;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#8b0000;stop-opacity:0.7" />
          </radialGradient>
          <!-- 竹子渐变 -->
          <linearGradient id="bambooGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#2d5016;stop-opacity:0.7" />
            <stop offset="50%" style="stop-color:#3d6b1e;stop-opacity:0.8" />
            <stop offset="100%" style="stop-color:#2d5016;stop-opacity:0.7" />
          </linearGradient>
          <!-- 云雾滤镜 -->
          <filter id="inkBlurFilter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          </filter>
          <filter id="inkBlurHeavy" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          </filter>
        </defs>
        
        <!-- 宣纸底色背景 -->
        <rect width="100%" height="100%" fill="#f8f6f0"/>
        
        <!-- 宣纸纹理 -->
        <filter id="paperTexture">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise"/>
          <feDiffuseLighting in="noise" lighting-color="#f8f6f0" surfaceScale="2">
            <feDistantLight azimuth="45" elevation="60"/>
          </feDiffuseLighting>
        </filter>
        <rect width="100%" height="100%" fill="#f5f3eb" opacity="0.3"/>
        
        <!-- 远山 - 最远层 -->
        <g class="mountain-far" filter="url(#inkBlurHeavy)">
          <path d="M0,1080 Q200,850 400,900 T800,820 T1200,880 T1600,840 T1920,900 L1920,1080 Z" fill="rgba(180,180,180,0.15)"/>
          <path d="M0,1080 Q300,880 500,920 T900,850 T1300,900 T1700,860 T1920,920 L1920,1080 Z" fill="rgba(160,160,160,0.12)"/>
        </g>
        
        <!-- 中景山峦 -->
        <g class="mountain-mid" filter="url(#inkBlurFilter)">
          <path d="M0,1080 Q150,900 350,950 T700,880 T1100,920 T1500,870 T1920,930 L1920,1080 Z" fill="rgba(100,100,100,0.2)"/>
          <path d="M0,1080 Q250,920 450,960 T850,900 T1250,940 T1650,890 T1920,950 L1920,1080 Z" fill="rgba(80,80,80,0.18)"/>
        </g>
        
        <!-- 近景山石 -->
        <g class="mountain-near">
          <path d="M0,1080 Q100,950 200,1000 L300,980 Q350,1020 400,1000 L500,1020 Q550,990 600,1010 L700,990 Q750,1030 800,1000 L900,1020 Q950,980 1000,1000 L1100,990 Q1150,1020 1200,1000 L1300,1010 Q1350,980 1400,1000 L1500,990 Q1550,1020 1600,1000 L1700,1010 Q1750,980 1800,1000 L1920,990 L1920,1080 Z" fill="rgba(60,60,60,0.25)" filter="url(#inkBlurFilter)"/>
        </g>
        
        <!-- 水墨晕染效果 -->
        <g class="ink-wash" filter="url(#inkBlurHeavy)">
          <ellipse cx="200" cy="300" rx="150" ry="80" fill="rgba(50,50,50,0.08)"/>
          <ellipse cx="1700" cy="250" rx="180" ry="90" fill="rgba(60,60,60,0.06)"/>
          <ellipse cx="960" cy="400" rx="200" ry="100" fill="rgba(40,40,40,0.05)"/>
          <ellipse cx="500" cy="600" rx="120" ry="60" fill="rgba(50,50,50,0.07)"/>
          <ellipse cx="1400" cy="550" rx="140" ry="70" fill="rgba(45,45,45,0.06)"/>
        </g>
        
        <!-- 云雾 -->
        <g class="clouds" filter="url(#inkBlurHeavy)">
          <ellipse cx="400" cy="200" rx="300" ry="60" fill="rgba(200,200,200,0.2)"/>
          <ellipse cx="1500" cy="180" rx="250" ry="50" fill="rgba(190,190,190,0.15)"/>
          <ellipse cx="960" cy="350" rx="350" ry="70" fill="rgba(180,180,180,0.12)"/>
        </g>
        
        <!-- 竹子 - 左侧 -->
        <g class="bamboo-left" transform="translate(50, 0)">
          <!-- 竹竿 -->
          <line x1="30" y1="1080" x2="30" y2="200" stroke="#2d5016" stroke-width="8" opacity="0.6"/>
          <line x1="80" y1="1080" x2="80" y2="300" stroke="#3d6b1e" stroke-width="6" opacity="0.5"/>
          <line x1="130" y1="1080" x2="130" y2="350" stroke="#2d5016" stroke-width="5" opacity="0.4"/>
          <!-- 竹节 -->
          <line x1="25" y1="400" x2="35" y2="400" stroke="#1a3d2e" stroke-width="3" opacity="0.7"/>
          <line x1="25" y1="600" x2="35" y2="600" stroke="#1a3d2e" stroke-width="3" opacity="0.7"/>
          <line x1="25" y1="800" x2="35" y2="800" stroke="#1a3d2e" stroke-width="3" opacity="0.7"/>
          <line x1="75" y1="500" x2="85" y2="500" stroke="#1a3d2e" stroke-width="2" opacity="0.6"/>
          <line x1="75" y1="700" x2="85" y2="700" stroke="#1a3d2e" stroke-width="2" opacity="0.6"/>
          <!-- 竹叶 -->
          <g class="bamboo-leaves">
            <path d="M30,250 Q10,230 -20,240 Q10,250 30,250" fill="#3d6b1e" opacity="0.7"/>
            <path d="M30,250 Q50,230 80,235 Q50,250 30,250" fill="#3d6b1e" opacity="0.6"/>
            <path d="M30,350 Q5,330 -30,345 Q5,355 30,350" fill="#2d5016" opacity="0.6"/>
            <path d="M30,350 Q55,325 90,340 Q55,355 30,350" fill="#2d5016" opacity="0.5"/>
            <path d="M80,350 Q60,330 30,340 Q60,355 80,350" fill="#3d6b1e" opacity="0.6"/>
            <path d="M80,350 Q100,330 130,335 Q100,350 80,350" fill="#3d6b1e" opacity="0.5"/>
            <path d="M130,400 Q110,380 80,390 Q110,405 130,400" fill="#2d5016" opacity="0.5"/>
            <path d="M130,400 Q150,375 180,385 Q150,400 130,400" fill="#2d5016" opacity="0.4"/>
          </g>
        </g>
        
        <!-- 竹子 - 右侧 -->
        <g class="bamboo-right" transform="translate(1750, 0)">
          <line x1="30" y1="1080" x2="30" y2="250" stroke="#2d5016" stroke-width="7" opacity="0.5"/>
          <line x1="80" y1="1080" x2="80" y2="320" stroke="#3d6b1e" stroke-width="5" opacity="0.4"/>
          <line x1="25" y1="450" x2="35" y2="450" stroke="#1a3d2e" stroke-width="2" opacity="0.6"/>
          <line x1="25" y1="650" x2="35" y2="650" stroke="#1a3d2e" stroke-width="2" opacity="0.6"/>
          <g class="bamboo-leaves">
            <path d="M30,300 Q10,280 -20,290 Q10,305 30,300" fill="#3d6b1e" opacity="0.6"/>
            <path d="M30,300 Q50,280 80,285 Q50,300 30,300" fill="#3d6b1e" opacity="0.5"/>
            <path d="M80,380 Q60,360 30,370 Q60,385 80,380" fill="#2d5016" opacity="0.5"/>
            <path d="M80,380 Q100,360 130,365 Q100,380 80,380" fill="#2d5016" opacity="0.4"/>
          </g>
        </g>
        
        <!-- 梅花枝 - 右上角 -->
        <g class="plum-branch" transform="translate(1600, 100)">
          <!-- 梅枝 -->
          <path d="M0,0 Q50,30 100,20 Q150,40 200,30" fill="none" stroke="#4a3728" stroke-width="4" stroke-linecap="round"/>
          <path d="M100,20 Q130,60 160,80 Q180,100 200,120" fill="none" stroke="#4a3728" stroke-width="3" stroke-linecap="round"/>
          <path d="M150,40 Q170,70 190,90" fill="none" stroke="#4a3728" stroke-width="2" stroke-linecap="round"/>
          <!-- 梅花 -->
          <g class="plum-flowers">
            <!-- 梅花1 -->
            <g transform="translate(80, 25)">
              <circle cx="0" cy="-8" r="6" fill="url(#plumBlossom)"/>
              <circle cx="7" cy="-3" r="6" fill="url(#plumBlossom)"/>
              <circle cx="5" cy="6" r="6" fill="url(#plumBlossom)"/>
              <circle cx="-5" cy="6" r="6" fill="url(#plumBlossom)"/>
              <circle cx="-7" cy="-3" r="6" fill="url(#plumBlossom)"/>
              <circle cx="0" cy="0" r="3" fill="#ffeb3b" opacity="0.8"/>
            </g>
            <!-- 梅花2 -->
            <g transform="translate(140, 50)">
              <circle cx="0" cy="-7" r="5" fill="url(#plumBlossom)"/>
              <circle cx="6" cy="-2" r="5" fill="url(#plumBlossom)"/>
              <circle cx="4" cy="5" r="5" fill="url(#plumBlossom)"/>
              <circle cx="-4" cy="5" r="5" fill="url(#plumBlossom)"/>
              <circle cx="-6" cy="-2" r="5" fill="url(#plumBlossom)"/>
              <circle cx="0" cy="0" r="2.5" fill="#ffeb3b" opacity="0.8"/>
            </g>
            <!-- 梅花3 -->
            <g transform="translate(180, 100)">
              <circle cx="0" cy="-6" r="4" fill="url(#plumBlossom)"/>
              <circle cx="5" cy="-2" r="4" fill="url(#plumBlossom)"/>
              <circle cx="3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-5" cy="-2" r="4" fill="url(#plumBlossom)"/>
              <circle cx="0" cy="0" r="2" fill="#ffeb3b" opacity="0.8"/>
            </g>
            <!-- 花苞 -->
            <ellipse cx="190" cy="85" rx="3" ry="5" fill="#c0392b" opacity="0.7"/>
            <ellipse cx="165" cy="75" rx="2.5" ry="4" fill="#c0392b" opacity="0.6"/>
          </g>
        </g>
        
        <!-- 梅花枝 - 左下角 -->
        <g class="plum-branch-2" transform="translate(100, 700)">
          <path d="M0,0 Q40,-20 80,-10 Q120,-30 160,-20" fill="none" stroke="#4a3728" stroke-width="3" stroke-linecap="round"/>
          <path d="M80,-10 Q100,-40 130,-50" fill="none" stroke="#4a3728" stroke-width="2" stroke-linecap="round"/>
          <g class="plum-flowers">
            <g transform="translate(60, -15)">
              <circle cx="0" cy="-5" r="4" fill="url(#plumBlossom)"/>
              <circle cx="5" cy="-1" r="4" fill="url(#plumBlossom)"/>
              <circle cx="3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-5" cy="-1" r="4" fill="url(#plumBlossom)"/>
              <circle cx="0" cy="0" r="2" fill="#ffeb3b" opacity="0.8"/>
            </g>
            <g transform="translate(120, -25)">
              <circle cx="0" cy="-5" r="4" fill="url(#plumBlossom)"/>
              <circle cx="5" cy="-1" r="4" fill="url(#plumBlossom)"/>
              <circle cx="3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-3" cy="4" r="4" fill="url(#plumBlossom)"/>
              <circle cx="-5" cy="-1" r="4" fill="url(#plumBlossom)"/>
              <circle cx="0" cy="0" r="2" fill="#ffeb3b" opacity="0.8"/>
            </g>
          </g>
        </g>
        
        <!-- 飞鸟剪影 -->
        <g class="birds" fill="rgba(60,60,60,0.3)">
          <path d="M800,200 Q810,190 820,195 Q830,190 840,200" fill="none" stroke="rgba(60,60,60,0.25)" stroke-width="2"/>
          <path d="M850,220 Q860,210 870,215 Q880,210 890,220" fill="none" stroke="rgba(60,60,60,0.2)" stroke-width="1.5"/>
          <path d="M750,240 Q758,232 766,236 Q774,232 782,240" fill="none" stroke="rgba(60,60,60,0.2)" stroke-width="1.5"/>
        </g>
        
        <!-- 印章 -->
        <g class="seal" transform="translate(1800, 900)">
          <rect x="0" y="0" width="60" height="60" fill="#c0392b" opacity="0.8" rx="3"/>
          <text x="30" y="38" font-size="24" fill="#f8f6f0" text-anchor="middle" font-family="KaiTi, SimSun, serif">诗</text>
        </g>
        
        <!-- 题字区域 -->
        <g class="calligraphy" transform="translate(100, 150)">
          <text x="0" y="0" font-size="36" fill="rgba(50,50,50,0.4)" font-family="KaiTi, SimSun, serif" writing-mode="vertical-rl">诗词</text>
          <text x="50" y="0" font-size="36" fill="rgba(50,50,50,0.35)" font-family="KaiTi, SimSun, serif" writing-mode="vertical-rl">背诵</text>
        </g>
      </svg>
    </div>
    <div class="background-shine" v-if="currentBackground === 'gem'"></div>
    
    <div class="background-switcher">
      <button 
        v-for="bg in backgroundOptions" 
        :key="bg.id"
        :class="['bg-btn', { active: currentBackground === bg.id }]"
        @click="switchBackground(bg.id)"
        :title="bg.name"
      >
        <span class="bg-icon">{{ bg.icon }}</span>
      </button>
    </div>
    
    <div class="user-menu">
      <div class="user-info">
        <img v-if="isImageAvatar(displayAvatar)" :src="displayAvatar" alt="头像" class="user-avatar-img">
        <span v-else class="user-avatar-emoji">{{ displayAvatar }}</span>
        <span class="user-name">{{ currentUser?.username || '用户' }}</span>
      </div>
      <button class="settings-btn" @click="goToSettings" title="设置">
        ⚙️
      </button>
      <button class="logout-btn" @click="handleLogout" title="退出登录">
        🚪
      </button>
    </div>
    
    <div class="reminder-popup" v-if="showReminderPopup">
      <div class="popup-content">
        <div class="popup-icon">📚</div>
        <h2>背诵时间到！</h2>
        <p>该背诵古诗词啦，快来挑战一下吧！</p>
        <div class="popup-buttons">
          <button class="popup-btn primary" @click="goToRecite">
            开始背诵
          </button>
          <button class="popup-btn secondary" @click="closeReminderPopup">
            稍后再说
          </button>
        </div>
      </div>
    </div>
    
    <header class="home-header">
      <h1>小学生诗词背诵工具</h1>
      <p class="subtitle">轻松背诵，快乐学习</p>
    </header>
    
    <div class="stats-card" v-if="weeklyStats.totalRecited > 0 || userScore > 0">
      <h3>学习统计</h3>
      <div class="stats-grid">
        <div class="stat-item">
          <span class="stat-value">{{ weeklyStats.totalRecited }}</span>
          <span class="stat-label">背诵次数</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ weeklyStats.averageScore }}</span>
          <span class="stat-label">平均分数</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ weeklyStats.perfectScores }}</span>
          <span class="stat-label">满分次数</span>
        </div>
        <div class="stat-item score-item">
          <span class="stat-value">{{ userScore }}</span>
          <span class="stat-label">总积分</span>
        </div>
      </div>
    </div>
    
    <div class="review-alert" v-if="lowScorePoems.length > 0">
      <div class="alert-icon">!</div>
      <div class="alert-content">
        <h4>需要复习</h4>
        <p>您有 {{ lowScorePoems.length }} 首诗词需要重新背诵</p>
      </div>
      <router-link to="/records" class="alert-btn">查看</router-link>
    </div>
    
    <div class="reminder-section">
      <div class="reminder-header" @click="showReminderSettings = !showReminderSettings">
        <h3>⏰ 背诵提醒</h3>
        <span class="toggle-icon">{{ showReminderSettings ? '▼' : '▶' }}</span>
      </div>
      
      <div class="reminder-content" v-if="showReminderSettings">
        <div class="reminder-toggle">
          <span>开启提醒</span>
          <label class="switch">
            <input type="checkbox" v-model="reminders.enabled" @change="saveReminderSettings">
            <span class="slider"></span>
          </label>
        </div>
        
        <div class="reminder-days" v-if="reminders.enabled">
          <p>提醒日期：</p>
          <div class="day-buttons">
            <button 
              v-for="day in weekDays" 
              :key="day.value"
              :class="['day-btn', { active: reminders.days.includes(day.value) }]"
              @click="toggleDay(day.value)"
            >
              {{ day.label }}
            </button>
          </div>
        </div>
        
        <div class="reminder-time" v-if="reminders.enabled">
          <p>提醒时间：</p>
          <input type="time" v-model="reminders.time" @change="saveReminderSettings">
        </div>
        
        <div class="reminder-sound" v-if="reminders.enabled">
          <p>提醒声音：</p>
          <div class="sound-options">
            <button 
              v-for="sound in soundOptions" 
              :key="sound.id"
              :class="['sound-btn', { active: reminders.soundType === sound.id }]"
              @click="selectSound(sound.id)"
            >
              {{ sound.name }}
            </button>
          </div>
        </div>
        
        <div class="custom-sound" v-if="reminders.enabled && reminders.soundType === 'custom'">
          <p>选择音频文件（MP3/M4A/WAV）：</p>
          <input 
            type="file" 
            accept="audio/*,.mp3,.m4a,.wav"
            @change="handleCustomSound"
            class="file-input"
          />
          <div class="file-info" v-if="customSoundName">
            <span class="file-name">{{ customSoundName }}</span>
            <button class="delete-sound-btn" @click="deleteCustomSound" v-if="reminders.customSoundUrl">
              🗑️ 删除
            </button>
          </div>
        </div>
        
        <div class="reminder-test" v-if="reminders.enabled">
          <button class="test-btn" @click="testReminder">
            🔊 测试提醒音效
          </button>
          <button class="stop-btn" v-if="isPlaying" @click="stopReminder">
            ⏹ 停止播放
          </button>
        </div>
        
        <div class="reminder-status" v-if="reminders.enabled">
          <p class="status-text">
            {{ reminderStatus }}
          </p>
        </div>
        <div class="reminder-error" v-if="playError">
          {{ playError }}
        </div>
      </div>
    </div>
    
    <div class="grade-section">
          <h2>选择年级</h2>
          <div class="grade-cards">
            <div class="grade-card" @click="selectGrade(1)">
              <div class="grade-icon">
                <span class="grade-number">一</span>
                <span class="grade-animal">🐰</span>
              </div>
              <div class="grade-info">
                <h3>一年级</h3>
                <p>12篇（10首诗词+2篇文言文）</p>
              </div>
              <div class="grade-arrow">→</div>
            </div>
            <div class="grade-card" @click="selectGrade(2)">
              <div class="grade-icon">
                <span class="grade-number">二</span>
                <span class="grade-animal">🐱</span>
              </div>
              <div class="grade-info">
                <h3>二年级</h3>
                <p>12篇（10首诗词+2篇文言文）</p>
              </div>
              <div class="grade-arrow">→</div>
            </div>
            <div class="grade-card" @click="selectGrade(3)">
              <div class="grade-icon">
                <span class="grade-number">三</span>
                <span class="grade-animal">🐶</span>
              </div>
              <div class="grade-info">
                <h3>三年级</h3>
                <p>12篇（10首诗词+2篇文言文）</p>
              </div>
              <div class="grade-arrow">→</div>
            </div>
        <div class="grade-card" @click="selectGrade(4)">
          <div class="grade-icon">
            <span class="grade-number">四</span>
            <span class="grade-animal">🐼</span>
          </div>
          <div class="grade-info">
            <h3>四年级</h3>
            <p>52篇（48首诗词+4篇文言文）</p>
          </div>
          <div class="grade-arrow">→</div>
        </div>
        <div class="grade-card" @click="selectGrade(5)">
          <div class="grade-icon">
            <span class="grade-number">五</span>
            <span class="grade-animal">🐯</span>
          </div>
          <div class="grade-info">
            <h3>五年级</h3>
            <p>12篇（10首诗词+2篇文言文）</p>
          </div>
          <div class="grade-arrow">→</div>
        </div>
        <div class="grade-card" @click="selectGrade(6)">
          <div class="grade-icon">
            <span class="grade-number">六</span>
            <span class="grade-animal">🐲</span>
          </div>
          <div class="grade-info">
            <h3>六年级</h3>
            <p>14篇（12首诗词+2篇文言文）</p>
          </div>
          <div class="grade-arrow">→</div>
        </div>
      </div>
    </div>
    
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item active">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/records" class="nav-item">
        <span class="nav-icon">📊</span>
        <span class="nav-text">记录</span>
      </router-link>
    </nav>
    
    <footer class="copyright-footer">
      <div class="copyright-content">
        <p class="copyright-text">
          <span class="copyright-label">版权所有：</span>
          <span class="copyright-owner">布布</span>
          <span class="copyright-separator">|</span>
          <span class="version-label">软件版本：</span>
          <span class="version-number">v1.0.0</span>
          <span class="version-separator">|</span>
          <span class="release-date">发布日期：2026-03-21</span>
        </p>
      </div>
    </footer>
    
    <!-- AI 聊天组件 -->
    <AIChat />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getWeeklyStats, getLowScorePoems, getScore } from '../utils/storage'
import { getCurrentUser, logout } from '../utils/auth'
import { 
  getReminders, 
  saveReminders, 
  shouldShowReminderNow, 
  markReminderShown,
  playReminderSound,
  stopReminderSound,
  isReminderSoundPlaying,
  SOUND_OPTIONS,
  startReminderScheduler,
  stopReminderScheduler
} from '../utils/reminder'
import AIChat from '../components/AIChat.vue'
import poemsData from '../data/poems-grade4.json'

const router = useRouter()
const weeklyStats = ref({ totalRecited: 0, averageScore: 0, perfectScores: 0 })
const lowScorePoems = ref([])
const showReminderSettings = ref(false)
const reminders = ref(getReminders())
const isPlaying = ref(false)
const soundOptions = SOUND_OPTIONS
const customSoundName = ref('')
const showReminderPopup = ref(false)
const reminderStatus = ref('')
const userScore = ref(0)

const BACKGROUND_KEY = 'poem_background'
const currentBackground = ref(localStorage.getItem(BACKGROUND_KEY) || 'default')

const backgroundOptions = [
  { id: 'default', name: '默认渐变', icon: '🎨' },
  { id: 'gem', name: '宝石风格', icon: '💎' },
  { id: 'insect', name: '昆虫世界', icon: '🦋' },
  { id: 'ink', name: '水墨画风', icon: '🖌️' }
]

function switchBackground(bgId) {
  currentBackground.value = bgId
  localStorage.setItem(BACKGROUND_KEY, bgId)
}

const currentUser = ref(getCurrentUser())

// 默认头像映射
const defaultAvatars = {
  male: '👦',
  female: '👧'
}

// 获取显示的头像
const displayAvatar = computed(() => {
  if (!currentUser.value) return '👤'
  if (currentUser.value.avatar) return currentUser.value.avatar
  if (currentUser.value.gender) return defaultAvatars[currentUser.value.gender] || '👤'
  return '👤'
})

function handleLogout() {
  logout()
  router.push('/login')
}

function goToSettings() {
  router.push('/settings')
}

function isImageAvatar(avatar) {
  return avatar && avatar.startsWith('data:image/')
}

const weekDays = [
  { value: 1, label: '周一' },
  { value: 2, label: '周二' },
  { value: 3, label: '周三' },
  { value: 4, label: '周四' },
  { value: 5, label: '周五' },
  { value: 6, label: '周六' },
  { value: 7, label: '周日' }
]

onMounted(() => {
  weeklyStats.value = getWeeklyStats()
  lowScorePoems.value = getLowScorePoems(poemsData)
  userScore.value = getScore()
  
  const savedReminders = getReminders()
  reminders.value = savedReminders
  
  if (savedReminders.customSoundUrl) {
    customSoundName.value = '已保存的自定义音频'
  }
  
  updateReminderStatus()
  
  startReminderScheduler(() => {
    showReminderPopup.value = true
    playReminderSound()
    isPlaying.value = true
  })
})

onUnmounted(() => {
  stopReminderSound()
  stopReminderScheduler()
})

function updateReminderStatus() {
  const r = reminders.value
  if (!r.enabled) {
    reminderStatus.value = '提醒已关闭'
    return
  }
  
  const now = new Date()
  const today = now.getDay()
  const adjustedToday = today === 0 ? 7 : today
  
  const dayNames = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const selectedDays = r.days.map(d => dayNames[d]).join('、')
  
  const [hours, minutes] = r.time.split(':')
  const timeStr = `${hours}:${minutes}`
  
  if (!r.days.includes(adjustedToday)) {
    reminderStatus.value = `下次提醒: ${selectedDays} ${timeStr}（今天不在提醒日）`
  } else {
    const currentTime = now.getHours() * 60 + now.getMinutes()
    const reminderTime = parseInt(hours) * 60 + parseInt(minutes)
    
    if (currentTime < reminderTime) {
      const diff = reminderTime - currentTime
      const diffHours = Math.floor(diff / 60)
      const diffMins = diff % 60
      reminderStatus.value = `下次提醒: 今天 ${timeStr}（还有 ${diffHours}小时${diffMins}分钟）`
    } else {
      reminderStatus.value = `今天 ${timeStr} 的提醒已触发或已过时`
    }
  }
}

function selectGrade(grade) {
  router.push(`/grade/${grade}`)
}

function saveReminderSettings() {
  saveReminders(reminders.value)
  updateReminderStatus()
}

function toggleDay(dayValue) {
  const index = reminders.value.days.indexOf(dayValue)
  if (index > -1) {
    reminders.value.days.splice(index, 1)
  } else {
    reminders.value.days.push(dayValue)
  }
  saveReminders(reminders.value)
  updateReminderStatus()
}

const playError = ref('')

async function testReminder() {
  playError.value = ''
  try {
    await playReminderSound()
    isPlaying.value = true
  } catch (err) {
    playError.value = '音频播放失败，请检查：1. 浏览器是否允许自动播放音频 2. 点击页面任意位置后再试'
    console.error('播放失败:', err)
  }
}



function selectSound(soundId) {
  reminders.value.soundType = soundId
  saveReminderSettings()
}

async function handleCustomSound(event) {
  const file = event.target.files[0]
  if (!file) return
  
  customSoundName.value = file.name + ' (加载中...)'
  
  try {
    const dataUrl = await saveCustomSound(file)
    reminders.value.customSoundUrl = dataUrl
    saveReminderSettings()
    customSoundName.value = file.name + ' ✓ 已保存'
  } catch (err) {
    playError.value = '音频文件读取失败'
    customSoundName.value = ''
    console.error('文件读取失败:', err)
  }
}

function deleteCustomSound() {
  reminders.value.customSoundUrl = ''
  customSoundName.value = ''
  saveReminderSettings()
}

function stopReminder() {
  stopReminderSound()
  isPlaying.value = false
}

function goToRecite() {
  stopReminderSound()
  isPlaying.value = false
  showReminderPopup.value = false
  router.push('/grade/4')
}

function closeReminderPopup() {
  stopReminderSound()
  isPlaying.value = false
  showReminderPopup.value = false
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  padding: 20px;
  padding-bottom: 180px;
  position: relative;
  overflow-x: hidden;
}

/* 背景层 */
.background-layer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -2;
  transition: all 0.5s ease;
}

/* 默认渐变背景 */
.home.bg-default .background-layer {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* ========== 宝石风格背景 - 专业级块状宝石效果 ========== */
.home.bg-gem .background-layer {
  background: #0a0a1a;
  overflow: hidden;
}

/* 红宝石 - 方形切割 */
.gem-ruby {
  position: fixed;
  width: 120px;
  height: 120px;
  background: 
    linear-gradient(135deg, #ff0040 0%, #cc0033 25%, #990026 50%, #cc0033 75%, #ff0040 100%);
  clip-path: polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%);
  box-shadow: 
    inset 2px 2px 10px rgba(255, 255, 255, 0.6),
    inset -2px -2px 10px rgba(0, 0, 0, 0.4),
    0 0 30px rgba(255, 0, 64, 0.8),
    0 0 60px rgba(255, 0, 64, 0.4);
  animation: gemFloat 6s ease-in-out infinite;
}

.gem-ruby::before {
  content: '';
  position: absolute;
  top: 10%;
  left: 10%;
  right: 10%;
  bottom: 10%;
  background: 
    linear-gradient(45deg, transparent 40%, rgba(255, 255, 255, 0.4) 50%, transparent 60%);
  clip-path: polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%);
}

/* 蓝宝石 - 祖母绿切割 */
.gem-sapphire {
  position: fixed;
  width: 100px;
  height: 140px;
  background: 
    linear-gradient(180deg, #0066ff 0%, #0044cc 30%, #003399 50%, #0044cc 70%, #0066ff 100%);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  box-shadow: 
    inset 2px 2px 15px rgba(255, 255, 255, 0.5),
    inset -2px -2px 15px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(0, 102, 255, 0.8),
    0 0 80px rgba(0, 102, 255, 0.3);
  animation: gemFloat 7s ease-in-out infinite 0.5s;
}

.gem-sapphire::before {
  content: '';
  position: absolute;
  top: 15%;
  left: 15%;
  right: 15%;
  bottom: 15%;
  background: 
    linear-gradient(90deg, transparent 45%, rgba(255, 255, 255, 0.3) 50%, transparent 55%);
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
}

/* 绿宝石 - 梨形切割 */
.gem-emerald {
  position: fixed;
  width: 90px;
  height: 130px;
  background: 
    linear-gradient(160deg, #00ff88 0%, #00cc6a 25%, #00994f 50%, #00cc6a 75%, #00ff88 100%);
  clip-path: polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%);
  box-shadow: 
    inset 2px 2px 12px rgba(255, 255, 255, 0.5),
    inset -2px -2px 12px rgba(0, 0, 0, 0.4),
    0 0 35px rgba(0, 255, 136, 0.8),
    0 0 70px rgba(0, 255, 136, 0.3);
  animation: gemFloat 5s ease-in-out infinite 1s;
}

.gem-emerald::before {
  content: '';
  position: absolute;
  top: 20%;
  left: 20%;
  right: 20%;
  bottom: 10%;
  background: 
    linear-gradient(120deg, transparent 40%, rgba(255, 255, 255, 0.35) 50%, transparent 60%);
  clip-path: polygon(50% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%);
}

/* 紫水晶 - 圆形明亮切割 */
.gem-amethyst {
  position: fixed;
  width: 110px;
  height: 110px;
  background: 
    conic-gradient(from 0deg, #9933ff 0deg, #7700cc 60deg, #550099 120deg, #7700cc 180deg, #9933ff 240deg, #bb66ff 300deg, #9933ff 360deg);
  border-radius: 50%;
  box-shadow: 
    inset -3px -3px 15px rgba(0, 0, 0, 0.4),
    inset 3px 3px 15px rgba(255, 255, 255, 0.5),
    0 0 40px rgba(153, 51, 255, 0.8),
    0 0 80px rgba(153, 51, 255, 0.3);
  animation: gemFloat 8s ease-in-out infinite 1.5s;
}

.gem-amethyst::before {
  content: '';
  position: absolute;
  top: 15%;
  left: 15%;
  right: 15%;
  bottom: 15%;
  border-radius: 50%;
  background: 
    radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.6) 0%, transparent 50%);
}

/* 黄钻石 - 公主方切割 */
.gem-diamond {
  position: fixed;
  width: 100px;
  height: 100px;
  background: 
    linear-gradient(45deg, #ffffcc 0%, #ffff99 25%, #ffff66 50%, #ffff99 75%, #ffffcc 100%);
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  box-shadow: 
    inset 2px 2px 15px rgba(255, 255, 255, 0.9),
    inset -2px -2px 15px rgba(200, 200, 150, 0.5),
    0 0 50px rgba(255, 255, 200, 0.9),
    0 0 100px rgba(255, 255, 200, 0.4);
  animation: gemFloat 4s ease-in-out infinite 2s;
}

.gem-diamond::before {
  content: '';
  position: absolute;
  top: 10%;
  left: 10%;
  right: 10%;
  bottom: 10%;
  background: 
    linear-gradient(135deg, transparent 45%, rgba(255, 255, 255, 0.8) 50%, transparent 55%);
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
}

/* 宝石位置 */
.gem-ruby:nth-child(1) { top: 5%; left: 5%; animation-delay: 0s; }
.gem-ruby:nth-child(2) { top: 60%; right: 8%; width: 80px; height: 80px; animation-delay: 2s; }
.gem-sapphire:nth-child(3) { top: 15%; right: 15%; animation-delay: 1s; }
.gem-sapphire:nth-child(4) { bottom: 20%; left: 10%; width: 70px; height: 100px; animation-delay: 3s; }
.gem-emerald:nth-child(5) { top: 40%; left: 3%; animation-delay: 0.5s; }
.gem-emerald:nth-child(6) { top: 70%; right: 25%; width: 60px; height: 90px; animation-delay: 2.5s; }
.gem-amethyst:nth-child(7) { top: 8%; left: 40%; animation-delay: 1.5s; }
.gem-amethyst:nth-child(8) { bottom: 10%; right: 5%; width: 80px; height: 80px; animation-delay: 3.5s; }
.gem-diamond:nth-child(9) { top: 35%; right: 5%; animation-delay: 2s; }
.gem-diamond:nth-child(10) { bottom: 35%; left: 25%; width: 70px; height: 70px; animation-delay: 4s; }

@keyframes gemFloat {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-15px) rotate(2deg); }
  50% { transform: translateY(-5px) rotate(-1deg); }
  75% { transform: translateY(-20px) rotate(1deg); }
}

/* 宝石闪光效果 */
.background-shine {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: -1;
  pointer-events: none;
  background: 
    radial-gradient(circle at 10% 10%, rgba(255, 255, 255, 0.9) 0%, transparent 3%),
    radial-gradient(circle at 90% 20%, rgba(255, 255, 255, 0.8) 0%, transparent 2%),
    radial-gradient(circle at 30% 80%, rgba(255, 255, 255, 0.7) 0%, transparent 2.5%),
    radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.8) 0%, transparent 2%),
    radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.6) 0%, transparent 3%),
    radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.7) 0%, transparent 2%),
    radial-gradient(circle at 85% 85%, rgba(255, 255, 255, 0.9) 0%, transparent 2.5%);
  animation: sparkle 2s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

/* ========== 昆虫风格背景 - 真实昆虫SVG图案 ========== */
.home.bg-insect .background-layer {
  background: linear-gradient(180deg, #1a3d1a 0%, #0d260d 50%, #051405 100%);
}

.insects-svg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.insects-svg .insect {
  animation: insectFloat 8s ease-in-out infinite;
}

.insects-svg .butterfly {
  animation: butterflyFlap 6s ease-in-out infinite;
}

.insects-svg .bee {
  animation: beeBuzz 4s ease-in-out infinite;
}

.insects-svg .dragonfly {
  animation: dragonflyHover 5s ease-in-out infinite;
}

.insects-svg .beetle {
  animation: beetleCrawl 10s ease-in-out infinite;
}

.insects-svg .ladybug {
  animation: ladybugWalk 7s ease-in-out infinite;
}

.insects-svg .moth {
  animation: mothFlutter 9s ease-in-out infinite;
}

.insects-svg .firefly {
  animation: fireflyGlow 3s ease-in-out infinite;
}

@keyframes insectFloat {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(10px, -15px) rotate(2deg); }
  50% { transform: translate(-5px, -10px) rotate(-1deg); }
  75% { transform: translate(15px, -20px) rotate(1deg); }
}

@keyframes butterflyFlap {
  0%, 100% { transform: translate(200px, 150px) rotate(15deg) scale(1); }
  50% { transform: translate(210px, 130px) rotate(18deg) scale(1.02); }
}

@keyframes beeBuzz {
  0%, 100% { transform: translate(900px, 300px) rotate(0deg); }
  25% { transform: translate(920px, 280px) rotate(3deg); }
  50% { transform: translate(880px, 290px) rotate(-2deg); }
  75% { transform: translate(910px, 310px) rotate(2deg); }
}

@keyframes dragonflyHover {
  0%, 100% { transform: translate(1200px, 700px) rotate(0deg); }
  50% { transform: translate(1205px, 690px) rotate(1deg); }
}

@keyframes beetleCrawl {
  0%, 100% { transform: translate(400px, 400px) rotate(0deg); }
  50% { transform: translate(405px, 395px) rotate(2deg); }
}

@keyframes ladybugWalk {
  0%, 100% { transform: translate(600px, 800px) rotate(-10deg); }
  50% { transform: translate(610px, 795px) rotate(-8deg); }
}

@keyframes mothFlutter {
  0%, 100% { transform: translate(300px, 600px) rotate(45deg) scale(1); }
  50% { transform: translate(295px, 590px) rotate(47deg) scale(1.01); }
}

@keyframes fireflyGlow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* ========== 水墨画风格背景 - 传统中国水墨意境 ========== */
.home.bg-ink .background-layer {
  background: #f8f6f0;
  position: relative;
}

.ink-svg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.ink-svg .mountain-far {
  animation: mountainFloat 20s ease-in-out infinite;
}

.ink-svg .mountain-mid {
  animation: mountainFloat 15s ease-in-out infinite 2s;
}

.ink-svg .clouds {
  animation: cloudDrift 30s ease-in-out infinite;
}

.ink-svg .bamboo-left,
.ink-svg .bamboo-right {
  animation: bambooSway 8s ease-in-out infinite;
}

.ink-svg .plum-branch,
.ink-svg .plum-branch-2 {
  animation: plumSway 6s ease-in-out infinite;
}

.ink-svg .birds {
  animation: birdFly 10s ease-in-out infinite;
}

.ink-svg .seal {
  animation: sealPulse 4s ease-in-out infinite;
}

@keyframes mountainFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes cloudDrift {
  0%, 100% { transform: translateX(0); opacity: 0.2; }
  50% { transform: translateX(30px); opacity: 0.15; }
}

@keyframes bambooSway {
  0%, 100% { transform: translateX(50px) rotate(0deg); }
  25% { transform: translateX(50px) rotate(0.5deg); }
  75% { transform: translateX(50px) rotate(-0.5deg); }
}

@keyframes plumSway {
  0%, 100% { transform: translate(1600px, 100px) rotate(0deg); }
  50% { transform: translate(1600px, 100px) rotate(1deg); }
}

@keyframes birdFly {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(20px); }
}

@keyframes sealPulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 0.9; }
}

/* 背景切换器 */
.background-switcher {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 8px;
  z-index: 100;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px;
  border-radius: 30px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
}

.bg-btn {
  width: 40px;
  height: 40px;
  border: 2px solid transparent;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.bg-btn:hover {
  transform: scale(1.1);
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.bg-btn.active {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.1);
  transform: scale(1.05);
}

.user-menu {
  position: fixed;
  top: 20px;
  left: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.9);
  padding: 8px 15px;
  border-radius: 30px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  z-index: 100;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  font-size: 20px;
}

.user-avatar-img {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.user-avatar-emoji {
  font-size: 20px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.logout-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  transition: transform 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-btn:hover {
  transform: scale(1.1);
}

.settings-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 5px;
  transition: transform 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.settings-btn:hover {
  transform: scale(1.1);
}

/* 确保内容可读性 - 为不同背景添加内容遮罩 */
.home.bg-gem .stats-card,
.home.bg-gem .reminder-section,
.home.bg-gem .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.home.bg-insect .stats-card,
.home.bg-insect .reminder-section,
.home.bg-insect .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.home.bg-ink .stats-card,
.home.bg-ink .reminder-section,
.home.bg-ink .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.home.bg-ink .home-header h1,
.home.bg-ink .home-header .subtitle,
.home.bg-ink .grade-section h2 {
  color: #333;
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
}

.reminder-popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.popup-content {
  background: white;
  border-radius: 20px;
  padding: 30px;
  text-align: center;
  max-width: 320px;
  width: 90%;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.popup-icon {
  font-size: 60px;
  margin-bottom: 15px;
}

.popup-content h2 {
  color: #333;
  margin-bottom: 10px;
  font-size: 22px;
}

.popup-content p {
  color: #666;
  margin-bottom: 25px;
  font-size: 15px;
}

.popup-buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.popup-btn {
  padding: 14px 20px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.popup-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.popup-btn.secondary {
  background: #f0f0f0;
  color: #666;
}

.popup-btn:active {
  transform: scale(0.98);
}

.home-header {
  text-align: center;
  padding: 40px 20px 30px;
  color: white;
  animation: slideDown 0.6s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.home-header h1 {
  font-size: 32px;
  margin-bottom: 12px;
  text-shadow: 3px 3px 6px rgba(0,0,0,0.2);
  letter-spacing: 2px;
  animation: bounce 2s ease infinite;
}

.subtitle {
  font-size: 18px;
  opacity: 0.95;
  font-weight: 500;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.15);
}

.stats-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  border: 3px solid rgba(255,255,255,0.3);
  animation: fadeInUp 0.6s ease 0.2s backwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stats-card h3 {
  font-size: 18px;
  color: #FF6B6B;
  margin-bottom: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stats-card h3::before {
  content: '📊';
  font-size: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
}

.stat-item.score-item {
  background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
  border-radius: 16px;
  padding: 16px 12px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  animation: scorePulse 2s infinite;
}

.stat-item.score-item:hover {
  transform: translateY(-4px) scale(1.05);
  border-color: #FFA500;
  box-shadow: 0 6px 20px rgba(255, 165, 0, 0.3);
}

.stat-item.score-item .stat-value {
  color: #333;
  text-shadow: 2px 2px 4px rgba(255, 215, 0, 0.3);
}

.stat-item.score-item .stat-label {
  color: #333;
  font-weight: 600;
}

@keyframes scorePulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.stat-item {
  text-align: center;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 16px;
  padding: 16px 12px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.stat-item:hover {
  transform: translateY(-4px) scale(1.05);
  border-color: #FF6B6B;
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.3);
}

.stat-value {
  display: block;
  font-size: 32px;
  font-weight: 800;
  color: #FF6B6B;
  text-shadow: 2px 2px 4px rgba(255, 107, 107, 0.2);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #6C757D;
  font-weight: 600;
}

.review-alert {
  background: linear-gradient(135deg, #FFF3CD 0%, #FFE69C 100%);
  border-radius: 20px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(255, 193, 7, 0.3);
  border: 3px solid #FFC107;
  animation: fadeInUp 0.6s ease 0.4s backwards;
}

.alert-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #FFC107, #FFD54F);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: white;
  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.4);
  animation: pulse 2s ease infinite;
}

.alert-content h4 {
  font-size: 16px;
  color: #856404;
  margin-bottom: 4px;
  font-weight: 700;
}

.alert-content p {
  font-size: 14px;
  color: #856404;
  margin: 0;
}

.alert-btn {
  margin-left: auto;
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  color: white;
  padding: 10px 20px;
  border-radius: 20px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
  transition: all 0.3s ease;
}

.alert-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
}

.reminder-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  margin-bottom: 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  border: 3px solid rgba(255,255,255,0.3);
  overflow: hidden;
  animation: fadeInUp 0.6s ease 0.6s backwards;
}

.reminder-header {
  padding: 18px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  background: linear-gradient(135deg, #4ECDC4 0%, #6EE7B7 100%);
  transition: all 0.3s ease;
}

.reminder-header:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(78, 205, 196, 0.3);
}

.reminder-header h3 {
  font-size: 18px;
  color: white;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.reminder-header h3::before {
  content: '⏰';
  font-size: 20px;
}

.toggle-icon {
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.reminder-content {
  padding: 0 24px 24px;
  border-top: 1px solid rgba(0,0,0,0.05);
}

.reminder-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
}

.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 32px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 32px;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
}

.slider:before {
  position: absolute;
  content: "";
  height: 24px;
  width: 24px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

input:checked + .slider {
  background: linear-gradient(135deg, #4ECDC4, #6EE7B7);
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.4);
}

input:checked + .slider:before {
  transform: translateX(28px);
}

.reminder-days {
  padding: 16px 0;
}

.reminder-days p {
  font-size: 15px;
  color: #2F2F2F;
  margin-bottom: 12px;
  font-weight: 600;
}

.day-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.day-btn {
  padding: 10px 18px;
  border: 2px solid #E9ECEF;
  border-radius: 24px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  color: #6C757D;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  font-size: 14px;
}

.day-btn:hover {
  transform: translateY(-2px);
  border-color: #4ECDC4;
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.3);
}

.day-btn.active {
  background: linear-gradient(135deg, #4ECDC4, #6EE7B7);
  border-color: #4ECDC4;
  color: white;
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.4);
}

.reminder-time {
  padding: 16px 0;
}

.reminder-time p {
  font-size: 15px;
  color: #2F2F2F;
  margin-bottom: 12px;
  font-weight: 600;
}

.reminder-time input {
  padding: 12px 16px;
  border: 2px solid #E9ECEF;
  border-radius: 16px;
  font-size: 16px;
  background: white;
  transition: all 0.3s ease;
  font-weight: 600;
}

.reminder-time input:focus {
  border-color: #4ECDC4;
  box-shadow: 0 0 0 4px rgba(78, 205, 196, 0.1);
}

.reminder-sound {
  padding: 16px 0;
}

.reminder-sound p {
  font-size: 15px;
  color: #2F2F2F;
  margin-bottom: 12px;
  font-weight: 600;
}

.sound-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.sound-btn {
  padding: 10px 16px;
  border: 2px solid #E9ECEF;
  border-radius: 24px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  color: #6C757D;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  font-weight: 600;
}

.sound-btn:hover {
  transform: translateY(-2px);
  border-color: #4ECDC4;
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.3);
}

.sound-btn.active {
  background: linear-gradient(135deg, #4ECDC4, #6EE7B7);
  border-color: #4ECDC4;
  color: white;
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.4);
}

.custom-sound {
  padding: 16px 0;
}

.custom-sound p {
  font-size: 15px;
  color: #2F2F2F;
  margin-bottom: 12px;
  font-weight: 600;
}

.file-input {
  width: 100%;
  padding: 16px;
  border: 3px dashed #E9ECEF;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  transition: all 0.3s ease;
  font-weight: 600;
}

.file-input:hover {
  border-color: #4ECDC4;
  background: linear-gradient(135deg, #f0fff4 0%, #e0ffe0 100%);
}

.file-name {
  font-size: 13px;
  color: #4ECDC4;
  margin-top: 10px;
  font-weight: 600;
}

.file-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  padding: 12px 16px;
  background: linear-gradient(135deg, #f0fff4 0%, #e0ffe0 100%);
  border-radius: 16px;
  border: 2px solid #4ECDC4;
}

.file-info .file-name {
  margin-top: 0;
  flex: 1;
}

.delete-sound-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  color: white;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

.delete-sound-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
}

.reminder-test {
  padding: 16px 0;
  display: flex;
  gap: 12px;
}

.test-btn, .stop-btn {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 20px;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 700;
}

.test-btn {
  background: linear-gradient(135deg, #4ECDC4, #6EE7B7);
  color: white;
  box-shadow: 0 4px 12px rgba(78, 205, 196, 0.3);
}

.test-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(78, 205, 196, 0.4);
}

.stop-btn {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  color: white;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

.stop-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
}

.test-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.test-popup-btn {
  width: 100%;
  padding: 12px;
  border: 2px solid #667eea;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.8);
  color: #667eea;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.test-popup-btn:hover {
  background: #f0f4ff;
}

.reminder-status {
  padding: 16px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 16px;
  margin-top: 16px;
  border: 2px solid #E9ECEF;
}

.status-text {
  font-size: 14px;
  color: #2F2F2F;
  margin: 0;
  font-weight: 600;
}

.reminder-error {
  padding: 16px;
  background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
  color: #c62828;
  border-radius: 16px;
  font-size: 14px;
  margin-top: 16px;
  border: 2px solid #FF6B6B;
  font-weight: 600;
}

.grade-section {
  margin-top: 32px;
  animation: fadeInUp 0.6s ease 0.8s backwards;
}

.grade-section h2 {
  color: white;
  font-size: 24px;
  margin-bottom: 24px;
  text-align: center;
  font-weight: 800;
  text-shadow: 3px 3px 6px rgba(0,0,0,0.2);
  letter-spacing: 2px;
}

.grade-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
}

.grade-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 28px;
  padding: 28px;
  display: flex;
  align-items: center;
  gap: 24px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 10px 36px rgba(0,0,0,0.15);
  border: 4px solid rgba(255,255,255,0.4);
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.grade-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background: linear-gradient(90deg, #FF6B6B, #4ECDC4, #FFE66D, #4CAF50, #9C27B0, #FF9800);
  transform: scaleX(0);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.grade-card:hover::before {
  transform: scaleX(1);
}

.grade-card:hover:not(.disabled) {
  transform: translateY(-12px) scale(1.03);
  box-shadow: 0 16px 48px rgba(0,0,0,0.25);
  border-color: rgba(255,255,255,0.8);
}

.grade-card.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: scale(0.98);
}

.grade-icon {
  width: 90px;
  height: 90px;
  color: white;
  border-radius: 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 800;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}

/* 一年级 - 粉色渐变 */
.grade-card:nth-child(1) .grade-icon {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  box-shadow: 0 8px 28px rgba(255, 107, 107, 0.5);
}

.grade-card:nth-child(1) .grade-info h3 {
  color: #FF6B6B;
}

/* 二年级 - 蓝色渐变 */
.grade-card:nth-child(2) .grade-icon {
  background: linear-gradient(135deg, #4ECDC4 0%, #6EE7B7 100%);
  box-shadow: 0 8px 28px rgba(78, 205, 196, 0.5);
}

.grade-card:nth-child(2) .grade-info h3 {
  color: #4ECDC4;
}

/* 三年级 - 黄色渐变 */
.grade-card:nth-child(3) .grade-icon {
  background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
  box-shadow: 0 8px 28px rgba(255, 215, 0, 0.5);
}

.grade-card:nth-child(3) .grade-info h3 {
  color: #FFD700;
  text-shadow: 1px 1px 2px rgba(255, 215, 0, 0.3);
}

/* 四年级 - 绿色渐变 */
.grade-card:nth-child(4) .grade-icon {
  background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%);
  box-shadow: 0 8px 28px rgba(76, 175, 80, 0.5);
}

.grade-card:nth-child(4) .grade-info h3 {
  color: #4CAF50;
}

/* 五年级 - 紫色渐变 */
.grade-card:nth-child(5) .grade-icon {
  background: linear-gradient(135deg, #9C27B0 0%, #BA68C8 100%);
  box-shadow: 0 8px 28px rgba(156, 39, 176, 0.5);
}

.grade-card:nth-child(5) .grade-info h3 {
  color: #9C27B0;
}

/* 六年级 - 橙色渐变 */
.grade-card:nth-child(6) .grade-icon {
  background: linear-gradient(135deg, #FF9800 0%, #FFB74D 100%);
  box-shadow: 0 8px 28px rgba(255, 152, 0, 0.5);
}

.grade-card:nth-child(6) .grade-info h3 {
  color: #FF9800;
}

.grade-icon::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
  transform: rotate(45deg);
  animation: sparkle 2s infinite;
}

@keyframes sparkle {
  0% { transform: rotate(0deg) scale(1); opacity: 0.3; }
  50% { transform: rotate(180deg) scale(1.2); opacity: 0.6; }
  100% { transform: rotate(360deg) scale(1); opacity: 0.3; }
}

.grade-number {
  font-size: 36px;
  font-weight: 900;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
  z-index: 1;
  line-height: 1;
}

.grade-animal {
  font-size: 28px;
  z-index: 1;
  animation: bounce 2s infinite;
  margin-top: 4px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.grade-card:hover .grade-icon {
  transform: rotate(8deg) scale(1.15);
  box-shadow: 0 12px 32px rgba(255, 107, 107, 0.6);
}

.grade-card:nth-child(1):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(255, 107, 107, 0.6);
}

.grade-card:nth-child(2):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(78, 205, 196, 0.6);
}

.grade-card:nth-child(3):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(255, 215, 0, 0.6);
}

.grade-card:nth-child(4):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(76, 175, 80, 0.6);
}

.grade-card:nth-child(5):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(156, 39, 176, 0.6);
}

.grade-card:nth-child(6):hover .grade-icon {
  box-shadow: 0 12px 32px rgba(255, 152, 0, 0.6);
}

.grade-card:hover .grade-animal {
  animation: bounce 1s infinite;
  transform: scale(1.3);
}

.grade-info {
  flex: 1;
  min-width: 0;
}

.grade-info h3 {
  font-size: 22px;
  margin-bottom: 8px;
  font-weight: 700;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
}

.grade-card:hover .grade-info h3 {
  transform: translateX(5px);
}

.grade-info p {
  font-size: 16px;
  color: #6C757D;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.grade-info p::before {
  content: '📚';
  font-size: 14px;
}

.grade-card:hover .grade-info p {
  transform: translateX(5px);
  color: #495057;
}

.grade-arrow {
  margin-left: auto;
  font-size: 28px;
  color: #4ECDC4;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  flex-shrink: 0;
  animation: arrowPulse 2s infinite;
}

@keyframes arrowPulse {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(5px); }
}

.grade-card:hover .grade-arrow {
  transform: translateX(10px) scale(1.2);
  color: #FF6B6B;
  animation: none;
}

.grade-card:nth-child(1):hover .grade-arrow {
  color: #FF6B6B;
}

.grade-card:nth-child(2):hover .grade-arrow {
  color: #4ECDC4;
}

.grade-card:nth-child(3):hover .grade-arrow {
  color: #FFD700;
}

.grade-card:nth-child(4):hover .grade-arrow {
  color: #4CAF50;
}

.grade-card:nth-child(5):hover .grade-arrow {
  color: #9C27B0;
}

.grade-card:nth-child(6):hover .grade-arrow {
  color: #FF9800;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .grade-cards {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 0 16px;
  }
  
  .grade-card {
    padding: 24px;
    gap: 20px;
  }
  
  .grade-icon {
    width: 80px;
    height: 80px;
    font-size: 28px;
  }
  
  .grade-number {
    font-size: 32px;
  }
  
  .grade-animal {
    font-size: 24px;
  }
  
  .grade-info h3 {
    font-size: 20px;
  }
  
  .grade-info p {
    font-size: 14px;
  }
  
  .grade-arrow {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .grade-card {
    padding: 20px;
    gap: 16px;
  }
  
  .grade-icon {
    width: 70px;
    height: 70px;
    font-size: 24px;
  }
  
  .grade-number {
    font-size: 28px;
  }
  
  .grade-animal {
    font-size: 20px;
  }
  
  .grade-info h3 {
    font-size: 18px;
  }
  
  .grade-info p {
    font-size: 13px;
  }
  
  .grade-arrow {
    font-size: 20px;
  }
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(15px);
  display: flex;
  justify-content: space-around;
  padding: 16px 0;
  box-shadow: 0 -6px 24px rgba(0,0,0,0.15);
  border-top: 4px solid rgba(255,255,255,0.6);
  z-index: 100;
  border-radius: 24px 24px 0 0;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #6C757D;
  font-size: 14px;
  font-weight: 600;
  padding: 12px 20px;
  border-radius: 24px;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
}

.nav-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: -1;
}

.nav-item:hover::before {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-item:hover {
  color: #FF6B6B;
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.3);
}

.nav-item.active {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  color: white;
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
  transform: translateY(-4px);
}

.nav-item.active::before {
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  transform: scaleX(1);
}

.nav-icon {
  font-size: 32px;
  margin-bottom: 8px;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.nav-item:hover .nav-icon {
  transform: scale(1.15) rotate(5deg);
  background: rgba(255, 107, 107, 0.1);
}

.nav-item.active .nav-icon {
  transform: scale(1.2) rotate(5deg);
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
}

.nav-text {
  transition: all 0.3s ease;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.nav-item:hover .nav-text {
  transform: translateY(2px);
}

.nav-item.active .nav-text {
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

/* 响应式设计 */
@media (max-width: 480px) {
  .bottom-nav {
    padding: 12px 0;
  }
  
  .nav-item {
    padding: 8px 16px;
    font-size: 12px;
  }
  
  .nav-icon {
    font-size: 28px;
    width: 40px;
    height: 40px;
    margin-bottom: 4px;
  }
}

.copyright-footer {
  position: fixed;
  bottom: 120px;
  left: 0;
  right: 0;
  padding: 12px 20px;
  text-align: center;
  z-index: 10;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(15px);
  border-top: 3px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 0 0 24px 24px;
  transition: all 0.3s ease;
}

.copyright-footer:hover {
  transform: translateY(-2px);
  box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.15);
}

.copyright-content {
  max-width: 100%;
  margin: 0 auto;
}

.copyright-text {
  margin: 0;
  font-size: 13px;
  color: #333;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.copyright-label {
  font-weight: 700;
  margin-right: 4px;
  color: #666;
}

.copyright-owner {
  font-weight: 800;
  color: #FF6B6B;
}

.copyright-separator {
  margin: 0 8px;
  color: #999;
}

.version-label {
  font-weight: 600;
  color: #666;
}

.version-number {
  font-weight: 700;
  color: #4ECDC4;
}

.version-separator {
  margin: 0 8px;
  color: #999;
}

.release-date {
  font-weight: 600;
  color: #666;
}

/* 水墨画背景下的版权信息样式 */
.home.bg-ink .copyright-footer {
  bottom: 80px;
}

.home.bg-ink .copyright-text,
.home.bg-ink .version-info {
  color: rgba(60, 60, 60, 0.7);
  text-shadow: none;
}

.home.bg-ink .copyright-owner,
.home.bg-ink .version-number {
  color: #333;
}

/* 确保内容可读性 - 为不同背景添加内容遮罩 */
.home.bg-gem .stats-card,
.home.bg-gem .reminder-section,
.home.bg-gem .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.home.bg-insect .stats-card,
.home.bg-insect .reminder-section,
.home.bg-insect .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.home.bg-ink .stats-card,
.home.bg-ink .reminder-section,
.home.bg-ink .grade-card {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.home.bg-ink .home-header h1,
.home.bg-ink .home-header .subtitle,
.home.bg-ink .grade-section h2 {
  color: #333;
  text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
}

/* 背景切换按钮 */
.bg-switcher {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  gap: 10px;
}

.bg-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.bg-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.bg-btn.active {
  transform: scale(1.15);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border-color: #FFE66D;
}

.bg-btn-default {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-btn-gem {
  background: #0a0a1a;
}

.bg-btn-insect {
  background: linear-gradient(180deg, #1a3d1a 0%, #0d260d 100%);
}

.bg-btn-ink {
  background: #f8f6f0;
  color: #333;
  text-shadow: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-header h1 {
    font-size: 24px;
  }
  
  .home-header .subtitle {
    font-size: 14px;
  }
  
  .stats-card {
    padding: 16px;
  }
  
  .stat-value {
    font-size: 24px;
  }
  
  .grade-card {
    padding: 16px;
  }
  
  .grade-icon {
    width: 50px;
    height: 50px;
    font-size: 24px;
  }
  
  .grade-info h3 {
    font-size: 16px;
  }
  
  .grade-info p {
    font-size: 13px;
  }
  
  .bg-switcher {
    top: 10px;
    right: 10px;
  }
  
  .bg-btn {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
  
  .copyright-footer {
    bottom: 90px;
    padding: 6px 8px;
  }
  
  .copyright-text {
    font-size: 10px;
  }
}

</style>
