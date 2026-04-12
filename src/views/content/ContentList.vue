<template>
  <div class="content-list-container">
    <div class="content-header">
      <div class="header-top">
        <el-button @click="goBack" icon="ArrowLeft">返回主页</el-button>
        <h1>诗词文库</h1>
      </div>
      <div class="filter-section">
        <el-select v-model="selectedGrade" placeholder="选择年级" @change="handleFilterChange">
          <el-option label="全部年级" value="0" />
          <el-option label="一年级" value="1" />
          <el-option label="二年级" value="2" />
          <el-option label="三年级" value="3" />
          <el-option label="四年级" value="4" />
          <el-option label="五年级" value="5" />
          <el-option label="六年级" value="6" />
        </el-select>
        <el-select v-model="selectedType" placeholder="选择类型" @change="handleFilterChange">
          <el-option label="诗词" value="poem" />
          <el-option label="文言文" value="classical" />
        </el-select>
      </div>
    </div>
    
    <div class="content-tabs">
      <el-tabs v-model="activeTab" @tab-click="handleTabClick">
        <el-tab-pane label="诗词" name="poem">
          <div class="poem-list">
            <div v-for="poem in filteredPoems" :key="poem.id" class="poem-card">
              <h3>{{ poem.title }}</h3>
              <p class="author">{{ poem.author }} - {{ poem.dynasty }}</p>
              <p class="content-preview">{{ poem.content.substring(0, 50) }}...</p>
              <div class="card-footer">
                <span class="grade-tag">年级: {{ poem.grade }}</span>
                <span class="unit-tag">单元: {{ poem.unit }}</span>
                <el-button type="primary" size="small" @click="goToPoemDetail(poem.id)">查看详情</el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="文言文" name="classical">
          <div class="classical-list">
            <div v-for="classical in filteredClassicals" :key="classical.id" class="classical-card">
              <h3>{{ classical.title }}</h3>
              <p class="author">{{ classical.author }} - {{ classical.dynasty }}</p>
              <p class="content-preview">{{ classical.content.substring(0, 50) }}...</p>
              <div class="card-footer">
                <span class="grade-tag">年级: {{ classical.grade }}</span>
                <span class="unit-tag">单元: {{ classical.unit }}</span>
                <el-button type="primary" size="small" @click="goToClassicalDetail(classical.id)">查看详情</el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { contentApi } from '../../services/api'
import { useContentStore } from '../../store'

const router = useRouter()
const contentStore = useContentStore()

const selectedGrade = ref('0')
const selectedType = ref('poem')
const activeTab = ref('poem')

