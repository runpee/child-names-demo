/**
 * 主题数据 - 预设场景及词汇
 * 根据 prompt.md 模板，每个主题包含：
 * - 核心角色与设施 (core): 3-5个
 * - 常见物品/工具 (items): 5-8个
 * - 环境与装饰 (env): 3-5个
 */
const THEMES = {
  "超市": {
    icon: "🛒",
    defaultTitle: "走进超市",
    words: {
      core: [
        "shōu yín yuán 收银员",
        "huò jià 货架",
        "gòu wù chē 购物车",
        "shōu yín tái 收银台",
        "dōng xi jià 东西架"
      ],
      items: [
        "píng guǒ 苹果",
        "niú nǎi 牛奶",
        "miàn bāo 面包",
        "jú zi 橘子",
        "bái cài 白菜",
        "róu 类",
        "jī dàn 鸡蛋",
        "shuǐ 果"
      ],
      env: [
        "chū kǒu 出口",
        "rù kǒu 入口",
        "dēng 灯",
        "qiáng 墙",
        "biāo jià 标价"
      ]
    }
  },
  "医院": {
    icon: "🏥",
    defaultTitle: "快乐医院",
    words: {
      core: [
        "yī shēng 医生",
        "hù shi 护士",
        "bìng chuáng 病床",
        "tīng zhěn 听诊",
        "jià zhù 药架"
      ],
      items: [
        "tǐ wēn jì 体温计",
        "bēng dài 绷带",
        "yào 药",
        "kǒu zhào 口罩",
        "shuǐ 杯",
        "zhěn duàn 诊断",
        "dǎ zhēn 注射器",
        "yào shuǐ 药水"
      ],
      env: [
        "mén 门",
        "chuāng 窗",
        "hóng shí zì 红十字",
        "dēng 灯",
        "yī yuàn 医院"
      ]
    }
  },
  "公园": {
    icon: "🌳",
    defaultTitle: "欢乐公园",
    words: {
      core: [
        "lù huā 绿草",
        "huā yuán 花坛",
        "cháng yǐ 长椅",
        "pēn quán 喷泉",
        "tú 步道"
      ],
      items: [
        "qiān qiú 千球",
        "huá tī 滑梯",
        "yáo mǎ 摇马",
        "shā kēng 沙坑",
        "dēng 笼",
        "pá pá 爬架",
        "zì xíng chē 自行车",
        "fēng zheng 风筝"
      ],
      env: [
        "shù 树",
        "huā 花",
        "hú 湖",
        "qiáo 桥",
        "lù 路灯"
      ]
    }
  },
  "学校": {
    icon: "🏫",
    defaultTitle: "我的学校",
    words: {
      core: [
        "lǎo shī 老师",
        "tóng xué 同学",
        "hēi bǎn 黑板",
        "zhuō zi 桌子",
        "yǐ zi 椅子"
      ],
      items: [
        "shū běn 书本",
        "qiān bǐ 铅笔",
        "xiàng pí 橡皮",
        "chǐ zi 尺子",
        "wén jì 文件",
        "bǐ 笔",
        "shū bāo 书包",
        "kè běn 课本"
      ],
      env: [
        "jiào shì 教室",
        "guó qí 国旗",
        "zhōng 钟",
        "chuāng 窗",
        "mén 门"
      ]
    }
  },
  "餐厅": {
    icon: "🍽️",
    defaultTitle: "美味餐厅",
    words: {
      core: [
        "chú shī 厨师",
        "fú wù yuán 服务员",
        "zhuō zi 桌子",
        "yǐ zi 椅子",
        "cān jī 餐具"
      ],
      items: [
        "fàn 饭",
        "miàn 面",
        "cài 菜",
        "tāng 汤",
        "shuǐ 果",
        "kǎo yā 烤鸭",
        "bāo zi 包子",
        "jiǎo zi 饺子"
      ],
      env: [
        "mén pái 门牌",
        "dēng 灯",
        "zhuāng shì 装饰",
        "huā 花",
        "lǚ 帘"
      ]
    }
  },
  "图书馆": {
    icon: "📚",
    defaultTitle: "知识的海洋",
    words: {
      core: [
        "guǎn lǐ yuán 管理员",
        "shū jià 书架",
        "zhuō zi 桌子",
        "dēng 灯",
        "làn 阅"
      ],
      items: [
        "tú shū 图书",
        "gù 事",
        "zá 志",
        "dì tú 地图",
        "zì diǎn 字典",
        "bǐ jì 笔记",
        "fàng dà jìng 放大镜",
        "shū qiān 书签"
      ],
      env: [
        "mén 门",
        "chuāng 窗",
        "qiáng 墙",
        "dì tǎn 地毯",
        "zhí 物"
      ]
    }
  },
  "农场": {
    icon: "🚜",
    defaultTitle: "趣味农场",
    words: {
      core: [
        "nóng mín 农民",
        "tuō lā jī 拖拉机",
        "gēng 耕",
        "dào 道",
        "dà lù 大棚"
      ],
      items: [
        "mài 麦子",
        "dào 稻子",
        "yù mǐ 玉米",
        "luó bo 萝卜",
        "tǔ dòu 土豆",
        "huā shēng 花生",
        "niú 牛",
        "yáng 羊"
      ],
      env: [
        "tián 地",
        "shān 山",
        "hé 河",
        "shù 树",
        "wū 屋"
      ]
    }
  },
  "海滩": {
    icon: "🏖️",
    defaultTitle: "快乐海滩",
    words: {
      core: [
        "shā tān 沙滩",
        "hǎi 海",
        "chōng làng 冲浪板",
        "tài yáng 伞",
        "tǎn 子"
      ],
      items: [
        "shā 桶",
        "luqáng 铲子",
        "bèi ke 贝壳",
        "hǎi 星",
        "yǔ 衣",
        "tài yáng 镜",
        "shuǐ qiāng 水枪",
        "fú 圈"
      ],
      env: [
        "yáng 阳",
        "yún 云",
        "shā 沙",
        "jiǎo 礁",
        "chuán 船"
      ]
    }
  }
};

/**
 * 获取所有主题列表
 */
function getAllThemes() {
  return Object.entries(THEMES).map(([name, data]) => ({
    name,
    icon: data.icon,
    defaultTitle: data.defaultTitle
  }));
}

/**
 * 获取主题词汇
 */
function getThemeWords(themeName) {
  return THEMES[themeName] || null;
}
