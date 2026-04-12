<template>
  <div class="classical-detail-container">
    <el-backtop :right="40" :bottom="40" />
    
    <div class="classical-header">
      <el-button @click="goBack" icon="ArrowLeft">返回</el-button>
      <h1>{{ classical.title }}</h1>
      <p class="classical-meta">{{ classical.author }} · {{ classical.dynasty }}</p>
    </div>
    
    <div class="classical-content">
      <div class="content-section">
        <h2>原文</h2>
        <div class="original-text" :class="{ 'traditional': isTraditional }">
          <p>{{ classical.content }}</p>
        </div>
        <div class="text-toggle">
          <el-button @click="toggleText" size="small">
            {{ isTraditional ? '切换到简体' : '切换到繁体' }}
          </el-button>
        </div>
      </div>
      
      <div class="content-section">
        <h2>断句标注</h2>
        <div class="punctuation">
          <p>{{ classical.punctuation }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>重点字词解释</h2>
        <div class="notes">
          <p v-for="(note, index) in classical.notes" :key="index">{{ note }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>全文翻译</h2>
        <div class="translation">
          <p>{{ classical.translation }}</p>
        </div>
      </div>
      
      <div class="content-section">
        <h2>背景文化常识</h2>
        <div class="background">
          <p>{{ classical.background }}</p>
        </div>
      </div>
    </div>
    
    <div class="audio-section">
      <h2>朗读音频</h2>
      <div class="audio-controls">
        <el-radio-group v-model="audioType">
          <el-radio-button label="male">男声</el-radio-button>
          <el-radio-button label="female">女声</el-radio-button>
        </el-radio-group>
        <div class="audio-settings">
          <el-form :inline="true" size="small">
            <el-form-item label="语速">
              <el-slider v-model="speechRate" :min="0.5" :max="1.5" :step="0.1" />
            </el-form-item>
            <el-form-item label="音调">
              <el-slider v-model="speechPitch" :min="0.5" :max="1.5" :step="0.1" />
            </el-form-item>
          </el-form>
        </div>
        <div class="audio-player">
          <el-button @click="playAudio" :icon="isPlaying ? 'Pause' : 'VideoPlay'">
            {{ isPlaying ? '暂停' : '播放' }}
          </el-button>
          <el-slider v-model="audioProgress" :min="0" :max="100" @change="seekAudio" />
          <span class="audio-time">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
        </div>
      </div>
    </div>
    
    <div class="recite-section">
      <h2>背诵模式</h2>
      <div class="recite-modes">
        <el-button type="primary" @click="goToRecite('follow')">跟读模式</el-button>
        <el-button type="primary" @click="goToRecite('fill')">填空背诵</el-button>
        <el-button type="primary" @click="goToRecite('challenge')">闯关背诵</el-button>
        <el-button type="primary" @click="goToRecite('record')">录音背诵</el-button>
        <el-button type="primary" @click="goToRecite('write')">默写模式</el-button>
      </div>
    </div>
    
    <div class="exercise-section">
      <h2>配套练习</h2>
      <el-button type="success" @click="goToExercise">开始练习</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { contentApi } from '../../services/api'
import { useContentStore } from '../../store'

const route = useRoute()
const router = useRouter()
const contentStore = useContentStore()

const classicalId = route.params.id

// 文言文数据列表
const classicals = [
  // 三年级
  {
    id: 1,
    title: '司马光',
    author: '司马光',
    dynasty: '宋',
    content: '群儿戏于庭，一儿登瓮，足跌没水中。众皆弃去，光持石击瓮破之，水迸，儿得活。',
    content_traditional: '群兒戲於庭，一兒登甕，足跌沒水中。眾皆棄去，光持石擊甕破之，水迸，兒得活。',
    punctuation: '群儿戏于庭，一儿登瓮，足跌没水中。众皆弃去，光持石击瓮破之，水迸，儿得活。',
    translation: '一群小孩子在庭院里玩耍，一个小孩爬上水缸，一不小心，失足掉进缸里被水淹没了。其他的孩子都吓跑了，司马光却拿起石头砸破了水缸，水涌出来，小孩因此得救。',
    notes: ['庭：庭院。', '瓮：口小肚大的陶器。', '皆：全，都。', '去：离开。', '迸：涌出。'],
    background: '本文选自《宋史·司马光传》，讲述了司马光小时候砸缸救友的故事，表现了他的机智勇敢。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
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
    content_traditional: '胤恭勤不倦，博學多通。家貧不常得油，夏月則練囊盛數十螢火以照書，以夜繼日焉。',
    punctuation: '胤恭勤不倦，博学多通。家贫不常得油，夏月则练囊盛数十萤火以照书，以夜继日焉。',
    translation: '车胤谨慎勤劳而不知疲倦，知识广博，学问精通。他家境贫寒，不能经常得到灯油。夏天的夜晚，他就用白绢做成透光的袋子，装几十只萤火虫照着书本，夜以继日地学习着。',
    notes: ['胤：指车胤，晋代人。', '恭勤：谨慎勤劳。', '通：通晓，明白。', '练囊：白色薄绢做的口袋。', '以夜继日：用夜晚接着白天（学习）。'],
    background: '本文选自《晋书·车胤传》，讲述了车胤用萤火虫照明读书的故事，表现了他的勤奋好学。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 4,
    unit: 3
  },
  {
    id: 3,
    title: '铁杵成针',
    author: '祝穆',
    dynasty: '宋',
    content: '磨针溪，在象耳山下。世传李太白读书山中，未成，弃去。过是溪，逢老媪方磨铁杵，问之，曰："欲作针。"太白感其意，还卒业。',
    content_traditional: '磨針溪，在象耳山下。世傳李太白讀書山中，未成，棄去。過是溪，逢老媪方磨鐵杵，問之，曰："欲作針。"太白感其意，還卒業。',
    punctuation: '磨针溪，在象耳山下。世传李太白读书山中，未成，弃去。过是溪，逢老媪方磨铁杵，问之，曰："欲作针。"太白感其意，还卒业。',
    translation: '磨针溪，在象耳山脚下。世世代代相传李白在山中读书的时候，没有完成好自己的学业，就放弃学习离开了。他路过一条小溪，遇见一位老妇人在磨铁棒，于是问她在干什么，老妇人说："我想把它磨成针。"李白被她的精神感动，就回去完成了学业。',
    notes: ['世传：世世代代相传。', '成：完成。', '弃：放弃。', '是：这。', '媪：年老的妇女。', '方：正在。', '欲：想要。', '感：被……感动。', '还：回去。', '卒业：完成学业。'],
    background: '本文选自《方舆胜览·眉州》，讲述了李白看到老妇人磨铁杵成针的故事，受到启发，最终完成学业的故事。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 4,
    unit: 3
  },
  {
    id: 4,
    title: '精卫填海',
    author: '佚名',
    dynasty: '《山海经》',
    content: '炎帝之少女，名曰女娃。女娃游于东海，溺而不返，故为精卫，常衔西山之木石，以堙于东海。',
    content_traditional: '炎帝之少女，名曰女娃。女娃游於東海，溺而不返，故為精衛，常銜西山之木石，以堙於東海。',
    punctuation: '炎帝之少女，名曰女娃。女娃游于东海，溺而不返，故为精卫，常衔西山之木石，以堙于东海。',
    translation: '炎帝的小女儿，名叫女娃。女娃去东海游玩，溺水身亡，再也没有回来，因此化为精卫鸟。它经常叼着西山上的树枝和石块，用来填塞东海。',
    notes: ['炎帝：传说中上古时期的部落首领。', '少女：小女儿。', '溺：溺水，淹没。', '故：因此。', '精卫：神话中的鸟名，形状像乌鸦，头上有花纹，白嘴，红脚，叫声像"精卫"。', '衔：用嘴含。', '堙：填塞。'],
    background: '本文选自《山海经·北山经》，讲述了精卫鸟填海的神话故事，表现了精卫坚韧不拔的精神。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 4,
    unit: 5
  },
  {
    id: 5,
    title: '王戎不取道旁李',
    author: '佚名',
    dynasty: '《世说新语》',
    content: '王戎七岁，尝与诸小儿游。看道边李树多子折枝，诸儿竞走取之，唯戎不动。人问之，答曰："树在道边而多子，此必苦李。"取之，信然。',
    content_traditional: '王戎七歲，嘗與諸小兒游。看道邊李樹多子折枝，諸兒競走取之，唯戎不動。人問之，答曰："樹在道邊而多子，此必苦李。"取之，信然。',
    punctuation: '王戎七岁，尝与诸小儿游。看道边李树多子折枝，诸儿竞走取之，唯戎不动。人问之，答曰："树在道边而多子，此必苦李。"取之，信然。',
    translation: '王戎七岁的时候，曾经和许多小孩一起玩耍。他们看见路边李树上结了很多李子，压得树枝都弯下去了，许多孩子都争先恐后地跑去摘李子，只有王戎站着不动。有人问他为什么不去摘李子，王戎回答说："李树长在路边却结了很多李子，这一定是苦李子。"人们摘来一尝，果然是苦的。',
    notes: ['尝：曾经。', '诸：众多。', '游：玩耍。', '子：果实。', '折枝：压弯树枝。', '竞走：争着跑过去。', '唯：只有。', '必：一定。', '信然：确实如此。'],
    background: '本文选自《世说新语·雅量》，讲述了王戎小时候观察仔细、善于思考的故事，表现了他的聪明才智。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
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
    content_traditional: '學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？',
    punctuation: '学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？',
    translation: '学习并且按时地去复习，不也很快乐吗？有志同道合的人从远方来，不也很高兴吗？别人不了解我但我不生气，不也是道德上有修养的人吗？',
    notes: ['时习：按时复习。', '说：通“悦”，愉快。', '愠：生气，发怒。', '君子：这里指道德上有修养的人。'],
    background: '《论语》是孔子及其弟子的言行录，由孔子的弟子及再传弟子编纂而成，是儒家学派的经典著作之一。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 5,
    unit: 1
  },
  {
    id: 7,
    title: '孟子',
    author: '孟子',
    dynasty: '战国',
    content: '天将降大任于斯人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。',
    content_traditional: '天將降大任於斯人也，必先苦其心志，勞其筋骨，餓其體膚，空乏其身，行拂亂其所為，所以動心忍性，曾益其所不能。',
    punctuation: '天将降大任于斯人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。',
    translation: '上天要把重任降临在某人的身上，一定先要使他心意苦恼，筋骨劳累，使他忍饥挨饿，身体空虚乏力，使他的每一行动都不如意，这样来激励他的心志，使他性情坚忍，增加他所不具备的能力。',
    notes: ['降：降临。', '大任：重大的责任。', '斯人：这个人。', '苦：使……痛苦。', '劳：使……劳累。', '饿：使……饥饿。', '空乏：使……穷困。', '拂乱：使……颠倒错乱。', '所以：用来。', '动心：使心惊动。', '忍性：使性格坚韧。', '曾益：增加。曾，同“增”。'],
    background: '本文选自《孟子·告子下》，论述了人才要在困境中造就的道理。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 5,
    unit: 2
  },
  {
    id: 8,
    title: '少年中国说（节选）',
    author: '梁启超',
    dynasty: '清',
    content: '故今日之责任，不在他人，而全在我少年。少年智则国智，少年富则国富，少年强则国强，少年独立则国独立，少年自由则国自由，少年进步则国进步，少年胜于欧洲则国胜于欧洲，少年雄于地球则国雄于地球。',
    content_traditional: '故今日之責任，不在他人，而全在我少年。少年智則國智，少年富則國富，少年強則國強，少年獨立則國獨立，少年自由則國自由，少年進步則國進步，少年勝於歐洲則國勝於歐洲，少年雄於地球則國雄於地球。',
    punctuation: '故今日之责任，不在他人，而全在我少年。少年智则国智，少年富则国富，少年强则国强，少年独立则国独立，少年自由则国自由，少年进步则国进步，少年胜于欧洲则国胜于欧洲，少年雄于地球则国雄于地球。',
    translation: '所以今天的责任，不在于别人，全在我们少年身上。少年聪明国家就聪明，少年富裕国家就富裕，少年强大国家就强大，少年独立国家就独立，少年自由国家就自由，少年进步国家就进步，少年胜过欧洲，国家就胜过欧洲，少年称雄于世界，国家就称雄于世界。',
    notes: ['故：所以。', '责任：职责和任务。', '智：聪明。', '富：富裕。', '强：强大。', '独立：不依赖别人。', '自由：不受拘束。', '进步：向前发展。', '胜于：超过。', '雄于：称雄于。'],
    background: '本文选自梁启超的《少年中国说》，是一篇著名的散文，激励少年奋发图强，为国家的繁荣富强而努力。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 5,
    unit: 4
  },
  {
    id: 9,
    title: '古人谈读书（三首）',
    author: '佚名',
    dynasty: '《论语》《朱熹语录》《曾国藩家书》',
    content: '敏而好学，不耻下问。知之为知之，不知为不知，是知也。默而识之，学而不厌，诲人不倦。余尝谓，读书有三到，谓心到，眼到，口到。心不在此，则眼不看仔细，心眼既不专一，却只漫浪诵读，决不能记，记亦不能久也。三到之中，心到最急。心既到矣，眼口岂不到乎？盖士人读书，第一要有志，第二要有识，第三要有恒。有志则断不甘为下流；有识则知学问无尽，不敢以一得自足，如河伯之观海，如井蛙之窥天，皆无识者也；有恒者则断无不成之事。此三者缺一不可。',
    content_traditional: '敏而好學，不恥下問。知之為知之，不知為不知，是知也。默而識之，學而不厭，誨人不倦。余嘗謂，讀書有三到，謂心到，眼到，口到。心不在此，則眼不看仔細，心眼既不專一，卻只漫浪誦讀，決不能記，記亦不能久也。三到之中，心到最急。心既到矣，眼口豈不到乎？蓋士人讀書，第一要有志，第二要有識，第三要有恆。有志則斷不甘為下流；有識則知學問無盡，不敢以一得自足，如河伯之觀海，如井蛙之窺天，皆無識者也；有恆者則斷無不成之事。此三者缺一不可。',
    punctuation: '敏而好学，不耻下问。知之为知之，不知为不知，是知也。默而识之，学而不厌，诲人不倦。余尝谓，读书有三到，谓心到，眼到，口到。心不在此，则眼不看仔细，心眼既不专一，却只漫浪诵读，决不能记，记亦不能久也。三到之中，心到最急。心既到矣，眼口岂不到乎？盖士人读书，第一要有志，第二要有识，第三要有恒。有志则断不甘为下流；有识则知学问无尽，不敢以一得自足，如河伯之观海，如井蛙之窥天，皆无识者也；有恒者则断无不成之事。此三者缺一不可。',
    translation: '天资聪明而又好学的人，不以向地位比自己低、学识比自己差的人请教为耻。知道就是知道，不知道就是不知道，这才是真正的智慧。把所学的知识默默地记在心中，勤奋学习而不满足，教导别人而不倦怠。我曾经说过，读书有三到，就是心到、眼到、口到。心思不在书本上，那么眼睛就不会仔细看，心和眼既然不专心一意，却只是随随便便地读，就一定不能记住，即使记住了也不能长久。三到之中，心到最要紧。心已经到了，眼和口难道会不到吗？读书人读书，第一要有志向，第二要有见识，第三要有恒心。有了志向就一定不会甘心做一个地位低微的人；有了见识就知道学问是没有穷尽的，不敢因为自己有一点收获就自满，像河伯观海、井蛙窥天，都是没有见识的人；有了恒心就没有做不成的事情。这三个条件缺一不可。',
    notes: ['敏：聪明。', '好：喜欢。', '耻：以……为耻。', '下问：向地位比自己低、学识比自己差的人请教。', '知：通“智”，智慧。', '默：默默地。', '识：记住。', '厌：满足。', '诲：教导。', '余：我。', '尝：曾经。', '谓：说。', '漫浪：随随便便。', '决：一定。', '急：要紧。', '盖：大概。', '士人：读书人。', '志：志向。', '识：见识。', '恒：恒心。', '断：一定。', '下流：地位低微。', '无尽：没有穷尽。', '自足：自满。', '河伯：传说中的黄河水神。', '井蛙：井底的青蛙。'],
    background: '本文选自《论语》《朱熹语录》《曾国藩家书》，是古人关于读书方法和态度的论述，强调了读书要专心致志、勤奋刻苦、有志向和恒心。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 5,
    unit: 8
  },
  {
    id: 10,
    title: '自相矛盾',
    author: '韩非',
    dynasty: '战国',
    content: '楚人有鬻盾与矛者，誉之曰："吾盾之坚，物莫能陷也。"又誉其矛曰："吾矛之利，于物无不陷也。"或曰："以子之矛陷子之盾，何如？"其人弗能应也。夫不可陷之盾与无不陷之矛，不可同世而立。',
    content_traditional: '楚人有鬻盾與矛者，譽之曰："吾盾之堅，物莫能陷也。"又譽其矛曰："吾矛之利，於物無不陷也。"或曰："以子之矛陷子之盾，何如？"其人弗能應也。夫不可陷之盾與無不陷之矛，不可同世而立。',
    punctuation: '楚人有鬻盾与矛者，誉之曰："吾盾之坚，物莫能陷也。"又誉其矛曰："吾矛之利，于物无不陷也。"或曰："以子之矛陷子之盾，何如？"其人弗能应也。夫不可陷之盾与无不陷之矛，不可同世而立。',
    translation: '楚国有个卖盾和矛的人，他夸耀自己的盾说："我的盾非常坚固，没有什么东西能够穿透它。"又夸耀自己的矛说："我的矛非常锋利，对任何东西没有不能穿透的。"有人问他："用你的矛去刺你的盾，会怎么样？"那个人不能回答。无法被穿透的盾和能够穿透一切的矛，是不可能同时存在的。',
    notes: ['楚人：楚国人。', '鬻：卖。', '盾：盾牌，用来防护的武器。', '矛：古代用来刺杀的武器。', '誉：夸耀。', '坚：坚固。', '陷：穿透。', '利：锋利。', '或：有人。', '子：你。', '何如：怎么样。', '弗：不。', '应：回答。', '夫：句首发语词，无实义。', '同世而立：同时存在。'],
    background: '本文选自《韩非子·难一》，讲述了一个卖盾和矛的人自相矛盾的故事，讽刺了那些言行不一致、前后矛盾的人。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 5,
    unit: 11
  },
  {
    id: 11,
    title: '杨氏之子',
    author: '刘义庆',
    dynasty: '南朝宋',
    content: '梁国杨氏子九岁，甚聪惠。孔君平诣其父，父不在，乃呼儿出。为设果，果有杨梅。孔指以示儿曰："此是君家果。"儿应声答曰："未闻孔雀是夫子家禽。"',
    content_traditional: '梁國楊氏子九歲，甚聰惠。孔君平詣其父，父不在，乃呼兒出。為設果，果有楊梅。孔指以示兒曰："此是君家果。"兒應聲答曰："未聞孔雀是夫子家禽。"',
    punctuation: '梁国杨氏子九岁，甚聪惠。孔君平诣其父，父不在，乃呼儿出。为设果，果有杨梅。孔指以示儿曰："此是君家果。"儿应声答曰："未闻孔雀是夫子家禽。"',
    translation: '梁国有一个姓杨的人家，家里有一个九岁的儿子，非常聪明。孔君平来拜访他的父亲，父亲不在家，于是就叫这个孩子出来。孩子为孔君平端来了水果，水果中有杨梅。孔君平指着杨梅对孩子说："这是你家的水果。"孩子马上回答说："我可没听说过孔雀是先生您家的鸟。"',
    notes: ['梁国：战国时期的一个诸侯国。', '杨氏子：杨家的儿子。', '甚：很，非常。', '聪惠：聪明。惠，同“慧”。', '孔君平：孔坦，字君平，东晋时期的官员。', '诣：拜访。', '乃：于是，就。', '为设果：为（他）摆上水果。', '以示儿：指给孩子看。', '君家：你家。', '应声：马上回答。', '夫子：旧时对学者或老师的尊称。', '家禽：家里的鸟。'],
    background: '本文选自《世说新语·言语》，讲述了杨氏之子机智应对孔君平的故事，表现了他的聪明伶俐和反应敏捷。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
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
    content_traditional: '伯牙鼓琴，鍾子期聽之。方鼓琴而志在太山，鍾子期曰："善哉乎鼓琴，巍巍乎若太山。"少選之間而志在流水，鍾子期又曰："善哉乎鼓琴，湯湯乎若流水。"鍾子期死，伯牙破琴絕弦，終身不復鼓琴，以為世無足復為鼓琴者。',
    punctuation: '伯牙鼓琴，锺子期听之。方鼓琴而志在太山，锺子期曰："善哉乎鼓琴，巍巍乎若太山。"少选之间而志在流水，锺子期又曰："善哉乎鼓琴，汤汤乎若流水。"锺子期死，伯牙破琴绝弦，终身不复鼓琴，以为世无足复为鼓琴者。',
    translation: '伯牙弹琴，锺子期听他弹琴。伯牙在弹琴时心里想着高山，锺子期说："你弹得真好呀，就像那巍峨的泰山。"不一会儿，伯牙心里又想到流水，锺子期又说："你弹得真好呀，就像那奔腾不息的流水。"锺子期死了以后，伯牙摔琴断弦，终生不再弹琴，认为世上再没有值得他为之弹琴的人了。',
    notes: ['伯牙：春秋时楚国人，著名的琴师。', '鼓：弹。', '锺子期：春秋时楚国人，伯牙的好友。', '方：正在。', '志：心志，情志。', '太山：泛指大山，高山。一说指东岳泰山。', '善哉：好啊。', '巍巍：高大的样子。', '少选：一会儿，不久。', '汤汤：水流大而急的样子。', '破琴绝弦：把琴摔破，把弦扯断。', '复：再。', '足：值得。'],
    background: '本文选自《吕氏春秋·本味》，讲述了伯牙与锺子期之间的深厚友谊，以及锺子期死后伯牙不再弹琴的故事，表现了知音难觅的主题。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 6,
    unit: 1
  },
  {
    id: 13,
    title: '书戴嵩画牛',
    author: '苏轼',
    dynasty: '宋',
    content: '蜀中有杜处士，好书画，所宝以百数。有戴嵩《牛》一轴，尤所爱，锦囊玉轴，常以自随。一日曝书画，有一牧童见之，拊掌大笑曰："此画斗牛也！牛斗力在角，尾搐入两股间。今乃掉尾而斗，谬矣！"处士笑而然之。古语有云："耕当问奴，织当问婢。"不可改也。',
    content_traditional: '蜀中有杜處士，好書畫，所寶以百數。有戴嵩《牛》一軸，尤所愛，錦囊玉軸，常以自隨。一日曝書畫，有一牧童見之，拊掌大笑曰："此畫鬥牛也！牛鬥力在角，尾搐入兩股間。今乃掉尾而鬥，謬矣！"處士笑而然之。古語有云："耕當問奴，織當問婢。"不可改也。',
    punctuation: '蜀中有杜处士，好书画，所宝以百数。有戴嵩《牛》一轴，尤所爱，锦囊玉轴，常以自随。一日曝书画，有一牧童见之，拊掌大笑曰："此画斗牛也！牛斗力在角，尾搐入两股间。今乃掉尾而斗，谬矣！"处士笑而然之。古语有云："耕当问奴，织当问婢。"不可改也。',
    translation: '四川有个杜处士，喜欢书画，他珍藏的书画有几百幅。其中有一幅戴嵩画的《牛》，他特别喜爱，用锦缎做画囊，用玉做画轴，经常随身带着。有一天，他晾晒书画，一个牧童看到了这幅画，拍手大笑说："这画的是斗牛啊！牛在争斗时，力量用在角上，尾巴紧紧地夹在两腿中间。现在这幅画上的牛却是摇着尾巴在争斗，错了！"杜处士笑着认为牧童说得对。古语说："耕种的事应该去问农民，织布的事应该去问婢女。"这个道理是不会改变的。',
    notes: ['蜀中：四川。', '杜处士：姓杜的隐士。', '好：喜欢。', '所宝：所珍藏的（书画）。', '以百数：用百来计算，形容很多。', '戴嵩：唐代画家，擅长画牛。', '轴：书画卷。', '尤：特别。', '锦囊玉轴：用锦缎做画囊，用玉做画轴。', '曝：晾晒。', '拊掌：拍手。', '搐：收缩。', '股：大腿。', '掉：摆动。', '谬：错误。', '然之：认为他说得对。', '奴：农民。', '婢：婢女。'],
    background: '本文选自苏轼的《东坡志林》，讲述了一个牧童指出戴嵩《牛》画中错误的故事，说明了实践出真知的道理。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 6,
    unit: 2
  },
  {
    id: 14,
    title: '学弈',
    author: '孟子',
    dynasty: '战国',
    content: '弈秋，通国之善弈者也。使弈秋诲二人弈，其一人专心致志，惟弈秋之为听；一人虽听之，一心以为有鸿鹄将至，思援弓缴而射之。虽与之俱学，弗若之矣。为是其智弗若与？曰：非然也。',
    content_traditional: '弈秋，通國之善弈者也。使弈秋誨二人弈，其一人專心致志，惟弈秋之為聽；一人雖聽之，一心以為有鴻鵠將至，思援弓繳而射之。雖與之俱學，弗若之矣。為是其智弗若與？曰：非然也。',
    punctuation: '弈秋，通国之善弈者也。使弈秋诲二人弈，其一人专心致志，惟弈秋之为听；一人虽听之，一心以为有鸿鹄将至，思援弓缴而射之。虽与之俱学，弗若之矣。为是其智弗若与？曰：非然也。',
    translation: '弈秋是全国最擅长下棋的人。让弈秋教导两个人下棋，其中一人专心致志地学习，只听弈秋的教导；另一个人虽然也在听弈秋的教导，却一心以为有天鹅要飞来，想要拉弓箭去把它射下来。虽然他们二人一起学习下棋，但后者的棋艺不如前者好。难道是因为他的智力不如前一个人吗？说：不是这样的。',
    notes: ['弈：下棋。', '秋：人名，因他善于下棋，所以称为弈秋。', '通国：全国。', '善：擅长。', '诲：教导。', '专心致志：一心一意，集中精神。', '惟：只。', '鸿鹄：天鹅。', '援：引，拉。', '缴：古时指带有丝绳的箭。', '俱：一起。', '弗若：不如。', '为：因为。', '与：同“欤”，语气词，吗。', '然：这样。'],
    background: '本文选自《孟子·告子上》，通过讲述弈秋教两个人下棋的故事，说明了学习要专心致志，不能三心二意的道理。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 6,
    unit: 3
  },
  {
    id: 15,
    title: '两小儿辩日',
    author: '列子',
    dynasty: '战国',
    content: '孔子东游，见两小儿辩斗，问其故。一儿曰："我以日始出时去人近，而日中时远也。"一儿曰："我以日初出远，而日中时近也。"一儿曰："日初出大如车盖，及日中则如盘盂，此不为远者小而近者大乎？"一儿曰："日初出沧沧凉凉，及其日中如探汤，此不为近者热而远者凉乎？"孔子不能决也。两小儿笑曰："孰为汝多知乎？"',
    content_traditional: '孔子東游，見兩小兒辯鬥，問其故。一兒曰："我以日始出時去人近，而日中時遠也。"一兒曰："我以日初出遠，而日中時近也。"一兒曰："日初出大如車蓋，及日中則如盤盂，此不為遠者小而近者大乎？"一兒曰："日初出滄滄涼涼，及其日中如探湯，此不為近者熱而遠者涼乎？"孔子不能決也。兩小兒笑曰："孰為汝多知乎？"',
    punctuation: '孔子东游，见两小儿辩斗，问其故。一儿曰："我以日始出时去人近，而日中时远也。"一儿曰："我以日初出远，而日中时近也。"一儿曰："日初出大如车盖，及日中则如盘盂，此不为远者小而近者大乎？"一儿曰："日初出沧沧凉凉，及其日中如探汤，此不为近者热而远者凉乎？"孔子不能决也。两小儿笑曰："孰为汝多知乎？"',
    translation: '孔子到东方游历，见到两个小孩在争辩，便问是什么原因。一个小孩说："我认为太阳刚出来的时候离人近一些，而到中午的时候距离人远。"另一个小孩说："我认为太阳刚出来的时候离人远些，而到中午的时候距离人近。"一个小孩说："太阳刚出来的时候像车盖一样大，等到正午就小得像一个盘子，这不是远处的看着小而近处的看着大吗？"另一个小孩说："太阳刚出来的时候有清凉的感觉，等到中午的时候像手伸进热水里一样热，这不是近的时候感觉热而远的时候感觉凉吗？"孔子不能判决（谁对谁错）。两个小孩笑着说："谁说您的知识渊博呢？"',
    notes: ['东游：到东方游历。', '辩斗：争辩，争论。', '故：原因，缘故。', '以：认为。', '去：离。', '日中：正午。', '车盖：古时车上的篷盖，像雨伞一样，呈圆形。', '及：到。', '盘盂：盛物的器皿。圆者为盘，方者为盂。', '沧沧凉凉：形容清凉的感觉。', '探汤：把手伸到热水里。汤，热水。', '决：判断。', '孰：谁。', '为：同“谓”，说。', '汝：你。', '知：同“智”，智慧。'],
    background: '本文选自《列子·汤问》，讲述了孔子路遇两个小孩在争辩太阳远近的问题，孔子不能做出判断的故事，说明了知识无穷、学无止境的道理。',
    backup_audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    grade: 6,
    unit: 3
  }
]

// 根据 classicalId 获取对应的文言文
const classical = ref(classicals.find(c => c.id === parseInt(classicalId)) || classicals[0])

const isTraditional = ref(false)
const audioType = ref('male')
const speechRate = ref(0.8)
const speechPitch = ref(1.0)
const isPlaying = ref(false)
const audioProgress = ref(0)
const currentTime = ref(0)
const duration = ref(0)

// 音频元素
const audioElement = ref(null)

const goBack = () => {
  router.push('/content')
}

const toggleText = () => {
  isTraditional.value = !isTraditional.value
}

// 语音合成实例
const synth = window.speechSynthesis

// 语音播放实例
const utterance = ref(null)



// 获取可用的语音列表
const voices = ref([])

// 初始化语音合成
const initSpeech = () => {
  // 检查浏览器是否支持语音合成
  if (!synth) {
    console.error('浏览器不支持语音合成')
    return
  }
}

// 初始化语音列表
const initVoices = () => {
  // 等待语音列表加载完成
  const getVoices = () => {
    voices.value = synth.getVoices()
  }
  
  if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = getVoices
  }
  
  getVoices()
}

// 选择语音
const selectVoice = () => {
  console.log('选择语音，类型:', audioType.value)
  console.log('可用语音列表:', voices.value)
  
  // 尝试根据性别选择语音
  for (const voice of voices.value) {
    if (voice.lang === 'zh-CN' || voice.lang === 'zh') {
      console.log('检查语音:', voice.name, voice.lang, voice.gender)
      
      // 检查语音的 gender 属性
      if (audioType.value === 'male' && (voice.gender === 'male' || voice.name.includes('Male') || voice.name.includes('男') || voice.name.includes('男声'))) {
        console.log('选择男声:', voice.name)
        return voice
      } else if (audioType.value === 'female' && (voice.gender === 'female' || voice.name.includes('Female') || voice.name.includes('女') || voice.name.includes('女声'))) {
        console.log('选择女声:', voice.name)
        return voice
      }
    }
  }
  
  // 如果没有找到合适的语音，返回第一个中文语音
  for (const voice of voices.value) {
    if (voice.lang === 'zh-CN' || voice.lang === 'zh') {
      console.log('返回第一个中文语音:', voice.name)
      return voice
    }
  }
  
  // 如果没有中文语音，返回默认语音
  console.log('没有找到中文语音，返回 null')
  return null
}

// 监听音频类型变化
const handleAudioTypeChange = () => {
  // 暂停当前播放
  if (isPlaying.value && synth) {
    synth.cancel()
    isPlaying.value = false
    stopProgressUpdate()
  }
  
  // 重新初始化语音列表（确保语音列表已加载）
  initVoices()
}

// 监听音频类型变化
import { watch } from 'vue'

watch(audioType, () => {
  handleAudioTypeChange()
})

// 处理语音播放结束
const handleSpeechEnd = () => {
  isPlaying.value = false
  currentTime.value = 0
  audioProgress.value = 0
  stopProgressUpdate()
}

// 文本预处理函数 - 分析文言文结构和情感
const preprocessText = (text, title) => {
  // 分析文言文结构，添加适当的停顿
  let processedText = text
  
  // 根据标点符号添加停顿
  processedText = processedText.replace(/，/g, '，\u00A0\u00A0') // 逗号后添加空格
  processedText = processedText.replace(/。/g, '。\u00A0\u00A0\u00A0') // 句号后添加更多空格
  processedText = processedText.replace(/！/g, '！\u00A0\u00A0\u00A0') // 感叹号后添加更多空格
  processedText = processedText.replace(/？/g, '？\u00A0\u00A0\u00A0') // 问号后添加更多空格
  processedText = processedText.replace(/；/g, '；\u00A0\u00A0') // 分号后添加空格
  
  // 识别情感色彩
  let emotion = 'neutral'
  let pitch = 1.0
  let rate = 0.8 // 文言文语速稍慢
  
  // 根据文言文标题和内容判断情感
  const emotionalKeywords = {
    '庄重': ['论语', '孟子', '大学', '中庸', '礼', '义'],
    '哲理': ['道', '德', '理', '智', '悟', '思'],
    '激励': ['志', '勇', '勤', '学', '进', '奋'],
    '感慨': ['叹', '惜', '感', '怀', '忆', '思']
  }
  
  // 检查标题和内容中的关键词
  const fullText = title + text
  for (const [emotionType, keywords] of Object.entries(emotionalKeywords)) {
    for (const keyword of keywords) {
      if (fullText.includes(keyword)) {
        emotion = emotionType
        break
      }
    }
    if (emotion !== 'neutral') break
  }
  
  // 根据情感调整参数
  switch (emotion) {
    case '庄重':
      pitch = 1.0
      rate = 0.7
      break
    case '哲理':
      pitch = 0.9
      rate = 0.75
      break
    case '激励':
      pitch = 1.1
      rate = 0.8
      break
    case '感慨':
      pitch = 0.9
      rate = 0.7
      break
  }
  
  return {
    processedText,
    emotion,
    pitch,
    rate
  }
}

// 播放/暂停语音
const playAudio = () => {
  if (!synth) {
    initSpeech()
    return
  }
  
  if (isPlaying.value) {
    // 暂停语音播放
    synth.pause()
    stopProgressUpdate()
  } else {
    // 停止之前的播放
    synth.cancel()
    
    // 重置进度
    currentTime.value = 0
    audioProgress.value = 0
    
    // 确保语音列表已加载
    initVoices()
    
    // 等待语音列表加载完成
    setTimeout(() => {
      // 文本预处理
      const { processedText, pitch: emotionPitch, rate: emotionRate } = preprocessText(classical.value.content, classical.value.title)
      
      // 创建新的语音实例
      utterance.value = new SpeechSynthesisUtterance(processedText)
      
      // 设置语音属性
      utterance.value.lang = 'zh-CN'
      
      // 根据选择的性别、用户设置和情感参数调整语音
      if (audioType.value === 'male') {
        utterance.value.pitch = speechPitch.value * emotionPitch * 0.8 // 男声：音调更低
        utterance.value.rate = speechRate.value * emotionRate * 0.95 // 男声：语速稍慢
      } else {
        utterance.value.pitch = speechPitch.value * emotionPitch * 1.2 // 女声：音调更高
        utterance.value.rate = speechRate.value * emotionRate * 1.05 // 女声：语速稍快
      }
      
      utterance.value.volume = 1 // 音量
      
      // 选择语音
      const voice = selectVoice()
      if (voice) {
        utterance.value.voice = voice
        console.log('使用语音:', voice.name)
      } else {
        console.log('没有找到合适的语音，使用默认语音，但已设置不同的音调')
      }
      
      // 监听语音事件
      utterance.value.onend = handleSpeechEnd
      
      // 开始播放
      synth.speak(utterance.value)
      console.log('开始播放语音，类型:', audioType.value)
      
      // 开始进度更新
      startProgressUpdate()
    }, 100)
  }
  
  isPlaying.value = !isPlaying.value
}

// 跳转到指定时间（Web Speech API 不支持精确跳转，这里仅做进度条更新）
const seekAudio = (value) => {
  audioProgress.value = value
  // Web Speech API 不支持精确的时间跳转
}

// 模拟音频时间更新（Web Speech API 不提供实时进度，这里做简单模拟）
let progressInterval = null

const startProgressUpdate = () => {
  // 清除之前的定时器
  if (progressInterval) {
    clearInterval(progressInterval)
  }
  
  // 模拟进度更新
  progressInterval = setInterval(() => {
    if (isPlaying.value) {
      currentTime.value += 0.5
      // 假设平均阅读速度为每秒1.5个字符（文言文读慢一些）
      const estimatedDuration = classical.value.content.length / 1.5
      duration.value = estimatedDuration
      audioProgress.value = Math.min((currentTime.value / estimatedDuration) * 100, 100)
      
      // 到达估计时长后停止
      if (currentTime.value >= estimatedDuration) {
        clearInterval(progressInterval)
        handleSpeechEnd()
      }
    }
  }, 500)
}

// 停止进度更新
const stopProgressUpdate = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const goToRecite = (mode) => {
  router.push(`/recite/classical/${classicalId}?mode=${mode}`)
}

const goToExercise = () => {
  router.push(`/exercise?contentId=${classicalId}&contentType=classical`)
}

onMounted(() => {
  // 初始化语音合成
  initSpeech()
  
  // 初始化语音列表
  initVoices()
  
  // 实际项目中这里会调用 API 获取文言文详情
  contentStore.setCurrentContent(classical.value)
})

onUnmounted(() => {
  // 清理语音资源
  if (synth) {
    synth.cancel()
  }
  
  // 清理进度更新定时器
  stopProgressUpdate()
})
</script>

<style scoped>
.classical-detail-container {
  padding: 20px;
  min-height: 100vh;
}

.classical-header {
  text-align: center;
  margin-bottom: 40px;
}

.classical-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #333;
}

