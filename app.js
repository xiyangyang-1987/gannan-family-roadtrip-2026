const DAY_COLORS = ['#c45b45', '#4d8a62', '#356c91', '#7d628e', '#d09a2e', '#477a72', '#6c7254'];

const days = [
  {
    id: 1, date: '8月16日 周日', short: '16日', route: '乐都 → 临夏 → 夏河', km: 283, drive: '3小时22分', familyTime: '约5小时20分', stay: '夏河', image: 'labrang',
    summary: '13:00准时出发，临夏只作补能和人员状态检查，目标18:30左右到夏河。夏河县城连续住两晚，首晚不排景点。',
    stops: ['乐都区', '民和服务区', '临夏补能点', '夏河县城'],
    timeline: [
      ['13:00', '乐都满电出发', '两车均100%，午饭后出发；老人坐前排或第二排舒适位。'],
      ['14:20', '民和休息', '15分钟上洗手间、活动腿脚，司机交换状态。'],
      ['16:10', '临夏补能', '快充至80%以上并吃简餐；同步查看夏河降雨和道路预警。'],
      ['16:30', '安全判断点', '雨势可控、两车电量足、全员状态好才继续进夏河。'],
      ['18:30', '抵达夏河', '先入住，再就近吃晚饭；不安排夜间转经或草原活动。']
    ],
    notice: '当前预报夏河16日降雨概率较高。若16:30临夏仍有强降雨、雷电或老人不适，直接改住临夏，次日早上前往夏河。'
  },
  {
    id: 2, date: '8月17日 周一', short: '17日', route: '夏河 → 拉卜楞寺 → 甘加/桑科二选一 → 夏河', km: 74, drive: '约1小时20分', familyTime: '天气决策日', stay: '夏河', image: 'ganjia',
    summary: '上午固定慢游拉卜楞寺；午休后看实时天气和家人状态。晴朗、无雷雨时去甘加秘境，阴雨或老人疲劳时改去更近、更轻松的桑科草原，两处不连跑。',
    stops: ['夏河县城', '拉卜楞寺', '午休', '晴天：甘加秘境', '阴雨：桑科草原', '夏河县城'],
    timeline: [
      ['08:30', '拉卜楞寺', '避开最早寒凉时段；老人选择平缓区域，尊重寺院拍摄规定。'],
      ['11:30', '县城午餐', '清淡为主，多补水，饭后回酒店休息至少1小时。'],
      ['14:00', '全家二选一', '晴朗、无雷雨且老人状态好：甘加秘境；阴雨、低云或老人疲劳：桑科草原。'],
      ['14:20', '晴天去甘加', '以八角古城观景、白石崖远眺和草原为主；先电话确认开放、套票和接驳，现场再购票。'],
      ['15:00', '轻松去桑科', '若不去甘加，桑科控制在1.5小时内；孩子不靠近陌生牲畜、不单独骑马。'],
      ['18:30', '回夏河', '两车补至90%，为次日189公里路段做准备。']
    ],
    notice: '甘加当前游客反馈对套票、接驳和阴天观感分歧较大，10人不要提前购套票。持续降雨时只游拉卜楞寺并在县城休整；甘加、桑科都可取消。'
  },
  {
    id: 3, date: '8月18日 周二', short: '18日', route: '夏河 → 碌曲 → 尕海 → 郎木寺', km: 189, drive: '2小时20分', familyTime: '约5小时', stay: '郎木寺镇', image: 'gahai',
    summary: '沿G213向南，尕海湖是当天主要自然景观。下午到郎木寺镇后只散步熟悉环境，不进长峡谷。',
    stops: ['夏河', '碌曲补给', '尕海湖', '郎木寺镇'],
    timeline: [
      ['08:30', '夏河出发', '两车90%以上，带上保温水和防风外套。'],
      ['10:20', '碌曲休整', '洗手间、补给，并确认尕海景区当日开放情况。'],
      ['11:10', '尕海湖', '栈道慢行约1.5小时；风大时老人缩短停留。'],
      ['13:00', '车上午餐/碌曲', '不在风口久坐，避免孩子受凉。'],
      ['15:30', '抵达郎木寺', '入住、充电；镇内平缓散步，早点休息。']
    ],
    notice: '尕海海拔约3470米，体感温度低。老人若出现持续头痛、气促或步态不稳，立即下撤并求助。'
  },
  {
    id: 4, date: '8月19日 周三', short: '19日', route: '郎木寺 → 迭部', km: 78, drive: '59分', familyTime: '半日游 + 转场', stay: '迭部', image: 'langmusi',
    summary: '上午游郎木寺镇核心区域，午后沿G345前往迭部。短里程换取充足休息，为扎尕那完整一天留体力。',
    stops: ['郎木寺镇', '寺院核心区', '迭部县城'],
    timeline: [
      ['08:30', '郎木寺慢游', '寺院区域二选一深度看，不安排两边来回爬坡。'],
      ['11:30', '镇上午餐', '提前吃饭，避开午后集中车流。'],
      ['13:30', '前往迭部', '山路不超车抢行，两车保持可视距离。'],
      ['15:00', '迭部入住', '补能、洗衣、采购次日早餐和雨具。'],
      ['17:00', '全家休整', '孩子活动、老人休息，司机检查轮胎与雨刮。']
    ],
    notice: '郎木寺峡谷仅在道路开放、无降雨预警、全员状态良好时进入；不把峡谷列为刚性项目。'
  },
  {
    id: 5, date: '8月20日 周四', short: '20日', route: '迭部 ⇄ 扎尕那', km: 61, drive: '55分', familyTime: '景区完整日', stay: '迭部', image: 'zhagana',
    summary: '早出早回，扎尕那只选择适合老人孩子的观景与村落路线。下午回迭部继续住，不在景区临时找房。',
    stops: ['迭部', '扎尕那入口', '村落观景区', '迭部'],
    timeline: [
      ['07:30', '迭部出发', '早餐后出发，避开景区高峰。'],
      ['08:30', '扎尕那', '优先观景台和村落，老人减少台阶，孩子全程结伴。'],
      ['11:30', '景区午餐', '选择卫生稳定的热食，不喝生水。'],
      ['13:00', '机动时段', '天气好再加短线；一旦起雾、雷雨立即返程。'],
      ['16:00', '返回迭部', '到店补电至90%，晚餐后早休息。']
    ],
    notice: '强降雨或地质灾害预警时整天取消扎尕那，改在迭部县城休整。不要进入未开放沟谷、临崖土路。'
  },
  {
    id: 6, date: '8月21日 周五', short: '21日', route: '迭部 → 郎木寺 → 碌曲 → 合作', km: 200, drive: '2小时45分', familyTime: '约5小时', stay: '合作', image: 'milarepa',
    summary: '沿主干道路回到合作，下午根据到达时间看米拉日巴佛阁外观或开放区域。合作住宿选择带可靠充电条件的酒店。',
    stops: ['迭部', '郎木寺', '碌曲', '合作市', '米拉日巴佛阁'],
    timeline: [
      ['08:30', '迭部出发', '出发电量90%以上，避免回程焦虑。'],
      ['10:10', '郎木寺休息', '只作洗手间与咖啡补给，不重复长游。'],
      ['12:00', '碌曲午餐', '同步核验合作酒店充电位。'],
      ['15:00', '抵达合作', '先入住和插枪，再看开放时间。'],
      ['16:00', '米拉日巴佛阁', '以外观和低强度参观为主；尊重宗教场所规定。']
    ],
    notice: '合作至乐都次日约251公里，今晚两车必须补至90%以上；任一车充电失败，当晚更换备选站。'
  },
  {
    id: 7, date: '8月22日 周六', short: '22日', route: '合作 → 临夏 → 乐都', km: 251, drive: '2小时54分', familyTime: '约4小时30分', stay: '回家', image: 'linxia',
    summary: '早餐后返程，临夏/民和安排一次休息与机动补能。目标下午回到乐都，不在返程日临时加大景点。',
    stops: ['合作市', '临夏/服务区', '民和', '乐都区'],
    timeline: [
      ['09:00', '合作出发', '两车90%以上，检查全员行李与证件。'],
      ['10:40', '临夏休息', '驾驶员活动、老人下车走动，视电量补15-25分钟。'],
      ['12:30', '民和简餐', '不吃过饱，司机轮换。'],
      ['14:30', '抵达乐都', '两车群报平安，核对药品与证件无遗漏。']
    ],
    notice: '返程不赶时间；午后困倦时立即进服务区。剩余续航低于预计里程的1.5倍时提前补能。'
  }
];