// 模拟数据 - 人教版小学语文教材所有古诗词
const poems = ref([
  // 一年级上册
  {
    id: 1,
    title: '咏鹅',
    author: '骆宾王',
    dynasty: '唐',
    content: '鹅，鹅，鹅，曲项向天歌。白毛浮绿水，红掌拨清波。',
    grade: 1,
    unit: 1
  },
  {
    id: 2,
    title: '江南',
    author: '汉乐府',
    dynasty: '汉',
    content: '江南可采莲，莲叶何田田。鱼戏莲叶间。鱼戏莲叶东，鱼戏莲叶西，鱼戏莲叶南，鱼戏莲叶北。',
    grade: 1,
    unit: 2
  },
  {
    id: 3,
    title: '画',
    author: '王维',
    dynasty: '唐',
    content: '远看山有色，近听水无声。春去花还在，人来鸟不惊。',
    grade: 1,
    unit: 3
  },
  {
    id: 4,
    title: '悯农·其二',
    author: '李绅',
    dynasty: '唐',
    content: '锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。',
    grade: 1,
    unit: 4
  },
  {
    id: 5,
    title: '古朗月行（节选）',
    author: '李白',
    dynasty: '唐',
    content: '小时不识月，呼作白玉盘。又疑瑶台镜，飞在青云端。',
    grade: 1,
    unit: 5
  },
  {
    id: 6,
    title: '风',
    author: '李峤',
    dynasty: '唐',
    content: '解落三秋叶，能开二月花。过江千尺浪，入竹万竿斜。',
    grade: 1,
    unit: 6
  },
  
  // 一年级下册
  {
    id: 7,
    title: '春晓',
    author: '孟浩然',
    dynasty: '唐',
    content: '春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。',
    grade: 1,
    unit: 7
  },
  {
    id: 8,
    title: '赠汪伦',
    author: '李白',
    dynasty: '唐',
    content: '李白乘舟将欲行，忽闻岸上踏歌声。桃花潭水深千尺，不及汪伦送我情。',
    grade: 1,
    unit: 8
  },
  {
    id: 9,
    title: '静夜思',
    author: '李白',
    dynasty: '唐',
    content: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
    grade: 1,
    unit: 9
  },
  {
    id: 10,
    title: '寻隐者不遇',
    author: '贾岛',
    dynasty: '唐',
    content: '松下问童子，言师采药去。只在此山中，云深不知处。',
    grade: 1,
    unit: 10
  },
  {
    id: 11,
    title: '池上',
    author: '白居易',
    dynasty: '唐',
    content: '小娃撑小艇，偷采白莲回。不解藏踪迹，浮萍一道开。',
    grade: 1,
    unit: 11
  },
  {
    id: 12,
    title: '小池',
    author: '杨万里',
    dynasty: '宋',
    content: '泉眼无声惜细流，树阴照水爱晴柔。小荷才露尖尖角，早有蜻蜓立上头。',
    grade: 1,
    unit: 12
  },
  {
    id: 13,
    title: '画鸡',
    author: '唐寅',
    dynasty: '明',
    content: '头上红冠不用裁，满身雪白走将来。平生不敢轻言语，一叫千门万户开。',
    grade: 1,
    unit: 13
  },
  
  // 二年级上册
  {
    id: 14,
    title: '梅花',
    author: '王安石',
    dynasty: '宋',
    content: '墙角数枝梅，凌寒独自开。遥知不是雪，为有暗香来。',
    grade: 2,
    unit: 1
  },
  {
    id: 15,
    title: '小儿垂钓',
    author: '胡令能',
    dynasty: '唐',
    content: '蓬头稚子学垂纶，侧坐莓苔草映身。路人借问遥招手，怕得鱼惊不应人。',
    grade: 2,
    unit: 2
  },
  {
    id: 16,
    title: '登鹳雀楼',
    author: '王之涣',
    dynasty: '唐',
    content: '白日依山尽，黄河入海流。欲穷千里目，更上一层楼。',
    grade: 2,
    unit: 3
  },
  {
    id: 17,
    title: '望庐山瀑布',
    author: '李白',
    dynasty: '唐',
    content: '日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。',
    grade: 2,
    unit: 4
  },
  {
    id: 18,
    title: '江雪',
    author: '柳宗元',
    dynasty: '唐',
    content: '千山鸟飞绝，万径人踪灭。孤舟蓑笠翁，独钓寒江雪。',
    grade: 2,
    unit: 5
  },
  {
    id: 19,
    title: '夜宿山寺',
    author: '李白',
    dynasty: '唐',
    content: '危楼高百尺，手可摘星辰。不敢高声语，恐惊天上人。',
    grade: 2,
    unit: 6
  },
  {
    id: 20,
    title: '敕勒歌',
    author: '佚名',
    dynasty: '北朝民歌',
    content: '敕勒川，阴山下。天似穹庐，笼盖四野。天苍苍，野茫茫，风吹草低见牛羊。',
    grade: 2,
    unit: 7
  },
  
  // 二年级下册
  {
    id: 21,
    title: '村居',
    author: '高鼎',
    dynasty: '清',
    content: '草长莺飞二月天，拂堤杨柳醉春烟。儿童散学归来早，忙趁东风放纸鸢。',
    grade: 2,
    unit: 8
  },
  {
    id: 22,
    title: '咏柳',
    author: '贺知章',
    dynasty: '唐',
    content: '碧玉妆成一树高，万条垂下绿丝绦。不知细叶谁裁出，二月春风似剪刀。',
    grade: 2,
    unit: 9
  },
  {
    id: 23,
    title: '赋得古原草送别',
    author: '白居易',
    dynasty: '唐',
    content: '离离原上草，一岁一枯荣。野火烧不尽，春风吹又生。远芳侵古道，晴翠接荒城。又送王孙去，萋萋满别情。',
    grade: 2,
    unit: 10
  },
  {
    id: 24,
    title: '晓出净慈寺送林子方',
    author: '杨万里',
    dynasty: '宋',
    content: '毕竟西湖六月中，风光不与四时同。接天莲叶无穷碧，映日荷花别样红。',
    grade: 2,
    unit: 11
  },
  {
    id: 25,
    title: '绝句',
    author: '杜甫',
    dynasty: '唐',
    content: '两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。',
    grade: 2,
    unit: 12
  },
  {
    id: 26,
    title: '悯农·其一',
    author: '李绅',
    dynasty: '唐',
    content: '春种一粒粟，秋收万颗子。四海无闲田，农夫犹饿死。',
    grade: 2,
    unit: 13
  },
  {
    id: 27,
    title: '舟夜书所见',
    author: '查慎行',
    dynasty: '清',
    content: '月黑见渔灯，孤光一点萤。微微风簇浪，散作满河星。',
    grade: 2,
    unit: 14
  },
  
  // 三年级上册
  {
    id: 28,
    title: '所见',
    author: '袁枚',
    dynasty: '清',
    content: '牧童骑黄牛，歌声振林樾。意欲捕鸣蝉，忽然闭口立。',
    grade: 3,
    unit: 1
  },
  {
    id: 29,
    title: '山行',
    author: '杜牧',
    dynasty: '唐',
    content: '远上寒山石径斜，白云生处有人家。停车坐爱枫林晚，霜叶红于二月花。',
    grade: 3,
    unit: 2
  },
  {
    id: 30,
    title: '赠刘景文',
    author: '苏轼',
    dynasty: '宋',
    content: '荷尽已无擎雨盖，菊残犹有傲霜枝。一年好景君须记，最是橙黄橘绿时。',
    grade: 3,
    unit: 3
  },
  {
    id: 31,
    title: '夜书所见',
    author: '叶绍翁',
    dynasty: '宋',
    content: '萧萧梧叶送寒声，江上秋风动客情。知有儿童挑促织，夜深篱落一灯明。',
    grade: 3,
    unit: 4
  },
  {
    id: 32,
    title: '望天门山',
    author: '李白',
    dynasty: '唐',
    content: '天门中断楚江开，碧水东流至此回。两岸青山相对出，孤帆一片日边来。',
    grade: 3,
    unit: 5
  },
  {
    id: 33,
    title: '饮湖上初晴后雨',
    author: '苏轼',
    dynasty: '宋',
    content: '水光潋滟晴方好，山色空蒙雨亦奇。欲把西湖比西子，淡妆浓抹总相宜。',
    grade: 3,
    unit: 6
  },
  {
    id: 34,
    title: '望洞庭',
    author: '刘禹锡',
    dynasty: '唐',
    content: '湖光秋月两相和，潭面无风镜未磨。遥望洞庭山水翠，白银盘里一青螺。',
    grade: 3,
    unit: 7
  },
  {
    id: 35,
    title: '早发白帝城',
    author: '李白',
    dynasty: '唐',
    content: '朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。',
    grade: 3,
    unit: 8
  },
  {
    id: 36,
    title: '采莲曲',
    author: '王昌龄',
    dynasty: '唐',
    content: '荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。',
    grade: 3,
    unit: 9
  },
  
  // 三年级下册
  {
    id: 37,
    title: '绝句·迟日江山丽',
    author: '杜甫',
    dynasty: '唐',
    content: '迟日江山丽，春风花草香。泥融飞燕子，沙暖睡鸳鸯。',
    grade: 3,
    unit: 10
  },
  {
    id: 38,
    title: '惠崇春江晚景',
    author: '苏轼',
    dynasty: '宋',
    content: '竹外桃花三两枝，春江水暖鸭先知。蒌蒿满地芦芽短，正是河豚欲上时。',
    grade: 3,
    unit: 11
  },
  {
    id: 39,
    title: '三衢道中',
    author: '曾几',
    dynasty: '宋',
    content: '梅子黄时日日晴，小溪泛尽却山行。绿阴不减来时路，添得黄鹂四五声。',
    grade: 3,
    unit: 12
  },
  {
    id: 40,
    title: '忆江南·江南好',
    author: '白居易',
    dynasty: '唐',
    content: '江南好，风景旧曾谙。日出江花红胜火，春来江水绿如蓝。能不忆江南？',
    grade: 3,
    unit: 13
  },
  {
    id: 41,
    title: '元日',
    author: '王安石',
    dynasty: '宋',
    content: '爆竹声中一岁除，春风送暖入屠苏。千门万户曈曈日，总把新桃换旧符。',
    grade: 3,
    unit: 14
  },
  {
    id: 42,
    title: '清明',
    author: '杜牧',
    dynasty: '唐',
    content: '清明时节雨纷纷，路上行人欲断魂。借问酒家何处有？牧童遥指杏花村。',
    grade: 3,
    unit: 15
  },
  {
    id: 43,
    title: '九月九日忆山东兄弟',
    author: '王维',
    dynasty: '唐',
    content: '独在异乡为异客，每逢佳节倍思亲。遥知兄弟登高处，遍插茱萸少一人。',
    grade: 3,
    unit: 16
  },
  {
    id: 44,
    title: '滁州西涧',
    author: '韦应物',
    dynasty: '唐',
    content: '独怜幽草涧边生，上有黄鹂深树鸣。春潮带雨晚来急，野渡无人舟自横。',
    grade: 3,
    unit: 17
  },
  {
    id: 45,
    title: '大林寺桃花',
    author: '白居易',
    dynasty: '唐',
    content: '人间四月芳菲尽，山寺桃花始盛开。长恨春归无觅处，不知转入此中来。',
    grade: 3,
    unit: 18
  },
  
  // 四年级上册
  {
    id: 46,
    title: '鹿柴',
    author: '王维',
    dynasty: '唐',
    content: '空山不见人，但闻人语响。返景入深林，复照青苔上。',
    grade: 4,
    unit: 1
  },
  {
    id: 47,
    title: '暮江吟',
    author: '白居易',
    dynasty: '唐',
    content: '一道残阳铺水中，半江瑟瑟半江红。可怜九月初三夜，露似真珠月似弓。',
    grade: 4,
    unit: 2
  },
  {
    id: 48,
    title: '题西林壁',
    author: '苏轼',
    dynasty: '宋',
    content: '横看成岭侧成峰，远近高低各不同。不识庐山真面目，只缘身在此山中。',
    grade: 4,
    unit: 3
  },
  {
    id: 49,
    title: '雪梅',
    author: '卢梅坡',
    dynasty: '宋',
    content: '梅雪争春未肯降，骚人阁笔费评章。梅须逊雪三分白，雪却输梅一段香。',
    grade: 4,
    unit: 4
  },
  {
    id: 50,
    title: '嫦娥',
    author: '李商隐',
    dynasty: '唐',
    content: '云母屏风烛影深，长河渐落晓星沉。嫦娥应悔偷灵药，碧海青天夜夜心。',
    grade: 4,
    unit: 5
  },
  {
    id: 51,
    title: '出塞',
    author: '王昌龄',
    dynasty: '唐',
    content: '秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。',
    grade: 4,
    unit: 6
  },
  {
    id: 52,
    title: '凉州词',
    author: '王翰',
    dynasty: '唐',
    content: '葡萄美酒夜光杯，欲饮琵琶马上催。醉卧沙场君莫笑，古来征战几人回？',
    grade: 4,
    unit: 7
  },
  {
    id: 53,
    title: '夏日绝句',
    author: '李清照',
    dynasty: '宋',
    content: '生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。',
    grade: 4,
    unit: 8
  },
  {
    id: 54,
    title: '别董大',
    author: '高适',
    dynasty: '唐',
    content: '千里黄云白日曛，北风吹雁雪纷纷。莫愁前路无知己，天下谁人不识君？',
    grade: 4,
    unit: 9
  },
  
  // 四年级下册
  {
    id: 55,
    title: '宿新市徐公店',
    author: '杨万里',
    dynasty: '宋',
    content: '篱落疏疏一径深，树头新绿未成阴。儿童急走追黄蝶，飞入菜花无处寻。',
    grade: 4,
    unit: 10
  },
  {
    id: 56,
    title: '四时田园杂兴·其二十五',
    author: '范成大',
    dynasty: '宋',
    content: '梅子金黄杏子肥，麦花雪白菜花稀。日长篱落无人过，惟有蜻蜓蛱蝶飞。',
    grade: 4,
    unit: 11
  },
  {
    id: 57,
    title: '清平乐·村居',
    author: '辛弃疾',
    dynasty: '宋',
    content: '茅檐低小，溪上青青草。醉里吴音相媚好，白发谁家翁媪？大儿锄豆溪东，中儿正织鸡笼。最喜小儿亡赖，溪头卧剥莲蓬。',
    grade: 4,
    unit: 12
  },
  {
    id: 58,
    title: '卜算子·咏梅',
    author: '毛泽东',
    dynasty: '现代',
    content: '风雨送春归，飞雪迎春到。已是悬崖百丈冰，犹有花枝俏。俏也不争春，只把春来报。待到山花烂漫时，她在丛中笑。',
    grade: 4,
    unit: 13
  },
  {
    id: 59,
    title: '蜂',
    author: '罗隐',
    dynasty: '唐',
    content: '不论平地与山尖，无限风光尽被占。采得百花成蜜后，为谁辛苦为谁甜？',
    grade: 4,
    unit: 14
  },
  {
    id: 60,
    title: '独坐敬亭山',
    author: '李白',
    dynasty: '唐',
    content: '众鸟高飞尽，孤云独去闲。相看两不厌，只有敬亭山。',
    grade: 4,
    unit: 15
  },
  {
    id: 61,
    title: '芙蓉楼送辛渐',
    author: '王昌龄',
    dynasty: '唐',
    content: '寒雨连江夜入吴，平明送客楚山孤。洛阳亲友如相问，一片冰心在玉壶。',
    grade: 4,
    unit: 16
  },
  {
    id: 62,
    title: '塞下曲',
    author: '卢纶',
    dynasty: '唐',
    content: '月黑雁飞高，单于夜遁逃。欲将轻骑逐，大雪满弓刀。',
    grade: 4,
    unit: 17
  },
  {
    id: 63,
    title: '墨梅',
    author: '王冕',
    dynasty: '元',
    content: '我家洗砚池头树，朵朵花开淡墨痕。不要人夸好颜色，只留清气满乾坤。',
    grade: 4,
    unit: 18
  },
  
  // 五年级上册
  {
    id: 64,
    title: '乞巧',
    author: '林杰',
    dynasty: '唐',
    content: '七夕今宵看碧霄，牵牛织女渡河桥。家家乞巧望秋月，穿尽红丝几万条。',
    grade: 5,
    unit: 1
  },
  {
    id: 65,
    title: '示儿',
    author: '陆游',
    dynasty: '宋',
    content: '死去元知万事空，但悲不见九州同。王师北定中原日，家祭无忘告乃翁。',
    grade: 5,
    unit: 2
  },
  {
    id: 66,
    title: '题临安邸',
    author: '林升',
    dynasty: '宋',
    content: '山外青山楼外楼，西湖歌舞几时休？暖风熏得游人醉，直把杭州作汴州。',
    grade: 5,
    unit: 3
  },
  {
    id: 67,
    title: '己亥杂诗',
    author: '龚自珍',
    dynasty: '清',
    content: '九州生气恃风雷，万马齐喑究可哀。我劝天公重抖擞，不拘一格降人材。',
    grade: 5,
    unit: 4
  },
  {
    id: 68,
    title: '山居秋暝',
    author: '王维',
    dynasty: '唐',
    content: '空山新雨后，天气晚来秋。明月松间照，清泉石上流。竹喧归浣女，莲动下渔舟。随意春芳歇，王孙自可留。',
    grade: 5,
    unit: 5
  },
  {
    id: 69,
    title: '枫桥夜泊',
    author: '张继',
    dynasty: '唐',
    content: '月落乌啼霜满天，江枫渔火对愁眠。姑苏城外寒山寺，夜半钟声到客船。',
    grade: 5,
    unit: 6
  },
  {
    id: 70,
    title: '长相思·山一程',
    author: '纳兰性德',
    dynasty: '清',
    content: '山一程，水一程，身向榆关那畔行，夜深千帐灯。风一更，雪一更，聒碎乡心梦不成，故园无此声。',
    grade: 5,
    unit: 7
  },
  {
    id: 71,
    title: '渔歌子·西塞山前白鹭飞',
    author: '张志和',
    dynasty: '唐',
    content: '西塞山前白鹭飞，桃花流水鳜鱼肥。青箬笠，绿蓑衣，斜风细雨不须归。',
    grade: 5,
    unit: 8
  },
  {
    id: 72,
    title: '观书有感二首·其一',
    author: '朱熹',
    dynasty: '宋',
    content: '半亩方塘一鉴开，天光云影共徘徊。问渠那得清如许？为有源头活水来。',
    grade: 5,
    unit: 9
  },
  {
    id: 73,
    title: '观书有感二首·其二',
    author: '朱熹',
    dynasty: '宋',
    content: '昨夜江边春水生，蒙冲巨舰一毛轻。向来枉费推移力，此日中流自在行。',
    grade: 5,
    unit: 10
  },
  
  // 五年级下册
  {
    id: 74,
    title: '四时田园杂兴·其三十一',
    author: '范成大',
    dynasty: '宋',
    content: '昼出耘田夜绩麻，村庄儿女各当家。童孙未解供耕织，也傍桑阴学种瓜。',
    grade: 5,
    unit: 11
  },
  {
    id: 75,
    title: '稚子弄冰',
    author: '杨万里',
    dynasty: '宋',
    content: '稚子金盆脱晓冰，彩丝穿取当银钲。敲成玉磬穿林响，忽作玻璃碎地声。',
    grade: 5,
    unit: 12
  },
  {
    id: 76,
    title: '村晚',
    author: '雷震',
    dynasty: '宋',
    content: '草满池塘水满陂，山衔落日浸寒漪。牧童归去横牛背，短笛无腔信口吹。',
    grade: 5,
    unit: 13
  },
  {
    id: 77,
    title: '鸟鸣涧',
    author: '王维',
    dynasty: '唐',
    content: '人闲桂花落，夜静春山空。月出惊山鸟，时鸣春涧中。',
    grade: 5,
    unit: 14
  },
  {
    id: 78,
    title: '从军行',
    author: '王昌龄',
    dynasty: '唐',
    content: '青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。',
    grade: 5,
    unit: 15
  },
  {
    id: 79,
    title: '送元二使安西',
    author: '王维',
    dynasty: '唐',
    content: '渭城朝雨浥轻尘，客舍青青柳色新。劝君更尽一杯酒，西出阳关无故人。',
    grade: 5,
    unit: 16
  },
  {
    id: 80,
    title: '秋夜将晓出篱门迎凉有感',
    author: '陆游',
    dynasty: '宋',
    content: '三万里河东入海，五千仞岳上摩天。遗民泪尽胡尘里，南望王师又一年。',
    grade: 5,
    unit: 17
  },
  {
    id: 81,
    title: '凉州词',
    author: '王之涣',
    dynasty: '唐',
    content: '黄河远上白云间，一片孤城万仞山。羌笛何须怨杨柳，春风不度玉门关。',
    grade: 5,
    unit: 18
  },
  {
    id: 82,
    title: '黄鹤楼送孟浩然之广陵',
    author: '李白',
    dynasty: '唐',
    content: '故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。',
    grade: 5,
    unit: 19
  },
  {
    id: 83,
    title: '乡村四月',
    author: '翁卷',
    dynasty: '宋',
    content: '绿遍山原白满川，子规声里雨如烟。乡村四月闲人少，才了蚕桑又插田。',
    grade: 5,
    unit: 20
  },
  
  // 六年级上册
  {
    id: 84,
    title: '宿建德江',
    author: '孟浩然',
    dynasty: '唐',
    content: '移舟泊烟渚，日暮客愁新。野旷天低树，江清月近人。',
    grade: 6,
    unit: 1
  },
  {
    id: 85,
    title: '六月二十七日望湖楼醉书',
    author: '苏轼',
    dynasty: '宋',
    content: '黑云翻墨未遮山，白雨跳珠乱入船。卷地风来忽吹散，望湖楼下水如天。',
    grade: 6,
    unit: 2
  },
  {
    id: 86,
    title: '西江月·夜行黄沙道中',
    author: '辛弃疾',
    dynasty: '宋',
    content: '明月别枝惊鹊，清风半夜鸣蝉。稻花香里说丰年，听取蛙声一片。七八个星天外，两三点雨山前。旧时茅店社林边，路转溪桥忽见。',
    grade: 6,
    unit: 3
  },
  {
    id: 87,
    title: '过故人庄',
    author: '孟浩然',
    dynasty: '唐',
    content: '故人具鸡黍，邀我至田家。绿树村边合，青山郭外斜。开轩面场圃，把酒话桑麻。待到重阳日，还来就菊花。',
    grade: 6,
    unit: 4
  },
  {
    id: 88,
    title: '七律·长征',
    author: '毛泽东',
    dynasty: '现代',
    content: '红军不怕远征难，万水千山只等闲。五岭逶迤腾细浪，乌蒙磅礴走泥丸。金沙水拍云崖暖，大渡桥横铁索寒。更喜岷山千里雪，三军过后尽开颜。',
    grade: 6,
    unit: 5
  },
  {
    id: 89,
    title: '春日',
    author: '朱熹',
    dynasty: '宋',
    content: '胜日寻芳泗水滨，无边光景一时新。等闲识得东风面，万紫千红总是春。',
    grade: 6,
    unit: 6
  },
  {
    id: 90,
    title: '回乡偶书',
    author: '贺知章',
    dynasty: '唐',
    content: '少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。',
    grade: 6,
    unit: 7
  },
  {
    id: 91,
    title: '浪淘沙·九曲黄河万里沙',
    author: '刘禹锡',
    dynasty: '唐',
    content: '九曲黄河万里沙，浪淘风簸自天涯。如今直上银河去，同到牵牛织女家。',
    grade: 6,
    unit: 8
  },
  {
    id: 92,
    title: '江南春',
    author: '杜牧',
    dynasty: '唐',
    content: '千里莺啼绿映红，水村山郭酒旗风。南朝四百八十寺，多少楼台烟雨中。',
    grade: 6,
    unit: 9
  },
  {
    id: 93,
    title: '书湖阴先生壁',
    author: '王安石',
    dynasty: '宋',
    content: '茅檐长扫净无苔，花木成畦手自栽。一水护田将绿绕，两山排闼送青来。',
    grade: 6,
    unit: 10
  },
  
  // 六年级下册
  {
    id: 94,
    title: '寒食',
    author: '韩翃',
    dynasty: '唐',
    content: '春城无处不飞花，寒食东风御柳斜。日暮汉宫传蜡烛，轻烟散入五侯家。',
    grade: 6,
    unit: 11
  },
  {
    id: 95,
    title: '迢迢牵牛星',
    author: '佚名',
    dynasty: '汉乐府',
    content: '迢迢牵牛星，皎皎河汉女。纤纤擢素手，札札弄机杼。终日不成章，泣涕零如雨。河汉清且浅，相去复几许。盈盈一水间，脉脉不得语。',
    grade: 6,
    unit: 12
  },
  {
    id: 96,
    title: '十五夜望月',
    author: '王建',
    dynasty: '唐',
    content: '中庭地白树栖鸦，冷露无声湿桂花。今夜月明人尽望，不知秋思落谁家。',
    grade: 6,
    unit: 13
  },
  {
    id: 97,
    title: '长歌行',
    author: '汉乐府',
    dynasty: '汉',
    content: '青青园中葵，朝露待日晞。阳春布德泽，万物生光辉。常恐秋节至，焜黄华叶衰。百川东到海，何时复西归？少壮不努力，老大徒伤悲！',
    grade: 6,
    unit: 14
  },
  {
    id: 98,
    title: '马诗',
    author: '李贺',
    dynasty: '唐',
    content: '大漠沙如雪，燕山月似钩。何当金络脑，快走踏清秋。',
    grade: 6,
    unit: 15
  },
  {
    id: 99,
    title: '石灰吟',
    author: '于谦',
    dynasty: '明',
    content: '千锤万凿出深山，烈火焚烧若等闲。粉身碎骨浑不怕，要留清白在人间。',
    grade: 6,
    unit: 16
  },
  {
    id: 100,
    title: '竹石',
    author: '郑燮',
    dynasty: '清',
    content: '咬定青山不放松，立根原在破岩中。千磨万击还坚劲，任尔东西南北风。',
    grade: 6,
    unit: 17
  },
  {
    id: 101,
    title: '春夜喜雨',
    author: '杜甫',
    dynasty: '唐',
    content: '好雨知时节，当春乃发生。随风潜入夜，润物细无声。野径云俱黑，江船火独明。晓看红湿处，花重锦官城。',
    grade: 6,
    unit: 18
  },
  {
    id: 102,
    title: '闻官军收河南河北',
    author: '杜甫',
    dynasty: '唐',
    content: '剑外忽传收蓟北，初闻涕泪满衣裳。却看妻子愁何在，漫卷诗书喜欲狂。白日放歌须纵酒，青春作伴好还乡。即从巴峡穿巫峡，便下襄阳向洛阳。',
    grade: 6,
    unit: 19
  },
  {
    id: 103,
    title: '早春呈水部张十八员外',
    author: '韩愈',
    dynasty: '唐',
    content: '天街小雨润如酥，草色遥看近却无。最是一年春好处，绝胜烟柳满皇都。',
    grade: 6,
    unit: 20
  },
  {
    id: 104,
    title: '江上渔者',
    author: '范仲淹',
    dynasty: '宋',
    content: '江上往来人，但爱鲈鱼美。君看一叶舟，出没风波里。',
    grade: 6,
    unit: 21
  },
  {
    id: 105,
    title: '泊船瓜洲',
    author: '王安石',
    dynasty: '宋',
    content: '京口瓜洲一水间，钟山只隔数重山。春风又绿江南岸，明月何时照我还。',
    grade: 6,
    unit: 22
  },
  {
    id: 106,
    title: '游园不值',
    author: '叶绍翁',
    dynasty: '宋',
    content: '应怜屐齿印苍苔，小扣柴扉久不开。春色满园关不住，一枝红杏出墙来。',
    grade: 6,
    unit: 23
  },
  {
    id: 107,
    title: '卜算子·送鲍浩然之浙东',
    author: '王观',
    dynasty: '宋',
    content: '水是眼波横，山是眉峰聚。欲问行人去那边？眉眼盈盈处。才始送春归，又送君归去。若到江南赶上春，千万和春住。',
    grade: 6,
    unit: 24
  },
  {
    id: 108,
    title: '浣溪沙·游蕲水清泉寺',
    author: '苏轼',
    dynasty: '宋',
    content: '游蕲水清泉寺，寺临兰溪，溪水西流。山下兰芽短浸溪，松间沙路净无泥，萧萧暮雨子规啼。谁道人生无再少？门前流水尚能西！休将白发唱黄鸡。',
    grade: 6,
    unit: 25
  },
  {
    id: 109,
    title: '清平乐·春归何处',
    author: '黄庭坚',
    dynasty: '宋',
    content: '春归何处？寂寞无行路。若有人知春去处，唤取归来同住。春无踪迹谁知？除非问取黄鹂。百啭无人能解，因风飞过蔷薇。',
    grade: 6,
    unit: 26
  }
])

