// Parcel stories: every parcel is for somebody, and has something in it. Who lives at a pad is
// fixed (hashed from its id, so the island's people stay put between visits); what they are sent
// changes with each parcel. Pure words - nothing here touches the world.

const FIRST = ['阿玛', '布拉姆', '克蕾丝', '多夫', '艾达', '芬奇', '盖尔', '霍布', '伊内丝', '乔里', '基特', '林奈', '马尔', '内尔',
  '奥瑞尔', '佩尔', '奎尔', '鲁克', '索蕾尔', '塔姆欣', '乌拉', '韦恩', '雷恩', '亚罗', '津妮娅', '海丝特', '科林', '莫德', '艾沃', '佩特拉'];
const LAST = ['佩洛', '特雷吉尔', '霍利斯', '马拉克', '彭黑尔', '博桑科', '卡恩', '南卡罗', '特雷温', '沃斯珀', '罗',
  '基托', '兰扬', '贾戈', '奥皮', '森南', '特雷休伊', '波尔格拉斯'];
const TRADE = [
  [/observ|star/i, '观星人', ['一枚新的黄铜目镜', '一罐镜片蜡', '一张秋季星图']],
  [/gate/i, '守门人', ['一根新灯芯', '新的值班表', '一副羊毛手套']],
  [/courier/i, '公会文书', ['一摞空白运单', '一枚寄丢的邮票', '公会的新印章']],
  [/town ?hall|belfry/i, '镇长秘书', ['港务委员会的会议纪要', '一箱集市用的彩带', '石冢村的回信']],
  [/chapel|bell/i, '敲钟人', ['一根次中音钟的钟绳', '一罐蜂蜡', '一叠赞美诗']],
  [/harbour ?master/i, '港务长', ['潮汐表', '一捆信号旗', '渔夫的投诉信，一式三份']],
  [/huer|lookout|crow|whale/i, '瞭望员', ['一支修好的望远镜', '一壶热可可', '一副新双筒望远镜']],
  [/customs/i, '海关官员', ['一本账簿，很沉', '一罐密封的茶叶', '上一艘船落下的东西清单']],
  [/tea/i, '茶馆老板', ['一磅烟熏正山小种', '三打纸垫', '薰衣草司康的配方']],
  [/shot/i, '铅弹匠', ['一袋铅（小心点）', '新钳子', '枪匠的订单']],
  [/dyer|drying/i, '染匠', ['一小袋菘蓝', '包好的茜草根', '新调的玫瑰粉样布']],
  [/dove|cote|pippin/i, '养鸽人', ['一袋谷种', '一枚信鸽脚环', '一封被鸽子送到半路的信']],
  [/library|scholar/i, '图书管理员', ['一本逾期的地图册', '一本水手歌集', '一瓶铁胆墨水']],
  [/lamp|light|lantern|beacon/i, '守灯人', ['一罐灯油', '一盒备用灯罩', '一支新灯筒玻璃']],
  [/keep|hostel|inn/i, '旅店老板', ['一轮蓝纹奶酪', '客房的干净床单', '一个酒桶龙头']],
  [/cistern|pump/i, '管水人', ['一个新的水泵垫圈', '一桶润滑脂', '一罐泉水，送去化验']],
  [/notary/i, '公证人', ['一份待见证的契约', '红色火漆', '一支上好的钢笔尖']],
  [/pilot/i, '引航员', ['一件油布雨衣', '修正过的姐妹礁海图', '一罐船用饼干']],
  [/signal/i, '信号员', ['一套新百叶板', '更新过的密码本', '一罐炭黑油漆']],
  [/weather/i, '观天人', ['一只气压计，非常易碎', '一卷新记录纸', '一根风向标用的羽毛']],
  [/oast/i, '啤酒花农', ['啤酒花麻袋', '烘房用的新温度计', '酿酒师的来信']],
  [/mill/i, '磨坊主', ['一块风帆补丁', '一袋种子玉米', '一罐好蜂蜜']],
  [/candle|shrine/i, '守烛人', ['一捆牛脂蜡烛', '一朵压花', '某人留下的一张小纸条']],
  [/heron|stilt/i, '观鹭人', ['一本速写本', '一支防水铅笔', '一袋鳗鱼饵']],
];
const ANY = ['一个生日蛋糕（端平了）', '一包大陆寄来的信', '一罐李子果酱', '一条粉色针织围巾',
  '一双新靴子', '窗台花箱的种子', '一只拆散的风筝', '一个八音盒', '一团特别好的绳子', '一束香豌豆花'];
const NOTE = ['对方正守在窗边等', '本该昨天就到的', '标签上写了三遍“易碎”',
  '隐隐有股肉桂味', '转弯时会哗啦响', '寄件人在上面画了一把小扫帚', '轻得出奇',
  '绳子打的是同心结', '用红笔标着“加急”', '有人写了“不许偷看”'];
const THANKS = ['“准时送到——你真是太棒了。”', '“哇！你一路飞到这儿来的？”', '“太好了。回去路上小心海鸥。”',
  '“我都不指望了。谢谢你，骑手。”', '“带块饼干路上吃吧。”', '“今天的风把你送得真快。”',
  '“替我谢谢公会。”', '“头发里又全是花瓣了——值了。”', '“愿你的扫帚一路顺风。”', '“正是我需要的。”'];
const SLOW = ['“啊。好吧——迟到总比不到好。”', '“绕了风景路线，是吧？”', '“没关系，水壶还热着呢。”'];

function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const pick = (list, n) => list[n % list.length];

/** Who lives at a pad: { name, trade, wants }. */
export function resident(pad) {
  const key = `${pad.id}|${pad.name}`, h = hash(key);
  const hay = `${pad.name} ${pad.spot || ''} ${pad.building || ''}`;
  const t = TRADE.find(([re]) => re.test(hay));
  return {
    name: `${pick(FIRST, h)}·${pick(LAST, h >>> 8)}`,
    trade: t ? t[1] : '住户',
    wants: t ? t[2] : ANY,
  };
}

/** A fresh parcel for a pad. `n` is the parcel's number (so the same pad gets different things). */
export function parcel(pad, n) {
  const r = resident(pad), h = hash(`${pad.id}#${n}`);
  const item = (h & 3) === 0 ? pick(ANY, h >>> 3) : pick(r.wants, h >>> 3);
  return { to: r.name, trade: r.trade, item, note: pick(NOTE, h >>> 11), thanks: pick(THANKS, h >>> 17), slow: pick(SLOW, h >>> 21) };
}
