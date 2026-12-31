// 사전의 첫 발음과 우연히 같더라도 뜻과 견줘 봐야 하는 말. (영어·독일어 등은 사전에 발음이 둘 이상이면 자동으로 걸립니다)
export const MUST_REVIEW = {
  ja: new Set('辛い 空く 十分 市場 人気 今日 明日 昨日 一日 大人気 最中 上手 下手 生物 見物 寒気 色紙 工夫 仮名 目下 足跡 方 行う 開く 怒る 止める 汚れ 柔らかい 額 角 頭 間 表 背 縁 臭い 末 主 床 側 他 外 何 私 家 梅雨 風車 大家 変化 利益 分別 気質 心中 施行 礼拝 競売 固執 重複 世論 故郷 一目 二人 一人 札 金 銀杏 紅葉 黄金 上る 登る 抱く 描く 入る 出す 通る 弾く 注ぐ 触る 避ける 潜る 被る 強いる 映える'.split(' ')),
  zh: new Set('倒 教 长 行 重 得 地 还 了 着 只 数 发 种 背 空 干 中 好 为 少 当 量 应 调 假 处 藏 转 缝 圈 卷 挑 弹 乐 觉 看 相 分 兴 降 血 薄 露 朝 盛 舍 率 散 担 冲 钉 切 传 铺 曲 吐 恶 宿 差 扎 折 系 钻 便 扇 划 参 单 称 喝 哄 模 没 更'.split(' ')),
};

// 철자는 같은데 뜻(품사)에 따라 소리가 갈리는 영어 단어. 폰은 글자만 보고 읽으므로 발음 기호가 맞아도 소리가 틀릴 수 있습니다.
// approved.tsv의 "확인한 내용"에 '소리:'로 폰이 어떻게 읽는지(또는 app.js SAY_AS로 바꿔 읽게 했는지) 적어야 통과합니다.
export const SOUND_REVIEW = {
  en: new Set('resume record excuse tear wind close lead minute live bow row sow wound bass dove desert contract project produce refuse subject permit perfect estimate graduate delegate house use abuse polish read associate export import increase decrease insult progress recall suspect torment transfer coordinate present object content conduct separate advocate moderate deliberate elaborate intimate alternate duplicate attribute contest convict digest entrance extract incense protest rebel reject transport compound compress invalid'.split(' ')),
};