const classicals = ref([
  // 三年级
  {
    id: 1,
    title: '司马光',
    author: '司马光',
    dynasty: '宋',
    content: '群儿戏于庭，一儿登瓮，足跌没水中。众皆弃去，光持石击瓮破之，水迸，儿得活。',
    grade: 3,
    unit: 4
  },
  
  // 四年级
  {
    id: 2,
    title: '囊萤夜读',
    author: '房玄龄',
    dynasty: '唐',
    content: '胤恭勤不倦，博学多通。家贫不常得油，夏月则练囊盛数十萤火以照书，以夜继日焉。',
    grade: 4,
    unit: 3
  },
  {
    id: 3,
    title: '铁杵成针',
    author: '祝穆',
    dynasty: '宋',
    content: '磨针溪，在象耳山下。世传李太白读书山中，未成，弃去。过是溪，逢老媪方磨铁杵，问之，曰："欲作针。"太白感其意，还卒业。',
    grade: 4,
    unit: 3
  },
  {
    id: 4,
    title: '精卫填海',
    author: '佚名',
    dynasty: '《山海经》',
    content: '炎帝之少女，名曰女娃。女娃游于东海，溺而不返，故为精卫，常衔西山之木石，以堙于东海。',
    grade: 4,
    unit: 5
  },
  {
    id: 5,
    title: '王戎不取道旁李',
    author: '佚名',
    dynasty: '《世说新语》',
    content: '王戎七岁，尝与诸小儿游。看道边李树多子折枝，诸儿竞走取之，唯戎不动。人问之，答曰："树在道边而多子，此必苦李。"取之，信然。',
    grade: 4,
    unit: 8
  },
  
  // 五年级
  {
    id: 6,
    title: '论语',
    author: '孔子',
    dynasty: '春秋',
    content: '学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？',
    grade: 5,
    unit: 1
  },
  {
    id: 7,
    title: '孟子',
    author: '孟子',
    dynasty: '战国',
    content: '天将降大任于斯人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。',
    grade: 5,
    unit: 2
  },
  {
    id: 8,
    title: '少年中国说（节选）',
    author: '梁启超',
    dynasty: '清',
    content: '故今日之责任，不在他人，而全在我少年。少年智则国智，少年富则国富，少年强则国强，少年独立则国独立，少年自由则国自由，少年进步则国进步，少年胜于欧洲则国胜于欧洲，少年雄于地球则国雄于地球。',
    grade: 5,
    unit: 4
  },
  {
    id: 9,
    title: '古人谈读书（三首）',
    author: '佚名',
    dynasty: '《论语》《朱熹语录》《曾国藩家书》',
    content: '敏而好学，不耻下问。知之为知之，不知为不知，是知也。默而识之，学而不厌，诲人不倦。余尝谓，读书有三到，谓心到，眼到，口到。心不在此，则眼不看仔细，心眼既不专一，却只漫浪诵读，决不能记，记亦不能久也。三到之中，心到最急。心既到矣，眼口岂不到乎？盖士人读书，第一要有志，第二要有识，第三要有恒。有志则断不甘为下流；有识则知学问无尽，不敢以一得自足，如河伯之观海，如井蛙之窥天，皆无识者也；有恒者则断无不成之事。此三者缺一不可。',
    grade: 5,
    unit: 8
  },
  {
    id: 10,
    title: '自相矛盾',
    author: '韩非',
    dynasty: '战国',
    content: '楚人有鬻盾与矛者，誉之曰："吾盾之坚，物莫能陷也。"又誉其矛曰："吾矛之利，于物无不陷也。"或曰："以子之矛陷子之盾，何如？"其人弗能应也。夫不可陷之盾与无不陷之矛，不可同世而立。',
    grade: 5,
    unit: 11
  },
  {
    id: 11,
    title: '杨氏之子',
    author: '刘义庆',
    dynasty: '南朝宋',
    content: '梁国杨氏子九岁，甚聪惠。孔君平诣其父，父不在，乃呼儿出。为设果，果有杨梅。孔指以示儿曰："此是君家果。"儿应声答曰："未闻孔雀是夫子家禽。"',
    grade: 5,
    unit: 12
  },
  
  // 六年级
  {
    id: 12,
    title: '伯牙鼓琴',
    author: '吕不韦',
    dynasty: '秦',
    content: '伯牙鼓琴，锺子期听之。方鼓琴而志在太山，锺子期曰："善哉乎鼓琴，巍巍乎若太山。"少选之间而志在流水，锺子期又曰："善哉乎鼓琴，汤汤乎若流水。"锺子期死，伯牙破琴绝弦，终身不复鼓琴，以为世无足复为鼓琴者。',
    grade: 6,
    unit: 1
  },
  {
    id: 13,
    title: '书戴嵩画牛',
    author: '苏轼',
    dynasty: '宋',
    content: '蜀中有杜处士，好书画，所宝以百数。有戴嵩《牛》一轴，尤所爱，锦囊玉轴，常以自随。一日曝书画，有一牧童见之，拊掌大笑曰："此画斗牛也！牛斗力在角，尾搐入两股间。今乃掉尾而斗，谬矣！"处士笑而然之。古语有云："耕当问奴，织当问婢。"不可改也。',
    grade: 6,
    unit: 2
  },
  {
    id: 14,
    title: '学弈',
    author: '孟子',
    dynasty: '战国',
    content: '弈秋，通国之善弈者也。使弈秋诲二人弈，其一人专心致志，惟弈秋之为听；一人虽听之，一心以为有鸿鹄将至，思援弓缴而射之。虽与之俱学，弗若之矣。为是其智弗若与？曰：非然也。',
    grade: 6,
    unit: 3
  },
  {
    id: 15,
    title: '两小儿辩日',
    author: '列子',
    dynasty: '战国',
    content: '孔子东游，见两小儿辩斗，问其故。一儿曰："我以日始出时去人近，而日中时远也。"一儿曰："我以日初出远，而日中时近也。"一儿曰："日初出大如车盖，及日中则如盘盂，此不为远者小而近者大乎？"一儿曰："日初出沧沧凉凉，及其日中如探汤，此不为近者热而远者凉乎？"孔子不能决也。两小儿笑曰："孰为汝多知乎？"',
    grade: 6,
    unit: 3
  }
])