const photos = {
  labrang: { src: 'assets/images/labrang.jpg', author: 'Ariel Steiner', license: 'CC BY 2.5', page: 'https://commons.wikimedia.org/wiki/File:Labrang_Monastery,_Xiahe,_Gansu,_China.jpg' },
  ganjia: { src: 'assets/images/ganjia.jpg', author: '夏河县人民政府', license: '宣传资料', page: 'http://www.xiahe.gov.cn/info/1166/41391.htm' },
  sangke: { src: 'assets/images/sangke.jpg', author: 'shizhao', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sangke_grassland.jpg' },
  gahai: { src: 'assets/images/gahai.jpg', author: 'undine', license: 'CC BY-SA 3.0 CN', page: 'https://commons.wikimedia.org/wiki/File:Gahai_lake.jpg' },
  langmusi: { src: 'assets/images/langmusi.jpg', author: 'NoGhost', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Langmusi.jpg' },
  zhagana: { src: 'assets/images/zhagana.jpg', author: 'gaoxs', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:%E7%9B%8A%E5%93%87%E7%A7%8B%E8%89%B2_-_panoramio.jpg' },
  milarepa: { src: 'assets/images/milarepa.jpg', author: 'Randy Rambo', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Milarepa_Tower,_Hezuo,_Gannan_-_panoramio.jpg' },
  linxia: { src: 'assets/images/linxia.jpg', author: 'Vmenkov', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Linxia-City-panorama-5782%2B5783%2B5784%2B5785%2B5786%2B5787.jpg' }
};

const attractions = [
  { id: 'labrang', day: 2, name: '拉卜楞寺', area: '夏河县', altitude: '约2,920m', duration: '2.5-3小时', family: '老人慢行', lat: 35.1953, lon: 102.5084, image: 'labrang',
    description: '依大夏河展开的寺院建筑群，是夏河最重要的人文体验。家庭游以核心开放区域和转经廊为主，少走重复路线，殿内是否拍摄听从现场规定。' },
  { id: 'ganjia', day: 2, name: '甘加秘境', area: '夏河县甘加镇', altitude: '约3,100-3,300m', duration: '3-4小时', family: '晴天备选', lat: 35.3961, lon: 102.5392, image: 'ganjia',
    description: '草原、白石崖与八角古城构成层次丰富的高原景观。建议只在晴朗、无雷雨且道路正常时前往；平台票务、接驳和开放范围变化较快，10人不要提前购买套票，到现场确认后再决定。' },
  { id: 'sangke', day: 2, name: '桑科草原', area: '夏河县', altitude: '约3,000m', duration: '1-1.5小时', family: '看天气决定', lat: 35.1183, lon: 102.4346, image: 'sangke',
    description: '开阔草甸和河谷景观距离夏河县城较近，适合午后短途。雷雨、道路泥泞或大风时果断取消；骑马等项目先确认安全、价格和保险。' },
  { id: 'gahai', day: 3, name: '尕海湖', area: '碌曲县', altitude: '约3,470m', duration: '1-1.5小时', family: '栈道慢走', lat: 34.2660, lon: 102.3646, image: 'gahai',
    description: '高原湿地与候鸟生境，视野辽阔但风大、温度低。全家沿开放栈道活动，不追逐鸟类，不离开步道；老人根据呼吸和心率缩短停留。' },
  { id: 'langmusi', day: 4, name: '郎木寺镇', area: '碌曲/若尔盖交界', altitude: '约3,330m', duration: '3小时', family: '寺院二选一', lat: 34.0898, lon: 102.6290, image: 'langmusi',
    description: '山谷中的高原小镇，以寺院、河谷与镇景见长。带老人孩子不追求“两个寺院加峡谷全打卡”，选择一侧核心区域慢游，体验会更好。' },
  { id: 'zhagana', day: 5, name: '扎尕那', area: '迭部县益哇镇', altitude: '约3,000-3,300m', duration: '5-6小时', family: '重点景点', lat: 34.2305, lon: 103.1647, image: 'zhagana',
    description: '石峰环抱藏族村落，地形像天然石城。家庭版优先村落、观景台和短距离开放步道；遇强降雨、浓雾或地质灾害预警整天取消。' },
  { id: 'milarepa', day: 6, name: '米拉日巴佛阁', area: '合作市', altitude: '约2,960m', duration: '1-1.5小时', family: '低强度参观', lat: 35.0106, lon: 102.9173, image: 'milarepa',
    description: '合作市代表性宗教建筑，九层佛阁造型独特。到合作后先入住充电，再按现场开放情况参观；老人以外观和低楼层体验为主。' },
  { id: 'linxia', day: 1, name: '临夏中途休整', area: '临夏市', altitude: '约1,900m', duration: '40-60分钟', family: '补能节点', lat: 35.6010, lon: 103.2105, image: 'linxia',
    description: '首日的关键补能与安全判断点，不建议为游玩绕行。若天气和人员状态不满足继续条件，就在临夏入住；返程也可作为司机休息点。' }
];

const cachedWeather = [
  { day: 1, date: '8/16', place: '夏河', lat: 35.2022, lon: 102.5205, code: 80, high: 13.3, low: 11.1, rain: 99 },
  { day: 2, date: '8/17', place: '夏河', lat: 35.2022, lon: 102.5205, code: 51, high: 16.6, low: 10.5, rain: 90 },
  { day: 3, date: '8/18', place: '郎木寺', lat: 34.0898, lon: 102.6290, code: 51, high: 16.1, low: 9.1, rain: 44 },
  { day: 4, date: '8/19', place: '迭部', lat: 34.0556, lon: 103.2218, code: 51, high: 23.1, low: 12.9, rain: 48 },
  { day: 5, date: '8/20', place: '扎尕那', lat: 34.2305, lon: 103.1647, code: 53, high: 21.2, low: 8.5, rain: 53 },
  { day: 6, date: '8/21', place: '合作', lat: 35.0003, lon: 102.9106, code: 3, high: 24.1, low: 9.4, rain: 29 },
  { day: 7, date: '8/22', place: '乐都', lat: 36.4798, lon: 102.4000, code: 3, high: 29.4, low: 18.8, rain: 18 }
];

const chargeStops = [
  { id: 'ledu', name: '乐都出发', detail: '家充/常用站', target: '100%', next: '283km至夏河（临夏补能）' },
  { id: 'linxia', name: '临夏补能', detail: '首日安全判断点', target: '≥80%', next: '98km至夏河' },
  { id: 'xiahe', name: '夏河第二晚', detail: '酒店或县城公共站', target: '≥90%', next: '189km至郎木寺' },
  { id: 'langmusi', name: '郎木寺到店', detail: '优先住宿慢充', target: '≥90%', next: '78km至迭部' },
  { id: 'diebu', name: '迭部每晚', detail: '连续两晚逐夜补', target: '≥90%', next: '61km环线 / 200km至合作' },
  { id: 'hezuo', name: '合作到店', detail: '当晚必须充足', target: '≥90%', next: '251km回乐都' }
];

const checkGroups = [
  { id: 'people', title: '老人和孩子', icon: 'users', items: ['老人常用药与处方清单', '儿童身份证件或户口页', '保温杯、零食和晕车袋', '轻薄羽绒/抓绒与防水外套', '每位孩子固定同行大人'] },
  { id: 'cars', title: '两车装备', icon: 'car-front', items: ['胎压、补胎液/备胎检查', '随车充与主流快充App', '两车司机加入同一通话群', '拖车绳、反光背心、手电', '离线地图和关键位置截图'] },
  { id: 'daily', title: '每天出发', icon: 'sunrise', items: ['天气与地质灾害预警', '两车电量达到当日目标', '酒店与下一站充电复核', '全员身体状态口头确认', '18:30前到店的时间余量'] }
];

const defaultVotes = { labrang: 'must', ganjia: 'maybe', sangke: 'maybe', gahai: 'must', langmusi: 'must', zhagana: 'must', milarepa: 'maybe', linxia: 'maybe' };
let state = { votes: { ...defaultVotes }, checks: {}, charges: {}, rangeA: 500, rangeB: 500, readable: false };
let selectedDay = 1;
let mapDay = 'all';
let screenIndex = 0;
let currentAttractionId = null;
let map;
let roadLayer;
let satelliteLayer;
const routeLayers = new Map();
const routeOutlines = new Map();
const alternativeRouteLayers = new Map();
const attractionMarkers = new Map();
let toastTimer;
let audioContext;
let musicMaster;
let musicTimer;
let musicStep = 0;
let musicPlaying = false;
let narrationToken = 0;
let narrationPlaying = false;
let guidePlaying = false;
let guideAdvanceTimer;

const narrationScripts = [
  '欢迎全家一起查看这次甘南自驾。我们十个人开两辆电车，从青海海东乐都出发，用七天六晚慢慢走过夏河、郎木寺、迭部、扎尕那和合作。路线的原则只有三条：不赶夜路、先补能再出发、老人孩子的状态优先。',
  '第一天，八月十六日中午一点从乐都满电出发，经民和到临夏休息补能，再前往夏河，全程约二百八十三公里。正常路况下可以当天到达夏河，预计傍晚六点半左右入住。临夏是关键判断点，如果强降雨、雷电、车辆电量不足，或者老人不舒服，就直接住临夏。',
  '第二天留在夏河。上午慢游拉卜楞寺，午饭后回酒店休息。下午按天气二选一：晴朗、无雷雨且全员状态好，走甘加秘境约七十四公里往返；阴雨、低云或老人疲劳，就去更近的桑科草原。两处不连跑，今晚仍住夏河，并把两辆车补到百分之九十以上。',
  '第三天从夏河沿主路南下，经碌曲到尕海湖，再到郎木寺镇，约一百八十九公里。尕海湖海拔较高、风大体感冷，全家只沿开放栈道慢走。老人如果持续头痛、气促或步态不稳，要立即停止活动并下撤。',
  '第四天上午游郎木寺镇，寺院核心区域选择一侧慢慢看，不追求两个寺院和峡谷全部打卡。午饭后前往迭部，车程约一小时。下午入住、补电、采购雨具和第二天早餐，让老人孩子充分休息。',
  '第五天是扎尕那完整游览日。早上七点半从迭部出发，优先村落、观景台和适合老人孩子的短距离开放步道。天气好才增加项目；一旦出现强降雨、浓雾或地质灾害预警，整天取消扎尕那，留在迭部休整。',
  '第六天从迭部经郎木寺、碌曲返回合作，约二百公里。抵达合作后先入住、先给两辆车充电，再根据时间参观米拉日巴佛阁。今晚两车都要补到百分之九十以上，为第二天返程做好准备。',
  '第七天早餐后从合作返回乐都，约二百五十一公里。临夏或民和安排一次司机休息和机动补能，预计下午两点半左右到家。返程日不临时增加大景点，午后困倦立即进入服务区。',
  '最后请全家确认共同的安全底线：头痛胸闷不硬撑，雷雨天气不进沟谷，山路不赶夜，任意一辆车电量低于百分之三十就共同补能。洛克之路不放入这次老人孩子同行的正式路线；临夏是第一天正式的天气备选，不是失败方案。祝全家一路平安。'
];

function restoreState() {
  try {
    const local = JSON.parse(localStorage.getItem('gannanFamilyPlan') || '{}');
    state = { ...state, ...local, votes: { ...defaultVotes, ...(local.votes || {}) }, checks: local.checks || {}, charges: local.charges || {} };
  } catch (error) {
    console.warn('Local state ignored', error);
  }
  const params = new URLSearchParams(location.hash.replace(/^#/, ''));
  const shared = params.get('plan');
  if (shared) {
    try {
      const parsed = JSON.parse(decodeURIComponent(escape(atob(shared))));
      state = { ...state, ...parsed, votes: { ...defaultVotes, ...(parsed.votes || {}) }, checks: parsed.checks || {}, charges: parsed.charges || {} };
      showToast('已载入家人分享的方案');
    } catch (error) {
      console.warn('Shared state ignored', error);
    }
  }
}

function saveState() {
  localStorage.setItem('gannanFamilyPlan', JSON.stringify(state));
}

function applyReadableMode() {
  document.body.classList.toggle('readable-mode', Boolean(state.readable));
  document.querySelector('#readable-mode')?.setAttribute('aria-pressed', String(Boolean(state.readable)));
}

function toggleReadableMode() {
  state.readable = !state.readable;
  saveState();
  applyReadableMode();
  showToast(state.readable ? '已切换为大字模式' : '已切换为标准模式');
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function setMediaStatus(message, active = false) {
  const status = document.querySelector('#media-status');
  document.querySelector('#media-status-text').textContent = message;
  status.classList.toggle('active', active);
}

function updateMediaButtons() {
  const musicLabel = musicPlaying ? '暂停背景音乐' : '播放背景音乐';
  ['#music-toggle', '#screen-music'].forEach(selector => {
    const button = document.querySelector(selector);
    if (!button) return;
    button.setAttribute('aria-label', musicLabel);
    button.setAttribute('title', musicLabel);
    button.setAttribute('aria-pressed', String(musicPlaying));
    button.innerHTML = `<i data-lucide="${musicPlaying ? 'pause' : 'music-2'}"></i>`;
  });
  const guideButton = document.querySelector('#screen-guide');
  if (guideButton) {
    guideButton.setAttribute('aria-pressed', String(guidePlaying));
    guideButton.setAttribute('aria-label', guidePlaying ? '停止自动解说' : '开始自动解说');
    guideButton.setAttribute('title', guidePlaying ? '停止自动解说' : '开始自动解说');
    guideButton.innerHTML = `<i data-lucide="${guidePlaying ? 'square' : 'audio-lines'}"></i>`;
  }
  createIcons();
}

function ensureAudioContext() {
  if (!audioContext) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    audioContext = new AudioCtx();
    musicMaster = audioContext.createGain();
    musicMaster.gain.value = 0.045;
    musicMaster.connect(audioContext.destination);
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return true;
}

function playMusicPhrase() {
  if (!musicPlaying || !audioContext || !musicMaster) return;
  const chords = [
    [146.83, 220, 293.66], [130.81, 196, 261.63],
    [164.81, 246.94, 329.63], [110, 164.81, 220]
  ];
  const now = audioContext.currentTime;
  const chord = chords[musicStep % chords.length];
  chord.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 0 ? 'sine' : 'triangle';
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(index === 0 ? 0.45 : 0.18, now + 1.2);
    gain.gain.setValueAtTime(index === 0 ? 0.45 : 0.18, now + 5.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 7.8);
    oscillator.connect(gain).connect(musicMaster);
    oscillator.start(now);
    oscillator.stop(now + 8);
  });
  musicStep += 1;
}

function startMusic() {
  if (!ensureAudioContext()) {
    showToast('当前浏览器不支持背景音乐');
    return;
  }
  musicPlaying = true;
  playMusicPhrase();
  clearInterval(musicTimer);
  musicTimer = setInterval(playMusicPhrase, 7200);
  updateMusicLevel();
  setMediaStatus('背景音乐播放中', true);
  updateMediaButtons();
}

function stopMusic() {
  musicPlaying = false;
  clearInterval(musicTimer);
  musicTimer = null;
  if (musicMaster && audioContext) musicMaster.gain.setTargetAtTime(0.0001, audioContext.currentTime, .18);
  if (!narrationPlaying) setMediaStatus('');
  updateMediaButtons();
}

function toggleMusic() {
  if (musicPlaying) stopMusic(); else startMusic();
}

function updateMusicLevel() {
  if (!musicMaster || !audioContext || !musicPlaying) return;
  musicMaster.gain.cancelScheduledValues(audioContext.currentTime);
  musicMaster.gain.setTargetAtTime(narrationPlaying ? 0.012 : 0.045, audioContext.currentTime, .22);
}

function selectChineseVoice() {
  const voices = speechSynthesis.getVoices();
  return voices.find(voice => /^zh-CN/i.test(voice.lang))
    || voices.find(voice => /^zh/i.test(voice.lang))
    || voices[0];
}

function stopNarration(options = {}) {
  narrationToken += 1;
  narrationPlaying = false;
  clearTimeout(guideAdvanceTimer);
  window.speechSynthesis?.cancel();
  updateMusicLevel();
  setMediaStatus(musicPlaying ? '背景音乐播放中' : '', musicPlaying);
  if (!options.keepGuide) guidePlaying = false;
  updateMediaButtons();
}

function speakText(text, label, onEnd) {
  if (!('speechSynthesis' in window)) {
    showToast('当前浏览器不支持语音解说');
    return;
  }
  narrationToken += 1;
  const token = narrationToken;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = .92;
  utterance.pitch = 1;
  utterance.volume = 1;
  const voice = selectChineseVoice();
  if (voice) utterance.voice = voice;
  narrationPlaying = true;
  updateMusicLevel();
  setMediaStatus(`正在解说：${label}`, true);
  utterance.onend = () => {
    if (token !== narrationToken) return;
    narrationPlaying = false;
    updateMusicLevel();
    setMediaStatus(musicPlaying ? '背景音乐播放中' : '', musicPlaying);
    if (onEnd) onEnd();
  };
  utterance.onerror = event => {
    if (token !== narrationToken || event.error === 'canceled' || event.error === 'interrupted') return;
    narrationPlaying = false;
    updateMusicLevel();
    guidePlaying = false;
    updateMediaButtons();
    showToast('语音解说未能播放，请再点一次');
  };
  speechSynthesis.speak(utterance);
}

function narrateDay(dayId) {
  const day = days.find(item => item.id === dayId);
  const details = day.timeline.map(item => `${item[0]}，${item[1]}。${item[2]}`).join('');
  speakText(`第${day.id}天，${day.date}。${day.summary}${details}特别提醒，${day.notice}`, `D${day.id} ${day.route}`);
}

function narrateAttraction(id) {
  const place = attractions.find(item => item.id === id);
  speakText(`${place.name}，位于${place.area}，海拔${place.altitude.replace('约', '大约')}，建议游览${place.duration}。${place.description}家庭提示，${place.family}。`, place.name);
}

function narrateCurrentSlide(autoAdvance = false) {
  const slide = familySlides()[screenIndex];
  const script = narrationScripts[screenIndex];
  speakText(script, slide.title, autoAdvance ? () => {
    if (!guidePlaying) return;
    if (screenIndex >= familySlides().length - 1) {
      guidePlaying = false;
      updateMediaButtons();
      showToast('全程解说播放完成');
      return;
    }
    guideAdvanceTimer = setTimeout(() => {
      screenIndex += 1;
      renderFamilyScreen();
      narrateCurrentSlide(true);
    }, 1300);
  } : undefined);
}

function toggleFamilyGuide() {
  if (guidePlaying) {
    stopNarration();
    showToast('自动解说已停止');
    return;
  }
  guidePlaying = true;
  if (!musicPlaying) startMusic();
  updateMediaButtons();
  narrateCurrentSlide(true);
}

function createIcons() {
  if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
}

function renderDayControls() {
  const mapFilter = document.querySelector('#map-day-filter');
  mapFilter.innerHTML = `<button type="button" class="active" data-map-day="all">全程</button>${days.map(day => `<button type="button" data-map-day="${day.id}">D${day.id} · ${day.short}</button>`).join('')}`;
  mapFilter.addEventListener('click', event => {
    const button = event.target.closest('button[data-map-day]');
    if (button) setMapDay(button.dataset.mapDay === 'all' ? 'all' : Number(button.dataset.mapDay));
  });

  const tabs = document.querySelector('#day-tabs');
  tabs.innerHTML = days.map(day => `<button type="button" role="tab" aria-selected="${day.id === selectedDay}" class="${day.id === selectedDay ? 'active' : ''}" data-day="${day.id}">D${day.id} · ${day.short}<br>${day.stay}</button>`).join('');
  tabs.addEventListener('click', event => {
    const button = event.target.closest('button[data-day]');
    if (button) selectScheduleDay(Number(button.dataset.day));
  });
}

function dayPhoto(day) {
  return photos[day.image] || photos.labrang;
}

function renderDayDetail(dayId) {
  const day = days.find(item => item.id === dayId);
  const photo = dayPhoto(day);
  document.querySelector('#day-detail').innerHTML = `
    <div class="day-detail-header">
      <div class="day-detail-copy">
        <span class="eyebrow">D${day.id} · ${day.date} · 住${day.stay}</span>
        <h3>${day.route}</h3>
        <p>${day.summary}</p>
        <div class="day-detail-metrics">
          <span>${day.km}公里</span><span>导航${day.drive}</span><span>家庭执行${day.familyTime}</span>
        </div>
        <button class="day-narrate" type="button" data-narrate-day="${day.id}"><i data-lucide="volume-2"></i>听当天讲解</button>
      </div>
      <div class="day-detail-image">
        <img src="${photo.src}" alt="${day.route}沿途实景" loading="lazy">
        <small>${photo.author} · ${photo.license}</small>
      </div>
    </div>
    <div class="timeline" style="--day-color:${DAY_COLORS[day.id - 1]}">
      ${day.timeline.map(item => `<div class="timeline-item"><time>${item[0]}</time><strong>${item[1]}</strong><p>${item[2]}</p></div>`).join('')}
    </div>
    <div class="day-notice"><i data-lucide="triangle-alert"></i><span><strong>当天调整线：</strong>${day.notice}</span></div>`;
  document.querySelector('[data-narrate-day]').addEventListener('click', () => narrateDay(day.id));
  createIcons();
}

function selectScheduleDay(dayId) {
  selectedDay = dayId;
  document.querySelectorAll('#day-tabs button').forEach(button => {
    const active = Number(button.dataset.day) === dayId;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  renderDayDetail(dayId);
  setMapDay(dayId);
}

function addRoadLine(latlngs, dayId) {
  const outline = L.polyline(latlngs, {
    color: '#ffffff', weight: 10, opacity: .84, lineCap: 'round', lineJoin: 'round',
    interactive: false, className: 'trip-route-casing'
  }).addTo(map);
  const line = L.polyline(latlngs, {
    color: DAY_COLORS[dayId - 1], weight: 6, opacity: .96, lineCap: 'round', lineJoin: 'round',
    className: 'trip-route-line'
  }).addTo(map);
  line.on('click', () => setMapDay(dayId));
  routeOutlines.set(dayId, outline);
  routeLayers.set(dayId, line);
  return line;
}

function addGanjiaAlternative(latlngs) {
  const outline = L.polyline(latlngs, {
    color: '#ffffff', weight: 9, opacity: .72, dashArray: '11 10', lineCap: 'round',
    interactive: false, className: 'trip-route-casing trip-route-alternative-casing'
  }).addTo(map);
  const line = L.polyline(latlngs, {
    color: '#4d8a62', weight: 5, opacity: .86, dashArray: '11 10', lineCap: 'round',
    className: 'trip-route-alternative'
  }).addTo(map);
  line.bindTooltip('D2 晴天备选：夏河—甘加秘境往返');
  line.on('click', () => setMapDay(2));
  alternativeRouteLayers.set(2, { outline, line });
}

async function initMap() {
  map = L.map('map', { zoomControl: true, scrollWheelZoom: true, preferCanvas: false });
  roadLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri'
  });

  const bounds = L.latLngBounds([]);
  const routeStatus = document.querySelector('#map-route-status');
  const routeData = window.GANNAN_ROUTE_DATA || {};
  days.forEach(day => {
    const coordinates = routeData[`d${day.id}`];
    if (!Array.isArray(coordinates) || coordinates.length < 2) return;
    const latlngs = coordinates.map(([lon, lat]) => [lat, lon]);
    addRoadLine(latlngs, day.id);
    latlngs.forEach(point => bounds.extend(point));
  });

  if (Array.isArray(routeData.d2Ganjia)) {
    const ganjiaLatLngs = routeData.d2Ganjia.map(([lon, lat]) => [lat, lon]);
    addGanjiaAlternative(ganjiaLatLngs);
    ganjiaLatLngs.forEach(point => bounds.extend(point));
  }

  if (routeLayers.size === days.length) {
    routeStatus.textContent = '7天真实道路线已载入 · D2含甘加晴天备选';
    routeStatus.classList.add('ready');
  } else {
    routeStatus.textContent = `已载入 ${routeLayers.size}/7 条路线，请刷新页面`;
    routeStatus.classList.add('error');
  }

  attractions.forEach((place, index) => {
    const marker = L.marker([place.lat, place.lon], {
      icon: L.divIcon({ className: '', html: `<div class="number-marker" style="--marker-color:${DAY_COLORS[place.day - 1]}">${index + 1}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] })
    }).addTo(map);
    marker.bindPopup(`<div class="map-popup"><img src="${photos[place.image].src}" alt="${place.name}"><strong>${place.name}</strong><span>D${place.day} · ${place.area} · ${place.altitude}</span></div>`);
    marker.on('click', () => setMapDay(place.day, false));
    attractionMarkers.set(place.id, marker);
    bounds.extend([place.lat, place.lon]);
  });

  map.fitBounds(bounds.pad(.05));
  renderMapLegend();
  setMapDay('all');

  document.querySelector('#map-style').addEventListener('click', event => {
    const button = event.target.closest('button[data-layer]');
    if (!button) return;
    document.querySelectorAll('#map-style button').forEach(item => item.classList.toggle('active', item === button));
    if (button.dataset.layer === 'satellite') {
      map.removeLayer(roadLayer);
      satelliteLayer.addTo(map);
    } else {
      map.removeLayer(satelliteLayer);
      roadLayer.addTo(map);
    }
  });
}

function renderMapLegend() {
  document.querySelector('#map-legend').innerHTML = days.map(day => `<span><i style="background:${DAY_COLORS[day.id - 1]}"></i>D${day.id} ${day.route.split('→').slice(-1)[0].trim()}</span>`).join('');
}

function setMapDay(value, fit = true) {
  mapDay = value;
  document.querySelectorAll('#map-day-filter button').forEach(button => button.classList.toggle('active', String(button.dataset.mapDay) === String(value)));
  routeLayers.forEach((line, id) => {
    const active = value === 'all' || Number(value) === id;
    const outline = routeOutlines.get(id);
    outline?.setStyle({ opacity: active ? .84 : .08, weight: active ? 10 : 5 });
    line.setStyle({ opacity: active ? .96 : .16, weight: active ? 6 : 3 });
    if (active) {
      outline?.bringToFront();
      line.bringToFront();
    }
    const path = line.getElement();
    if (path) {
      path.classList.remove('route-draw');
      path.style.strokeDasharray = '';
      path.style.strokeDashoffset = '';
      if (value !== 'all' && active && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const length = Math.max(1, Math.ceil(path.getTotalLength()));
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        requestAnimationFrame(() => path.classList.add('route-draw'));
      }
    }
  });
  alternativeRouteLayers.forEach(({ outline, line }, id) => {
    const active = value === 'all' || Number(value) === id;
    outline.setStyle({ opacity: active ? .72 : .06, weight: active ? 9 : 4 });
    line.setStyle({ opacity: active ? .86 : .1, weight: active ? 5 : 2 });
    if (active) {
      outline.bringToFront();
      line.bringToFront();
    }
  });
  attractionMarkers.forEach((marker, id) => {
    const place = attractions.find(item => item.id === id);
    marker.setOpacity(value === 'all' || place.day === Number(value) ? 1 : .25);
  });
  if (fit && map) {
    if (value === 'all') {
      const group = L.featureGroup([...routeLayers.values()]);
      if (group.getBounds().isValid()) map.fitBounds(group.getBounds().pad(.05));
    } else {
      const line = routeLayers.get(Number(value));
      const alternative = alternativeRouteLayers.get(Number(value))?.line;
      const activeLines = [line, alternative].filter(Boolean);
      if (activeLines.length) map.fitBounds(L.featureGroup(activeLines).getBounds().pad(.12));
    }
  }
  renderRouteFocus(value);
}

function renderRouteFocus(value) {
  const focus = document.querySelector('#route-focus');
  if (value === 'all') {
    focus.innerHTML = `<span class="focus-date">全程主线</span><h3>约1,136公里 · 7天6晚</h3><div class="focus-metrics"><div><strong>约14时34分</strong><span>按甘加线道路测算</span></div><div><strong>4座城镇</strong><span>计划过夜</span></div></div><p>首日直达夏河并连住两晚，减少一次搬酒店；D2甘加与桑科按天气二选一；中段以郎木寺、迭部和扎尕那为核心，回程在合作补足电后返回乐都。</p><ul class="focus-stops" style="--day-color:${DAY_COLORS[0]}"><li>乐都出发</li><li>夏河 2晚</li><li>D2 甘加 / 桑科二选一</li><li>郎木寺 1晚</li><li>迭部 2晚</li><li>合作 1晚</li><li>返回乐都</li></ul><button class="primary-button" type="button" data-focus-day="1"><i data-lucide="play"></i>从第一天看</button>`;
  } else {
    const day = days.find(item => item.id === Number(value));
    focus.innerHTML = `<span class="focus-date">D${day.id} · ${day.date}</span><h3>${day.route}</h3><div class="focus-metrics"><div><strong>${day.km}km</strong><span>道路测算</span></div><div><strong>${day.drive}</strong><span>导航纯驾驶</span></div></div><p>${day.summary}</p><ul class="focus-stops" style="--day-color:${DAY_COLORS[day.id - 1]}">${day.stops.map(stop => `<li>${stop}</li>`).join('')}</ul><button class="primary-button" type="button" data-focus-day="${day.id}"><i data-lucide="calendar-check"></i>看执行表</button>`;
  }
  focus.querySelector('button[data-focus-day]').addEventListener('click', () => {
    selectScheduleDay(Number(focus.querySelector('button[data-focus-day]').dataset.focusDay));
    document.querySelector('#schedule').scrollIntoView({ behavior: 'smooth' });
  });
  createIcons();
}

function renderWeather(items = cachedWeather) {
  document.querySelector('#weather-strip').innerHTML = items.map(item => {
    const weather = weatherLabel(item.code);
    return `<button type="button" class="weather-item${item.day === selectedDay ? ' active' : ''}" data-weather-day="${item.day}"><span class="weather-date">D${item.day} · ${item.date}</span><div class="weather-place">${item.place}</div><div class="weather-icon"><i data-lucide="${weather.icon}"></i>${weather.label}</div><div class="weather-temp">${Math.round(item.low)}° / ${Math.round(item.high)}°C</div><div class="weather-rain">降水概率 ${item.rain}%</div></button>`;
  }).join('');
  document.querySelectorAll('.weather-item').forEach(button => button.addEventListener('click', () => selectScheduleDay(Number(button.dataset.weatherDay))));
  createIcons();
}

function weatherLabel(code) {
  if (code === 0) return { label: '晴', icon: 'sun' };
  if ([1, 2, 3].includes(code)) return { label: '多云', icon: 'cloud-sun' };
  if ([45, 48].includes(code)) return { label: '雾', icon: 'cloud-fog' };
  if (code >= 51 && code <= 67) return { label: '雨', icon: 'cloud-rain' };
  if (code >= 80 && code <= 82) return { label: '阵雨', icon: 'cloud-rain-wind' };
  if (code >= 95) return { label: '雷雨', icon: 'cloud-lightning' };
  return { label: '有降水', icon: 'cloud' };
}

async function refreshWeather() {
  const button = document.querySelector('#refresh-weather');
  button.disabled = true;
  button.querySelector('svg')?.classList.add('spin');
  try {
    const refreshed = await Promise.all(cachedWeather.map(async item => {
      const date = `2026-08-${String(15 + item.day).padStart(2, '0')}`;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${item.lat}&longitude=${item.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FShanghai&start_date=${date}&end_date=${date}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('天气服务暂不可用');
      const data = await response.json();
      return { ...item, code: data.daily.weather_code[0], high: data.daily.temperature_2m_max[0], low: data.daily.temperature_2m_min[0], rain: data.daily.precipitation_probability_max[0] };
    }));
    renderWeather(refreshed);
    const now = new Date();
    document.querySelector('#weather-note').textContent = `在线更新：${now.toLocaleString('zh-CN', { hour12: false })} · 仍须以当地预警为准`;
    showToast('天气已刷新');
  } catch (error) {
    showToast('天气刷新失败，继续显示缓存预报');
  } finally {
    button.disabled = false;
  }
}

function renderAttractions() {
  document.querySelector('#attraction-grid').innerHTML = attractions.map(place => {
    const photo = photos[place.image];
    const vote = state.votes[place.id];
    return `<article class="attraction-card">
      <button type="button" class="attraction-image-button" data-open-attraction="${place.id}" aria-label="查看${place.name}详情">
        <img src="${photo.src}" alt="${place.name}实景" loading="lazy"><span class="day-chip">D${place.day}</span>
      </button>
      <div class="attraction-body">
        <h3>${place.name}</h3><p>${place.description}</p>
        <div class="attraction-meta"><span>${place.altitude}</span><span>${place.duration}</span><span>${place.family}</span></div>
        <div class="vote-control" aria-label="${place.name}家庭决定">
          <button type="button" class="${vote === 'must' ? 'active' : ''}" data-place="${place.id}" data-vote="must">必去</button>
          <button type="button" class="${vote === 'maybe' ? 'active' : ''}" data-place="${place.id}" data-vote="maybe">可选</button>
          <button type="button" class="${vote === 'skip' ? 'active' : ''}" data-place="${place.id}" data-vote="skip">跳过</button>
        </div>
      </div>
    </article>`;
  }).join('');
  document.querySelectorAll('[data-open-attraction]').forEach(button => button.addEventListener('click', () => openAttraction(button.dataset.openAttraction)));
  document.querySelectorAll('.vote-control button').forEach(button => button.addEventListener('click', () => setVote(button.dataset.place, button.dataset.vote)));
  renderVoteSummary();
}

function setVote(placeId, vote) {
  state.votes[placeId] = vote;
  saveState();
  document.querySelectorAll(`.vote-control button[data-place="${placeId}"]`).forEach(button => button.classList.toggle('active', button.dataset.vote === vote));
  renderVoteSummary();
}

function renderVoteSummary() {
  const counts = { must: 0, maybe: 0, skip: 0 };
  Object.values(state.votes).forEach(vote => counts[vote] += 1);
  document.querySelector('#vote-summary').textContent = `必去 ${counts.must} · 可选 ${counts.maybe} · 跳过 ${counts.skip}`;
}

function openAttraction(id) {
  const place = attractions.find(item => item.id === id);
  const photo = photos[place.image];
  const dialog = document.querySelector('#photo-dialog');
  currentAttractionId = id;
  document.querySelector('#dialog-image').src = photo.src;
  document.querySelector('#dialog-image').alt = `${place.name}实景`;
  document.querySelector('#dialog-day').textContent = `D${place.day} · ${place.area}`;
  document.querySelector('#dialog-title').textContent = place.name;
  document.querySelector('#dialog-description').textContent = place.description;
  document.querySelector('#dialog-meta').innerHTML = `<span>${place.altitude}</span><span>建议${place.duration}</span><span>${place.family}</span><span>摄影 ${photo.author} · ${photo.license}</span>`;
  document.querySelector('#dialog-nav').href = `https://uri.amap.com/search?keyword=${encodeURIComponent(place.name)}&city=${encodeURIComponent(place.area)}&src=gannan-family-plan`;
  dialog.showModal();
}

function renderCharging() {
  document.querySelector('#range-a').value = state.rangeA;
  document.querySelector('#range-b').value = state.rangeB;
  document.querySelector('#charge-table-body').innerHTML = chargeStops.map(stop => `<tr><td><strong>${stop.name}</strong><span>${stop.detail}</span></td><td>${stop.target}</td><td><label class="car-check"><input type="checkbox" data-charge="${stop.id}-a" ${state.charges[`${stop.id}-a`] ? 'checked' : ''}>完成</label></td><td><label class="car-check"><input type="checkbox" data-charge="${stop.id}-b" ${state.charges[`${stop.id}-b`] ? 'checked' : ''}>完成</label></td><td>${stop.next}</td></tr>`).join('');
  document.querySelectorAll('[data-charge]').forEach(input => input.addEventListener('change', () => {
    state.charges[input.dataset.charge] = input.checked;
    saveState();
  }));
  updateRanges();
}

function updateRanges() {
  state.rangeA = Number(document.querySelector('#range-a').value) || 0;
  state.rangeB = Number(document.querySelector('#range-b').value) || 0;
  document.querySelector('#range-a-result').textContent = `高原保守约 ${Math.round(state.rangeA * .7)}km`;
  document.querySelector('#range-b-result').textContent = `高原保守约 ${Math.round(state.rangeB * .7)}km`;
  saveState();
}

function renderChecklist() {
  document.querySelector('#checklist-grid').innerHTML = checkGroups.map(group => `<section class="check-group"><h3><i data-lucide="${group.icon}"></i>${group.title}</h3>${group.items.map((item, index) => { const id = `${group.id}-${index}`; return `<label class="check-item"><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}><span>${item}</span></label>`; }).join('')}</section>`).join('');
  document.querySelectorAll('[data-check]').forEach(input => input.addEventListener('change', () => {
    state.checks[input.dataset.check] = input.checked;
    saveState();
    updateChecklistProgress();
  }));
  updateChecklistProgress();
  createIcons();
}

function familySlides() {
  const intro = {
    image: photos.langmusi.src,
    kicker: '2026.08.16 - 08.22',
    title: '7天6晚，带全家慢游甘南',
    copy: '两辆电车、十位家人。从乐都出发，第一天经临夏补能直达夏河；全程不赶夜路，让老人和孩子都有足够休息。',
    facts: ['约1,136公里', '4位大人', '4位10岁孩子', '2位60岁老人']
  };
  const daySlides = days.map(day => ({
    image: dayPhoto(day).src,
    kicker: `D${day.id} · ${day.date} · 住${day.stay}`,
    title: day.route,
    copy: day.summary,
    facts: [`${day.km}公里`, `导航${day.drive}`, `家庭执行${day.familyTime}`, day.timeline.slice(0, 2).map(item => `${item[0]} ${item[1]}`).join(' · ')]
  }));
  const safety = {
    image: photos.gahai.src,
    kicker: '全家共同约定',
    title: '安全比打卡更重要',
    copy: '头痛胸闷不硬撑，雷雨不进沟，山路不赶夜，任一车辆低于30%就共同补能。临夏是首日正式备选，不是失败方案。',
    facts: ['报警110', '急救120', '交警122', '消防119']
  };
  return [intro, ...daySlides, safety];
}

function renderFamilyScreen() {
  const slides = familySlides();
  const slide = slides[screenIndex];
  document.querySelector('#screen-counter').textContent = `${screenIndex + 1} / ${slides.length}`;
  document.querySelector('#family-slide').innerHTML = `<div class="family-slide-inner" data-slide-index="${screenIndex}">
    <div class="family-slide-image"><img src="${slide.image}" alt="${slide.title}"></div>
    <div class="family-slide-copy"><span class="slide-kicker">${slide.kicker}</span><h2>${slide.title}</h2><p>${slide.copy}</p><div class="family-slide-facts">${slide.facts.map(fact => `<span>${fact}</span>`).join('')}</div></div>
  </div>`;
  document.querySelector('#screen-prev').disabled = screenIndex === 0;
  document.querySelector('#screen-next').disabled = screenIndex === slides.length - 1;
  document.querySelector('#screen-dots').innerHTML = slides.map((_, index) => `<button type="button" class="${index === screenIndex ? 'active' : ''}" data-screen-index="${index}" aria-label="第${index + 1}页"></button>`).join('');
  document.querySelectorAll('[data-screen-index]').forEach(button => button.addEventListener('click', () => {
    const wasGuided = guidePlaying;
    stopNarration({ keepGuide: wasGuided });
    screenIndex = Number(button.dataset.screenIndex);
    renderFamilyScreen();
    if (wasGuided) narrateCurrentSlide(true);
  }));
  updateMediaButtons();
}

function openFamilyScreen() {
  stopNarration();
  screenIndex = 0;
  renderFamilyScreen();
  document.querySelector('#family-screen-dialog').showModal();
}

function moveFamilyScreen(delta) {
  const lastIndex = familySlides().length - 1;
  const wasGuided = guidePlaying;
  stopNarration({ keepGuide: wasGuided });
  screenIndex = Math.max(0, Math.min(lastIndex, screenIndex + delta));
  renderFamilyScreen();
  if (wasGuided) narrateCurrentSlide(true);
}

function initRevealAnimations() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = [...document.querySelectorAll('.stay-ribbon, .decision-alert, .trip-overview, .content-section, .weather-band, .safety-section')];
  targets.forEach(target => target.classList.add('reveal-section'));
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  targets.forEach(target => observer.observe(target));
}

function initActiveNavigation() {
  const links = [...document.querySelectorAll('.section-nav a, .mobile-nav a')];
  const targets = [...document.querySelectorAll('#route, #schedule, #attractions, #charging, #family')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach(link => link.classList.toggle('current', link.hash === `#${visible.target.id}`));
  }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .1, .3] });
  targets.forEach(target => observer.observe(target));
}

function resetInteractiveState() {
  state = { votes: { ...defaultVotes }, checks: {}, charges: {}, rangeA: 500, rangeB: 500, readable: state.readable };
  saveState();
  renderAttractions();
  renderCharging();
  renderChecklist();
}

function updateChecklistProgress() {
  const all = [...document.querySelectorAll('[data-check]')];
  const checked = all.filter(input => input.checked).length;
  document.querySelector('#checklist-label').textContent = `${checked} / ${all.length}`;
  document.querySelector('#checklist-bar').style.width = `${all.length ? (checked / all.length) * 100 : 0}%`;
}

function renderCredits() {
  document.querySelector('#photo-credits').insertAdjacentHTML('beforeend', Object.entries(photos).map(([key, photo]) => {
    const names = { labrang: '拉卜楞寺', ganjia: '甘加秘境', sangke: '桑科草原', gahai: '尕海湖', langmusi: '郎木寺', zhagana: '迭部益哇', milarepa: '米拉日巴佛阁', linxia: '临夏市' };
    return `<a href="${photo.page}" target="_blank" rel="noreferrer">${names[key]}：${photo.author} · ${photo.license}</a>`;
  }).join(''));
}

function buildShareUrl() {
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  const url = new URL(location.href);
  url.hash = `plan=${encoded}`;
  return url.toString();
}

async function sharePlan() {
  const url = buildShareUrl();
  try {
    if (navigator.share) {
      await navigator.share({ title: '甘南全家自驾方案', text: '8月16日至22日，两车十人甘南自驾互动攻略', url });
    } else {
      await navigator.clipboard.writeText(url);
      showToast('家庭方案链接已复制');
    }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('分享未完成，可复制浏览器地址');
  }
}

function downloadGpx() {
  const points = [
    ['乐都', 36.4798, 102.4000], ['临夏', 35.6010, 103.2105], ['夏河', 35.2022, 102.5205], ['甘加秘境（晴天备选）', 35.3961, 102.5392], ['桑科草原（阴雨轻松线）', 35.1183, 102.4346], ['尕海湖', 34.2660, 102.3646], ['郎木寺', 34.0898, 102.6290], ['迭部', 34.0556, 103.2218], ['扎尕那', 34.2305, 103.1647], ['合作', 35.0003, 102.9106], ['乐都', 36.4798, 102.4000]
  ];
  const gpx = `<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="甘南全家自驾"><metadata><name>2026甘南全家自驾</name></metadata>${points.map(point => `<wpt lat="${point[1]}" lon="${point[2]}"><name>${point[0]}</name></wpt>`).join('')}<rte><name>乐都-甘南-乐都</name>${points.map(point => `<rtept lat="${point[1]}" lon="${point[2]}"><name>${point[0]}</name></rtept>`).join('')}</rte></gpx>`;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' }));
  link.download = '2026-08-16-gannan-family-route.gpx';
  link.click();
  URL.revokeObjectURL(link.href);
}

function bindStaticActions() {
  document.querySelector('#music-toggle').addEventListener('click', toggleMusic);
  document.querySelector('#media-stop').addEventListener('click', () => {
    if (narrationPlaying || guidePlaying) stopNarration();
    else stopMusic();
    setMediaStatus('');
  });
  document.querySelector('#readable-mode').addEventListener('click', toggleReadableMode);
  document.querySelector('#mobile-readable').addEventListener('click', toggleReadableMode);
  document.querySelector('#family-screen').addEventListener('click', openFamilyScreen);
  document.querySelector('[data-hero-action="screen"]').addEventListener('click', openFamilyScreen);
  document.querySelector('[data-hero-action="today"]').addEventListener('click', () => {
    selectScheduleDay(1);
    document.querySelector('#schedule').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('#share-plan').addEventListener('click', sharePlan);
  document.querySelector('#print-plan').addEventListener('click', () => window.print());
  document.querySelector('#download-gpx').addEventListener('click', downloadGpx);
  document.querySelector('#refresh-weather').addEventListener('click', refreshWeather);
  document.querySelector('#range-a').addEventListener('input', updateRanges);
  document.querySelector('#range-b').addEventListener('input', updateRanges);
  document.querySelector('#reset-checklist').addEventListener('click', () => {
    state.checks = {};
    saveState();
    renderChecklist();
    showToast('清单已重置');
  });
  document.querySelector('.decision-alert [data-day]').addEventListener('click', () => {
    selectScheduleDay(1);
    document.querySelector('#schedule').scrollIntoView({ behavior: 'smooth' });
  });
  const dialog = document.querySelector('#photo-dialog');
  document.querySelector('#dialog-narrate').addEventListener('click', () => narrateAttraction(currentAttractionId));
  document.querySelector('#dialog-close').addEventListener('click', () => {
    stopNarration();
    dialog.close();
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      stopNarration();
      dialog.close();
    }
  });
  const screenDialog = document.querySelector('#family-screen-dialog');
  document.querySelector('#screen-music').addEventListener('click', toggleMusic);
  document.querySelector('#screen-guide').addEventListener('click', toggleFamilyGuide);
  document.querySelector('#screen-close').addEventListener('click', () => {
    stopNarration();
    screenDialog.close();
  });
  document.querySelector('#screen-prev').addEventListener('click', () => moveFamilyScreen(-1));
  document.querySelector('#screen-next').addEventListener('click', () => moveFamilyScreen(1));
  document.addEventListener('keydown', event => {
    if (!screenDialog.open) return;
    if (event.key === 'ArrowLeft') moveFamilyScreen(-1);
    if (event.key === 'ArrowRight') moveFamilyScreen(1);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopNarration();
  });
}

async function init() {
  restoreState();
  applyReadableMode();
  renderDayControls();
  renderDayDetail(selectedDay);
  renderWeather();
  renderAttractions();
  renderCharging();
  renderChecklist();
  renderCredits();
  bindStaticActions();
  initActiveNavigation();
  initRevealAnimations();
  createIcons();
  await initMap();
}

init();
