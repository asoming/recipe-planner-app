import { WeeklyPlanTemplate } from '../types';
import { DAY_NAMES } from './categories';

function makeDays(
  rows: Array<[string[], string[], string[], string?]>
) {
  return rows.map(([breakfast, lunch, dinner, note], idx) => ({
    dayIndex: idx,
    dayLabel: DAY_NAMES[idx],
    breakfast,
    lunch,
    dinner,
    note,
  }));
}

export const WEEKLY_PLAN_TEMPLATES: WeeklyPlanTemplate[] = [
  // ================= 方案 1：OES 低速减脂食谱（100%还原图1） =================
  {
    id: 'oes-low-speed',
    name: '低速健康减脂周（原图方案）',
    badge: '图1原谱 · 温和调理',
    subtitle: '营养丰富，适用于想要慢慢调理身体、慢节奏健康减脂的人群（餐前先喝200ml温水）',
    color: 'from-emerald-500 to-teal-600',
    isFromUserImage: true,
    days: makeDays([
      [['diet-oat-bread-yogurt'], ['dumpling-veg-egg'], ['diet-celery-pork', 'diet-garlic-lettuce'], '周1：200ml温水开局，素饺子约10个'],
      [['diet-oat-bread-yogurt'], ['diet-braised-chicken-leg'], ['diet-garlic-lettuce', 'soup-wintermelon-kelp'], '周2：去皮卤鸡腿+盐水菜心+小半碗米饭'],
      [['diet-boiled-oats'], ['home-tomato-egg', 'soup-seaweed-egg'], ['diet-onion-bitter-egg'], '周3：三勺生燕麦煮水+馒头，晚配苦瓜/洋葱炒蛋'],
      [['diet-wholewheat-egg'], ['diet-minced-pork-egg', 'soup-tomato-egg'], ['diet-garlic-lettuce', 'soup-seaweed-egg'], '周4：肉末蒸蛋/南瓜蒸排骨二选一'],
      [['diet-milk-purple-potato'], ['diet-yam-woodear-pork', 'diet-garlic-lettuce'], ['diet-minced-pork-egg', 'soup-tomato-egg'], '周5：淮山木耳清炒瘦肉，配小半碗米饭'],
      [['diet-oat-bread-yogurt'], ['diet-shrimp-egg', 'diet-garlic-lettuce'], ['diet-garlic-lettuce', 'soup-millet-pumpkin'], '周6：虾仁炒蛋+蒜蓉油麦菜'],
      [['diet-soymilk-corn'], ['diet-celery-pork', 'soup-wintermelon-kelp'], ['home-tomato-egg', 'diet-garlic-lettuce'], '周7：无糖豆浆200g+鸡蛋白+半根玉米'],
    ]),
  },

  // ================= 方案 2：OES 中速减脂食谱（100%还原图1） =================
  {
    id: 'oes-mid-speed',
    name: '中速均衡减脂周（原图方案）',
    badge: '图1原谱 · 循序渐进',
    subtitle: '份量适中，适用于原本食量较大、逐步适应轻脂饮食改变的人群',
    color: 'from-amber-500 to-orange-500',
    isFromUserImage: true,
    days: makeDays([
      [['diet-oat-bread-yogurt'], ['diet-steamed-fish', 'soup-tomato-egg'], ['diet-braised-chicken-leg', 'diet-garlic-lettuce'], '周1：脱脂酸奶150ml+半根玉米，午清蒸鱼肉'],
      [['diet-oat-bread-yogurt'], ['diet-stewed-beef', 'soup-seaweed-egg'], ['diet-garlic-lettuce', 'diet-onion-bitter-egg'], '周2：炖牛肉8片+盐水菜心+紫菜汤'],
      [['diet-boiled-oats'], ['diet-pan-chicken-breast', 'soup-tomato-egg'], ['diet-onion-bitter-egg', 'diet-garlic-lettuce'], '周3：生燕麦煮水+苹果，晚洋葱炒蛋+水煮娃娃菜'],
      [['diet-wholewheat-egg'], ['diet-steamed-pumpkin-ribs', 'diet-garlic-lettuce'], ['diet-celery-pork', 'soup-seaweed-egg'], '周4：肉末蒸蛋/冬瓜蒸排骨+炒菜心'],
      [['diet-milk-purple-potato'], ['diet-yam-woodear-pork', 'soup-seaweed-egg'], ['soup-millet-pumpkin', 'diet-garlic-lettuce'], '周5：晚间小米粥+蒜蓉油麦菜轻断负担'],
      [['diet-oat-bread-yogurt'], ['diet-steamed-pumpkin-ribs', 'soup-tomato-egg'], ['diet-shrimp-egg', 'soup-wintermelon-kelp'], '周6：小碗芋头蒸排骨+番茄汤，晚虾仁炒蛋+冬瓜汤'],
      [['diet-soymilk-corn'], ['diet-celery-pork', 'soup-wintermelon-kelp'], ['soup-tomato-egg', 'diet-garlic-lettuce'], '周7：豆浆+鸡蛋白+全麦面包1片'],
    ]),
  },

  // ================= 方案 3：OES 高速减脂食谱（100%还原图1） =================
  {
    id: 'oes-high-speed',
    name: '高速精简冲刺周（原图方案）',
    badge: '图1原谱 · 快速塑形',
    subtitle: '精致营养、低油低碳水，适用于想要短时间内高效减重塑形的人群',
    color: 'from-rose-500 to-pink-600',
    isFromUserImage: true,
    days: makeDays([
      [['diet-yogurt-taro'], ['diet-pan-chicken-breast', 'diet-garlic-lettuce'], ['diet-blanched-shrimp', 'diet-onion-bitter-egg'], '周1：苹果+无糖酸奶+柑橘，晚白灼虾+清炒蛋'],
      [['diet-yogurt-taro'], ['diet-onion-bitter-egg', 'soup-seaweed-egg'], ['diet-shrimp-egg', 'diet-garlic-lettuce'], '周2：无糖酸奶200g+芋头块，晚蒸南瓜+蒜蓉炒蛋'],
      [['diet-boiled-oats'], ['diet-pan-chicken-breast', 'diet-garlic-lettuce'], ['diet-garlic-lettuce', 'diet-soymilk-corn'], '周3：嫩煎鸡胸肉+水煮娃娃菜，晚盐水菜心+半根玉米'],
      [['diet-milk-purple-potato'], ['diet-minced-pork-egg', 'soup-corn-ribs'], ['soup-seaweed-egg', 'diet-braised-chicken-leg'], '周4：肉末蒸蛋+淮山鸡汤，晚紫菜蛋花汤+炖鸡6片'],
      [['diet-oat-bread-yogurt'], ['diet-steamed-fish', 'soup-wintermelon-kelp'], ['soup-wintermelon-kelp', 'diet-garlic-lettuce'], '周5：蒸鱼+海带豆腐汤，晚冬瓜汤轻食'],
      [['diet-wholewheat-egg'], ['diet-braised-chicken-leg', 'diet-garlic-lettuce'], ['soup-millet-pumpkin', 'diet-garlic-lettuce'], '周6：去皮卤鸡腿+蒜蓉白菜心，晚小米粥+炒生菜'],
      [['diet-oat-bread-yogurt'], ['diet-celery-pork', 'diet-garlic-lettuce'], ['diet-garlic-lettuce', 'diet-minced-pork-egg'], '周7：芹菜炒肉丁+蒜蓉油麦菜'],
    ]),
  },

  // ================= 方案 4：国民经典家常不重样周 =================
  {
    id: 'classic-home-week',
    name: '国民经典家常不重样周',
    badge: '人气最高 · 全家爱吃',
    subtitle: '融合南北家常硬菜、包子水饺面条与周末小火锅，最贴合真实家庭餐桌',
    color: 'from-orange-500 to-red-500',
    days: makeDays([
      [['bun-pork-scallion'], ['home-tomato-egg', 'diet-celery-pork'], ['noodle-wonton', 'cold-smashed-cucumber'], '周一元气开工：肉包+经典家常'],
      [['soup-millet-pumpkin'], ['sc-kungpao-chicken', 'gd-oyster-lettuce'], ['dumpling-pork-cabbage'], '周二：宫保鸡丁下饭，晚上煮饺子省事'],
      [['noodle-scallion-oil'], ['home-cola-wings', 'soup-seaweed-egg'], ['home-disanxian', 'soup-tomato-egg'], '周三：可乐鸡翅+地三鲜解馋'],
      [['soup-century-egg-pork'], ['hn-chili-pork', 'gd-oyster-lettuce'], ['noodle-tomato-egg', 'cold-woodear'], '周四：辣椒炒肉+晚间快手番茄蛋面'],
      [['bun-chive-box'], ['gd-garlic-shrimp-vermicelli', 'soup-wintermelon-kelp'], ['quick-teriyaki-chicken'], '周五：蒜蓉粉丝虾迎接周末'],
      [['bun-pork-scallion', 'soup-millet-pumpkin'], ['home-braised-pork', 'cold-smashed-cucumber'], ['hotpot-coconut-chicken'], '周六改善伙食：中午红烧肉，晚上清甜椰子鸡火锅！'],
      [['noodle-wonton'], ['home-sweet-sour-ribs', 'soup-corn-ribs'], ['rice-egg-fried', 'cold-woodear'], '周日：糖醋小排+排骨汤，晚餐清清爽爽'],
    ]),
  },

  // ================= 方案 5：川湘重口下饭过瘾周 =================
  {
    id: 'spicy-sichuan-hunan',
    name: '川湘麻辣下饭过瘾周',
    badge: '无辣不欢 · 米饭杀手',
    subtitle: '麻婆豆腐、水煮肉片、小炒黄牛肉轮番上阵，周末直接安排重庆牛油老火锅！',
    color: 'from-red-600 to-rose-700',
    days: makeDays([
      [['noodle-wonton'], ['sc-mapo-tofu', 'gd-oyster-lettuce'], ['hn-chili-pork', 'soup-seaweed-egg'], '周一：麻婆豆腐+辣椒炒肉双杀'],
      [['bun-pork-scallion'], ['sc-yuxiang-pork', 'soup-tomato-egg'], ['drypot-cauliflower', 'cold-smashed-cucumber'], '周二：鱼香肉丝配干锅花菜'],
      [['noodle-scallion-oil'], ['hn-stirfry-beef', 'soup-wintermelon-kelp'], ['quick-malatang'], '周三：小炒黄牛肉，晚上牛奶麻辣烫'],
      [['soup-century-egg-pork'], ['sc-kungpao-chicken', 'cold-woodear'], ['cold-mouthwater-chicken', 'noodle-tomato-egg'], '周四：宫保鸡丁+川味口水鸡'],
      [['bun-chive-box'], ['sc-boiled-pork', 'cold-smashed-cucumber'], ['quick-kimchi-pork'], '周五：水煮肉片释放一周压力'],
      [['dumpling-pork-cabbage'], ['cold-garlic-pork', 'soup-corn-ribs'], ['hotpot-chongqing'], '周六重头戏：重庆麻辣牛油老火锅配冰饮！'],
      [['noodle-beef'], ['drypot-spicy-mix'], ['cold-lemon-chicken-feet', 'soup-millet-pumpkin'], '周日：红烧牛肉面+麻辣香锅清冰箱'],
    ]),
  },

  // ================= 方案 6：粤式清淡靓汤养胃周 =================
  {
    id: 'cantonese-wellness',
    name: '粤式清淡靓汤养胃周',
    badge: '少油清鲜 · 滋补养胃',
    subtitle: '以清蒸、白灼、砂锅煲与老火靓汤为主，少油烟不燥热，吃出食材本味',
    color: 'from-teal-500 to-cyan-600',
    days: makeDays([
      [['soup-century-egg-pork'], ['diet-steamed-fish', 'gd-oyster-lettuce'], ['claypot-tofu-shrimp'], '周一：清蒸鲈鱼+虾仁豆腐砂锅煲'],
      [['noodle-wonton'], ['gd-blackbean-ribs', 'diet-garlic-lettuce'], ['diet-shrimp-egg', 'soup-wintermelon-kelp'], '周二：早茶豉汁蒸排骨'],
      [['soup-millet-pumpkin'], ['gd-white-cut-chicken', 'soup-corn-ribs'], ['gd-scrambled-egg-beef', 'gd-oyster-lettuce'], '周三：葱姜白切鸡配玉米排骨汤'],
      [['diet-soymilk-corn'], ['gd-garlic-shrimp-vermicelli', 'soup-seaweed-egg'], ['diet-yam-woodear-pork', 'soup-millet-pumpkin'], '周四：蒜蓉粉丝蒸大虾'],
      [['soup-century-egg-pork'], ['gd-claypot-rice', 'gd-oyster-lettuce'], ['diet-blanched-shrimp', 'soup-tomato-egg'], '周五：焦香锅巴广式腊味煲仔饭'],
      [['noodle-wonton'], ['diet-steamed-pumpkin-ribs', 'soup-corn-ribs'], ['hotpot-chaoshan-beef'], '周六大餐：潮汕手切鲜牛肉火锅！'],
      [['diet-milk-purple-potato'], ['diet-stewed-beef', 'gd-oyster-lettuce'], ['hotpot-coconut-chicken'], '周日滋补：海南清甜椰子鸡火锅'],
    ]),
  },

  // ================= 方案 7：打工人 15 分钟极速快手周 =================
  {
    id: 'worker-15min-quick',
    name: '打工人 15 分钟极速快手周',
    badge: '省时省力 · 拒绝外卖',
    subtitle: '工作日每餐15分钟内搞定、少洗锅少油烟；周末轻松安排一锅出大餐',
    color: 'from-indigo-500 to-blue-600',
    days: makeDays([
      [['diet-oat-bread-yogurt'], ['quick-gyudon'], ['noodle-tomato-egg'], '周一：日式洋葱肥牛饭12分钟出锅'],
      [['diet-wholewheat-egg'], ['quick-teriyaki-chicken'], ['noodle-scallion-oil', 'cold-smashed-cucumber'], '周二：照烧鸡腿饭+焦香葱油拌面'],
      [['noodle-wonton'], ['home-tomato-egg', 'diet-garlic-lettuce'], ['quick-malatang'], '周三：家庭版牛奶麻辣烫一锅搞定'],
      [['diet-soymilk-corn'], ['quick-kimchi-pork'], ['diet-shrimp-egg', 'soup-seaweed-egg'], '周四：泡菜五花肉拌饭超下饭'],
      [['diet-oat-bread-yogurt'], ['rice-egg-fried', 'cold-woodear'], ['quick-curry-chicken'], '周五：黄金蛋炒饭+奶香咖喱鸡'],
      [['bun-pork-scallion'], ['home-cola-wings', 'gd-oyster-lettuce'], ['hotpot-sukiyaki'], '周六：零失败可乐鸡翅+日式寿喜锅'],
      [['soup-millet-pumpkin'], ['dumpling-pork-cabbage'], ['claypot-tofu-shrimp'], '周日：水饺+虾仁豆腐砂锅煲'],
    ]),
  },

  // ================= 方案 8：高蛋白增肌健身塑形周 =================
  {
    id: 'high-protein-fitness',
    name: '高蛋白增肌健身塑形周',
    badge: '牛肉鸡虾 · 蛋白拉满',
    subtitle: '围绕牛腱子、鸡胸、大虾、鲈鱼、鸡蛋构建高蛋白低油脂饮食，练后恢复快',
    color: 'from-sky-500 to-indigo-600',
    days: makeDays([
      [['diet-milk-purple-potato'], ['diet-pan-chicken-breast', 'diet-garlic-lettuce'], ['diet-blanched-shrimp', 'soup-seaweed-egg'], '周一胸背日：鸡胸+白灼虾双蛋白'],
      [['diet-soymilk-corn'], ['cold-spiced-beef', 'diet-garlic-lettuce'], ['diet-shrimp-egg', 'soup-wintermelon-kelp'], '周二腿日：五香卤牛腱子+虾仁滑蛋'],
      [['diet-boiled-oats'], ['hn-stirfry-beef', 'gd-oyster-lettuce'], ['diet-steamed-fish'], '周三：小炒黄牛肉+清蒸鲈鱼'],
      [['diet-milk-purple-potato'], ['diet-braised-chicken-leg', 'cold-woodear'], ['gd-scrambled-egg-beef'], '周四：去皮卤鸡腿+滑蛋牛肉'],
      [['diet-oat-bread-yogurt'], ['diet-stewed-beef', 'diet-garlic-lettuce'], ['diet-pan-chicken-breast', 'soup-tomato-egg'], '周五：清炖瘦牛肉补铁'],
      [['diet-soymilk-corn'], ['gd-garlic-shrimp-vermicelli', 'cold-smashed-cucumber'], ['hotpot-chaoshan-beef'], '周六欺骗兼增肌：潮汕鲜牛肉火锅！'],
      [['diet-boiled-oats'], ['quick-teriyaki-chicken'], ['claypot-tofu-shrimp'], '周日：照烧鸡腿+虾仁豆腐煲'],
    ]),
  },

  // ================= 方案 9：面点爱好者碳水快乐周 =================
  {
    id: 'noodle-bun-lovers',
    name: '包子饺子面条碳水快乐周',
    badge: '面食控必选 · 北方风味',
    subtitle: '专治不爱吃白米饭星人！包子、水饺、炸酱面、牛肉面、韭菜盒子、小馄饨全齐活',
    color: 'from-yellow-500 to-amber-600',
    days: makeDays([
      [['bun-pork-scallion'], ['noodle-zhajiang', 'cold-smashed-cucumber'], ['noodle-wonton'], '周一：大肉包+老北京炸酱面+小馄饨'],
      [['bun-chive-box'], ['dumpling-pork-cabbage'], ['noodle-scallion-oil', 'cold-woodear'], '周二：韭菜盒子+猪肉白菜水饺'],
      [['noodle-wonton'], ['noodle-beef', 'cold-smashed-cucumber'], ['dumpling-veg-egg', 'soup-seaweed-egg'], '周三：红烧大块牛肉面+素三鲜饺子'],
      [['bun-pork-scallion'], ['home-beijing-shredded-pork'], ['noodle-tomato-egg'], '周四：京酱肉丝卷干豆腐+番茄鸡蛋面'],
      [['soup-millet-pumpkin', 'bun-chive-box'], ['rice-egg-fried', 'cold-spiced-beef'], ['quick-malatang'], '周五：黄金蛋炒饭配卤牛肉'],
      [['noodle-wonton'], ['dumpling-pork-cabbage', 'cold-garlic-pork'], ['hotpot-beijing-lamb'], '周六北方标配：铜锅清汤涮羊肉！'],
      [['bun-pork-scallion'], ['noodle-zhajiang'], ['noodle-tomato-egg', 'cold-smashed-cucumber'], '周日：再续一碗老北京炸酱面'],
    ]),
  },

  // ================= 方案 10：火锅干锅周末聚餐快乐周 =================
  {
    id: 'hotpot-party-week',
    name: '平日轻控+周末火锅聚餐周',
    badge: '5+2快乐模式 · 不愧疚',
    subtitle: '周一到周五清淡控卡稳体重，周五晚到周日畅享麻辣火锅、铜锅涮肉与干锅香锅！',
    color: 'from-fuchsia-500 to-rose-600',
    days: makeDays([
      [['diet-oat-bread-yogurt'], ['diet-celery-pork', 'soup-seaweed-egg'], ['diet-garlic-lettuce', 'diet-minced-pork-egg'], '周一控卡：清淡开局'],
      [['diet-boiled-oats'], ['diet-steamed-fish'], ['diet-blanched-shrimp', 'soup-wintermelon-kelp'], '周二控卡：纯海鲜高蛋白'],
      [['diet-milk-purple-potato'], ['diet-pan-chicken-breast', 'cold-woodear'], ['soup-millet-pumpkin', 'diet-onion-bitter-egg'], '周三控卡：低油低脂'],
      [['diet-soymilk-corn'], ['diet-braised-chicken-leg', 'gd-oyster-lettuce'], ['claypot-tofu-shrimp'], '周四控卡：虾仁豆腐砂锅煲'],
      [['diet-wholewheat-egg'], ['diet-shrimp-egg', 'soup-tomato-egg'], ['drypot-spicy-mix'], '周五晚解放：一锅香麻辣香锅！'],
      [['bun-pork-scallion'], ['drypot-cauliflower', 'cold-smashed-cucumber'], ['hotpot-chongqing'], '周六嗨吃：重庆麻辣牛油老火锅！'],
      [['soup-century-egg-pork'], ['hotpot-beijing-lamb'], ['soup-millet-pumpkin', 'cold-woodear'], '周日：老北京铜锅涮肉+晚间小米粥解腻'],
    ]),
  },

  // ================= 方案 11：家庭亲子营养均衡周 =================
  {
    id: 'family-kids-balanced',
    name: '家庭老少亲子营养均衡周',
    badge: '零辣温和 · 补钙长高',
    subtitle: '全程不辣，富含钙铁锌与优质蛋白，软烂好消化，家里老人孩子都吃得香',
    color: 'from-lime-500 to-emerald-600',
    days: makeDays([
      [['soup-millet-pumpkin', 'diet-wholewheat-egg'], ['home-tomato-egg', 'diet-minced-pork-egg'], ['soup-corn-ribs', 'gd-oyster-lettuce'], '周一：番茄蛋+肉末蒸蛋+排骨汤'],
      [['bun-pork-scallion'], ['home-cola-wings', 'diet-garlic-lettuce'], ['noodle-wonton', 'diet-shrimp-egg'], '周二：孩子最爱的可乐鸡翅'],
      [['soup-century-egg-pork'], ['quick-tomato-brisket', 'gd-oyster-lettuce'], ['dumpling-pork-cabbage'], '周三：浓汁番茄炖牛腩补铁'],
      [['diet-soymilk-corn'], ['gd-garlic-shrimp-vermicelli', 'soup-seaweed-egg'], ['home-beijing-shredded-pork'], '周四：开背大虾+京酱肉丝卷饼'],
      [['diet-milk-purple-potato'], ['quick-curry-chicken'], ['diet-steamed-fish', 'soup-wintermelon-kelp'], '周五：奶香咖喱鸡+清蒸鲈鱼补脑'],
      [['bun-chive-box'], ['home-sweet-sour-ribs', 'soup-corn-ribs'], ['hotpot-coconut-chicken'], '周六：糖醋小排+清甜椰子鸡'],
      [['noodle-wonton'], ['gd-scrambled-egg-beef', 'diet-yam-woodear-pork'], ['noodle-tomato-egg'], '周日：滑蛋牛肉+山药木耳健脾'],
    ]),
  },

  // ================= 方案 12：秋冬暖胃煲汤焖饭周 =================
  {
    id: 'autumn-winter-warm',
    name: '秋冬暖胃热汤煲仔周',
    badge: '热气腾腾 · 驱寒滋补',
    subtitle: '砂锅、老火汤、红烧肉、炖牛腩与热气腾腾的涮锅轮番登场，专治手脚冰凉',
    color: 'from-amber-600 to-red-700',
    days: makeDays([
      [['soup-millet-pumpkin'], ['quick-tomato-brisket', 'gd-oyster-lettuce'], ['claypot-tofu-shrimp'], '周一：番茄炖牛腩+热腾腾豆腐煲'],
      [['soup-century-egg-pork'], ['gd-claypot-rice', 'soup-seaweed-egg'], ['noodle-beef'], '周二：腊味煲仔饭+红烧牛肉面'],
      [['noodle-wonton'], ['diet-stewed-beef', 'home-disanxian'], ['soup-corn-ribs', 'diet-garlic-lettuce'], '周三：白萝卜清炖牛肉最润燥'],
      [['bun-pork-scallion'], ['home-braised-pork', 'soup-wintermelon-kelp'], ['hotpot-sukiyaki'], '周四：本帮红烧肉+日式寿喜锅'],
      [['soup-millet-pumpkin'], ['gd-blackbean-ribs', 'soup-tomato-egg'], ['quick-malatang'], '周五：豉汁排骨+牛奶骨汤麻辣烫'],
      [['bun-chive-box'], ['quick-curry-chicken'], ['hotpot-beijing-lamb'], '周六滋补：老北京铜锅涮羊肉！'],
      [['soup-century-egg-pork'], ['diet-steamed-pumpkin-ribs', 'soup-corn-ribs'], ['hotpot-chaoshan-beef'], '周日收官：潮汕手切牛肉锅暖透全身'],
    ]),
  },

  // ================= 方案 13：东北鲁菜北方豪爽硬菜周 =================
  {
    id: 'northeast-shandong-feast',
    name: '东北鲁菜豪爽硬菜周',
    badge: '大口吃肉 · 过瘾解馋',
    subtitle: '锅包肉、溜肉段、小鸡炖蘑菇、葱爆羊肉配手工水饺大拉皮，满桌热气腾腾的北方豪气',
    color: 'from-orange-600 to-amber-700',
    days: makeDays([
      [['bun-jianbing'], ['home-guobaorou', 'cold-tiger-salad'], ['dumpling-sauerkraut-pork'], '周一：哈尔滨老式锅包肉配酸菜水饺'],
      [['soup-hulatang', 'bun-scallion-pancake'], ['home-muxu-pork', 'home-vinegar-cabbage'], ['cold-northeast-lapi', 'home-fried-yellow-croaker'], '周二：木须肉+麻酱大拉皮+干炸小黄鱼'],
      [['soup-cornmeal-sweetpotato', 'bun-chive-box'], ['home-chicken-mushroom'], ['home-pepper-tofu-skin', 'home-sour-spicy-potato'], '周三：小鸡炖榛蘑粉条配尖椒干豆腐'],
      [['bun-soy-pork'], ['home-scallion-lamb', 'cold-smashed-cucumber'], ['noodle-zhajiang'], '周四：老北京葱爆羊肉+炸酱面'],
      [['bun-egg-pancake'], ['home-liuruduan', 'soup-tomato-egg'], ['home-sweet-sour-tenderloin', 'cold-kelp-shreds'], '周五：溜肉段+鲁味糖醋里脊'],
      [['dumpling-beef-scallion'], ['home-sauerkraut-pork'], ['hotpot-beijing-lamb'], '周六：酸菜白肉炖粉条+铜锅涮羊肉'],
      [['bun-roujiamo'], ['noodle-youpo', 'cold-spiced-beef'], ['dumpling-sour-soup'], '周日西北收尾：肉夹馍+油泼面+酸汤水饺'],
    ]),
  },

  // ================= 方案 14：江南本帮淮扬清鲜周 =================
  {
    id: 'jiangnan-huaiyang-week',
    name: '江南本帮淮扬清鲜周',
    badge: '鲜甜精致 · 浓油赤酱',
    subtitle: '龙井虾仁、腌笃鲜、红烧狮子头、松鼠鳜鱼、生煎包与阳春面，足不出户吃遍苏杭上海',
    color: 'from-emerald-600 to-cyan-700',
    days: makeDays([
      [['bun-shengjian'], ['home-longjing-shrimp', 'home-braised-bamboo-shoots'], ['noodle-yangchun', 'home-kaofu'], '周一：生煎包+龙井虾仁+油焖春笋'],
      [['soup-fermented-rice'], ['home-yanduxian', 'gd-oyster-lettuce'], ['noodle-xuecai-pork', 'cold-sweet-sour-lotus'], '周二：上海腌笃鲜+雪菜肉丝面'],
      [['bun-mushroom-greens'], ['home-dongpo-pork', 'cold-smashed-cucumber'], ['soup-westlake-beef', 'rice-shanghai-caifan'], '周三：酒香东坡肉+西湖牛肉羹+咸肉菜饭'],
      [['noodle-scallion-oil'], ['home-eel-shanhu', 'soup-wintermelon-kelp'], ['home-salted-egg-pumpkin', 'home-stirfry-shrimp-pure'], '周四：响油鳝糊+水晶虾仁+蛋黄焗南瓜'],
      [['soup-tremella-lotus', 'bun-custard-lava'], ['home-lions-head', 'gd-celery-lily-cashew'], ['soup-borscht'], '周五：扬州红烧狮子头+海派罗宋汤'],
      [['noodle-wonton'], ['home-squirrel-fish', 'gd-lotus-pond-stirfry'], ['claypot-fishhead-tofu'], '周六宴客：松鼠鳜鱼+砂锅奶白鱼头豆腐煲'],
      [['soup-millet-pumpkin'], ['home-westlake-fish', 'home-sweet-sour-ribs'], ['soup-chaoshan-shrimp-congee'], '周日：西湖醋鱼+生滚鲜虾砂锅粥'],
    ]),
  },

  // ================= 方案 15：环球异国与网红解馋周 =================
  {
    id: 'global-trendy-week',
    name: '环球异国与网红解馋周',
    badge: '日韩泰西 · 周末放纵',
    subtitle: '煎牛排、黑椒意面、韩式炸鸡石锅饭、泰式冬阴功与日式鳗鱼饭，在家吃遍网红人气餐厅',
    color: 'from-violet-600 to-indigo-700',
    days: makeDays([
      [['diet-oat-bread-yogurt'], ['quick-blackpepper-pasta'], ['quick-ochazuke', 'cold-smashed-cucumber'], '周一：黑椒牛柳意面+三文鱼茶泡饭'],
      [['bun-jianbing'], ['quick-bibimbap'], ['quick-creamy-mushroom-pasta'], '周二：韩式五彩石锅拌饭+奶油蘑菇培根意面'],
      [['noodle-reganmian'], ['quick-pad-thai'], ['quick-cheese-baked-rice'], '周三：泰式鲜虾炒河粉+拉丝芝士海鲜焗饭'],
      [['quick-shaxian-noodle'], ['quick-katsudon'], ['quick-bolognese-pasta'], '周四：日式炸猪排滑蛋饭+番茄肉酱意面'],
      [['bun-egg-pancake'], ['quick-thai-pineapple-rice'], ['quick-korean-fried-chicken', 'cold-lemon-chicken-feet'], '周五快乐夜：韩式甜辣炸鸡配无骨鸡爪！'],
      [['bun-custard-lava', 'soup-tremella-lotus'], ['quick-pan-steak', 'diet-roast-chicken-salad'], ['hotpot-tomyum-seafood'], '周六大餐：黄油煎西冷牛排+泰式冬阴功海鲜火锅'],
      [['quick-whole-tomato-rice'], ['quick-unadon'], ['hotpot-korean-army'], '周日：炭香蒲烧鳗鱼饭+韩式芝士部队年糕锅'],
    ]),
  },

  // ================= 方案 16：荆楚百味·正宗湖北家常周 =================
  {
    id: 'hubei-classic-home',
    name: '荆楚百味·正宗湖北家常周',
    badge: '湖北专属 · 地道楚菜',
    subtitle: '武昌鱼、铫子排骨藕汤、洪山红菜薹、沔阳三蒸、珍珠圆子、潜江油焖大虾，7天吃遍荆楚风味',
    color: 'from-red-600 to-orange-600',
    days: makeDays([
      [['hb-jidan-mijiu', 'hb-mianwo'], ['hb-wuchang-fish', 'hb-hongcaitai-pork'], ['hb-wuhan-braised-pork-lotus', 'hb-lotus-sprouts'], '周一：蛋酒面窝开局，清蒸武昌鱼+排骨藕汤'],
      [['hb-doufu-nao-hb', 'hb-wuhan-crispy-pancake'], ['hb-mianyang-steam-pork', 'hb-mianyang-steam-veg'], ['hb-caigu-fish-cake', 'hb-water-celery-tofu'], '周二：沔阳三蒸+荆州鱼糕配水芹千张丝'],
      [['hb-wuhan-lotus-root-powder', 'hb-xianning-osmanthus-cake'], ['hb-pearl-meatballs', 'hb-limhao-cured-pork'], ['hb-stewed-yellow-catfish', 'hb-braised-tofu-leek'], '周三：珍珠圆子+藜蒿炒腊肉+红烧黄骨鱼'],
      [['hb-eel-rice-noodle'], ['hb-qian-zhang-pork', 'hb-lotus-strips-dry'], ['hb-huangpi-three-fresh', 'hb-garlic-pea-shoots'], '周四：糊汤粉+五花肉千张结+黄陂三鲜'],
      [['hb-xiaogan-mijiu-tangyuan'], ['hb-enshi-cured-pork', 'hb-enshi-heza'], ['hb-enshi-kang-potato', 'hb-chicken-gizzard-pickled'], '周五鄂西风情：恩施土家合渣+腊肉+炕小土豆'],
      [['hb-sanxian-doupi', 'hb-jidan-mijiu'], ['hb-braised-huiyu', 'hb-hongcaitai-pure'], ['hb-oil-crawfish', 'hb-wuhan-cold-lotus-jelly'], '周六荆楚大餐：三鲜豆皮+红烧鮰鱼+潜江油焖大虾！'],
      [['hb-jingzhou-zaotang-noodle'], ['hb-xianning-he-tang-chicken', 'hb-wuhan-lotus-box'], ['hb-steamed-crawfish', 'hb-wuhan-green-bean-soup'], '周日：荆州早堂面+贺胜桥土鸡汤+炸藕夹'],
    ]),
  },

  // ================= 方案 17：武汉过早+湖北夜宵硬菜快乐周 =================
  {
    id: 'hubei-guozao-feast',
    name: '武汉过早+荆楚硬菜快乐周',
    badge: '过早不重样 · 烟火拉满',
    subtitle: '每天一套硬核武汉/襄阳/荆州过早，正餐安排干煸藕丝、盘龙鳝、牛肉面、精武鸭货与鱼头泡油条',
    color: 'from-rose-600 to-amber-600',
    days: makeDays([
      [['noodle-reganmian', 'hb-jidan-mijiu'], ['hb-braised-wuchang', 'hb-eggplant-beans'], ['hb-wuhan-shengtang-noodle', 'hb-wuhan-braised-lotus'], '周一：热干面配蛋酒+红烧武昌鱼+生烫牛肉粉'],
      [['hb-sanxian-doupi'], ['hb-pork-liver-pepper', 'hb-yellow-catfish-tofu'], ['hb-xiangyang-beef-noodle', 'hb-xiangyang-huangjiu'], '周二：三鲜豆皮+爆炒嫩猪肝+襄阳牛肉面配黄酒'],
      [['hb-shaomai', 'hb-wuhan-green-bean-soup'], ['hb-taro-pork-belly', 'hb-lotus-stirfry-sour'], ['hb-wuhan-caishan-noodle', 'hb-wuhan-duck-wing'], '周三：重油黑胡椒烧麦+芋头焖肉+财鱼面配精武鸭翅'],
      [['hb-tangyou-baba', 'hb-doufu-nao-hb'], ['hb-pork-belly-dried-beans', 'hb-chive-blood-tofu'], ['hb-wuhan-cold-noodles', 'hb-wuhan-braised-edamame'], '周四：武汉糯米鸡+干豆角五花肉+蒜水凉面卤毛豆'],
      [['hb-wuhan-fried-dough-sticks', 'hb-huanxituo'], ['hb-frog-ginger', 'hb-crispy-whitebait'], ['hb-fish-head-noodle', 'hb-yichang-liangxia'], '周五：汽水包欢喜坨+仔姜牛蛙+鱼头泡油条配凉虾'],
      [['hb-guokui-jingzhou', 'hb-wuhan-dousi-soup'], ['hb-huangzhou-dongpo', 'hb-suizhou-bubble-green'], ['hb-garlic-crawfish', 'hb-pan-eel'], '周六大狂欢：荆州锅盔+黄州东坡肉+蒜蓉小龙虾配盘龙鳝！'],
      [['hb-yichang-radish-dumpling', 'hb-xiangyang-zha-noodle'], ['hb-enshi-cured-ribs-potato', 'hb-enshi-zaguangjiao'], ['hb-xiangyang-beef-offal', 'hb-honghu-wild-lotus-soup'], '周日收官：宜昌萝卜饺子+恩施腊排骨+襄阳红油牛杂煲'],
    ]),
  },
];
