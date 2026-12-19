(function() {
    /* =======================================================
       本地图片与自定义文案 —— 首次进入由用户自己上传图片、填写祝福语
       —— 都压缩/保存在浏览器 localStorage，不上传服务器，站点不再内置写真
       ======================================================= */
    var IMG_KEY='birthday-imgs-v1', TXT_KEY='birthday-wishes-v1';
    var userImages=[];       // dataURL 数组
    function loadUserImages(){
        try{ var a=JSON.parse(localStorage.getItem(IMG_KEY)||'[]'); userImages=Array.isArray(a)?a:[]; }
        catch(e){ userImages=[]; }
    }
    function storeUserImages(){ try{ localStorage.setItem(IMG_KEY,JSON.stringify(userImages)); }catch(e){} }
    function hasUserImages(){ return userImages.length>0; }
    function randomUserImage(){ return userImages.length?userImages[Math.floor(Math.random()*userImages.length)]:''; }
    function loadUserWishes(){
        try{ var a=JSON.parse(localStorage.getItem(TXT_KEY)||'[]'); return (Array.isArray(a)&&a.length)?a:null; }
        catch(e){ return null; }
    }
    function storeUserWishes(list){ try{ localStorage.setItem(TXT_KEY,JSON.stringify(list)); }catch(e){} }
    loadUserImages();

    var BIRTHDAY_WISHES = [
        "生日快乐！愿你一年比一年更美好",
        "愿所有的幸福都围绕着你，生日快乐！",
        "今天是你的专属日，愿你被温柔以待",
        "生日快乐！愿你所愿皆所成，所求皆如愿",
        "愿你三冬暖，愿你春不寒，生日快乐",
        "愿未来的每一天都有星光相伴，生日快乐",
        "愿你所有的努力都不被辜负，生日快乐！",
        "愿你永远年轻，永远热泪盈眶，生日快乐",
        "愿时光待你如初，愿岁月不负你，生日快乐",
        "愿你眼里有光，心中有爱，生日快乐！",
        "愿你每一岁都奔走在热爱里，生日快乐",
        "愿世界温柔待你，愿岁月静好，生日快乐",
        "愿你往后的日子皆有阳光，生日快乐！",
        "愿你一生努力一生被爱，生日快乐",
        "愿你拥有面包、玫瑰与星辰大海，生日快乐",
        "愿你的笑容永远灿烂，生日快乐！",
        "愿时光不老，我们不散，生日快乐",
        "愿你所想之事皆可如愿，生日快乐！",
        "愿你继续兴致盎然与世界交手，生日快乐",
        "愿你所有快乐无需假装，生日快乐！",
        "愿你清澈明亮，愿你一生有爱，生日快乐",
        "愿你做个温柔的人，拥有岁月的垂青",
        "愿你走过千山万水归来仍是少年，生日快乐！",
        "愿你此生尽兴，赤诚善良，生日快乐",
        "愿世间所有美好与你不期而遇，生日快乐！",
        "愿你不负自己，不负岁月，生日快乐",
        "愿你在每个夜晚有星光，每个清晨有暖阳",
        "愿你永远保持热爱，奔赴下一场山海",
        "愿你相信，所有的美好都在路上，生日快乐",
        "愿你的生活充满诗意与远方，生日快乐",
        "愿你心之所向皆可至，生日快乐！",
        "愿你被这个世界温柔相待，生日快乐",
        "愿你永远是那个最特别的存在，生日快乐",
        "愿你余生漫漫，皆是欢喜，生日快乐",
        "愿你想要的都拥有，得不到的都释怀",
        "愿你如阳光，明媚不忧伤，生日快乐",
        "愿你活得像自己，温柔且坚定，生日快乐",
        "愿你成为自己的太阳，无需凭借谁的光",
        "愿你此生尽兴，生日快乐！",
        "愿时光能缓，愿故人不散，生日快乐",
        "愿你永远相信美好的事情即将发生",
        "愿你的人生比童话更精彩，生日快乐",
        "愿你眼里有星辰，心中有大海，生日快乐",
        "愿所有的好运都藏在你未来的日子里",
        "愿你继续向前走，别回头，生日快乐",
        "愿你比昨天更快乐，比明天更期待",
        "愿你一生被爱，一生可爱，生日快乐",
        "愿你在自己的世界里闪闪发光，生日快乐",
        "愿你拥有无尽的勇气和温柔，生日快乐",
        "愿你是清欢也是惊喜，生日快乐",
        "愿世界温柔以待，愿岁月不负初心",
        "愿你活出自己想要的样子，生日快乐",
        "愿你永远有一颗少女心，生日快乐",
        "愿你永远相信爱与美好，生日快乐",
        "愿你的每一个梦都能实现，生日快乐",
        "愿你被爱包围，被幸福填满，生日快乐",
        "愿你走过的路都繁花盛开，生日快乐",
        "愿你拥有最真挚的朋友，最温暖的陪伴",
        "愿你的未来如星辰般闪耀，生日快乐",
        "愿时光善待你，愿生活宠爱你",
        "愿你永远幸福，永远被爱，生日快乐",
        "愿你一生顺遂，万事如意，生日快乐",
        "愿你永远年轻，永远美好，生日快乐",
        "愿所有的美好如约而至，生日快乐",
        "愿你的人生如诗如画，生日快乐",
        "愿你此生无憾，此生有光，生日快乐",
        "愿你永远被世界温柔相待，生日快乐",
        "愿你的故事有人听，愿你的笑容有人疼",
        "愿你永远是那个幸运的孩子，生日快乐",
        "愿你的付出都有回报，生日快乐",
        "愿你活成自己喜欢的样子，生日快乐",
        "愿你的生命中充满阳光和雨露",
        "愿你永远被爱，永远被珍惜，生日快乐",
        "愿你的每一天都充满惊喜和感动",
        "愿你的世界永远春暖花开，生日快乐",
        "愿你如夏花般绚烂，生日快乐",
        "愿你的未来充满无限可能，生日快乐",
        "愿你永远保持善良和勇气，生日快乐",
        "愿你一生平安喜乐，生日快乐",
        "愿你永远被幸福包围，生日快乐",
        "愿你的人生一路高歌，生日快乐",
        "愿你永远有梦，永远有光，生日快乐",
        "愿你的生命如花般绽放，生日快乐",
        "愿所有的温柔都能被岁月妥善收藏",
        "愿你永远被生活温柔相待，生日快乐",
        "愿你此生有爱，此生有光，生日快乐",
        "愿你的人生充满浪漫和惊喜，生日快乐",
        "愿你永远是最幸福的那个人，生日快乐",
        "愿你所有的愿望都能实现，生日快乐",
        "愿你的生活永远充满阳光，生日快乐",
        "愿你的人生如彩虹般绚丽，生日快乐",
        "愿你永远年轻，永远快乐，生日快乐",
        "愿你永远被爱，永远被幸福包围",
        "愿你的人生故事精彩无比，生日快乐",
        "愿你永远相信奇迹，生日快乐",
        "愿你的生命充满意义，生日快乐",
        "愿你的未来一片光明，生日快乐",
        "愿你的每一步都走向更好的自己",
        "愿你永远被温柔以待，生日快乐",
        "愿你的人生充满美好和期待",
        "愿你永远是自己，不必讨好谁，生日快乐",
        "愿你活成自己最爱的模样，生日快乐",
        "愿你勇敢做自己，世界都为你让路",
        "愿你不被定义，不必解释，生日快乐",
        "愿你爱自己胜过爱别人，生日快乐",
        "愿你自由而热烈，坦荡而勇敢",
        "愿你忠于自己，热爱不减，生日快乐",
        "愿你成为自己的英雄，生日快乐",
        "愿你不慌不忙，做自己的光",
        "愿你永远有做自己的勇气，生日快乐",
        "愿你心中有海，眼中有光，做自己",
        "愿你按自己的节奏生长，生日快乐",
        "愿你不被世俗同化，保持自己的热爱",
        "愿你活得洒脱，笑得坦荡，生日快乐",
        "愿你接受自己的不完美，生日快乐",
        "愿你相信自己值得一切美好",
        "愿你坚持自己的热爱，生日快乐",
        "愿你成为自己最坚实的依靠",
        "愿你永远站在自己这一边",
        "愿你永远不要为别人而活",
        "愿你独立勇敢，闪闪发光",
        "愿你是自己最好的朋友",
        "愿你永远支持自己，生日快乐"
    ];

    var DAILY_WISHES = [
        "你比自己想象的更强大",
        "今天也要好好爱自己",
        "一切都会慢慢变好",
        "你的存在本身就是美好",
        "每一步都算数，别急",
        "累了就休息，没关系",
        "你值得所有温柔与善意",
        "乌云后面总有太阳",
        "深呼吸，放松一下",
        "你已经做得很好了",
        "相信时间，相信成长",
        "小进步也是进步",
        "给自己一个大大的拥抱",
        "今天你微笑了吗",
        "一切安排都是最好的",
        "别怕，我在呢",
        "你的努力会被看见",
        "慢慢来，比较快",
        "照顾好自己最重要",
        "你让世界更美好",
        "风雨过后总有彩虹",
        "每一天都是新的开始",
        "你的善良温暖人间",
        "做自己的光",
        "不必完美，尽力就好",
        "你正在成为更好的自己",
        "世界因你而不同",
        "保持热爱，奔赴山海",
        "简单生活，深深欢喜",
        "今天也要加油呀",
        "你是独一无二的存在",
        "所有美好正在路上",
        "心向阳光，温暖自生",
        "好好吃饭，好好睡觉",
        "记得对自己温柔些",
        "你是重要的",
        "今天的你也很棒",
        "保持好奇，保持期待",
        "一切都会如你所愿",
        "微笑是最好的礼物",
        "你配得上所有美好",
        "慢慢沉淀，静静生长",
        "给自己一点甜头吧",
        "你正在闪闪发光",
        "今天也是特别的一天",
        "愿你被世界温柔以待",
        "小小的坚持大大的力量",
        "你是自己的英雄",
        "生活因你而精彩",
        "相信美好的事情会发生",
        "今天也要开心呀",
        "你的温暖感染着他人",
        "每一步都走向更好的自己",
        "好好呼吸，好好存在",
        "你的笑容是治愈良药",
        "慢慢走，欣赏啊",
        "一切都在慢慢变好",
        "你是被爱着的",
        "今天也要元气满满",
        "未来可期，人间值得",
        "保持善良，保持可爱",
        "你让今天变得更美好",
        "温柔待人，也被温柔以待"
    ];

    var BIRTHDAY_MONTH = 7;
    var BIRTHDAY_DAY_START = 20;
    var BIRTHDAY_DAY_END = 25;

    function isBirthdaySeason() {
        var now = new Date();
        return now.getMonth() === BIRTHDAY_MONTH
            && now.getDate() >= BIRTHDAY_DAY_START
            && now.getDate() <= BIRTHDAY_DAY_END;
    }

    function randomFrom(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    var isBirthday = isBirthdaySeason();
    var ACTIVE_WISHES = loadUserWishes() || (isBirthday ? BIRTHDAY_WISHES : DAILY_WISHES);

    var TIP_BG_COLORS = [
        'rgba(28, 40, 78, 0.72)', 'rgba(34, 32, 74, 0.72)', 'rgba(44, 34, 82, 0.72)',
        'rgba(24, 44, 70, 0.72)', 'rgba(52, 36, 84, 0.74)', 'rgba(30, 38, 88, 0.72)',
        'rgba(46, 30, 76, 0.72)', 'rgba(22, 46, 78, 0.72)', 'rgba(58, 40, 92, 0.74)',
        'rgba(26, 42, 66, 0.72)'
    ];

    var TIP_MIN = 12;
    var TIP_MAX = 48;
    var TIP_MIN_COMPACT = 6;
    var TIP_MAX_COMPACT = 14;
    // 心形参数方程的固有几何（原始坐标），用于按"轮廓周长"等距布卡、内部均匀填充
    var HEART_PERIM = 102.2;        // 原始坐标下的周长
    var HEART_Y_MIN = -11.9233;     // 原始坐标 y 范围（屏幕向下为正）
    var HEART_Y_MAX = 17.0;
    var HEART_Y_MID = (HEART_Y_MIN + HEART_Y_MAX) / 2;
    var TIP_INTERVAL = 300;
    // 卡片尺寸不再写死：updateViewport() 按屏幕短边算出来，CSS 用 --card-* 变量同步渲染
    var WISH_W = 270;
    var WISH_H_MIN = 240;
    // 音乐用网易云在线歌单（与博客左下角播放器同一歌单），通过 Meting 中转取流，本地不存音频
    var METING_API = 'https://api.injahow.cn/meting/?server=netease&type=playlist&id=9086662585';
    // 浏览器规定 play() 必须在用户点击瞬间调用才允许出声；歌单是异步加载的，
    // 点击时先播这段静音音频"解锁"播放器，歌单到位后再换真正的歌
    var SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

    var MODE_GROWTH = 'growth';
    var MODE_RANDOM = 'random';
    var MODE_CURVE_CW = 'curve_cw';
    var MODE_CURVE_CCW = 'curve_ccw';
    var MODE_RIPPLE = 'ripple';
    var MODE_HEARTBEAT = 'heartbeat';
    var MODE_OUTLINE_FILL = 'outline_fill';
    var MODE_RAINFALL = 'rainfall';

    var bgContainer = document.getElementById('bgContainer');
    var overlayLayer = document.getElementById('overlayLayer');
    var mainWindow = document.getElementById('mainWindow');
    var startBtn = document.getElementById('startBtn');
    var skipBtn = document.getElementById('skipBtn');
    var mainCloseBtn = document.getElementById('mainCloseBtn');
    var closeAllBtn = document.getElementById('closeAllBtn');
    var restartBtn = document.getElementById('restartBtn');
    var musicBtn = document.getElementById('musicBtn');
    var musicNo = document.getElementById('musicNo');
    var wishesContainer = document.getElementById('wishesContainer');
    var bgAudio = document.getElementById('bgAudio');
    var titleText = document.getElementById('titleText');
    var greetingText = document.getElementById('greetingText');
    var cakeStage = document.getElementById('cakeStage');

    var naturalW = 0;
    var naturalH = 0;
    var isCompact = false;
    var currentMode = null;
    var resizeTimer = 0;
    var isClosing = false;
    var timeouts = [];
    var wishElements = [];
    var heartPositions = [];
    var heartDelays = null;
    var heartRainfall = false;
    var heartRainfallDistance = 0;
    var bgMounted = false;
    var userMuted = false;
    var curTrack = 0;
    var playlistUrls = null;
    var playlistPromise = null;
    var lastTrackIdx = -1;
    var audioUnlocked = false;
    var trackRetries = 0;

    function clamp(v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
    }

    function viewportSize() {
        var w = window.innerWidth || document.documentElement.clientWidth;
        var h = window.innerHeight || document.documentElement.clientHeight;
        return { w: Math.max(1, Math.round(w)), h: Math.max(1, Math.round(h)) };
    }

    // 布局直接用真实视口像素，不再用 2560×1440 固定画布整体缩放：
    // 那种做法在手机上缩放比只有 0.15，整页会被压成一小条，文字也缩到看不清
    function updateViewport() {
        var vp = viewportSize();
        naturalW = vp.w;
        naturalH = vp.h;
        isCompact = Math.min(vp.w, vp.h) < 760 || vp.w < 900;

        // 全局一个比例系数 --s，卡片/窗口/按钮/间距全部由它派生，比例才协调。
        // 1920×1080 桌面 → 0.60（卡片约 162px），手机 → 0.40（约 108px），
        // 短边越小缩得越明显，中间尺寸连续过渡；文字另有 px 下限保证看得清
        var shortSide = Math.min(naturalW, naturalH);
        var s = clamp(0.60 * Math.pow(shortSide / 1080, 0.55), 0.40, 0.72);
        WISH_W = Math.round(270 * s);
        var pad = Math.round(clamp(WISH_W * 0.066, 6, 18));
        var font = Math.round(clamp(WISH_W * 0.074, 12, 20));
        var imgH = Math.round(clamp(WISH_W * 0.30, 34, 90));
        var gap = Math.round(clamp(WISH_W * 0.05, 6, 12));
        // 卡片只有图片和文字，这里按"约三行文字"估一个平均高度作为心形点位的定位基准；
        // 实际高度随文案变化，创建卡片时再用实测高度校正中心
        WISH_H_MIN = Math.round(pad * 2 + imgH + gap + font * 1.4 * 3 + 4);

        var root = document.documentElement.style;
        root.setProperty('--s', s.toFixed(3));
        root.setProperty('--tap', (isCompact ? 44 : Math.round(46 * s)) + 'px');
        root.setProperty('--card-w', WISH_W + 'px');
        root.setProperty('--card-pad', pad + 'px');
        root.setProperty('--card-font', font + 'px');
        root.setProperty('--card-img-h', imgH + 'px');
        root.setProperty('--card-gap', gap + 'px');

        bgContainer.style.width = '100%';
        bgContainer.style.height = '100%';
        overlayLayer.style.width = naturalW + 'px';
        overlayLayer.style.height = naturalH + 'px';
        overlayLayer.style.transform = 'none';
    }

    // 调试用：URL 加 ?mode=curve_cw 可固定布局形态，便于核对每一种形态的效果
    var FORCED_TEST_MODE = null;
    try { var _qs = new URLSearchParams(location.search); FORCED_TEST_MODE = _qs.get('mode'); } catch (e) {}

    function tipCount() {
        var L = heartLayout();
        // 沿轮廓能放多少张：相邻卡片中心间距不小于卡片宽的 0.62 倍，
        // 再密相邻卡片就会盖住彼此大半，糊成一团、看不出心形
        var peri = HEART_PERIM * (L.sx + L.sy) / 2;
        var n = Math.round(peri / (WISH_W * 0.62));
        if (naturalH < 520) n = Math.round(n * 0.6);  // 横屏手机高度小，少放几张才不糊成一团
        if (n % 2) n++;                                // 取偶数：保证 t=0（顶部凹口）和 t=π（底部尖端）都被采到
        return clamp(n, isCompact ? TIP_MIN_COMPACT : TIP_MIN, isCompact ? TIP_MAX_COMPACT : TIP_MAX);
    }

    function generateHeartPositions(count, forcedMode) {
        var modes = [MODE_GROWTH, MODE_RANDOM, MODE_CURVE_CW, MODE_CURVE_CCW, MODE_RIPPLE, MODE_HEARTBEAT, MODE_OUTLINE_FILL, MODE_RAINFALL];
        // 旋转屏幕/拖动窗口时沿用当前模式，避免每帧重排都换个动画
        var mode = forcedMode && modes.indexOf(forcedMode) >= 0
            ? forcedMode
            : (FORCED_TEST_MODE && modes.indexOf(FORCED_TEST_MODE) >= 0
                ? FORCED_TEST_MODE
                : modes[Math.floor(Math.random() * modes.length)]);
        currentMode = mode;

        if (mode === MODE_GROWTH) {
            return { positions: generateGrowthPositions(count), delays: null };
        } else if (mode === MODE_RANDOM) {
            return { positions: generateRandomPositions(count), delays: null };
        } else if (mode === MODE_CURVE_CW) {
            return { positions: generateCurveCwPositions(count), delays: null };
        } else if (mode === MODE_CURVE_CCW) {
            return { positions: generateCurveCcwPositions(count), delays: null };
        } else if (mode === MODE_RIPPLE) {
            return generateRipplePositions(count);
        } else if (mode === MODE_HEARTBEAT) {
            return generateHeartbeatPositions(count);
        } else if (mode === MODE_OUTLINE_FILL) {
            return generateOutlineFillPositions(count);
        } else {
            return generateRainfallPositions(count);
        }
    }

    // 心形公式坐标 → 屏幕坐标。x/y 分开缩放：竖屏时若强行等比，宽度受限会把整颗心压成一小条
    function heartLayout() {
        updateViewport();
        var padding = isCompact ? 12 : 20;
        var topReserve = isCompact ? 68 : 0;      // 手机顶部工具栏
        var bottomReserve = isCompact ? 40 : 0;   // 手机底部提示
        var usableW = Math.max(60, naturalW - padding * 2 - WISH_W);
        var usableH = Math.max(60, naturalH - topReserve - bottomReserve - padding * 2 - WISH_H_MIN);
        // 心形整体等比缩放铺满安全区；桌面/横屏再横向放宽一点，把多余宽度用起来，
        // 否则宽屏上心会被压在中间、两侧空一大片，显得很小很不协调
        var base = Math.min(usableW / 32, usableH / 32);
        var sx, sy;
        if (naturalH > naturalW) {
            // 竖屏：纵向拉伸把高度用起来（1.6 倍封顶，免得变成瘦长水滴）
            sx = base;
            sy = Math.min(base * 1.6, usableH / 32);
        } else {
            // 横屏/桌面：横向放宽，心更大更饱满
            sx = Math.min(usableW / 32, base * 1.3);
            sy = base;
        }
        return {
            cx: naturalW / 2,
            // 心形几何中心在原始 y=HEART_Y_MID（偏下），把它对齐到"预留区中心"才算真正居中；
            // 否则心会整体偏上、下方留一大片空白，显得不协调
            cy: (topReserve + naturalH - bottomReserve) / 2 - HEART_Y_MID * sy,
            sx: sx,
            sy: sy,
            padding: padding
        };
    }

    function toScreen(rawX, rawY, L) {
        return {
            x: clamp(L.cx + rawX * L.sx - WISH_W / 2, L.padding, Math.max(L.padding, naturalW - WISH_W - L.padding)),
            y: clamp(L.cy + rawY * L.sy - WISH_H_MIN / 2, L.padding, Math.max(L.padding, naturalH - WISH_H_MIN - L.padding))
        };
    }

    function sampleHeartPoints(count, dedup) {
        var L = heartLayout();
        var rawPositions = [];
        var step = (2 * Math.PI) / count;

        for (var i = 0; i < count; i++) {
            var t = i * step;
            var rawX = 16 * Math.pow(Math.sin(t), 3);
            var rawY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

            var pos = toScreen(rawX, rawY, L);
            pos.dist = Math.sqrt(rawX * rawX + rawY * rawY);
            rawPositions.push(pos);
        }

        if (dedup === false) {
            var plainPositions = [];
            for (var p = 0; p < rawPositions.length; p++) {
                plainPositions.push({ x: rawPositions[p].x, y: rawPositions[p].y });
            }
            return plainPositions;
        }

        rawPositions.sort(function(a, b) {
            return a.dist - b.dist;
        });

        var minDist = Math.min(WISH_W, WISH_H_MIN) * 0.35;
        var positions = [];
        for (var j = 0; j < rawPositions.length; j++) {
            var dup = false;
            for (var k = 0; k < positions.length; k++) {
                var dx = rawPositions[j].x - positions[k].x;
                var dy = rawPositions[j].y - positions[k].y;
                if (Math.sqrt(dx * dx + dy * dy) < minDist) {
                    dup = true;
                    break;
                }
            }
            if (!dup) {
                positions.push({ x: rawPositions[j].x, y: rawPositions[j].y });
            }
        }

        return positions;
    }

    function generateGrowthPositions(count) {
        return sampleHeartPoints(count, false);
    }

    function generateRandomPositions(count) {
        var positions = sampleHeartPoints(count, false);
        for (var i = positions.length - 1; i > 0; i--) {
            var r = Math.floor(Math.random() * (i + 1));
            var tmp = positions[i];
            positions[i] = positions[r];
            positions[r] = tmp;
        }
        return positions;
    }

    function generateCurveCwPositions(count) {
        var L = heartLayout();
        var positions = [];
        var step = (2 * Math.PI) / count;

        for (var i = 0; i < count; i++) {
            var t = i * step;
            var rawX = 16 * Math.pow(Math.sin(t), 3);
            var rawY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            positions.push(toScreen(rawX, rawY, L));
        }

        return positions;
    }

    function generateCurveCcwPositions(count) {
        var L = heartLayout();
        var positions = [];
        var step = (2 * Math.PI) / count;

        for (var i = 0; i < count; i++) {
            var t = (2 * Math.PI) - i * step;
            var rawX = 16 * Math.pow(Math.sin(t), 3);
            var rawY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            positions.push(toScreen(rawX, rawY, L));
        }

        return positions;
    }

    function generateRipplePositions(count) {
        var positions = sampleHeartPoints(count, false);
        var L = heartLayout();

        var centerX = L.cx;
        var centerY = L.cy;

        var withDist = positions.map(function(p) {
            return {
                pos: p,
                dist: Math.sqrt(Math.pow(p.x + WISH_W / 2 - centerX, 2) + Math.pow(p.y + WISH_H_MIN / 2 - centerY, 2))
            };
        });

        withDist.sort(function(a, b) { return a.dist - b.dist; });

        var maxDist = withDist[withDist.length - 1].dist;
        var ringCount = 4;
        var ringInterval = maxDist / ringCount;

        var finalPositions = [];
        var delays = [];
        var lastDelay = 0;

        for (var r = 0; r < ringCount; r++) {
            var ringStart = r * ringInterval;
            var ringEnd = (r + 1) * ringInterval;
            var ring = withDist.filter(function(item) {
                return item.dist >= ringStart && item.dist < ringEnd;
            });

            for (var s = ring.length - 1; s > 0; s--) {
                var sr = Math.floor(Math.random() * (s + 1));
                var st = ring[s];
                ring[s] = ring[sr];
                ring[sr] = st;
            }

            for (var d = 0; d < ring.length; d++) {
                finalPositions.push(ring[d].pos);
                delays.push(lastDelay);
                lastDelay += 260;
            }
        }

        return { positions: finalPositions, delays: delays };
    }

    function generateHeartbeatPositions(count) {
        var positions = sampleHeartPoints(count, false);

        for (var i = positions.length - 1; i > 0; i--) {
            var r = Math.floor(Math.random() * (i + 1));
            var tmp = positions[i];
            positions[i] = positions[r];
            positions[r] = tmp;
        }

        var delays = [];
        var beatPattern = [150, 150, 500];
        var beatIdx = 0;
        var totalDelay = 0;

        for (var j = 0; j < positions.length; j++) {
            totalDelay += beatPattern[beatIdx % beatPattern.length];
            delays.push(totalDelay);
            beatIdx++;
        }

        return { positions: positions, delays: delays };
    }

    // 点在多边形内判定（射线法），用于心形内部均匀撒点
    function pointInPolygon(x, y, poly) {
        var inside = false;
        for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
            var xi = poly[i][0], yi = poly[i][1];
            var xj = poly[j][0], yj = poly[j][1];
            if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
        }
        return inside;
    }

    // 心形内部均匀撒点：旧实现用极坐标 frac 缩放，点会向圆心堆积，中间叠成一坨、四周反而空；
    // 这里随机撒点 + 多边形内判定，得到均匀的实心填充
    function heartInteriorPoints(fillCount, L) {
        var poly = [];
        for (var k = 0; k < 140; k++) {
            var t = k / 140 * 2 * Math.PI;
            poly.push([
                16 * Math.pow(Math.sin(t), 3) * 0.86,
                (-(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - HEART_Y_MID) * 0.86 + HEART_Y_MID
            ]);
        }
        var out = [];
        var tries = 0;
        var maxTries = fillCount * 80 + 300;
        while (out.length < fillCount && tries < maxTries) {
            tries++;
            var rx = (Math.random() * 2 - 1) * 16;
            var ry = HEART_Y_MIN + Math.random() * (HEART_Y_MAX - HEART_Y_MIN);
            if (pointInPolygon(rx, ry, poly)) {
                out.push(toScreen(rx, ry, L));
            }
        }
        return out;
    }

    function generateOutlineFillPositions(count) {
        var L = heartLayout();
        // 轮廓用 spacing 上限的整组卡片，保证是一圈连续的心（间距约 0.62 倍卡宽）
        var outlineCount = count;
        // 内部填充按数量估算，封顶避免小屏叠成一坨
        var fillMax = isCompact ? Math.min(4, TIP_MAX_COMPACT - count) : Math.min(16, TIP_MAX - count);
        var fillCount = clamp(Math.round(count * 0.6), 0, fillMax);

        var outlinePositions = [];
        var step = (2 * Math.PI) / outlineCount;
        for (var i = 0; i < outlineCount; i++) {
            var t = i * step;
            var rawX = 16 * Math.pow(Math.sin(t), 3);
            var rawY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            outlinePositions.push(toScreen(rawX, rawY, L));
        }

        var fillPositions = heartInteriorPoints(fillCount, L);

        var positions = outlinePositions.concat(fillPositions);

        var delays = [];
        for (var d = 0; d < outlinePositions.length; d++) delays.push(d * 200);
        var fillBaseDelay = outlinePositions.length * 200 + 300;
        for (var e = 0; e < fillPositions.length; e++) delays.push(fillBaseDelay + e * 500);

        return { positions: positions, delays: delays };
    }

    function generateRainfallPositions(count) {
        var positions = sampleHeartPoints(count, false);

        for (var i = positions.length - 1; i > 0; i--) {
            var r = Math.floor(Math.random() * (i + 1));
            var tmp = positions[i];
            positions[i] = positions[r];
            positions[r] = tmp;
        }

        var fallDistance = Math.round(clamp(naturalH * 0.3, 120, 260));

        var delays = [];
        for (var j = 0; j < positions.length; j++) {
            delays.push(j * 300);
        }

        return {
            positions: positions,
            delays: delays,
            rainfall: true,
            rainfallFallDistance: fallDistance
        };
    }

    function fadeInMainWindow() {
        setTimeout(function() {
            mainWindow.classList.add('visible');
        }, 100);
    }

    function syncMusicBtn() {
        if (!musicBtn) return;
        var playing = !bgAudio.paused;
        var label = curTrack ? '第' + curTrack + '首' : '';
        musicBtn.classList.toggle('muted', !playing);
        if (musicNo) musicNo.textContent = curTrack ? String(curTrack) : '';
        musicBtn.title = (playing ? '暂停音乐' : '播放音乐') + (label ? '·' + label : '');
        musicBtn.setAttribute('aria-label', musicBtn.title);
    }

    function toggleMusic() {
        userMuted = !userMuted;
        if (userMuted) {
            bgAudio.pause();
        } else {
            bgAudio.play().catch(function(e) {
                console.log('Audio play failed:', e);
            });
        }
        syncMusicBtn();
    }

    function loadPlaylist() {
        if (playlistPromise) return playlistPromise;
        playlistPromise = fetch(METING_API).then(function(r) {
            return r.json();
        }).then(function(list) {
            playlistUrls = (list || []).filter(function(t) { return t && t.url; }).map(function(t) { return t.url; });
            return playlistUrls;
        }).catch(function(e) {
            console.log('Playlist load failed:', e);
            playlistPromise = null;
            return [];
        });
        return playlistPromise;
    }

    function unlockAudio() {
        if (audioUnlocked) return;
        audioUnlocked = true;
        bgAudio.src = SILENT_WAV;
        var p = bgAudio.play();
        if (p && p.catch) p.catch(function() {});
    }

    function playRandomMusic() {
        loadPlaylist().then(function(urls) {
            if (!urls || !urls.length) {
                syncMusicBtn();
                return;
            }
            var idx = Math.floor(Math.random() * urls.length);
            if (urls.length > 1 && lastTrackIdx >= 0) {
                while (idx === lastTrackIdx) idx = Math.floor(Math.random() * urls.length);
            }
            lastTrackIdx = idx;
            curTrack = idx + 1;
            bgAudio.src = urls[idx];
            bgAudio.volume = 0.7;
            if (userMuted) {
                syncMusicBtn();
                return;
            }
            bgAudio.play().catch(function(e) {
                console.log('Audio play failed:', e);
            });
        });
    }

    function stopMusic() {
        bgAudio.pause();
        bgAudio.currentTime = 0;
    }

    function fadeOutAndStart() {
        unlockAudio();
        mainWindow.classList.add('fading-out');
        setTimeout(function() {
            mainWindow.style.display = 'none';
            playRandomMusic();
            startTipWindows();
        }, 500);
    }

    function closeAllWindows() {
        isClosing = true;
        timeouts.forEach(function(t) { clearTimeout(t); });
        timeouts = [];

        wishElements.forEach(function(el) {
            el.style.opacity = '0';
            setTimeout(function() { el.remove(); }, 300);
        });
        wishElements = [];

        if (mainWindow.style.display !== 'none') {
            mainWindow.style.display = 'none';
        }

        stopMusic();
        closeAllBtn.classList.remove('visible');
        if (musicBtn) musicBtn.classList.remove('visible');
        restartBtn.classList.add('visible');
    }

    function restartWishes() {
        restartBtn.classList.remove('visible');
        isClosing = false;
        userMuted = false;
        playRandomMusic();
        startTipWindows();
    }

    function mountBackground() {
        if (bgMounted || !cakeStage) return;
        bgMounted = true;
        import('./cake3d.js').then(function(mod) {
            if (mod && mod.mount) {
                var bg = mod.mount(cakeStage, { scene: isBirthday ? 'cake' : 'star' });
                if (bg) cakeStage.classList.add('on');
            }
        }).catch(function(e) {
            console.log('Background load failed:', e);
        });
    }

    // 卡片高度随文字变化：用实测高度把卡片中心重新对齐到心形点位
    // （点位是按 WISH_H_MIN 这个"平均高度"算出的左上角），并夹在视口内不越界
    function wishTop(el, baseTop) {
        var h = el.offsetHeight || WISH_H_MIN;
        var edge = isCompact ? 12 : 20;
        return clamp(baseTop + (WISH_H_MIN - h) / 2, edge, Math.max(edge, naturalH - h - edge));
    }

    function createRandomTipWindow(index) {
        if (isClosing) return;
        if (!naturalW || naturalW === 0) return;

        var wishText = randomFrom(ACTIVE_WISHES);
        var imgSrc = randomUserImage();
        var bgColor = TIP_BG_COLORS[Math.floor(Math.random() * TIP_BG_COLORS.length)];

        var wishPopup = document.createElement('div');
        wishPopup.className = 'wish-popup';
        // 卡片只展示图片和文字；手机端没有背景模糊，底色调实一点，
        // 避免下层卡片的文字透上来糊成一片
        wishPopup.style.setProperty('--card-tint', isCompact
            ? bgColor.replace(/0\.7\d+\)$/, '0.94)')
            : bgColor);

        var wishImage = null;
        if (imgSrc) {
            wishImage = document.createElement('img');
            wishImage.className = 'wish-image';
            wishImage.src = imgSrc;
            wishImage.alt = '祝福图片';
            wishImage.onerror = function() { this.style.display = 'none'; };
        }

        var wishTextEl = document.createElement('div');
        wishTextEl.className = 'wish-text';
        wishTextEl.textContent = wishText;

        if (wishImage) wishPopup.appendChild(wishImage);
        wishPopup.appendChild(wishTextEl);

        var pos = heartPositions[index % heartPositions.length];
        var targetTop = pos ? pos.y : 0;
        if (pos) wishPopup.style.left = pos.x + 'px';
        if (heartRainfall) {
            wishPopup.style.top = (targetTop - heartRainfallDistance) + 'px';
            wishPopup.style.transition = 'top 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.3s ease, transform 0.3s ease';
        } else {
            wishPopup.style.top = targetTop + 'px';
        }

        wishesContainer.appendChild(wishPopup);
        wishElements.push(wishPopup);

        // 插入 DOM 后才能量到真实高度；按实际高度校正中心，文字多寡都不会让心形跑偏
        targetTop = wishTop(wishPopup, targetTop);
        if (!heartRainfall) wishPopup.style.top = targetTop + 'px';

        requestAnimationFrame(function() {
            if (heartRainfall) {
                requestAnimationFrame(function() {
                    wishPopup.style.top = targetTop + 'px';
                    wishPopup.classList.add('visible');
                });
            } else {
                wishPopup.classList.add('visible');
            }
        });
    }

    function startTipWindows() {
        updateViewport();
        closeAllBtn.classList.add('visible');
        if (musicBtn) musicBtn.classList.add('visible');
        syncMusicBtn();
        mountBackground();
        var count = tipCount();
        var result = generateHeartPositions(count);
        heartPositions = result.positions;
        heartDelays = result.delays || null;
        heartRainfall = result.rainfall || false;
        heartRainfallDistance = result.rainfallFallDistance || 0;

        for (var i = 0; i < count; i++) {
            (function(idx) {
                var delay = heartDelays ? (heartDelays[idx] || idx * TIP_INTERVAL) : idx * TIP_INTERVAL;
                var timeout = setTimeout(function() {
                    if (!isClosing) {
                        createRandomTipWindow(idx);
                    }
                }, delay);
                timeouts.push(timeout);
            })(i);
        }
    }

    startBtn.addEventListener('click', fadeOutAndStart);
    skipBtn.addEventListener('click', closeAllWindows);
    mainCloseBtn.addEventListener('click', closeAllWindows);
    closeAllBtn.addEventListener('click', closeAllWindows);
    restartBtn.addEventListener('click', restartWishes);
    if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
    bgAudio.addEventListener('play', syncMusicBtn);
    bgAudio.addEventListener('pause', syncMusicBtn);
    bgAudio.addEventListener('error', function() {
        if (userMuted || trackRetries >= 5) return;
        trackRetries++;
        playRandomMusic();
    });

    // 旋转屏幕、手机地址栏收起、桌面拖窗口都会重排；防抖避免连续 resize 时卡片乱跳
    function onViewportChange() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            updateViewport();
            if (heartPositions.length === 0) return;

            // 重排时按新视口重新算数量（outline_fill 的总数是轮廓数+填充，不能沿用旧长度）
            var result = generateHeartPositions(tipCount(), currentMode);
            heartPositions = result.positions;
            heartDelays = result.delays || null;
            heartRainfall = result.rainfall || false;
            heartRainfallDistance = result.rainfallFallDistance || 0;
            wishElements.forEach(function(el, i) {
                var pos = heartPositions[i % heartPositions.length];
                if (!pos) return;
                el.style.transition = 'none';
                el.style.left = pos.x + 'px';
                el.style.top = wishTop(el, pos.y) + 'px';
                requestAnimationFrame(function() { el.style.transition = ''; });
            });
        }, 120);
    }

    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', onViewportChange);
    }

    function applySeasonCopy() {
        if (isBirthday) return;
        document.title = '今天也要好好的';
        if (titleText) titleText.textContent = '今日祝福';
        if (greetingText) {
            greetingText.textContent = '';
            // 第一行：今天的小幸运已送达 🌿
            // 整行可换行，只把「送达 🌿」绑成不可断的一段，
            // 窄屏时换行发生在「送达」前，表情不会落单也不会撑出祝福框
            var line1 = document.createElement('span');
            line1.appendChild(document.createTextNode('今天的小幸运已'));
            var tail1 = document.createElement('span');
            tail1.className = 'nb';
            tail1.textContent = '送达 🌿';
            line1.appendChild(tail1);
            // 第二行：随机祝福 + ✨，把祝福最后两字和 ✨ 绑在一起，同样不会落单
            var line2 = document.createElement('span');
            var wish = randomFrom(DAILY_WISHES);
            var cut = Math.max(0, wish.length - 2);
            line2.appendChild(document.createTextNode(wish.slice(0, cut)));
            var spark = document.createElement('span');
            spark.className = 'nb';
            spark.textContent = wish.slice(cut) + ' ✨';
            line2.appendChild(spark);
            greetingText.appendChild(line1);
            greetingText.appendChild(document.createElement('br'));
            greetingText.appendChild(line2);
        }
        startBtn.textContent = '收下祝福';
    }

    function preloadAssets() {
        // 图片来自用户本地图库（dataURL），无需网络预加载
        loadPlaylist();
        import('./cake3d.js').catch(function() {});
    }

    /* =======================================================
       自定义设置弹层 —— 上传图片（可单张替换）+ 编辑祝福语，均存本地
       ======================================================= */
    var settingBox=null, replaceIdx=-1;
    function compressImg(file){
        return new Promise(function(resolve){
            var fr=new FileReader();
            fr.onload=function(){
                var im=new Image();
                im.onload=function(){
                    var max=720, w=im.width, h=im.height;
                    if(w>h){ if(w>max){ h=Math.round(h*max/w); w=max; } }
                    else { if(h>max){ w=Math.round(w*max/h); h=max; } }
                    var c=document.createElement('canvas'); c.width=w; c.height=h;
                    c.getContext('2d').drawImage(im,0,0,w,h);
                    resolve(c.toDataURL('image/jpeg',0.72));
                };
                im.onerror=function(){ resolve(''); };
                im.src=fr.result;
            };
            fr.onerror=function(){ resolve(''); };
            fr.readAsDataURL(file);
        });
    }
    function renderImgGrid(){
        var g=document.getElementById('bsetImgs'); if(!g) return; g.innerHTML='';
        userImages.forEach(function(src,i){
            var cell=document.createElement('label'); cell.className='bs-cell';
            cell.setAttribute('for','bsetFile');
            cell.style.backgroundImage='url('+src+')';
            cell.title='点击替换这张（仅选一张）';
            (function(idx){ cell.addEventListener('click',function(){
                replaceIdx=idx;
                var inp=document.getElementById('bsetFile'); if(inp) inp.multiple=false;
            }); })(i);
            g.appendChild(cell);
        });
        var add=document.createElement('label'); add.className='bs-add'; add.textContent='+';
        add.setAttribute('for','bsetFile'); add.title='添加图片（可多选）';
        add.addEventListener('click',function(){
            replaceIdx=-1;
            var inp=document.getElementById('bsetFile'); if(inp) inp.multiple=true;
        });
        g.appendChild(add);
        document.getElementById('bsetCount').textContent='共 '+userImages.length+' 张';
    }
    function openSetting(){
        if(!settingBox){
            settingBox=document.createElement('div'); settingBox.id='bsetting'; settingBox.hidden=true;
            settingBox.innerHTML=
                '<div class="bs-card">'+
                '<div class="bs-head"><h2>自定义祝福</h2><button class="bs-x" id="bsClose">×</button></div>'+
                '<p class="bs-tip">图片和祝福语都只保存在这台设备的浏览器里，不会上传服务器；清掉站点数据会恢复默认。</p>'+
                '<div class="bs-sec"><b>祝福图片</b><div class="bs-grid" id="bsetImgs"></div>'+
                '<p class="bs-count" id="bsetCount"></p>'+
                '<div class="bs-btns">'+
                '<label class="bs-btn" id="bsPickImgs" title="可一次选择多张">选择图片<input type="file" id="bsetFile" accept="image/*" multiple hidden></label>'+
                '<button class="bs-btn bs-del" id="bsClearImg">清空图片</button>'+
                '</div></div>'+
                '<div class="bs-sec"><b>祝福语</b><p class="bs-tip">一行一句，留空则恢复默认祝福语。</p>'+
                '<textarea id="bsetText" rows="6" placeholder="每行写一句祝福语"></textarea>'+
                '<div class="bs-btns"><button class="bs-btn bs-primary" id="bsSaveTxt">保存祝福语</button></div></div>'+
                '</div>';
            document.body.appendChild(settingBox);
            document.getElementById('bsClose').addEventListener('click',closeSetting);
            document.getElementById('bsPickImgs').addEventListener('click',function(e){
                /* 文件输入框在 label 内部，点格子触发的 input 合成点击会冒泡上来，
                   必须忽略，否则会把单格替换模式重置回多选 */
                if(e.target!==this) return;
                replaceIdx=-1;
                var inp=document.getElementById('bsetFile'); if(inp) inp.multiple=true;
            });
            document.getElementById('bsetFile').addEventListener('change',onPickImgs);
            document.getElementById('bsClearImg').addEventListener('click',function(){
                userImages=[]; storeUserImages(); renderImgGrid(); toast('图片已清空');
            });
            document.getElementById('bsSaveTxt').addEventListener('click',saveWishes);
        }
        /* 输入框始终展示当前生效的祝福语（未自定义时即默认那组），用户可自行删改 */
        document.getElementById('bsetText').value=ACTIVE_WISHES.join('\n');
        renderImgGrid();
        settingBox.hidden=false;
    }
    function closeSetting(){ if(settingBox) settingBox.hidden=true; }
    function toast(msg){
        var t=document.getElementById('bsetToast');
        if(!t){ t=document.createElement('div'); t.id='bsetToast'; document.body.appendChild(t); }
        t.textContent=msg; t.classList.add('on');
        clearTimeout(t._t); t._t=setTimeout(function(){ t.classList.remove('on'); },1600);
    }
    function onPickImgs(e){
        var files=Array.prototype.slice.call(e.target.files||[]); e.target.value='';
        if(!files.length) return;
        /* 从某一格点进来：replaceIdx>=0 → 只替换那一张（取选中的第一张） */
        if(replaceIdx>=0){
            var idx=replaceIdx; replaceIdx=-1;
            if(!files[0]) return;
            toast('处理中…');
            compressImg(files[0]).then(function(d){
                if(!d){ toast('这张图片读取失败，换一张试试'); return; }
                userImages[idx]=d; storeUserImages(); renderImgGrid(); toast('已替换第 '+(idx+1)+' 张');
            });
            return;
        }
        toast('处理中…');
        var chain=Promise.resolve();
        files.forEach(function(file){
            chain=chain.then(function(){ return compressImg(file).then(function(d){
                if(d){ userImages.push(d); storeUserImages(); renderImgGrid(); }
            }); });
        });
        chain.then(function(){ toast('已保存 '+userImages.length+' 张'); });
    }
    function saveWishes(){
        var raw=document.getElementById('bsetText').value||'';
        var list=raw.split(/\r?\n/).map(function(s){ return s.trim(); }).filter(Boolean);
        if(!list.length){
            try{ localStorage.removeItem(TXT_KEY); }catch(e){}
            ACTIVE_WISHES=isBirthday?BIRTHDAY_WISHES:DAILY_WISHES;
            document.getElementById('bsetText').value=ACTIVE_WISHES.join('\n');
            toast('已恢复默认祝福语');
        }else{
            storeUserWishes(list); ACTIVE_WISHES=list;
            toast('已保存 '+list.length+' 句祝福语');
        }
    }
    /* 入口按钮：主窗口标题栏 + 常驻浮动按钮（主窗口关闭后仍可打开） */
    var setBtn=document.getElementById('bsetBtn');
    if(setBtn) setBtn.addEventListener('click',openSetting);
    var fab=document.createElement('button');
    fab.id='bsetFab'; fab.type='button'; fab.title='自定义图片和祝福语'; fab.setAttribute('aria-label','自定义图片和祝福语');
    fab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 17l5-4 3.5 3 3-2.5L20 18"/></svg><span class="fab-txt">自定义图片/祝福</span>';
    fab.addEventListener('click',openSetting);
    document.body.appendChild(fab);
    /* 首次打开页面时自动弹出一次自定义面板（仅未自定义过且未看过时） */
    var seenKey='birthday-setup-seen-v1', seen=false;
    try{ seen=localStorage.getItem(seenKey)==='1'; }catch(e){}
    if(!seen && !hasUserImages() && !loadUserWishes()){
        try{ localStorage.setItem(seenKey,'1'); }catch(e){}
        setTimeout(function(){ openSetting(); },600);
    }else if(!hasUserImages()){
        /* 已看过引导但还没上传图片时，轻提示一次（提示本身也可点） */
        var hint=document.createElement('button');
        hint.className='bset-hint'; hint.type='button';
        hint.textContent='点这里上传自己的图片和祝福语';
        hint.addEventListener('click',function(){ hint.classList.remove('on'); openSetting(); });
        document.body.appendChild(hint);
        setTimeout(function(){ hint.classList.add('on'); },3000);
        setTimeout(function(){ hint.classList.remove('on'); },9000);
    }

    applySeasonCopy();

    updateViewport();
    preloadAssets();
    fadeInMainWindow();
})();