const filteredPoems = computed(() => {
  if (selectedGrade.value === '0') {
    return poems.value
  }
  return poems.value.filter(poem => poem.grade === parseInt(selectedGrade.value))
})

const filteredClassicals = computed(() => {
  if (selectedGrade.value === '0') {
    return classicals.value
  }
  return classicals.value.filter(classical => classical.grade === parseInt(selectedGrade.value))
})

const handleFilterChange = () => {
  // 实际项目中这里会调用 API 获取数据
  console.log('Filter changed:', selectedGrade.value, selectedType.value)
}

const handleTabClick = (tab) => {
  activeTab.value = tab.props.name
  selectedType.value = tab.props.name
}

const goToPoemDetail = (id) => {
  router.push(`/content/poem/${id}`)
}

const goToClassicalDetail = (id) => {
  router.push(`/content/classical/${id}`)
}

const goBack = () => {
  router.push('/')
}

onMounted(() => {
  // 实际项目中这里会调用 API 获取数据
  contentStore.setPoems(poems.value)
  contentStore.setClassicals(classicals.value)
})
</script>

<style scoped>
.content-list-container {
  padding: 20px;
  min-height: 100vh;
}

.content-header {
  margin-bottom: 30px;
}

.header-top {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.header-top h1 {
  font-size: 32px;
  margin: 0;
  color: #333;
}

.filter-section {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.content-tabs {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.poem-list,
.classical-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.poem-card,
.classical-card {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
  border-left: 4px solid #667eea;
  transition: transform 0.3s ease;
}

.poem-card:hover,
.classical-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.poem-card h3,
.classical-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #333;
}

.author {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.content-preview {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.grade-tag,
.unit-tag {
  font-size: 12px;
  padding: 4px 8px;
  background: #e9ecef;
  border-radius: 10px;
  color: #495057;
}

@media (max-width: 768px) {
  .filter-section {
    flex-direction: column;
  }
  
  .poem-list,
  .classical-list {
    grid-template-columns: 1fr;
  }
}
</style>