.classical-meta {
  font-size: 18px;
  color: #666;
  margin-bottom: 20px;
}

.classical-content {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.content-section {
  margin-bottom: 30px;
}

.content-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.original-text {
  font-size: 18px;
  line-height: 2.5;
  text-align: center;
  margin-bottom: 20px;
}

.original-text p {
  margin-bottom: 10px;
}

.text-toggle {
  text-align: center;
  margin-top: 10px;
}

.punctuation,
.notes p,
.translation p,
.background p {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
}

.audio-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.audio-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.audio-controls {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.audio-settings {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
}

.audio-settings .el-form-item {
  margin-right: 20px;
}

.audio-settings .el-slider {
  width: 150px;
}

.audio-player {
  display: flex;
  align-items: center;
  gap: 20px;
}

.audio-time {
  font-size: 14px;
  color: #666;
  min-width: 100px;
}

.recite-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.recite-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

.recite-modes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.exercise-section {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.exercise-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #667eea;
  padding-left: 15px;
}

@media (max-width: 768px) {
  .classical-detail-container {
    padding: 10px;
  }
  
  .classical-content,
  .audio-section,
  .recite-section,
  .exercise-section {
    padding: 20px;
  }
  
  .recite-modes {
    flex-direction: column;
  }
  
  .audio-player {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>