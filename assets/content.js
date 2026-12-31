/* =========================================================
   机车服文化志 · 站点配置与全部内容数据
   编辑本文件即可更新品牌、款式、历史与文化文章
   ========================================================= */

const SITE = {
  name: "APEX ARCHIVE",
  cnName: "机车服文化志",
  kicker: "MOTORSPORT & RACEWEAR CULTURE",
  heroTitle: "为速度缝制的衣服",
  heroDesc: "从曼岛 TT 的皮夹克、F1 座舱里的 Nomex 防火服，到雪道上继承赛车服剪裁的连体雪服——这是一份关于防护、技术与反叛精神的装备档案。",
  owner: "机车服文化志",
  role: "独立装备文化档案 · 速度美学研究",
  about: [
    "「机车服文化志」是一份聚焦赛车服、摩托车骑行服与竞速滑雪服的独立档案。我们关心的不只是衣服好不好看，而是它为什么长成这样：每一次面料革新、每一条安全法规、每一块赞助商贴片背后，都是速度与生存之间的博弈。",
    "这里收录三条互相纠缠的谱系：F1 方程式赛车服、摩托车机车服，以及把 F1 赛车服设计语言带进雪场的竞速滑雪服；也记录 phenix、GW SPORT（GOLDWIN MOTORCYCLE）、Yamaha、Honda、ellesse、FILA、ASICS，以及 Alpinestars、DAINESE、Schott NYC、BOGNER 等十一家核心厂牌，加上 Sparco、RS-TAICHI、Lewis Leathers、Colmar、Perfect Moment、PUMA 等延伸谱系，如何用各自的技术与审美塑造了「速度穿着」的百年视觉史。",
    "本站为纯静态文化资料站，内容基于公开品牌史料与赛事规则整理，供装备爱好者阅读与考据。"
  ],
  links: [
    { label: "GitHub 档案库", href: "https://github.com/kongyao1985/kongyao1985.github.io" },
    { label: "FIA 官方规则", href: "https://www.fia.com/" },
    { label: "MotoGP 官网", href: "https://www.motogp.com/" }
  ]
};

/* ===== 三大装备谱系 ===== */
const CATEGORIES = [
  {
    id: "f1",
    code: "01",
    en: "FORMULA 1 RACE SUIT",
    title: "F1 方程式赛车服",
    subtitle: "一座移动的安全舱，也是一张移动的名片",
    image: "assets/img/f1-race-suit.jpg",
    tags: ["Nomex 防火", "FIA 8856-2018", "车队涂装"],
    summary: "开放式座舱、300 km/h、50℃ 座舱温度——F1 赛车服的第一使命是在火灾中替车手多争取十几秒。正是在这条生死线之上，发展出了高度工程化又极具观赏性的连体美学。",
    specs: [
      { k: "防火标准", v: "FIA 8856-2018（2020 起强制）" },
      { k: "耐燃要求", v: "700℃ 火焰下至少 12 秒；传热测试 1000℃ 燃烧器" },
      { k: "核心材料", v: "杜邦 Nomex 芳纶，3–4 层复合结构" },
      { k: "整套重量", v: "约 750 g（早期约 1.5–2 kg）" },
      { k: "配套装备", v: "防火内衣、头巾、手套、赛车鞋、袜子同受认证" }
    ],
    sections: [
      {
        h: "从棉布到 Nomex：被火灾改写的规则",
        p: "1950 年代，F1 车手穿短袖休闲衫甚至运动夹克参赛；1975 年国际汽联才首次要求赛车服具备防火功能。1976 年纽博格林，尼基·劳达在撞击后陷入火海、全身大面积烧伤，直接推动了防火材料的军备竞赛。1979 年，劳达穿上五层 Nomex 防火服重返赛场，芳纶纤维从此成为赛车服的代名词。2020 年巴林站，罗曼·格罗斯让在近 20 秒的火球中逃生，正是这套体系与 Halo 共同创造的奇迹。"
      },
      {
        h: "一件赛服如何被「工程化」",
        p: "现代 F1 赛车服是 3D 扫描与人体工学裁片的产物：外层 Nomex 阻燃织物，内层耐磨间位芳纶，中间夹抗静电层；缝线、拉链、弹性面板乃至赞助商热转印都必须通过同等阻燃测试。肩部缝有救援提带，便于事故中拖出车手；肘部与腋下采用更薄、更透气的分区面料，帮助车手在两小时比赛中排出数公斤汗水；通讯线、饮水吸管与通风口都被整合进领口与胸前。"
      },
      {
        h: "涂装即身份：赛车服的视觉语法",
        p: "高对比斜切色块、车队主色、沿躯干排布的赞助商条阵、肩袖的制造商徽标——F1 赛车服把「功能分区」变成了「视觉分区」。PUMA 与法拉利、Alpinestars 与迈凯伦、Sparco 与迈凯伦 Superleggera 的合作，让这套视觉语言从围场蔓延到街头，也直接被滑雪服与潮流品牌借用。"
      }
    ],
    highlights: [
      "1976 劳达纽博格林事故 → 1979 五层 Nomex 赛服",
      "1994 后 FIA 持续收紧防火与缝线标准",
      "2020 FIA 8856-2018 强制，内衣与头巾首次纳入认证",
      "涂装从「车队识别」演变为跨运动的视觉符号"
    ]
  },
  {
    id: "moto",
    code: "02",
    en: "MOTORCYCLE LEATHER RACING SUIT",
    title: "摩托车机车服",
    subtitle: "用皮革、护具与气囊包裹的摔车哲学",
    image: "assets/img/moto-leather-suit.jpg",
    tags: ["连体皮衣", "Café Racer", "气囊护具"],
    summary: "与 F1 的防火逻辑不同，摩托车手面对的是直接摔向沥青的冲击与高速摩擦。于是，耐磨皮革、关节滑块、驼峰整流与电子气囊，构成了一部关于「如何摔得更安全」的进化史。",
    specs: [
      { k: "起源", v: "1907 年曼岛 TT：皮夹克、皮靴、护目镜" },
      { k: "连体皮衣", v: "1950 年杰夫·杜克（Geoff Duke）首次在曼岛 TT 使用" },
      { k: "皮革", v: "全粒面袋鼠皮 / 牛皮，兼顾轻量与抗撕裂" },
      { k: "空气动力", v: "1980–90 年代加入背部驼峰，减少头盔后湍流" },
      { k: "气囊", v: "1995 D-air 雏形 / 2007 赛场实战 / 2009 Tech-Air 登陆 MotoGP；2018 FIM 强制" }
    ],
    sections: [
      {
        h: "皮衣、咖啡馆与反叛",
        p: "20 世纪初，骑手把军用和工装皮衣穿上路，只因皮革耐磨、挡风。1950 年代伦敦 Ace Café 的年轻人把 Norton、Triumph、BSA 改成低把手、单座、长油箱的 Café Racer，在点唱机一首歌的时间内往返飙车；短款斜拉链皮衣、牛仔裤与皮靴就此成为反叛青年的制服。1953 年马龙·白兰度在《飞车党》中穿上 Schott Perfecto 618，让机车皮衣彻底走出赛道，进入流行文化。"
      },
      {
        h: "从分体到连体：竞技防护的成型",
        p: "1950 年，杰夫·杜克在曼岛 TT 首次使用连体皮衣，避免分体装备在摔车时移位、卷入车体。此后，肩、肘、膝加入吸能护具与可更换滑块，双针与三针锁缝取代普通缝线，皮革从厚牛皮进化到更轻更韧的袋鼠皮。1980 年代末至 1990 年代，背部「驼峰」成为公路赛标配：它把头盔后的气流过渡得更平顺，减轻颈部负荷并带来更高极速。"
      },
      {
        h: "气囊时代：80 毫秒内的保护",
        p: "电子式气囊的构想可追溯到 1995 年 Lino Dainese 在餐巾纸上画下的草图：2000 年 D-air® 原型在慕尼黑 Intermot 公开，2007 年瓦伦西亚大奖赛 D-air® racing 首次在摔车中自动触发，2011 年面向公众发售；Alpinestars 的 Tech-Air® 则在 2009 年登陆 MotoGP。传感器以加速度计与陀螺仪监测姿态，在碰撞或飞出瞬间数十毫秒内充气，覆盖锁骨、肩部、背部与胸部。2018 年起 FIM 要求 MotoGP 赛车服必须配备气囊。意大利的 Alpinestars、Dainese 与日本的 RS-TAICHI、KOMINE、GW SPORT 共同构成当代机车服版图。"
      }
    ],
    highlights: [
      "Schott Perfecto 618 / Lewis Leathers Lightning：街头与文化符号",
      "1950 Geoff Duke 连体皮衣 → 1990s 驼峰与膝部滑块",
      "2018 FIM 强制 MotoGP 皮衣配备气囊",
      "赛道科技向城市骑行装备持续下放"
    ]
  },
  {
    id: "ski",
    code: "03",
    en: "F1-INSPIRED SKI RACING SUIT",
    title: "F1 赛车服设计的滑雪服",
    subtitle: "当围场的剪裁与配色，被搬到雪山之上",
    image: "assets/img/f1-inspired-ski.jpg",
    tags: ["连体竞速雪服", "大色块拼接", "赞助贴片"],
    summary: "滑雪服与赛车服几乎是同源的：都要贴身、减阻、耐磨、便于快速穿脱，也都要在高速中一眼被认出。1980 年代，F1 赛车服式的连体剪裁、荧光色块与贴片美学，与滑雪服的尼龙科技彻底合流。",
    specs: [
      { k: "关键剪裁", v: "连体 / 高腰背带裤 + 贴身竞速版型" },
      { k: "视觉语言", v: "高饱和大色块、斜切撞色、胸前矩形贴片" },
      { k: "功能渊源", v: "1955 phenix 尼龙雪服、1979 Gore-Tex、1980s 荧光面料" },
      { k: "代表系列", v: "phenix FORMULA、ellesse 80s 雪服、Bogner Formula W" },
      { k: "当代延续", v: "Perfect Moment × BWT Alpine F1 胶囊滑雪系列（2025）" }
    ],
    sections: [
      {
        h: "两条曲线，同一套语法",
        p: "高山滑雪速降与方程式赛车都追求「贴身、低阻、高识别度」。1948 年 Maria Bogner 推出踩脚弹力楔形滑雪裤，「Bogners」一词甚至被收入美国词典、成为滑雪裤的代名词；1952 年 Colmar 为 Zeno Colò 缝制紧身赛服助其夺得奥斯陆冬奥速降金牌。这与赛车手需要连体服减少摩擦与卷入风险的逻辑如出一辙。1970 年代成套与连体滑雪服普及，1980 年代则迎来荧光色、色块拼接与胸前 sponsor 式矩形贴片的黄金期。"
      },
      {
        h: "phenix FORMULA：把「竞速」写进名字",
        p: "日本滑雪品牌 phenix 的高性能线直接命名为 FORMULA，强调「有尊严的滑行」与身体线条、活动度的统一。作为 FIS 官方供应商与挪威高山滑雪队长达二十余年的装备伙伴，phenix 把赛场版型、多层分区面料与大胆配色一起带进大众雪场；1980 年代挪威队与美国队的 phenix 赛服，如今仍是复古雪服收藏市场的标杆。"
      },
      {
        h: "从 ellesse 到 F1 联名：运动时尚的双向奔赴",
        p: "意大利 ellesse 在 1970 年代凭 Jet Ski Pants 与外露 logo 改写滑雪服审美，把雪道造型带进米兰、巴黎街头；Bogner 1971 年的 Formula W 彩色 W 条纹与 1975 年首创的连体滑雪服，则早一步把「整体外观」和竞速色块带入雪场。进入 2020 年代，Perfect Moment 与 BWT Alpine F1 车队于 2025 年推出 20 件单品的胶囊滑雪系列，以赛车色彩与空气动力学工程元素复刻 F1 赛服轮廓，并配备 RECCO® 雪崩救援技术——这条跨越半个世纪的设计血脉至今仍在生长。"
      }
    ],
    highlights: [
      "1948 Maria Bogner 弹力滑雪裤 / 1952 Colmar Colò 紧身赛服",
      "1970s–80s 连体雪服与荧光大色块成为时代符号",
      "phenix FORMULA 与 ellesse 定义「竞速雪服」美学",
      "2020s F1 车队 × 滑雪品牌联名让跨界成为常态"
    ]
  }
];

/* ===== 品牌谱系划分（滑雪服 / 机车服 / F1 赛车服） ===== */
const BRAND_LINES = [
  { id: "ski", title: "滑雪服厂家", en: "SKIWEAR & ALPINE RACEWEAR",
    desc: "从尼龙与弹力滑雪裤，到 FORMULA 竞速线、连体雪服与 F1 车队联名雪服，把围场剪裁带上雪道。" },
  { id: "moto", title: "机车服厂家", en: "MOTORCYCLE RACEWEAR & LEATHER",
    desc: "连体皮衣、Café Racer 夹克、日系纺织机能与电子气囊，围绕「如何摔得更安全」演化百年。" },
  { id: "f1", title: "F1 赛车服厂家", en: "FORMULA 1 NOMEX RACE SUITS",
    desc: "以 FIA 8856-2018 防火标准为核心，为开放式座舱打造 Nomex 连体赛服与车队涂装。" }
];

/* ===== 品牌档案 ===== */
const BRANDS = [
  {
    id: "phenix",
    name: "phenix",
    cn: "菲尼克斯",
    country: "日本",
    founded: "1952",
    field: "专业滑雪服 / 竞速雪服",
    lines: ["ski"],
    mark: "PH",
    icon: "assets/img/brands/phenix-90s.webp",
    iconTitle: "90s PHENIX LINE300 Jean Alesi 赛车色滑雪服",
    color: "#e05a2b",
    tagline: "不死鸟的尼龙革命，日本雪服的技术标杆",
    summary: "1952 年诞生于日本，1955 年率先把尼龙引入滑雪服，七十余年来从奥运雪道到都市机能，始终以「舒适带来自信，自信释放表现」为信条。",
    story: [
      "1952 年，田岛一男创立株式会社凤商会（Ohtori），1967 年以传说中的不死鸟更名为 Phenix，并从批发商转型为制造商。1955 年，品牌用当时最前沿的尼龙面料做出第一件真正意义上的现代滑雪服，奠定了功能主义基因。",
      "1978 年，phenix 为喜马拉雅 Dhaulagiri（8167 米）远征队开发出能抵御极端高海拔的羽绒装备；1979 年率先在滑雪服中使用 Gore-Tex；1992 年成为国际雪联 FIS 官方供应商，1993 年起长期赞助挪威高山滑雪队，并陪伴日本国家队征战冬奥。",
      "2008 年中国动向集团收购 phenix 全球业务后，品牌进一步拓展欧洲与中国市场，形成专业滑雪 SKI、都市机能 ALK、全球精选 GOLD 与 +phenix 等多条产品线。其高性能线 FORMULA 以「竞速姿态与优美线条」为核心，是观察「F1 赛车服美学如何进入雪道」的最佳样本。"
    ],
    milestones: [
      { y: "1952", t: "田岛一男创立凤商会，phenix 起点" },
      { y: "1955", t: "率先将尼龙用于滑雪服" },
      { y: "1967", t: "更名 Phenix，与德国 Bogner 技术合作" },
      { y: "1978", t: "Dhaulagiri 8167m 高海拔羽绒装备" },
      { y: "1979", t: "滑雪服率先采用 Gore-Tex" },
      { y: "1992", t: "成为 FIS 国际雪联官方供应商" },
      { y: "1993", t: "开始长期赞助挪威高山滑雪队" },
      { y: "2024", t: "成为瑞典高山滑雪队官方服装伙伴" }
    ],
    signature: ["FORMULA 竞速雪服线", "1955 首件尼龙滑雪服", "Dhaulagiri 高海拔羽绒", "ALK 都市机能支线"],
    "website": "https://phenix.jp/",
    "websiteLabel": "phenix 日本官网",
    "officialSource": "https://phenix.jp/brand/phenix/",
    "officialNote": "官网将 phenix 定义为 1952 年诞生于日本的纯粹日本滑雪品牌：1955 年率先把当时最新的尼龙引入滑雪服，并以「素材（Material）、科技（Technology）、设计性（Design）」三要素的高次元融合，以及日本缝制工艺、持续的功能开发与严苛的产品实验，支撑「追求并传递雪上活动的乐趣（Pursuing and Delivering the PLEASURE OF SNOW ACTIVITIES）」这一 70 年不变的品牌目标。官网把 FORMULA 定位为「定义优美滑行、实现堂皇 riding、最大化视觉表现与机动力」的高性能雪服线，并另列 ALPINE DIVERSITY、GRACE、GELENDE 三条支线；官方英文 HISTORY 还记有 1954 年采用东丽尼龙、1971 年推出 W-Andock 滑雪裤、1977 年成为日本滑雪联盟官方供应商、2006 年发布「The Phenix Statement」。",
    "officialLinks": [
      {
        "label": "品牌页（日文）",
        "url": "https://phenix.jp/brand/phenix/"
      },
      {
        "label": "官方历史年表（英文）",
        "url": "https://phenixski.com/pages/history"
      }
    ]
  },
  {
    id: "gw-sport",
    name: "GW SPORT",
    cn: "GOLDWIN MOTORCYCLE（常写作 WG SPORT）",
    country: "日本",
    founded: "1983",
    field: "摩托车骑行服 / 越野与街道机能",
    lines: ["moto"],
    mark: "GW",
    icon: "assets/img/brands/gw-sport-90s.webp",
    iconTitle: "90s Goldwin 橙蓝拼色尼龙机能夹克",
    color: "#d33f3a",
    tagline: "Goldwin 的骑行血脉，把滑雪机能带进机车服",
    summary: "日本运动巨头 Goldwin 于 1983 年以越野为核心创立的摩托车装备线，主打 Euro、HEAVYDUTY 等系列，以防水透湿、通风与 C.A.S.E. 理念著称。",
    story: [
      "母品牌 Goldwin 前身是 1950 年代初富山县小矢部的津泽针织，1963 年正式以「Goldwin（金牌+胜利）」命名；1964 年东京奥运会，16 位日本金牌得主中有 12 位穿着 Goldwin 运动服。1978 年成为 The North Face 日本代理，滑雪与户外技术积累深厚。",
      "1983 年，Goldwin 以越野摩托为核心推出 GW SPORT，正式进入骑行装备领域，覆盖骑行夹克、裤装、手套与雨具。与纯皮革赛道服不同，GW SPORT 更强调纺织机能：防水透湿薄膜、立体剪裁、通风结构与可拆卸护具，并以 C.A.S.E.（Comfort 舒适、Activity 运动性、Safety 安全、Ease of use 易用）作为设计框架。",
      "2020 年，Goldwin 推出以摩托文化为灵感的都市系列 gwmaverick；2023 年秋冬起，GW SPORT 整合进母品牌，以 GOLDWIN MOTORCYCLE 之名继续运营。它在日本复古机车与城市骑行圈留下的红标尼龙夹克，至今是二手市场的热门藏品。"
    ],
    milestones: [
      { y: "1950s", t: "前身津泽针织创立，后启用 Goldwin 品牌" },
      { y: "1963", t: "正式更名 GOLDWIN" },
      { y: "1983", t: "以越野为核心创立 GW SPORT" },
      { y: "1990s", t: "Euro / HEAVYDUTY 等系列成型" },
      { y: "2020", t: "推出都市摩托灵感线 gwmaverick" },
      { y: "2023", t: "整合为 GOLDWIN MOTORCYCLE" }
    ],
    signature: ["GW-SPORT 红色尼龙骑行夹克", "Euro 系列", "HEAVYDUTY 系列", "C.A.S.E. 设计理念"],
    "website": "https://www.goldwin.co.jp/",
    "websiteLabel": "Goldwin 官网（母品牌）",
    "officialSource": "https://about.goldwin.co.jp/eng/about/company",
    "officialNote": "官网企业信息显示 Goldwin Inc. 正式设立于 1951 年 12 月 22 日，登记地址在日本富山县小矢部市，东京总部位于南青山；集团把滑雪、户外与摩托车装备统一整合运营。GW SPORT 自 1983 年以越野摩托为核心创立，2023 秋冬起并入母品牌以 GOLDWIN MOTORCYCLE 之名继续运营，官网不再单列 GW SPORT 独立站，骑行装备归入 Goldwin 官网的 Motorcycle 分类。",
    "officialLinks": [
      {
        "label": "Goldwin 企业信息（英文）",
        "url": "https://about.goldwin.co.jp/eng/about/company"
      },
      {
        "label": "Goldwin Global",
        "url": "https://eu.goldwin.global/"
      }
    ]
  },
  {
    id: "yamaha",
    name: "YAMAHA",
    cn: "雅马哈",
    country: "日本",
    founded: "1955",
    field: "赛车工厂 / 车队装备与涂装文化",
    lines: ["moto"],
    mark: "YA",
    icon: "assets/img/brands/yamaha-90s.webp",
    iconTitle: "90s Wayne Rainey 的 Marlboro Yamaha 连体皮衣",
    color: "#2b5fa8",
    tagline: "音叉与速度方块：把涂装变成机车服的通用语",
    summary: "从 1958 年 Catalina GP 到 1978 年 Speed Block，再到 1980 年代 Marlboro Yamaha 的红白厂队涂装，雅马哈把工厂赛车的配色写进了骑士文化，也塑造了连体皮衣最经典的两种视觉谱系。",
    story: [
      "雅马哈发动机株式会社成立于 1955 年，1958 年以 YD Racer 参加美国 Catalina GP，以实战打开北美市场；1961 年首次进入世界摩托车锦标赛，此后在 125cc 与 250cc 级别拿下五次车手与制造商冠军。",
      "真正让雅马哈成为视觉符号的，是「方块涂装」的演化：1970 年代初，美国雅马哈（YIC）为在欧美品牌环伺中突出辨识度，给赛车用上黄底黑块、形似链条的 chain block；1978 年，厂队把这一图案与日本传统的白底红线融合，配合 Kenny Roberts 的 YZR500 征战 500cc 赛场，演变成后来家喻户晓的 speed block 速度方块。Roberts 在 1978–1980 年实现 500cc 三连冠，黄黑 Chain Block 与白红 Speed Block 也随之成为雅马哈赛车、皮衣与车队夹克上最醒目的身份标记。",
      "1980 年代，烟草赞助深度参与世界摩托车锦标赛，Yamaha 车队又出现以红白为主、搭配 Marlboro 视觉识别的厂队涂装。Eddie Lawson 在 1984、1986、1988 年驾驶 Yamaha 赛车夺得 500cc 世界冠军；Wayne Rainey 则延续了 1990–1992 年的王朝。对应的连体皮衣与队服把主赞助商色块、车队徽标和车手号码组织成严密的胸前阵列，成为今天 Vintage 机车服收藏中最具时代感的一类标本。",
      "2005 年雅马哈 50 周年，YZR-M1 用黄黑与白红两套纪念速度方块涂装致敬历史。车手皮衣、车队夹克与粉丝装备随之沿用同一套色块逻辑——这是「赛车涂装怎样变成机车服设计语言」最清晰的案例之一。"
    ],
    milestones: [
      { y: "1955", t: "雅马哈发动机成立" },
      { y: "1958", t: "首次参加 Catalina GP" },
      { y: "1961", t: "首登世界 GP（RD48 / RA41）" },
      { y: "1973", t: "重返 GP，征战 500cc" },
      { y: "1978", t: "Kenny Roberts 与 chain block → speed block 定型" },
      { y: "1978–80", t: "Kenny Roberts 实现 500cc 三连冠" },
      { y: "1983", t: "YZR500 采用 Deltabox 车架，开启新一代厂队赛车" },
      { y: "1984 / 1986 / 1988", t: "Eddie Lawson 三夺 500cc 世界冠军" },
      { y: "1990–92", t: "Wayne Rainey 实现 500cc 三连冠" },
      { y: "2005", t: "50 周年纪念速度方块涂装" }
    ],
    signature: ["Speed Block 速度方块", "Chain Block 黄黑涂装", "Marlboro Yamaha 红白厂队服", "YZR500 / YZR-M1", "Kenny Roberts 与 Eddie Lawson 时代皮衣"],
    "website": "https://global.yamaha-motor.com/",
    "websiteLabel": "Yamaha Motor 全球官网",
    "officialSource": "https://global.yamaha-motor.com/about/philosophy/",
    "officialNote": "官网企业理念为「Kando Creating Company —— 以超越期待的产品与服务创造感动（Creating kando with products and services that exceed your expectations）」，行动纲领包括「Acting with Speed（迅速行动）」「Spirit of Challenge（挑战精神）」「Persistence（坚持到底）」，品牌口号为「Revs your Heart」。官网对音叉商标的官方释义是三支音叉象征制造、营销与技术的结合，今天也延伸为「顾客、社会、个人」；这种以机械与感动并重的表述，正是 Speed Block 涂装与厂队皮衣能成为骑士身份符号的企业底色。",
    "officialLinks": [
      {
        "label": "企业理念",
        "url": "https://global.yamaha-motor.com/about/philosophy/"
      },
      {
        "label": "About Us",
        "url": "https://global.yamaha-motor.com/about/"
      }
    ]
  },
  {
    id: "honda",
    name: "HONDA",
    cn: "本田",
    country: "日本",
    founded: "1948",
    field: "F1 与 MotoGP 双线厂队 / 骑行装备",
    lines: ["f1", "moto"],
    mark: "HO",
    icon: "assets/img/brands/honda-90s.webp",
    iconTitle: "90s Mick Doohan 的 Repsol Honda 赛道皮衣",
    color: "#d8272d",
    tagline: "从曼岛 TT 到 F1 领奖台，红白涂装里的两轮与四轮",
    summary: "1959 年首战曼岛 TT，1964 年进入 F1，1965 年即夺 F1 分站冠军；在 MotoGP 积累超过 800 场胜利，是唯一同时深度贯通两轮与四轮顶级赛事的日本厂牌。",
    story: [
      "本田技研工业创立于 1948 年。1959 年，本田以 RC142 首次亮相曼岛 TT，成为日本制造商登上世界 GP 舞台的先声；1964 年进入 F1，仅一年后便由 Richie Ginther 驾驶 RA272 在墨西哥大奖赛拿下厂队首胜。",
      "两轮赛场上，Honda Racing Corporation（HRC）与 Repsol Honda 等厂队积累了逾 800 场 GP 胜利，红白配色、HRC 徽标与车手连体皮衣共同构成几代车迷的视觉记忆。Marc Márquez、Dani Pedrosa 等车手皮衣上的赞助商阵列与队徽排布，也影响了大量民用骑行服与复古夹克的设计。",
      "装备层面，Honda 既与 PHYPS MOTORCYCLE 等品牌推出联名骑行服，也在 2025 年底宣布自 2026 赛季起由 Mizuno 为 HRC 提供 MotoGP、F1 与 IMSA 等赛事队服，显示厂队服装正日益走向统一化、体系化。"
    ],
    milestones: [
      { y: "1948", t: "本田技研工业成立" },
      { y: "1959", t: "RC142 首战曼岛 TT" },
      { y: "1964", t: "正式进入 F1" },
      { y: "1965", t: "RA272 墨西哥站夺得 F1 首胜" },
      { y: "1980s–", t: "MotoGP 厂队与红白赛车服体系成型" },
      { y: "2026", t: "HRC 与 Mizuno 开启队服合作" }
    ],
    signature: ["RA272 墨西哥站涂装", "Repsol Honda 连体皮衣", "HRC 红白厂队视觉", "Honda × PHYPS 联名骑行服"],
    "website": "https://global.honda/",
    "websiteLabel": "Honda 全球官网",
    "officialSource": "https://global.honda/en/motorsports/",
    "officialNote": "官网 Motorsports 页强调「Honda 始终挑战看似不可能的目标，把赛车运动当作培养人才与锤炼技术的训练场，亲手在最前线磨炼技术」，并回溯 1954 年发表「参加曼岛 TT 宣言」这一源头；F1 官方档案完整记录自 1964 年首秀以来的赛车、引擎、车手与车队历史。企业口号「The Power of Dreams」与「Honda Sports Challenge」则把挑战精神从赛道延伸到整体品牌表达。",
    "officialLinks": [
      {
        "label": "Motorsports",
        "url": "https://global.honda/en/motorsports/"
      },
      {
        "label": "Corporate Profile",
        "url": "https://global.honda/en/about/profile.html"
      }
    ]
  },
  {
    id: "ellesse",
    name: "ellesse",
    cn: "艾力士",
    country: "意大利",
    founded: "1959",
    field: "滑雪服 / 运动时尚先驱",
    lines: ["ski"],
    mark: "EL",
    icon: "assets/img/brands/ellesse-90s.webp",
    iconTitle: "90s ellesse 彩色拼接连帽滑雪夹克",
    color: "#b83280",
    tagline: "把商标穿在衣服外面的人，雪场时尚的起点",
    summary: "Leonardo Servadio 以姓名首字母 L·S 创立的意大利品牌，从佩鲁贾的裁缝铺走向世界赛场：凭 Jet Ski Pants、外露 logo 与 1974 年绗缝雪服改写滑雪服，也靠意大利「蓝色雪崩」与十国国家队赞助，成为 1970–80 年代可见度最高的滑雪品牌之一。",
    story: [
      "1959 年，出身裁缝家庭的 Leonardo Servadio 因为找不到合意的滑雪服而自己动手，创立 ellesse；1967 年公司迁至佩鲁贾并设厂。品牌名取自 Leonardo Servadio 的缩写 L+S 的读音。1970 年代，灵感来自伦敦所见宽腿长裤的 Jet Ski Pants，经加厚膝盖、加固缝线与防雪处理后，兼具喇叭版型与防护功能；品牌更大胆把商标直接作为服装外部装饰，开了运动服外露 logo 的先河。",
      "真正让这家佩鲁贾小厂国际化的，是国家队赞助。公开资料对首次合作有 1969 与 1974 两说：1969/70 赛季，Gustav Thöni 在 Val d'Isère 拿下大回转世界杯首胜并最终赢得该赛季大回转水晶球；1974 年，ellesse 推出绗缝滑雪夹克，Thöni 又在圣莫里茨世锦赛包揽大回转与回转双金。由 Mario Cotelli 执教、Thöni 与 Piero Gros 领衔的意大利男子高山滑雪队，在 1974 年 1 月 7 日贝希特斯加登大回转包揽前五，从此被称为「蓝色雪崩」（Valanga Azzurra）；ellesse 也随这支队伍把意大利竞速雪服带向世界。",
      "1980–1982 年是 ellesse 国家队赞助的巅峰：它同时为西德、意大利、瑞士、荷兰、比利时、卢森堡、挪威、加拿大、苏联与保加利亚共 10 支高山滑雪国家队提供比赛服。曾负责 Pentland 全球品牌业务的 David Pearson 回忆，正是这轮赞助让 ellesse 成为 70–80 年代最成功的滑雪品牌之一。名单中的卢森堡走出了 Marc Girardelli：他在 1988–89 赛季达到巅峰，1989 年夺得世界杯总冠军与世锦赛全能金牌（其世锦赛首金为 1987 年全能）。",
      "1990 年代，ellesse 的国家队合作转向法国与斯洛文尼亚。1998 年长野冬奥会，法国选手 Jean-Luc Crétier 身穿 ellesse 夺得男子滑降金牌，为这段赞助史留下最醒目的奥运记忆。品牌并未就此停下：1974 年绗缝夹克、1975 年网球线与半网球标志、1980 年签约 Chris Evert 与 Guillermo Vilas、1983 年签约 15 岁的 Boris Becker，以及 1990 年代进入米兰设计博物馆展出的 Magic Air 恒温雪服，共同构成它把专业装备变成时尚符号的能力。",
      "ellesse 也短暂进入 F1 赞助版图：品牌通史记载其与 Alain Prost、蒙特卡洛大奖赛及 1982 年意大利足球队场外服装的合作。需要明确的是，ellesse 并非 F1 防火赛车服制造商；它与赛车服文化的连接，在于把国家队、车手与赞助商组织成远距离可读的色块、徽标与贴片阵列——这套赛场视觉语法，与同期 F1 赛服形成了跨项目的呼应。"
    ],
    milestones: [
      { y: "1959", t: "Leonardo Servadio 在意大利创立 ellesse" },
      { y: "1967", t: "迁至佩鲁贾并设厂" },
      { y: "1969/70", t: "首次赞助意大利国家队（一说 1974）；Gustav Thöni 获大回转世界杯" },
      { y: "1974", t: "绗缝滑雪夹克问世；Thöni 世锦赛大回转、回转双金；「蓝色雪崩」得名" },
      { y: "1975", t: "推出网球线，启用经典半网球标志" },
      { y: "1979", t: "参展巴黎蓬皮杜中心意大利设计展" },
      { y: "1980–82", t: "同时为 10 支高山滑雪国家队提供比赛服" },
      { y: "1980", t: "签约 Chris Evert 与 Guillermo Vilas，进一步拓展网球版图" },
      { y: "1982", t: "与 Alain Prost、蒙特卡洛 F1 及意大利足球队场外服装合作" },
      { y: "1983", t: "签约 15 岁的 Boris Becker" },
      { y: "1989", t: "Marc Girardelli 获世界杯总冠军与世锦赛全能金牌" },
      { y: "1998", t: "法国队 Jean-Luc Crétier 身穿 ellesse 夺长野冬奥男子滑降金牌" }
    ],
    signature: ["Jet Ski Pants 滑雪裤", "外露 logo 设计", "1974 绗缝滑雪夹克", "半网球 + 雪板尖标志", "国家队赞助色块与胸前标识", "1990s Magic Air 恒温雪服"],
    "website": "https://ellesse.com/",
    "websiteLabel": "ellesse 官方站",
    "officialSource": "https://ellesse.com/pages/about-us",
    "officialNote": "官网 About Us 以视觉叙事为主，未公开完整的国家队编年表；本站依据曾任 Pentland 全球品牌负责人 David Pearson 的一手赞助回忆、ellesse 品牌通史与 FIS 赛事记录交叉核对。可确认 1970 年代赞助意大利「蓝色雪崩」、1980 年代某一时期（品牌通史记为 1980–1982）同时服务 10 支国家队，以及 1990 年代转向法国、斯洛文尼亚队；首次合作年份存在 1969/1974 两说，赛事成就在正文中按 FIS 记录校正。",
    "officialLinks": [
      {
        "label": "David Pearson：Pentland 时期的 ellesse 赞助回忆",
        "url": "https://www.davidcpearson.co.uk/blog.cfm?blogID=329"
      },
      {
        "label": "ellesse 品牌通史：国家队、十国名单与 1998 长野",
        "url": "https://karpatyfans.at.ua/publ/3-1-0-7"
      },
      {
        "label": "FIS：Marc Girardelli 赛事纪录",
        "url": "https://www.fis-ski.com/alpine-skiing/news/2018-19/50-years-marc-girardelli-fis-alpine-xlsqwfs0e38"
      },
      {
        "label": "「蓝色雪崩」的 1974 年起点",
        "url": "https://en.sportnews.bz/artikel/wintersport/ski-alpin/ein-mythos-wird-50-die-valanga-azzurra"
      }
    ]
  },
  {
    id: "fila",
    name: "FILA",
    cn: "斐乐",
    country: "意大利",
    founded: "1911",
    field: "滑雪服 / 意式运动美学",
    lines: ["ski"],
    mark: "FL",
    icon: "assets/img/brands/fila-90s.webp",
    iconTitle: "90s FILA Ski Team Italia Alberto Tomba 比赛夹克",
    color: "#2b58a8",
    tagline: "从比耶拉的羊毛织物到阿尔卑斯赛服，把意式条纹带上雪道",
    summary: "1911 年创立于意大利比耶拉的百年纺织与运动品牌，1981 年推出 SNOW TIME 专业滑雪系列；1980–90 年代伴随 Alberto Tomba、Deborah Compagnoni 与 Ingemar Stenmark 等雪上传奇，把高饱和色块与醒目字标带进世界赛场。",
    story: [
      "1911 年，FILA 兄弟在意大利阿尔卑斯山脚下的比耶拉（Biella）创立家族纺织企业，最初生产内衣与羊毛针织品，依托当地羊毛纺织传统积累面料工艺。1972 年启用以字母 f 为主元素的经典商标，1973 年正式进入高机能运动服饰，从竞赛网球服起步，随后扩展到滑雪、高尔夫、篮球等项目；竖条纹与红白蓝配色逐渐成为品牌最具辨识度的视觉语言。",
      "1981 年，FILA 推出专为顶级赛事打造的 SNOW TIME 专业滑雪系列，开始系统化研发滑雪装备。80 年代末至 90 年代，品牌与意大利高山滑雪传奇 Alberto Tomba（阿尔伯托·汤巴）、Deborah Compagnoni（黛博拉·康帕尼奥尼），以及瑞典名将 Ingemar Stenmark（英格玛·史坦马克）建立长期合作；汤巴身着色彩鲜明、剪裁贴身的 FILA 比赛服夺冠的画面，成为一代雪场记忆。1998 年长野冬奥会，FILA 为意大利代表团设计的比赛服亦被视为当届具有代表性的装备之一。",
      "2004 年，FILA 成为意大利国家滑雪队官方合作伙伴，此后持续深耕冰雪竞技装备。2026 年米兰冬奥会期间，FILA 为意大利、荷兰、挪威、加拿大、中国及中国香港等 6 个国家及地区的 12 支代表队提供装备，并在米兰 FILA HUB 中梳理了自 1981 年 SNOW TIME 以来的经典比赛服；其与中国自由式滑雪空中技巧国家队共同研发的「4810 凌峰科技」比赛服，把暖动分区与复合防护面料整合进竞技剪裁，并延伸到「4810 凌峰雪壳」等大众产品线。",
      "在「赛车服语言进入雪场」这条线索上，FILA 与 ellesse 互为镜像：ellesse 把商标穿在衣服外面，FILA 则把鲜明条纹、大面积色块与赞助标识组织成一套便于远距离识别的赛场视觉。它并非 F1 赛车服制造商，却与同期 F1 赛服共享了「高对比几何 + 贴片阵列 + 贴身线条」的竞速语法，成为 1980–90 年代雪服与赛车服审美合流的代表性意式样本。"
    ],
    milestones: [
      { y: "1911", t: "FILA 兄弟在意大利比耶拉创立家族纺织企业" },
      { y: "1972", t: "启用以字母 f 为主元素的经典商标" },
      { y: "1973", t: "跨足高机能运动服饰，从竞赛网球服起步" },
      { y: "1981", t: "推出 SNOW TIME 专业滑雪系列" },
      { y: "1980s–90s", t: "与 Tomba、Stenmark、Compagnoni 等名将合作" },
      { y: "1998", t: "为长野冬奥意大利代表团设计比赛服" },
      { y: "2004", t: "成为意大利国家滑雪队官方合作伙伴" },
      { y: "2026", t: "米兰冬奥为多国代表队提供装备，发布 4810 凌峰科技体系" }
    ],
    signature: ["1981 SNOW TIME 滑雪系列", "Tomba 年代比赛服", "红白蓝竖条纹", "4810 凌峰雪壳"],
    "website": "https://www.fila.com/",
    "websiteLabel": "FILA 全球官网",
    "officialSource": "https://www.fila.com.hk/pages/fila-brand-story",
    "officialNote": "FILA 官网「品牌故事」把 1911 年比耶拉家族纺织、1972 年字母 f 商标、1973 年进入运动服饰与 1981 年 SNOW TIME 串联成一条百年线；官方中国香港站现设有独立的 FILA Athletics Collection / SKI 分类与 HERITAGE 系列，说明滑雪装备仍是品牌的正式产品线之一。本站据此把 FILA 归入滑雪服谱系，并保留「与 F1 赛车服共享竞速视觉语法、但并非 F1 赛服制造商」的界定。",
    "officialLinks": [
      {
        "label": "品牌故事（中国香港官网）",
        "url": "https://www.fila.com.hk/pages/fila-brand-story"
      },
      {
        "label": "FILA 中国官网",
        "url": "https://www.fila.cn/"
      }
    ]
  },
  {
    id: "asics",
    name: "ASICS",
    cn: "亚瑟士（疑为「ascia」所指）",
    country: "日本",
    founded: "1949",
    field: "综合运动装备 / 早期滑雪与速滑服",
    lines: ["ski"],
    mark: "AS",
    icon: "assets/img/brands/asics-90s.webp",
    iconTitle: "90s ASICS 彩色抽象图案滑雪夹克",
    color: "#1b7a78",
    tagline: "从鬼冢虎到综合运动巨头，被复古雪圈重新发现的黑银年代",
    summary: "鬼冢喜八郎 1949 年创立，1977 年三公司合并成立 ASICS。早期即涉足滑雪服与跳台滑雪鞋，1990 年代黑银配色滑雪套装如今是复古雪服市场的高辨识度藏品。",
    story: [
      "1949 年，鬼冢喜八郎在神户创立鬼冢株式会社，1950 年推出首款篮球鞋；早期业务除鞋类外还延伸到登山用品、钓鱼服与滑雪服。1977 年，鬼冢与 GTO、JELENK 合并成立 ASICS 公司，名称取自拉丁格言「Anima Sana In Corpore Sano」（健全的精神寓于强健的体魄）。",
      "在冬季运动线上，ASICS 1972 年推出跳台滑雪鞋，1994 年挪威速滑名将 Johan Olav Koss 穿着 ASICS 速滑服在利勒哈默尔冬奥夺得 1500、5000、10000 米三金；进入 1990 年代，品牌推出黑银拼色、带帽外套配吊带裤的成套滑雪服，把流线型竞速剪裁与金属感色块结合，成为今天日本中古雪服市场里辨识度极高的「90s ASICS SKI」风格。",
      "注：常见品牌名录中并无名为「ascia」的赛车/滑雪服厂商，此处按拼写与品类语境对应为 ASICS；若你指的是另一特定品牌，欢迎补充更正。"
    ],
    milestones: [
      { y: "1949", t: "鬼冢喜八郎在神户创立鬼冢株式会社" },
      { y: "1972", t: "推出首款跳台滑雪鞋" },
      { y: "1977", t: "合并成立 ASICS Corporation" },
      { y: "1994", t: "Johan Olav Koss 穿 ASICS 速滑服在利勒哈默尔冬奥夺三金" },
      { y: "1990s", t: "黑银拼色滑雪套装成为复古经典" }
    ],
    signature: ["90s 黑银滑雪套装", "1972 跳台滑雪鞋", "速滑竞速服", "ASICS SKI 中古线"],
    "website": "https://www.asics.com/",
    "websiteLabel": "ASICS 官方站",
    "officialSource": "https://corp.asics.com/en/about_asics/history",
    "officialNote": "ASICS 官方企业史确认：1949 年鬼冢喜八郎在神户创立 ONITSUKA Shokai 并改组为株式会社；1977 年 ONITSUKA、GTO、JELENK 三公司平等合并成立 ASICS Corporation，名称与哲学同源于拉丁格言「Anima Sana In Corpore Sano（健全的精神寓于强健的体魄）」，首句企业口号为「Sport: the Universal Language」，2007 年起改为「Sound Mind, Sound Body」，2017 年提出「I MOVE ME」。冬季装备方面，官方史明确记载前身 GTO 的 Teranishi Genzo Trading 经营登山用品、钓鱼服与滑雪服，1972 年推出首款跳台滑雪鞋，1994 年挪威选手 Johan Olav Koss 穿着 ASICS 速滑服在利勒哈默尔冬奥夺得 1500、5000、10000 米三金。",
    "officialLinks": [
      {
        "label": "企业史（英文）",
        "url": "https://corp.asics.com/en/about_asics/history"
      }
    ]
  },
  {
    id: "alpinestars",
    name: "Alpinestars",
    cn: "阿尔派星",
    country: "意大利",
    founded: "1963",
    field: "F1 / MotoGP 专业赛服与气囊",
    lines: ["f1", "moto"],
    mark: "AS",
    icon: "assets/img/brands/alpinestars-90s.webp",
    iconTitle: "90s Alpinestars Dyno 皮革机车夹克（档案款复刻展示）",
    color: "#c8102e",
    tagline: "雪山脚下的皮革工坊，同时征服了 F1 座舱与 MotoGP 弯道",
    summary: "Sante Mazzarolo 1963 年创立于意大利 Asolo，以越野靴起家，1990 年代进入 F1，2009 年将 Tech-Air® 气囊带入 MotoGP，是少数同时深度参与两轮与四轮顶级赛事的装备制造商。",
    story: [
      "1963 年，拥有三代皮革手艺的 Sante Mazzarolo 在意大利北部小镇 Asolo 创立 Alpinestars，品牌名取自阿尔卑斯山间常见的雪绒花（Stella Alpina）。1965 年推出首款专用越野摩托靴，1973 年 Roger De Coster 穿着它拿下世界越野锦标赛冠军，1978 年 Kenny Roberts 则成为品牌首位 500cc 世界冠军车手。",
      "1990 年代初，Alpinestars 开始为 F1 与 IndyCar 车手开发赛车鞋，2000 年正式成立汽车赛服部门；2005 与 2006 年，Fernando Alonso 身着全套 Alpinestars 装备连续夺得 F1 世界冠军。两轮线上，1995 年推出首条皮革骑行服，1999 年投入公路赛连体皮衣研发，2006 年 Nicky Hayden 穿着它赢得 MotoGP 总冠军，2012 年更包揽 MotoGP / Moto2 / Moto3 三个级别总冠军。",
      "2000 年启动电子气囊研发，2009 年 Tech-Air® 正式登陆 MotoGP，如今已成为 MotoGP、达喀尔等赛事的主流防护系统。品牌还设有 RSRV 与 lifestyle 支线，把赛道防护美学带向街头——「Race on Sunday, Innovate on Monday」是它沿用至今的口号。"
    ],
    milestones: [
      { y: "1963", t: "Sante Mazzarolo 于 Asolo 创立 Alpinestars" },
      { y: "1965", t: "首款专用越野摩托靴" },
      { y: "1973", t: "Roger De Coster 带来首个世界越野冠军" },
      { y: "1978", t: "Kenny Roberts 夺得首个 500cc 世界冠军" },
      { y: "1995", t: "推出首条皮革骑行服与手套" },
      { y: "2000", t: "成立汽车赛服部门，启动电子气囊研发" },
      { y: "2005–06", t: "Fernando Alonso 穿全套装备连夺 F1 世界冠军" },
      { y: "2009", t: "Tech-Air® 气囊系统登陆 MotoGP" }
    ],
    signature: ["Tech-Air® 电子气囊", "F1 Nomex 防火赛服", "MotoGP 袋鼠皮连体服", "RSRV 生活方式支线"],
    "website": "https://www.alpinestars.com/",
    "websiteLabel": "Alpinestars 官网",
    "officialSource": "https://www.alpinestars.com/pages/about-alpinestars",
    "officialNote": "官网 About Us 以「1963 | THE BEGINNING」开篇：Sante Mazzarolo 带着三代皮革工艺与十年运动鞋设计经验创立品牌；1965 年做出首款专用越野摩托靴，1973 年 Roger De Coster 评价「Alpinestars 把品质与防护放在第一位」，1984 年 GP Pro 首次在公路赛靴上使用塑料护甲，1992 年 Tech 7 以合成聚合物替代皮革作主材。官方年表还记录 2000 年启动无线电子气囊研发、2003 年把数据记录仪装进皮衣背部驼峰、2009 年 Tech-Air 登陆 MotoGP、2012 年包揽 MotoGP / Moto2 / Moto3 三个级别总冠军，以及 2023 年品牌 60 周年。",
    "officialLinks": [

    ]
  },
  {
    id: "dainese",
    name: "DAINESE",
    cn: "丹尼斯",
    country: "意大利",
    founded: "1972",
    field: "摩托车连体皮衣 / 护具与气囊",
    lines: ["moto"],
    mark: "DA",
    icon: "assets/img/brands/dainese-90s.webp",
    iconTitle: "1999 DAINESE T-Age 金圆规奖皮革连体服",
    color: "#1a1a1a",
    tagline: "从彩色皮衣到 D-air®，把「安全」做成一门设计学科",
    summary: "Lino Dainese 1972 年创立于维琴察 Molvena，1975 年为 Giacomo Agostini 打造首件技术赛车服，1979 年做出史上第一块背护板，并以 D-air® 气囊重塑赛道防护。",
    story: [
      "1972 年，24 岁的摩托车爱好者 Lino Dainese 在维琴察 Molvena 创立公司，第一件产品只是给自己做的一条越野皮裤。他结合了 Arzignano 的鞣革传统与 Marostica / Molvena 的制衣工艺，1974 年在米兰展厅推出打破「黑色统治」的彩色骑行服——既提高可见度，也为赞助商贴片留出空间。",
      "1975 年，Lino 为 15 次世界冠军 Giacomo Agostini 设计首件技术赛车服，人体工学剪裁、加厚皮革与鲜明图形开启了 Dainese 的冠军时代；1979 年与 Barry Sheene 合作、由 Marc Sadler 设计出史上第一块背部护板。1999 年，T-Age 皮革连体服成为唯一获得意大利 Compasso d'Oro（金圆规奖）的骑行服。",
      "D-air® 的起点是 1995 年 Lino 在餐巾纸上的草图：2000 年在慕尼黑 Intermot 展示原型，2007 年瓦伦西亚大奖赛首次实战触发，2011 年面向公众发售。2007 年 Dainese 收购头盔品牌 AGV，2015 年又收购滑雪与骑行护具品牌 POC，把防护技术从赛道延伸到高山滑雪、帆船乃至宇航员训练。"
    ],
    milestones: [
      { y: "1972", t: "Lino Dainese 在 Molvena 创立，首作为越野皮裤" },
      { y: "1974", t: "彩色骑行服亮相米兰，改变黑色一统天下" },
      { y: "1975", t: "为 Giacomo Agostini 打造首件技术赛车服" },
      { y: "1979", t: "与 Barry Sheene 合作推出史上首块背护板" },
      { y: "1999", t: "T-Age 连体服获 Compasso d'Oro 金圆规奖" },
      { y: "2000 / 2007", t: "D-air® 原型发布，并在瓦伦西亚实战触发" },
      { y: "2011", t: "D-air® racing 面向公众发售" },
      { y: "2018", t: "FIM 强制 MotoGP 赛车服配备气囊" }
    ],
    signature: ["D-air® 电子气囊", "1975 Agostini 技术赛服", "T-Age 金圆规奖连体服", "首块背护板（1979）"],
    "website": "https://www.dainese.com/",
    "websiteLabel": "DAINESE 官网",
    "officialSource": "https://www.dainese.com/us/en/history.html",
    "officialNote": "官网以「INSPIRED BY HUMANS / PROTECTION TO DARE —— TO ADVOCATE AND DELIVER SAFETY IN DYNAMIC SPORTS」概括品牌：把摩托赛事积累的防护经验延伸至高山滑雪、山地车、帆船乃至国际空间站重力负荷模拟服；并称其 D-air® 是世界首套无需车载传感器、可超快速展开的摩托气囊赛服与夹克系统。官方 1968–1979 年表补充：1968 年 20 岁的 Lino Dainese 骑 Vespa 赴伦敦看见 Ton-Up 骑手皮衣后立志研发防护装备；1972 年在维琴察 Molvena 创立，首件产品是越野摩托裤；1974 年引入牛皮加弹力嵌片剪裁并开启技术赞助，首位签约车手为 Dieter Braun；1979 年与 Barry Sheene 合作、由 Marc Sadler 设计出史上首块背护板。",
    "officialLinks": [
      {
        "label": "品牌历史",
        "url": "https://www.dainese.com/us/en/history.html"
      },
      {
        "label": "1968–1979 年表",
        "url": "https://www.dainese.com/us/en/the-dainese-story/1968-1979.html"
      }
    ]
  },
  {
    id: "schott",
    name: "Schott NYC",
    cn: "肖特",
    country: "美国",
    founded: "1913",
    field: "机车皮衣 / 美式外穿文化",
    lines: ["moto"],
    mark: "SC",
    icon: "assets/img/brands/schott-90s.webp",
    iconTitle: "90s Schott NYC Perfecto 黑色机车皮衣",
    color: "#8a6a3b",
    tagline: "一块 5.5 美元的皮革，缝出了二十世纪的反叛轮廓",
    summary: "Irving 与 Jack Schott 1913 年创立于纽约下东区，1928 年做出第一件 Perfecto® 现代机车皮衣，1953 年随《飞车党》成为全球反叛文化的制服。",
    story: [
      "1913 年，俄国移民之子 Irving 与 Jack Schott 兄弟在纽约下东区创立 Schott Bros.，最初为劳工与飞行员制作耐用外套；1925 年，他们成为业内最早把拉链缝上夹克的制造商之一。1928 年，Irving 为长岛 Harley-Davidson 经销商 Beck 设计了一件厚重皮革、不对称斜拉链、防风挡片的机车夹克，售价 5.50 美元，并以自己最爱抽的雪茄命名为 Perfecto®。",
      "1940 年代，工厂转而全力为美军生产羊皮飞行夹克，机车夹克一度停产；战后复产，衍生出 613「一星」、618、118 等型号。按 Schott 现行编号规则，首位数字 1 / 5 代表牛皮，6 代表 steerhide 阉牛皮，后缀 HH 才是马皮——因此经典 618 是 steerhide，618HH 才是马皮版本。",
      "1953 年，马龙·白兰度在《飞车党》中穿着 Perfecto® 出现在银幕上，随后詹姆斯·迪恩又让这件夹克与青少年反叛绑定，甚至一度被美国多所学校禁止。朋克、摇滚与街头文化接力把它推向全球，2003 年 Schott 推出 1928 原版 D-pocket 复刻纪念 75 周年，2028 年将迎来 Perfecto® 诞生一百周年。"
    ],
    milestones: [
      { y: "1913", t: "Irving 与 Jack Schott 在纽约下东区创立" },
      { y: "1925", t: "业内率先将拉链用于夹克" },
      { y: "1928", t: "Irving 设计首件 Perfecto® 机车皮衣（售价 $5.50）" },
      { y: "1941", t: "转产美军飞行夹克，民用皮衣暂停" },
      { y: "1953", t: "《飞车党》上映，Perfecto® 成为反叛图腾" },
      { y: "2003", t: "推出 1928 原版 D-pocket 75 周年复刻" },
      { y: "2028", t: "Perfecto® 诞生 100 周年" }
    ],
    signature: ["Perfecto® 613 One Star", "Perfecto® 618 / 618HH", "Perfecto® 118 牛皮版", "D-pocket 与不对称斜拉链"],
    "website": "https://www.schottnyc.com/",
    "websiteLabel": "Schott NYC 官网",
    "officialSource": "https://www.schottnyc.com/pages/story",
    "officialNote": "官网 Story 以「One family. One city. One century of craftsmanship.」开篇，确认 1913 年俄国移民之子 Irving 与 Jack Schott 在曼哈顿下东区地下室缝制雨衣起家；1915 年 Irving 以最爱的古巴雪茄为顶级皮夹克命名 Perfecto®，1928 年推出售价 5.50 美元、不对称斜拉链的首件现代机车皮衣。官网强调品牌至今仍由家族拥有与经营、许多服装仍在美国制造，五金件可修不换，理念是「clothing should earn its wear（衣物应当经得起穿着）」；1953–54 年《飞车党》之后皮衣一度被全美多所学校禁用，1970 年代 Ramones 与 Bruce Springsteen《Born to Run》封面又让 Perfecto® 成为朋克与蓝领摇滚的共同制服，2028 年将迎来诞生 100 周年。",
    "officialLinks": [

    ]
  },
  {
    id: "bogner",
    name: "BOGNER",
    cn: "博格纳",
    country: "德国",
    founded: "1932",
    field: "高山滑雪服 / 竞速雪服与滑雪时尚",
    lines: ["ski"],
    mark: "BG",
    icon: "assets/img/brands/bogner-90s.webp",
    iconTitle: "1992 起 BOGNER 德国队火焰纹滑雪服",
    color: "#c2202e",
    tagline: "Formula W 的 W 条纹与 1975 连体雪服，把雪道变成秀场",
    summary: "Willy Bogner Sr. 与 Maria Bogner 1932 年创立于慕尼黑，1948 年发明弹力滑雪裤、1971 年推出 Formula W、1975 年首创连体滑雪服，是「Alpine Luxury」与竞速美学的源头之一。",
    story: [
      "1932 年，跳台滑雪运动员 Willy Bogner Sr. 与先锋设计师 Maria Bogner 在慕尼黑创立 BOGNER。1948 年，Maria 推出踩脚弹力楔形滑雪裤，「Bogners」被收入美国词典，成为滑雪裤的同义词；1952 年起 BOGNER 连续七十余年担任德国国家滑雪队官方装备伙伴，1955 年独创的「B」字拉链头至今仍是品牌标志。",
      "1971 年，第二代 Willy Bogner Jr. 在慕尼黑 ISPO 展出 Formula W 系列：W 既致敬父亲 Willy，也是倒写的 M（山峰）以致敬母亲 Maria，创新尼龙、运动剪裁与醒目彩色 W 条纹此后沿用半个世纪。1975 年，他进一步首创连体滑雪服，提出把滑雪服与滑雪板视作整体的「Total Look」理念，与同期 F1 赛车服的连体语法遥相呼应。",
      "Willy Bogner Jr. 还以滑雪摄影师与动作指导身份四次参与 007 系列电影，1986 年自导自演的《冰与火》（Fire and Ice）成为影史经典滑雪影像；1992 年阿尔贝维尔冬奥会起，德国队服上的 BOGNER 火焰纹成为另一标志性符号。2022 年品牌 90 周年之际推出 007 联名系列。"
    ],
    milestones: [
      { y: "1932", t: "Willy Bogner Sr. 与 Maria 在慕尼黑创立" },
      { y: "1948", t: "Maria 发明踩脚弹力滑雪裤「Bogners」" },
      { y: "1952", t: "开始长期赞助德国国家滑雪队" },
      { y: "1955", t: "独创 B 字拉链头" },
      { y: "1971", t: "Willy Bogner Jr. 推出 Formula W 系列" },
      { y: "1975", t: "首创连体滑雪服与「整体外观」理念" },
      { y: "1986", t: "运动电影《冰与火》上映" },
      { y: "1992", t: "德国队服启用标志性火焰纹" }
    ],
    signature: ["Formula W 彩色 W 条纹", "1975 连体滑雪服", "B 字拉链头", "DSV 德国队服与火焰纹"],
    "website": "https://www.bogner.com/",
    "websiteLabel": "BOGNER 官网",
    "officialSource": "https://www.bogner.com/en-us/s/history/71.html",
    "officialNote": "官网 History 以「A True Sports Fashion Pioneer」定调，把 1932 年 Willy Bogner Sr. 创立的滑雪板、装备与挪威针织品进口生意，与 1948 年 Maria Bogner 的弹力踩脚裤（后被词典收作「Bogners」）、1955 年 B 字拉链头、1971 年 Willy Bogner Jr. 自研尼龙混纺的 Formula W 首个滑雪系列连成一条「运动时尚先驱」主线；1989 年推出 FIRE+ICE，2020 年 Taylor Swift 穿经典滑雪连体服登上 Variety 封面，2023 年在慕尼黑举办 Maria23 致敬秀、2024 年在崇礼万龙滑雪场举办 Snow Grand Show，强调 90 余年「对运动与时尚的热情」。",
    "officialLinks": [

    ]
  }
];

/* ===== 延伸品牌（谱系补充） ===== */
const MORE_BRANDS = [
  { name: "Lewis Leathers", year: "1892", country: "英国", note: "英国最古老的机车皮衣品牌，前身 D. Lewis 从男装与飞行服转向摩托装备；1958 年推出 Lightning No.391，成为 Café Racer、Rockers 与朋克乐队的共同制服，2012 年起与 Comme des Garçons 的涂鸦标语联名轰动时装圈。", lines: ["moto"] ,
    "website": "https://www.lewisleathers.com/",
    "websiteLabel": "Lewis Leathers 官网",
    "officialNote": "官网 Our Story 确认品牌 1892 年创立于伦敦 Great Portland Street，最初售卖成衣，一战后转向飞行员与驾车者服装，二战期间供应 RAF 并集中为摩托骑手制作皮衣，战后成为英国最著名机车服品牌；1950 年代中期瞄准 Ton-Up Boys 与后来的 Rockers，并在《NME》《Melody Maker》等音乐报刊投放广告，2003 年由 Derek Harris 接手并持续整理古董档案。",
    "officialLinks": [
      {
        "label": "Our Story",
        "url": "https://www.lewisleathers.com/products/lewis-leathers-wings-wheels-and-rock-n-roll"
      }
    ]
  },
  { name: "Colmar", year: "1923", country: "意大利", note: "Irma Colombo 为 Zeno Colò 缝制的 Colò 紧身赛服，助其在 1952 奥斯陆冬奥夺得速降金牌，是竞速雪服史上第一件标志性紧身赛服。", lines: ["ski"] ,
    "website": "https://www.colmar.com/",
    "websiteLabel": "Colmar 官网",
    "officialNote": "官网 History 记载 1923 年 Mario 与 Irma Colombo 在蒙扎创立 Manifattura Mario Colombo & C.，最初生产毡帽与绑腿；与意大利冬季运动协会 FISI 及 Zeno Colò 合作时，Irma 把女式紧身衣常用的弹力尼龙嵌入侧片，做出「guaina Colò」夹克，1952 年 Colò 穿着它在奥斯陆冬奥称霸速降，该款在系列中延续至 1970 年代；品牌口号为「SPORT IN STYLE」。",
    "officialLinks": [
      {
        "label": "Colmar History",
        "url": "https://www.colmar.com/cn/history/history.html"
      }
    ]
  },
  { name: "Sparco", year: "1977", country: "意大利", note: "由 E. Glorioso 与 A. Parisi 创立于都灵，以防火赛车服起家，1978 年推出超越当时 FIA 标准的 11 秒防火服；1983 年 Nelson Piquet 穿 Sparco 赛服夺得 F1 世界冠军，2017 年 Prime SP-16 把赛服面料压到 240g/㎡。", lines: ["f1"] ,
    "website": "https://www.sparco-official.com/",
    "websiteLabel": "Sparco 官网",
    "officialNote": "官网将产品划分为 Motorsport、Teamwork、Lifestyle、Gaming 四大板块，并展示 Martini Racing、Red Bull Racing、Gulf、Maserati Corse、M-Sport 等授权合作系列；赛车服、座椅、安全带与方向盘同属 Motorsport 核心防护体系。",
    "officialLinks": [

    ]
  },
  { name: "RS-TAICHI", year: "1975", country: "日本", note: "前铃木/本田厂队车手吉村太一创立于大阪，以「车手视角」开发轻薄 CE 护具与亚洲版型；1988 年 Kevin Schwantz 穿其连体皮衣赢下首个 500cc 分站冠军，2015 年 TECCELL 轻量化护胸与 T.I.P.S. 滑块延续了实用主义基因。", lines: ["moto"] ,
    "website": "https://www.rs-taichi.com/",
    "websiteLabel": "RS-TAICHI 官网",
    "officialNote": "官网品牌概念以「LIVE THE MOMENT / その一瞬のために」为标语，强调「始终以车手视角、领先时代一步」；因日本当时缺少护具防护能力的公共标准，品牌率先以欧洲 CE 规格开发薄而轻的护具，并在竞赛款与民用款之间双向转化技术（例如可拆式连帽骑行衣）。",
    "officialLinks": [
      {
        "label": "TAICHI 品牌概念",
        "url": "https://www.rs-taichi.com/brand/"
      }
    ]
  },
  { name: "Perfect Moment", year: "1984", country: "法国 / 美国", note: "滑雪运动员兼极限运动电影人 Thierry Donard 创立于霞慕尼，2010 年由 Max 与 Jane Gottschalk 重塑；所有雪服标配 RECCO® 救援系统，2025 年与 BWT Alpine F1 推出 20 件胶囊系列，把 F1 涂装带入雪道。", lines: ["ski"] ,
    "website": "https://www.perfectmoment.com/",
    "websiteLabel": "Perfect Moment 官网",
    "officialNote": "官网 About Us 自述：1984 年由极限运动电影人兼职业滑雪运动员 Thierry Donard 创立于霞慕尼，是「高性能奢华滑雪服与生活方式品牌」，把技术实力与时尚设计融合，让单品自然跨越雪道、城市与海滩；品牌使命是帮助穿着者体验「The Perfect Moment」。",
    "officialLinks": [
      {
        "label": "About Us",
        "url": "https://www.perfectmoment.com/us/en/about"
      }
    ]
  },
  { name: "Marlboro Yamaha", year: "1980s–1990s", country: "赞助文化 / 日本厂队", note: "Marlboro 并非服装制造商，而是 1980–90 年代世界摩托车锦标赛最重要的赞助商之一。其与 Yamaha 厂队合作形成的红白涂装、弧形视觉符号与胸前贴片阵列，深刻影响了连体皮衣、车队夹克与复古骑行服设计。本站将其作为赛事赞助文化档案收录，不代表任何烟草产品推广。", lines: ["moto"] ,
    "website": null,
    "websiteLabel": "无独立官网（赛事赞助文化档案）",
    "officialNote": "本条目记录 1980–90 年代烟草赞助与 Yamaha 厂队涂装共同形成的机车服视觉文化，并非独立制造商或品牌，故不设官网；厂队与赛车历史可查 Yamaha Motor 官方网站。",
    "officialLinks": [
      {
        "label": "Yamaha Motor 官网",
        "url": "https://global.yamaha-motor.com/"
      }
    ]
  },
  { name: "PUMA Motorsport", year: "2004", country: "德国", note: "自 2004 年起成为 Scuderia Ferrari F1 车队官方服装伙伴，2025 年迎来合作二十周年，为法拉利车手打造 Nomex 防火赛服，同时把跃马红、白线与复古赛车夹克推向街头。", lines: ["f1"] ,
    "website": "https://about.puma.com/en/this-is-puma/our-sports/motorsport",
    "websiteLabel": "PUMA Motorsport 官方页",
    "officialNote": "官网 Motorsport 页自述为「赛车装备领域的领先运动公司」，以防火轻量材料与安全技术为 F1 的 Scuderia Ferrari HP、McLaren Racing、Aston Martin Aramco F1 以及 WEC、IMSA、Formula E 等车队供货，并以「From Track to Street」把车手装备转化为街头系列。官方企业年表另记 2005 年起与法拉利合作，为 Michael Schumacher、Kimi Räikkönen、Fernando Alonso、Sebastian Vettel、Charles Leclerc 等提供赛车装备与周边。",
    "officialLinks": [
      {
        "label": "PUMA 企业年表",
        "url": "https://about.puma.com/en/puma/puma-timeline"
      }
    ]
  }
];

/* ===== 经典款式真实影像来源（开放授权图片与品牌档案编辑图片） ===== */
const PHOTO_CREDITS = {
  "assets/img/phenix-line300-jean-alesi-wearing-01.jpg": { caption: "PHENIX LINE300 Jean Alesi 赛车色雪服人物穿着图", author: "本站藏品", license: "用户提供图片" },
  "assets/img/phenix-line300-jean-alesi-detail-02.jpg": { caption: "PHENIX LINE300 Jean Alesi 联名雪服拉头、徽章与配色细节", author: "本站藏品", license: "用户提供藏品影像" },
  "assets/img/classics/schott-613-70s.jpg": { caption: "1970 年代 Schott Perfecto 613 实物", author: "Crippe / Zeus Cervas", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:70s_Schott_613.jpg" },
  "assets/img/classics/schott-613-new.jpg": { caption: "Schott Perfecto 613 斜拉链机车夹克实物", author: "Crippe", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:New_613_Schott_Perfecto.jpg" },
  "assets/img/classics/wild-one-ad-1953.jpg": { caption: "1953 年《飞车党》影院广告，马龙·白兰度机车皮衣形象", author: "Columbia Pictures", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:The_Wild_One_ad_-_24_December_1953.jpg" },
  "assets/img/classics/quebec-ski-poster-1932.jpg": { caption: "1932 年魁北克滑雪中心复古广告海报", author: "Canadian Pacific", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Quebec_Ski_Centre.jpg" },
  "assets/img/classics/gstaad-ski-poster-1913.jpg": { caption: "1913 年 Gstaad 冬季运动广告海报", author: "Carlo Pellegrini", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Carlo_Pellegrini_-_Poster_Gstaad_Royal-Hotel_&_Winter-Palace_Ski-Bob-Curling.jpg" },
  "assets/img/classics/geoff-duke-tt-1950.jpg": { caption: "Geoff Duke 1950 年曼岛 TT 赛场照", author: "Unknown author", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Geoff_Duke_Isle_of_Man_TT_1950.jpg" },
  "assets/img/classics/zeno-colo-1951.jpg": { caption: "Zeno Colò 与 Celina Seghi，1951 年塞斯特雷雷", author: "Farabola", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Sestriere_Zeno_Colò_con_Celina_Seghi_1951.jpg" },
  "assets/img/classics/zeno-colo-1950s.jpg": { caption: "1950 年代 Zeno Colò 身着竞速滑雪服", author: "Unknown author", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Zeno_Colò.jpg" },
  "assets/img/classics/lewis-leathers-rockers.jpg": { caption: "定制 Lewis Leathers 英伦机车皮衣，Ace Cafe 细节", author: "Timken Bearing", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Customised_Lewis_Leathers_Rockers.JPG" },
  "assets/img/classics/honda-ra272-1965.jpg": { caption: "1965 年本田 RA272 日之丸涂装赛车", author: "Calreyn88", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:1965_Honda_RA272.jpg" },
  "assets/img/classics/ellesse-vidal-olympics.jpg": { caption: "法国国家体育博物馆藏 ellesse 连体滑雪赛服实物（Jean-Pierre Vidal 冬奥穿着）", author: "Bibliothèque nationale de France / Musée national du Sport", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Collections_Musée_National_du_Sport._Collections_Tenues_et_accessoires._Combinaison_de_ski-Vidal,_Jean_Pierre-Jeux_olympiques_d'hiver_-_btv1b10559593n.jpg" },
  "assets/img/classics/agostini-1968.jpg": { caption: "Giacomo Agostini，1968 年赛场照", author: "Jack de Nijs / Anefo", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Giacomo_Agostini_(1968).jpg" },
  "assets/img/classics/kenny-roberts-1978.jpg": { caption: "Kenny Roberts 与 Yamaha 厂队皮衣，1970 年代末（红白 PJ1 涂装）", author: "Steve Ginn", license: "CC BY 3.0", page: "https://commons.wikimedia.org/wiki/File:Kenny_Roberts_Yamaha_superbike.jpg" },
  "assets/img/classics/yamaha-yzr500-1978.jpg": { caption: "1978 年 Kenny Roberts 的 Yamaha YZR500 OW35K", author: "Rikita", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Yamaha_YZR500_1978.jpg" },
  "assets/img/classics/eddie-lawson-yzr500.jpg": { caption: "Eddie Lawson 的 Yamaha YZR500 红白厂队涂装", author: "Tony Hisgett", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Eddie_Lawson_Yamaha_YZR500_(6391104941).jpg" },
  "assets/img/classics/eddie-lawson-1989.jpg": { caption: "1989 年 Donington Park，Eddie Lawson 与 Niall Mackenzie 同场", author: "Stu Newby", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Niall_Mackenzie_and_Eddie_Lawson_1989_Donington_Park.jpg" },
  "assets/img/classics/wayne-rainey-1992.jpg": { caption: "Wayne Rainey，1992 年日本大奖赛（1 号红白涂装）", author: "Rikita", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Wayne_Rainey_1992_Japanese_GP.jpg" },
  "assets/img/classics/lauda-suit-1976.jpg": { caption: "Niki Lauda 1976 年防火赛服与头盔实物", author: "Lukas Raich", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Rennanzug_Helm_Niki_Lauda_1976.jpg" },
  "assets/img/classics/motocross-1980s.jpg": { caption: "1980 年代越野摩托骑士着装", author: "Montesita", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Two_Isern_motocross_riders_in_the_80s.jpg" },
  "assets/img/classics/piquet-monza-1983.jpg": { caption: "Nelson Piquet 1983 年蒙扎赛后（身穿当年冠军赛服）", author: "Zocchi Massimiliano", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Piquet_a_Monza_1983.JPG" },
  "assets/img/classics/sparco-racing-suit.jpg": { caption: "Sparco 三层防火赛车服实物", author: "藤原景子丶コナ研", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Racing_suit.jpg" },
  "assets/img/classics/jean-alesi-1995.jpg": { caption: "Jean Alesi 驾驶 27 号法拉利 412T2，身穿 1995 年法拉利 F1 赛服", author: "Rick Dikeman", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Jean_Alesi_Ferrari_1995.jpg" },
  "assets/img/classics/dainese-leathers.jpg": { caption: "Dainese 连体摩托车皮衣实物", author: "Lupus in Saxonia", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Dainese_Motorrad_Lederkombi_-_Frauen_Größe_36_-_Bild_001.jpg" },
  "assets/img/classics/guy-martin-dainese-tt.jpg": { caption: "Guy Martin 身着 Dainese 连体皮衣出战曼岛 TT", author: "Phil Long", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Dainese_Superbike_TT_2013_-_4_-_Guy_Martin_(8925696671).jpg" },
  "assets/img/classics/brundle-suit-1992.jpg": { caption: "1992 年 Martin Brundle F1 赛车服与头盔（Silverstone Experience 馆藏）", author: "David Merrett", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:1992_Martin_Brundle_Racing_Suit_and_Helmet,_1997_Damon_Hill_Helmet_and_2000_Michael_Schumacher_Helmet_(49254927491).jpg" },
  "assets/img/classics/grosjean-vf20-2020.jpg": { caption: "2020 巴林站事故后 Haas VF-20 残骸，F1 展览「Survival」展区", author: "Hullian111", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Romain_Grosjean_Haas_VF-20_Remains_at_Formula_1_Exhibition,_London_01.jpg" },
  "assets/img/classics/f1-podium-2007.jpg": { caption: "2007 巴林大奖赛领奖台，F1 车手防火赛服", author: "Fractal 00", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:2007_Bahrain_GP_podium.jpg" },
  "assets/img/classics/ski-suit.jpg": { caption: "竞速滑雪服实物", author: "David Ring", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Ski_suit.jpg" },
  "assets/img/classics/bogner-bogners-1948.jpg": { caption: "BOGNER 1948 年踩脚弹力滑雪裤历史档案图", author: "BOGNER", license: "© BOGNER，品牌历史资料图（仅作档案说明）", page: "https://www.bogner.com/en-us/s/history/71.html" },
  "assets/img/classics/bogner-formula-w-1971.jpg": { caption: "BOGNER Formula W 紫黄红条纹滑雪服档案图", author: "BOGNER", license: "© BOGNER，品牌历史资料图（仅作档案说明）", page: "https://www.bogner.com/en-cz/the-formula-for-success/32.html" },
  "assets/img/classics/bogner-formula-w-1971-detail.jpg": { caption: "BOGNER Formula W 彩色 W 图案细节档案图", author: "BOGNER", license: "© BOGNER，品牌历史资料图（仅作档案说明）", page: "https://www.bogner.com/en-cz/the-formula-for-success/32.html" },
  "assets/img/classics/bogner-total-look-1975.jpg": { caption: "BOGNER 连体滑雪服 Total Look 档案图", author: "BOGNER", license: "© BOGNER，品牌历史资料图（仅作档案说明）", page: "https://www.bogner.com/en-us/s/with-formula-willy/77.html" },
  "assets/img/classics/lewis-lightning-391-product.jpg": { caption: "Lewis Leathers Lightning No.391 现行产品图", author: "Lewis Leathers", license: "© Lewis Leathers，官网产品图（仅作档案说明）", page: "https://www.lewisleathers.com/products/lightning-no-391" },
  "assets/img/classics/lewis-lightning-391-vintage.jpg": { caption: "Lewis Leathers Lightning No.391 复古目录图", author: "Lewis Leathers", license: "© Lewis Leathers，品牌档案图（仅作档案说明）", page: "https://www.lewisleathers.com/products/lightning-no-391" },
  "assets/img/classics/dainese-t-age-1999.jpg": { caption: "Dainese T-Age 1999 皮革连体服历史图", author: "DAINESE", license: "© Dainese，品牌历史资料图（仅作档案说明）", page: "https://www.dainese.com/us/en/the-dainese-story/1991-1999.html" },
  "assets/img/classics/dainese-d-air-2007.jpg": { caption: "Dainese D-air racing 2007 赛道气囊展开图", author: "DAINESE", license: "© Dainese，品牌历史资料图（仅作档案说明）", page: "https://www.dainese.com/nl/nl/the-dainese-story/2006-2010.html" },
  "assets/img/classics/goldwin-gw-sport-1983.jpg": { caption: "Goldwin 1983 年 GW Sport 跨运动历史图", author: "Goldwin", license: "© Goldwin，品牌历史资料图（仅作档案说明）", page: "https://about.goldwin.co.jp/eng/about/history" },
  "assets/img/classics/perfect-moment-alpine-2025-product.jpg": { caption: "Perfect Moment × BWT Alpine 2025 银色羽绒夹克", author: "Perfect Moment", license: "© Perfect Moment，品牌发布图（仅作档案说明）", page: "https://www.businesswire.com/news/home/20251204957573/en/Perfect-Moment-and-BWT-Alpine-F1-Team-Launch-Winter-Capsule-Collection-Fusing-Track-Precision-With-Mountain-Performance" },
  "assets/img/classics/ellesse-jet-pants-1960s.jpg": { caption: "ellesse 原始 Jet Stripe Pants 历史图", author: "ellesse 品牌历史资料", license: "版权归原权利人所有（仅作档案说明）", page: "http://www.selectism.com/p/ellesse-sportswear-tailoring-history/" },
  "assets/img/classics/ellesse-ski-jacket-1970s.jpg": { caption: "ellesse 1970 年代绗缝滑雪夹克档案图", author: "ellesse 品牌历史资料", license: "版权归原权利人所有（仅作档案说明）", page: "http://www.selectism.com/p/ellesse-sportswear-tailoring-history/" },
  "assets/img/classics/fila-tomba-1990s-product.jpg": { caption: "1990 年代 FILA Ski Team Italia Tomba 夹克实物", author: "Le 7 Sorelle", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://www.le7sorelle.it/en/products/giacca-fila-ski-italia-tomba" },
  "assets/img/brands/phenix-90s.webp": { caption: "90s PHENIX LINE300 Jean Alesi 赛车色滑雪服", author: "本站藏品", license: "用户提供图片", page: "" },
  "assets/img/brands/gw-sport-90s.webp": { caption: "90s Goldwin 橙蓝拼色尼龙机能夹克", author: "Gem 商品档案", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://gem.app/product/goldwin-windbreaker-jacket-goldwin-sailing" },
  "assets/img/brands/yamaha-90s.webp": { caption: "Wayne Rainey 1992 年日本大奖赛 Yamaha 连体皮衣", author: "Rikita", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Wayne_Rainey_1992_Japanese_GP.jpg" },
  "assets/img/brands/honda-90s.webp": { caption: "Mick Doohan 1997 年德国大奖赛 Repsol Honda 皮衣", author: "Dieter Gerhards", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Mick_Doohan_1997_N%C3%BCrburgring.jpg" },
  "assets/img/brands/ellesse-90s.webp": { caption: "90s ellesse 彩色拼接连帽滑雪夹克", author: "JoJo Ski", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://www.jojoski.com/product/vintage-ski-jacket-90s-ellesse-uk-14-l-kcg-2/" },
  "assets/img/brands/fila-90s.webp": { caption: "90s FILA Ski Team Italia Alberto Tomba 比赛夹克", author: "Le 7 Sorelle", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://www.le7sorelle.it/en/products/giacca-fila-ski-italia-tomba" },
  "assets/img/brands/asics-90s.webp": { caption: "90s ASICS 彩色抽象图案滑雪夹克", author: "Dog & Bone Vintage", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://dogandbonevintage.com/products/1990s-asics-ski-jacket-abstract-print-xl" },
  "assets/img/brands/alpinestars-90s.webp": { caption: "Alpinestars 依据 90 年代末 Dyno 夹克档案复刻的 Racecraft", author: "Alpinestars", license: "© Alpinestars，品牌档案图（仅作历史说明）", page: "https://alpinestars.com/pages/alpinestars-rsrv-racecraft-jacket-story" },
  "assets/img/brands/dainese-90s.webp": { caption: "1999 DAINESE T-Age 金圆规奖皮革连体服", author: "DAINESE", license: "© Dainese，品牌历史资料图（仅作档案说明）", page: "https://www.dainese.com/us/en/the-dainese-story/1991-1999.html" },
  "assets/img/brands/schott-90s.webp": { caption: "90s Schott NYC Perfecto 黑色机车皮衣", author: "eBay 商品档案", license: "© 原权利人，商品档案图（仅作历史说明）", page: "https://www.ebay.com/itm/314233425349" },
  "assets/img/brands/bogner-90s.webp": { caption: "1992 起 BOGNER 德国队火焰纹滑雪服", author: "BOGNER", license: "© BOGNER，品牌历史资料图（仅作档案说明）", page: "https://www.bogner.com/en-lv/s/on-fire-for-skiing/33.html" },
};

/* ===== 经典款式档案 ===== */
const CLASSICS = [
  { year: "1928", name: "Perfecto® 613 One Star", brand: "Schott NYC", cat: "moto", tag: "第一件机车皮衣", desc: "Irving Schott 为哈雷经销商 Beck 设计的厚皮革斜拉链夹克，售价 5.50 美元，以他最爱的雪茄命名；不对称拉链与 D-pocket 成为此后百年机车皮衣的原型。", images: ["assets/img/classics/schott-613-70s.jpg", "assets/img/classics/schott-613-new.jpg"], photoNote: "Schott Perfecto 613 同款实物照（1970 年代款与后期款），对应 1928 年确立的斜拉链、D-pocket 与腰带结构；暂无 1928 年当年影像。" },
  { year: "1948", name: "Bogners 踩脚弹力滑雪裤", brand: "BOGNER", cat: "ski", tag: "词条级符号", desc: "Maria Bogner 发明的踩脚弹力楔形滑雪裤，「Bogners」被收入美国词典，成为滑雪裤的代名词，也把女性设计师的剪裁带入雪场。" },
  { year: "1950", name: "Geoff Duke 连体皮衣", brand: "手工定制", cat: "moto", tag: "结构转折", desc: "曼岛 TT 上首次出现连体摩托车皮衣，解决分体装备在高速摔车时移位的问题，奠定现代竞技皮衣的基本形制。", images: ["assets/img/classics/geoff-duke-tt-1950.jpg"], photoNote: "1950 年曼岛 TT 赛场真实照片，Geoff Duke 本人穿着早期连体皮衣。" },
  { year: "1952", name: "Colò 紧身赛服", brand: "Colmar", cat: "ski", tag: "冬奥金牌", desc: "Irma Colombo 为 Zeno Colò 设计的贴合身形速降赛服，助其夺得奥斯陆冬奥会高山速降金牌，是竞速雪服的起点。", images: ["assets/img/classics/zeno-colo-1951.jpg", "assets/img/classics/zeno-colo-1950s.jpg"], photoNote: "Zeno Colò 本人 1951 年与 1950 年代雪场穿着照，非 1952 年奥斯陆冬奥当日影像。" },
  { year: "1953", name: "Perfecto® 618 与《飞车党》", brand: "Schott NYC", cat: "moto", tag: "文化图腾", desc: "去除肩章的 steerhide 牛皮斜拉链机车夹克，因马龙·白兰度在《飞车党》中的穿着成为反叛精神的全球符号；马皮版本为 618HH。", images: ["assets/img/classics/wild-one-ad-1953.jpg"], photoNote: "1953 年《飞车党》影院广告，马龙·白兰度身穿 Schott Perfecto 618。" },
  { year: "1955", name: "首件尼龙滑雪服", brand: "phenix", cat: "ski", tag: "材料革命", desc: "把当时最新的尼龙面料引入滑雪服，轻质、防泼水，开启日本雪服的功能主义时代。" },
  { year: "1958", name: "Lightning No.391", brand: "Lewis Leathers", cat: "moto", tag: "英伦经典", desc: "以四条侧腰调节带、Clix 主拉链与 Lightning 球链口袋拉链著称，从 Ton-Up Boys 到 The Clash、Sex Pistols，横跨 Café Racer 与朋克年代。" },
  { year: "1965", name: "RA272 墨西哥站「日之丸」涂装", brand: "Honda", cat: "f1", tag: "F1 首胜", desc: "Richie Ginther 驾驶 RA272 在墨西哥大奖赛为本田赢得 F1 首胜，白底红日圆涂装与同期车手赛服一起成为日本厂队进军世界赛场的视觉宣言。", images: ["assets/img/classics/honda-ra272-1965.jpg"], photoNote: "1965 年本田 RA272 实车照片，白底红日圆涂装清晰可见。" },
  { year: "1971", name: "Formula W 滑雪系列", brand: "BOGNER", cat: "ski", tag: "W 条纹诞生", desc: "Willy Bogner Jr. 在慕尼黑 ISPO 推出的创新尼龙竞速系列，彩色 W 条纹既致敬父亲 Willy，也以倒写的 M 致敬母亲 Maria，沿用至今。" },
  { year: "1975", name: "连体滑雪服 / Total Look", brand: "BOGNER", cat: "ski", tag: "版型首创", desc: "Willy Bogner Jr. 首创连体滑雪服，提出把滑雪服与滑雪板当作整体设计的「整体外观」理念，与 F1 连体赛服共享同一套速度语法。" },
  { year: "1975", name: "Agostini 技术赛车服", brand: "Dainese", cat: "moto", tag: "冠军起点", desc: "Lino Dainese 为 15 次世界冠军 Giacomo Agostini 打造的首件技术赛车服：改良人体工学、加厚皮革与鲜明图形，开启彩色赛道服时代。" },
  { year: "1970s", name: "Jet Ski Pants", brand: "ellesse", cat: "ski", tag: "雪场时尚", desc: "加厚膝盖、加固缝线的喇叭滑雪裤，搭配外露 logo，成为意大利国家滑雪队与雪场潮流的双重标志。" },
  { year: "1974", name: "ellesse 绗缝滑雪夹克", brand: "ellesse", cat: "ski", tag: "第二次设计突破", desc: "品牌通史将 1974 年视为 ellesse 的第二个设计节点：绗缝滑雪夹克把保暖、防护与更鲜明的时装轮廓结合，成为圣莫里兹、科蒂纳丹佩佐与都市街头共见的雪场时尚符号；其问世也与品牌深入赞助意大利高山滑雪国家队的阶段重合。" },
  { year: "1980–82", name: "十国国家队比赛服", brand: "ellesse", cat: "ski", tag: "国家队赞助巅峰", desc: "ellesse 同时为西德、意大利、瑞士、荷兰、比利时、卢森堡、挪威、加拿大、苏联与保加利亚 10 支高山滑雪国家队提供比赛服。由外露商标、胸前徽标阵列与高对比色块组成的识别系统，让它在 1970–80 年代成为雪场能见度最高的品牌之一。" },
  { year: "1998", name: "Jean-Luc Crétier 的长野滑降赛服", brand: "ellesse", cat: "ski", tag: "法国队 · 奥运金牌", desc: "1990 年代 ellesse 国家队合作转向法国与斯洛文尼亚；1998 年长野冬奥会，法国选手 Jean-Luc Crétier 身穿 ellesse 夺得男子滑降金牌，把这段跨国赞助史定格在奥运最高领奖台上。" },
  { year: "1978", name: "YZR500 Speed Block 涂装与皮衣", brand: "Yamaha", cat: "moto", tag: "视觉符号", desc: "Kenny Roberts 的 500cc 战车与连体皮衣把黄黑 Chain Block、白红 Speed Block 推向世界；他随后完成 1978–1980 年三连冠，让这套几何涂装成为雅马哈骑士的共同身份语言。", images: ["assets/img/classics/yamaha-yzr500-1978.jpg"], photoNote: "1978 年 Kenny Roberts 的 Yamaha YZR500 OW35K 黄黑 Speed Block 涂装实车。" },
  { year: "1984", name: "Eddie Lawson 的 Marlboro Yamaha 厂队皮衣", brand: "Yamaha", cat: "moto", tag: "红白年代", desc: "Eddie Lawson 驾驶 Yamaha YZR500 夺得 500cc 世界冠军时期的代表性红白厂队涂装。连体皮衣以主赞助商色块、胸前贴片阵列与车队徽标组织视觉，是 1980 年代烟草赞助黄金期最具辨识度的机车服样式之一。" },
  { year: "1988", name: "Eddie Lawson 三冠王赛季队服", brand: "Yamaha", cat: "moto", tag: "冠军标本", desc: "Lawson 在 1984、1986、1988 年三夺 500cc 世界冠军；这一时期的 Yamaha 队服延续红白主色与赞助贴片布局，和 Speed Block 皮衣共同构成雅马哈 Vintage 赛道服的两大收藏方向。" },
  { year: "1990–92", name: "Wayne Rainey 的 Marlboro Yamaha 连体皮衣", brand: "Yamaha", cat: "moto", tag: "三连冠", desc: "Wayne Rainey 连续三年统治 500cc 赛场，红白 Yamaha 赛车与连体皮衣上的号码、色块和徽标排布，把 1990 年代初的赛事视觉推向高饱和、强秩序的巅峰。", images: ["assets/img/classics/wayne-rainey-1992.jpg"], photoNote: "Wayne Rainey 1992 年日本大奖赛 1 号红白涂装真实照片。" },
  { year: "1979", name: "五层 Nomex 防火赛服", brand: "Niki Lauda / 赛车界", cat: "f1", tag: "安全分水岭", desc: "劳达在 1976 年纽博格林火灾事故后率先穿着五层芳纶防火服参赛，推动 FIA 建立现代赛车服安全体系。", images: ["assets/img/classics/lauda-suit-1976.jpg"], photoNote: "Niki Lauda 1976 年红色防火赛服与头盔实物（火灾事故同期装备），非 1979 年五层 Nomex 款。" },
  { year: "1979", name: "首件 Gore-Tex 滑雪服", brand: "phenix", cat: "ski", tag: "防水革命", desc: "率先把 Gore-Tex 防水透湿薄膜用于滑雪服，把高海拔远征装备（1978 Dhaulagiri）积累的经验转化为雪场防护标准。" },
  { year: "1983", name: "GW SPORT 越野骑行装备", brand: "GW SPORT", cat: "moto", tag: "日系机能", desc: "Goldwin 以越野摩托为核心创立 GW SPORT，把滑雪服的防水透湿、立体剪裁与 C.A.S.E. 理念带进机车服，红标尼龙夹克成为日本复古骑行圈热门藏品。" },
  { year: "1983", name: "Nelson Piquet 的 Sparco 防火赛服", brand: "Sparco", cat: "f1", tag: "首夺 F1 冠军", desc: "成立仅六年的 Sparco 凭借防火赛车服伴随 Nelson Piquet 夺得 F1 世界冠军，由此确立 F1 与 WRC 防护装备的核心地位。", images: ["assets/img/classics/piquet-monza-1983.jpg"], photoNote: "Nelson Piquet 1983 年蒙扎赛后穿着当年冠军赛服的真实照片。" },
  { year: "1980s–90s", name: "FORMULA 国家队雪服", brand: "phenix", cat: "ski", tag: "竞速技术", desc: "挪威与美国高山滑雪队的 phenix 赛服，把贴身剪裁、分区面料与鲜明色块带进大众雪场。" },
  { year: "1990s", name: "LINE300 Jean Alesi F1 联名滑雪服", brand: "phenix", cat: "ski", tag: "日本制 · 藏品档案", desc: "日本老牌 PHENIX 的 Vintage 90s LINE300 赛车线联名雪服，以传奇法国 F1 车手 Jean Alesi 让·阿莱西为主题。短款 bomber 竞速版型、立领防风、下摆松紧收腰；LINE300 专属拉头带环形大拉环，PHENIX 刻印长方形拉片与原配赛车风徽章布标保存完整，是 F1 赛车服美学进入 90 年代雪场的直接标本。", images: ["assets/img/phenix-line300-jean-alesi-wearing-01.jpg", "assets/img/phenix-line300-jean-alesi-detail-02.jpg", "assets/img/classics/jean-alesi-1995.jpg"], photoNote: "第一张为 PHENIX LINE300 Jean Alesi 赛车色雪服人物穿着图，第二张为拉头、徽章与配色细节，第三张为 Jean Alesi 1995 年身穿法拉利 27 号 F1 赛服参赛照。" },
  { year: "1990s", name: "黑银拼色滑雪套装", brand: "ASICS", cat: "ski", tag: "复古中古", desc: "带帽外套配吊带裤的黑银拼色套装，把速滑竞速的流线剪裁与金属感色块结合，成为日本中古雪服市场辨识度极高的「90s ASICS SKI」风格。" },
  { year: "1999", name: "T-Age 皮革连体服", brand: "Dainese", cat: "moto", tag: "金圆规奖", desc: "首件也是迄今唯一获得意大利 Compasso d'Oro（金圆规奖）的摩托车皮革连体服，以立体剪裁与护具整合重塑舒适性与防护。" },
  { year: "1990s", name: "驼峰连体皮衣", brand: "Dainese", cat: "moto", tag: "空气动力", desc: "背部驼峰整流减少头盔后湍流、减轻颈部压力，与膝部滑块一起成为公路赛连体皮衣的标准配置。", images: ["assets/img/classics/guy-martin-dainese-tt.jpg"], photoNote: "2013 年 Guy Martin 身着 Dainese 连体皮衣出战曼岛 TT，可见 1990 年代确立并延续的背部驼峰结构。" },
  { year: "2007–2009", name: "D-air® racing 与 Tech-Air®", brand: "Dainese / Alpinestars", cat: "moto", tag: "气囊实战", desc: "2007 年 D-air® racing 在瓦伦西亚首次自动触发，2009 年 Alpinestars Tech-Air® 登陆 MotoGP；电子传感器与数十毫秒充气把「主动防护」带上赛道。" },
  { year: "2020", name: "FIA 8856-2018 赛服体系", brand: "Alpinestars / Sparco 等", cat: "f1", tag: "法规升级", desc: "700℃ 12 秒耐燃、内衣与头巾纳入认证；格罗斯让巴林站火海逃生验证了整套防火装备的价值。", images: ["assets/img/classics/grosjean-vf20-2020.jpg"], photoNote: "2020 年巴林站事故后的 Haas VF-20 残骸，F1 展览「Survival」展区；该事故验证了 FIA 8856-2018 防火体系。" },
  { year: "2025", name: "BWT Alpine F1 胶囊滑雪系列", brand: "Perfect Moment × Alpine F1", cat: "ski", tag: "当代跨界", desc: "围绕法国高山传统与 F1 空气动力学工程推出 20 件单品，把车队竞速色彩、赛车服条纹与 RECCO® 雪崩救援技术带进雪道。" },
  { year: "1981", name: "SNOW TIME 专业滑雪系列", brand: "FILA", cat: "ski", tag: "系统化竞速", desc: "FILA 首个面向顶级赛事的系统化滑雪装备系列，把比耶拉的纺织工艺与意式高对比色块、竖条纹结合，开启品牌在冬奥会赛场的装备史。" },
  { year: "1990s", name: "Alberto Tomba 的 FILA 比赛服", brand: "FILA", cat: "ski", tag: "雪场传奇配色", desc: "意大利高山滑雪名将 Alberto Tomba 在 1980 年代末至 1990 年代身穿的 FILA 贴身竞速赛服，以鲜明色块与醒目字标成为阿尔卑斯赛道的标志性视觉，也与同期 F1 赛服共享高对比贴片美学。" }
];

/* ===== 文化史时间线 ===== */
const TIMELINE = [
  { year: "1907", title: "曼岛 TT：皮衣上场", tag: "moto", desc: "早期骑手以皮夹克、皮靴、皮革头饰与护目镜参赛，皮革成为摩托车防护的第一种专业材料。" },
  { year: "1913–1953", title: "拉链、Perfecto 与《飞车党》", tag: "moto", desc: "拉链夹克成熟，Schott Perfecto 618 经好莱坞银幕定格为机车反叛文化的图腾。" },
  { year: "1950s", title: "连体皮衣与尼龙雪服", tag: "origin", desc: "1950 年 Geoff Duke 在曼岛 TT 穿连体皮衣；1952 年 phenix 创立、Colmar Colò 赛服夺冬奥金牌；1955 年 phenix 首件尼龙雪服问世。" },
  { year: "1959–1965", title: "日本厂牌登上世界赛场", tag: "origin", desc: "ellesse 创立；本田 1959 首战曼岛 TT、1964 进入 F1、1965 墨西哥站夺 F1 首胜；雅马哈 1961 首登世界 GP。" },
  { year: "1970s", title: "功能与时尚合流", tag: "ski", desc: "成套与连体滑雪服普及，ellesse Jet Ski Pants 外露 logo，1974 年绗缝夹克问世并随意大利「蓝色雪崩」走向国际；1975 年 FIA 首次规定 F1 赛服须防火；phenix 1979 率先使用 Gore-Tex。" },
  { year: "1976–1979", title: "劳达火灾与 Nomex 时代", tag: "f1", desc: "1976 年纽博格林火灾事故推动芳纶防火服普及，1979 年五层 Nomex 赛服登场，安全防护成为 F1 装备核心。" },
  { year: "1980s", title: "霓虹、色块与赞助贴片", tag: "ski", desc: "FILA 1981 年推出 SNOW TIME；ellesse 在 1980–82 年同时为 10 支高山滑雪国家队提供比赛服，与 F1 赛服共享高饱和色块、斜切拼贴与胸前贴片的赛场识别语言；phenix FORMULA 与 Bogner Formula W 把雪场变成时尚舞台。" },
  { year: "1990s", title: "驼峰、滑块与日本中古黄金期", tag: "moto", desc: "MotoGP 皮衣加入背部驼峰与膝部滑块；Alberto Tomba 身着 FILA 比赛服成为阿尔卑斯赛场标志；ASICS 黑银滑雪服、phenix 与 Goldwin 的 90 年代机能装备成为今日复古收藏热点。" },
  { year: "1995–2018", title: "气囊进入赛道", tag: "moto", desc: "1995 年 Lino Dainese 画下 D-air® 雏形，2000 年展示原型，2007 年瓦伦西亚首次赛场触发；2009 年 Alpinestars Tech-Air® 登陆 MotoGP；2018 年 FIM 强制 MotoGP 赛车服配备气囊。" },
  { year: "2020s", title: "跨界与体系化", tag: "f1", desc: "FIA 8856-2018 提升防火标准；Alpinestars RSRV、F1 × 时装联名、Perfect Moment × Alpine F1 让赛车服语言彻底进入日常与雪场。" }
];

/* ===== 文化专栏 ===== */
const ESSAYS = [
  {
    id: "ellesse-national-teams",
    title: "一支箭头的国际路线：ellesse 与国家队滑雪服（1969–1998）",
    subtitle: "从佩鲁贾裁缝铺、意大利「蓝色雪崩」到十国国家队与长野金牌",
    date: "2026-12-29",
    readTime: "9 分钟",
    tags: ["ellesse", "滑雪服", "国家队", "赞助文化", "Valanga Azzurra"],
    excerpt: "ellesse 的国际化不是从网球或时装周开始，而是从雪道上的国家队队服开始：先是意大利「蓝色雪崩」，随后是 1980–82 年同时赞助 10 支高山滑雪国家队，再到 1998 年长野冬奥法国队的滑降金牌。",
    content: `
      <p>如果把滑雪服史看作一部国际迁徙史，ellesse 的路线尤其清晰：它从意大利佩鲁贾的一间裁缝铺出发，先穿上意大利国家队的赛道，再进入十支国家的雪场，最后在 1998 年长野冬奥会随法国选手登上最高领奖台。一支斜向的「箭头」标志，也因此成为 1970–90 年代高山滑雪最醒目的视觉记忆之一。</p>
      <h2>起源：一支箭头的第一次国际亮相</h2>
      <p>1959 年，Leonardo Servadio 创立 ellesse；1967 年公司迁至佩鲁贾并设厂。真正推动它国际化的，是 1970 年代与意大利高山滑雪国家队的合作。关于首次赞助年份，公开资料有 <strong>1969</strong> 与 <strong>1974</strong> 两说：1969/70 赛季，Gustav Thöni 在 Val d'Isère 赢得大回转世界杯首胜，并最终拿下该赛季大回转水晶球；1974 年，ellesse 推出绗缝滑雪夹克，Thöni 又在圣莫里茨世锦赛包揽大回转与回转双金。</p>
      <p>由 Mario Cotelli 执教、Thöni 与 Piero Gros 领衔的意大利男子高山滑雪队，在 <strong>1974 年 1 月 7 日</strong>的贝希特斯加登大回转中包揽前五。这个场面被永久称为「<strong>蓝色雪崩</strong>」（Valanga Azzurra，资料中也常误拼为 Azzura）。它让意大利竞速雪服的色块、标识与贴身剪裁成为世界雪场的新坐标，也让 ellesse 从一家地方工厂变成国际赛场上的可见品牌。</p>
      <h2>巅峰：1980–1982，十支国家队同时上场</h2>
      <p>1980 年代初是 ellesse 与国家队的「蜜月期」。品牌通史将十国赞助的时间明确记为 <strong>1980–1982</strong>；David Pearson 的回忆则概括为「1980 年代某一时期」。两种说法并不矛盾：它描述的是同一轮覆盖多个大洲高山滑雪强队的赞助网络。</p>
      <dl class="spec-table">
        <div class="spec-row"><dt>西欧</dt><dd>西德、意大利、瑞士、荷兰、比利时、卢森堡</dd></div>
        <div class="spec-row"><dt>北欧</dt><dd>挪威</dd></div>
        <div class="spec-row"><dt>北美</dt><dd>加拿大</dd></div>
        <div class="spec-row"><dt>东欧</dt><dd>苏联、保加利亚</dd></div>
      </dl>
      <blockquote>
        <p>「In the 1970s it sponsored the Valanga Azzurra, the Italian national ski team … At one point in the 1980s it was the official supplier to 10 national ski teams.」</p>
        <p>—— David Pearson，曾任 Pentland 全球品牌负责人，负责 Speedo、ellesse 与 Berghaus 等品牌</p>
      </blockquote>
      <p>这轮赞助的商业意义不止于「让更多人看见」。当一支队伍穿上统一的 ellesse 比赛服，品牌标识、胸前徽章阵列与高对比色块就会在高速滑行、电视转播和终点照片中反复出现；它把<strong>功能装备</strong>变成了一套可远距离读取的<strong>国家与品牌身份系统</strong>。这与同期 F1 赛服依靠色块、号码和赞助贴片建立视觉识别的逻辑高度相似。</p>
      <h2>卢森堡的例外：Marc Girardelli</h2>
      <p>十国名单中的卢森堡，走出了 1980 年代最全能的滑雪选手之一 Marc Girardelli。他 1976 年起代表卢森堡参赛，1987 年首夺世锦赛全能金牌，1989 年在 Vail 再夺全能金牌，并在 1988–89 赛季末赢得世界杯总冠军。一些品牌通史把这段经历简写为「1988、1989 年两夺世界冠军」；更精确的表述是：<strong>1989 年世界杯总冠军 + 世锦赛全能冠军</strong>，其世锦赛首金则来自 1987 年。</p>
      <h2>九十年代：从法国、斯洛文尼亚到长野金牌</h2>
      <p>意大利本土的赞助体系告一段落后，ellesse 的国家队合作转向<strong>法国与斯洛文尼亚</strong>。1998 年长野冬奥会，法国选手 <strong>Jean-Luc Crétier</strong> 身穿 ellesse 夺得男子滑降金牌。这是品牌国家队赞助史上最具体、最不可替代的一枚奥运记忆：一件雪服不仅参与塑造视觉风格，也真正伴随车手站上最高领奖台。</p>
      <h2>它和 F1 赛车服有什么关系？</h2>
      <p>ellesse 并非 F1 防火赛车服制造商，但品牌通史记载它曾与 Alain Prost、蒙特卡洛大奖赛及 1982 年意大利足球队场外服装合作。它与赛车服文化的连接，不是防火芳纶技术，而是<strong>赞助时代的视觉语法</strong>：外露 logo、国家队色块、胸前贴片、号码与徽标阵列，都在高速运动中解决同一个问题——让观众在一瞬间认出「谁穿着什么」。</p>
      <p>这也是为什么 ellesse 会出现在本站的「机车服文化志」里：从滑雪国家队到 F1 围场，再到今日 Vintage 雪服收藏，速度装备的审美从来不止由材料决定，也由谁穿着它、在哪个镜头前被看见决定。</p>
      <h2>史料校注与来源</h2>
      <ul>
        <li><a href="https://ellesse.com/pages/about-us" target="_blank" rel="noopener noreferrer">ellesse 官网 About Us</a>：确认品牌官方定位与产品线，但未公开完整国家队编年表。</li>
        <li><a href="https://www.davidcpearson.co.uk/blog.cfm?blogID=329" target="_blank" rel="noopener noreferrer">David Pearson · Sponsorship</a>：曾任 Pentland 全球品牌负责人，一手回忆 ellesse 赞助 Valanga Azzurra 与十国国家队，是十国名单最直接的来源。</li>
        <li><a href="https://karpatyfans.at.ua/publ/3-1-0-7" target="_blank" rel="noopener noreferrer">ellesse 品牌通史（karpatyfans 转载）</a>：记载 1974 年绗缝夹克、1980–1982 十国名单、1990 年代法国/斯洛文尼亚队与 1998 年 Crétier 金牌。</li>
        <li><a href="https://www.fis-ski.com/alpine-skiing/news/2018-19/50-years-marc-girardelli-fis-alpine-xlsqwfs0e38" target="_blank" rel="noopener noreferrer">FIS · 50 years Marc Girardelli</a>：校正 Girardelli 的世界杯与世锦赛冠军年份。</li>
        <li><a href="https://en.sportnews.bz/artikel/wintersport/ski-alpin/ein-mythos-wird-50-die-valanga-azzurra" target="_blank" rel="noopener noreferrer">Sportnews.bz · A myth turns 50: The Valanga Azzurra</a>：确认「蓝色雪崩」得名于 1974 年 1 月 7 日贝希特斯加登大回转。</li>
      </ul>
    `
  },
  {
    id: "phenix-line300-jean-alesi",
    title: "Vintage 90s PHENIX LINE300：让·阿莱西的 F1 赛车线雪服",
    subtitle: "日本制、环形拉头与短款 bomber 竞速版型",
    date: "2026-12-28",
    readTime: "5 分钟",
    tags: ["phenix", "Vintage 90s", "Jean Alesi", "滑雪服"],
    excerpt: "一件带着 Jean Alesi 让·阿莱西标识、LINE300 专属拉头与巴西徽章的日本制 PHENIX 雪服，把 1990 年代 F1 赛车线的色彩、贴片和竞速剪裁完整地留在了布料上。",
    content: `
      <p>这件 <strong>PHENIX LINE300 Jean Alesi F1 联名滑雪服</strong>，是日本老牌 PHENIX 菲尼克斯在 Vintage 90s 时期留下的赛车线标本。按藏品本体标签与现有描述，它对应传奇法国 F1 车手 <strong>Jean Alesi（让·阿莱西）</strong>的赛车线联名系列：阿莱西在 1990 年代效力法拉利，并于 1995 年加拿大站赢得个人首场 F1 分站冠军，是那一代车迷最鲜明的红色记忆之一。</p>
      <figure class="article-gallery">
        <img src="assets/img/phenix-line300-jean-alesi-wearing-01.jpg" alt="人物穿着 PHENIX LINE300 Jean Alesi 红白蓝赛车色滑雪服">
        <img src="assets/img/phenix-line300-jean-alesi-detail-02.jpg" alt="PHENIX LINE300 Jean Alesi 雪服拉头、徽章与配色细节">
        <figcaption>左：PHENIX LINE300 Jean Alesi 赛车色雪服人物穿着图；右：雪服拉头、徽章与配色细节。图片由用户提供。</figcaption>
      </figure>
      <figure class="article-gallery">
        <img src="assets/img/classics/jean-alesi-1995.jpg" alt="Jean Alesi 1995 年驾驶法拉利 412T2，身穿红色 F1 赛服">
        <figcaption>Jean Alesi 1995 年加拿大站夺冠时的法拉利赛服与 27 号 412T2。图片：Rick Dikeman / CC BY-SA 3.0 / Wikimedia Commons</figcaption>
      </figure>
      <h2>为什么它像一件 F1 赛车服？</h2>
      <p>整件衣服最醒目的不是某个大 logo，而是一套完整的<strong>竞速配色系统</strong>：白、蓝、红、粉与黄被切成大块斜向色面，左胸、肩部与袖口排列着 PHENIX、LINE300、车手名与赛车风徽章布标。它们的作用与 F1 连体赛服上的赞助贴片相同——在高速运动中建立识别度，也把车手、车队与赞助商组织成一套可远距离读取的视觉编码。</p>
      <h2>版型与五金：90 年代日本雪服的实用主义</h2>
      <p>它采用短款 <strong>bomber 竞速版型</strong>，立领负责防风，下摆松紧负责收腰，避免雪场活动时衣摆上移；肩线、袖型与胸前比例明显受到机车夹克和赛车服影响，而不是传统滑雪服的宽松轮廓。LINE300 专属拉头带有<strong>环形大拉环</strong>，戴滑雪手套也能快速拉动；PHENIX 刻印长方形拉片、原配按扣与赛车风徽章布标共同构成了这件藏品的识别细节。</p>
      <h2>从 F1 围场到雪道</h2>
      <p>1990 年代正是 F1 赛车服、MotoGP 连体皮衣与竞速滑雪服共享高饱和色块和贴片美学的年代。PHENIX 把 FORMULA 竞速线、日本制版型与车手联名元素放进一件短款雪服，等于是把「围场视觉」翻译成了「雪场装备」。今天回看，它不仅是一件复古雪服，也是研究 F1 赛车服设计如何外溢到冬季运动的一个清晰切片。</p>
      <blockquote><p>藏品说明依据用户提供的实物描述与图片整理；具体生产年份、联名授权范围与型号细节，仍应以品牌档案、原始吊牌和同期目录为准。</p></blockquote>
    `
  },
  {
    id: "yamaha-marlboro-livery",
    title: "从 Speed Block 到 Marlboro Yamaha：机车服上的两种雅马哈",
    subtitle: "黄黑几何与红白贴片，记录了 1970–90 年代赛道视觉的转向",
    date: "2026-12-28",
    readTime: "6 分钟",
    tags: ["Yamaha", "Marlboro", "机车服", "涂装文化"],
    excerpt: "Kenny Roberts 的黄黑 Speed Block 与 Eddie Lawson、Wayne Rainey 的红白厂队服，是雅马哈 Vintage 机车服最重要的两条收藏线索；它们也见证了赛事赞助如何改变一件皮衣的视觉结构。",
    content: `
      <p>如果说 Schott Perfecto 代表了机车夹克的文化符号，那么 1970–90 年代的雅马哈厂队皮衣，就是<strong>竞技机车服</strong>最鲜明的时代标本。它们可以大致分成两种视觉体系：以 Kenny Roberts 为代表的黄黑 <strong>Speed Block / Chain Block</strong>，以及以 Eddie Lawson、Wayne Rainey 为代表的 <strong>Marlboro Yamaha 红白涂装</strong>。</p>
      <figure class="article-gallery">
        <img src="assets/img/classics/yamaha-yzr500-1978.jpg" alt="1978 年 Yamaha YZR500 OW35K 黄黑 Speed Block 涂装">
        <img src="assets/img/classics/kenny-roberts-1978.jpg" alt="Kenny Roberts 身穿 Yamaha 厂队皮衣">
        <figcaption>左：1978 年 YZR500 OW35K 黄黑 Speed Block（Rikita / CC BY-SA 3.0）；右：Kenny Roberts 身穿 Yamaha 厂队皮衣的同期赛场照，为 PJ1 红白涂装赛季（Steve Ginn / CC BY 3.0）。均来自 Wikimedia Commons。</figcaption>
      </figure>
      <h2>Speed Block：让车手成为移动的商标</h2>
      <p>1970 年代初，美国雅马哈为了在欧美品牌环伺的北美市场提高辨识度，把黄色底色与黑色链块图案组合在一起。1978 年 Kenny Roberts 驾驶 YZR500 进入世界 GP，黄黑 Chain Block 与队友 Johnny Cecotto 的白红 Speed Block 同场出现；Roberts 随后完成 1978–1980 年 500cc 三连冠，也让这套几何图案从车身延伸到皮衣、头盔与车队夹克。</p>
      <p>这类机车服的设计逻辑非常直接：用大面积高对比色块让车手在高速画面和看台远处被认出，再把号码、车队徽标与次级赞助商标识嵌入色块之间。服装在这里不是装饰，而是整车涂装的延伸。</p>
      <h2>Marlboro Yamaha：赞助体系接管了版面</h2>
      <p>进入 1980 年代，烟草赞助成为世界摩托车锦标赛的重要资金来源，Yamaha 车队也出现了以红白为主、配合 Marlboro 视觉识别的厂队涂装。Eddie Lawson 在 1984、1986、1988 年三夺 500cc 世界冠军，Wayne Rainey 又在 1990–1992 年实现三连冠，红白赛车与连体皮衣由此成为一代车迷的共同记忆。</p>
      <p>与 Speed Block 相比，这一时期的机车服版面更强调<strong>等级与秩序</strong>：主赞助商占据胸腹与手臂最醒目的位置，次级标识按面积递减排列，车手号码和队徽则成为视觉锚点。今天 Vintage 市场上一条完整皮衣的价值，往往就取决于这些贴片是否齐全、是否属于正确赛季。</p>
      <figure class="article-gallery">
        <img src="assets/img/classics/wayne-rainey-1992.jpg" alt="Wayne Rainey 1992 年日本大奖赛 1 号红白涂装">
        <figcaption>Wayne Rainey 1992 年日本大奖赛，1 号红白 Marlboro Yamaha 涂装与连体皮衣（Rikita / CC BY-SA 3.0 / Wikimedia Commons）。</figcaption>
      </figure>
      <h2>收藏时看什么？</h2>
      <ul>
        <li><strong>涂装体系：</strong>先判断是黄黑 Speed Block，还是红白赞助涂装，两者对应不同年代与车手。</li>
        <li><strong>贴片完整性：</strong>胸、肩、手臂与腿部的赞助商标识是否成组保存，比单纯看面料更关键。</li>
        <li><strong>版型与护具：</strong>1980 年代连体皮衣的驼峰、肩部皮革拼接与膝部滑块，反映了当时的空气动力学与防护理念。</li>
        <li><strong>使用痕迹：</strong>皮革自然形成的褶皱与光泽，是赛道服独有的“穿着履历”，但修补与换标也会影响藏品判断。</li>
      </ul>
      <blockquote><p>Marlboro Yamaha 在此作为赛事赞助与视觉文化档案被记录，不代表任何烟草产品推广。</p></blockquote>
    `
  },
  {
    id: "why-one-piece",
    title: "为什么赛车服都是连体的？",
    subtitle: "从减少卷入风险，到塑造一整套速度美学",
    date: "2026-12-28",
    readTime: "6 分钟",
    tags: ["结构设计", "防护", "文化"],
    excerpt: "连体不是为了好看，而是为了在事故里少一层可能松开、卷进车轮或掀起的布料；但正是这种极端的功能约束，创造了赛车服最鲜明的视觉轮廓。",
    content: `
      <p>把 F1 赛车服、MotoGP 连体皮衣和 1980 年代竞速连体雪服摆在一起，第一眼就能发现它们共享同一个轮廓：从领口到脚踝一气呵成，腰部没有断点。这不是巧合，而是三条运动在各自的安全需求下收敛出的相似答案。</p>
      <h2>功能先于审美</h2>
      <p>在摩托车高速摔车时，分体夹克可能被掀起、卷入车轮，裤腰与衣摆之间也会成为摩擦与寒风侵入的缺口。1950 年杰夫·杜克在曼岛 TT 采用连体皮衣后，这个形制很快成为竞技标准。F1 的连体 Nomex 服同样为了减少皮肤暴露、避免衣物在座舱内勾挂，并保持救援时拖拽的完整性。</p>
      <p>高山速降滑雪服的逻辑接近：高速过弯、摔倒后连续翻滚，连体或高腰背带结构能防止雪从腰部灌入，也让贴身剪裁与护膝定位更稳定。</p>
      <h2>约束如何变成风格</h2>
      <p>一旦「一整块布」成为共同画布，设计语言便自然趋同：用斜切色块划分肩、胸、腰、腿，用对称或错位的条纹引导视线，用胸前矩形贴片承载赞助商与队徽。F1 赛车服上的功能分区，到了滑雪服上就变成了荧光撞色；摩托车皮衣上的护肩与驼峰，则成了力量感的造型来源。</p>
      <blockquote><p>速度美学并不凭空诞生，它常常是安全规则与商业标识共同挤出来的形状。</p></blockquote>
      <h2>从赛道到街头</h2>
      <p>今天，连体廓形已不再只属于赛场：City Boy 与复古雪圈把 80 年代连体雪服当作造型单品，F1 联名系列把 driver suit 的贴片与条纹移植到机能夹克上。理解「为什么连体」，也就理解了这套视觉体系真正的来处。</p>
    `
  },
  {
    id: "fia-nomex",
    title: "700℃ 与 12 秒：F1 赛车服的生死刻度",
    subtitle: "一块布如何决定车手能否走出火场",
    date: "2026-12-27",
    readTime: "7 分钟",
    tags: ["F1", "安全法规", "材料"],
    excerpt: "FIA 8856-2018 把「耐燃 12 秒」写进规则，也把内衣、头巾、袜子一并纳入测试。赛车服不是制服，而是一件被精密计算过的逃生工具。",
    content: `
      <p>1950 年代的 F1 车手穿短袖衬衫、休闲夹克甚至领结上场；1975 年，FIA 才第一次要求赛车服具备防火能力。改变这一切的，是 1976 年尼基·劳达在纽博格林的火灾，以及 1979 年他穿上的五层 Nomex 赛服。</p>
      <h2>杜邦 Nomex 与多层结构</h2>
      <p>Nomex 是杜邦开发的间位芳纶纤维，最初用于宇航服，遇火不熔融、不滴落，能碳化形成隔热层。现代 F1 赛服通常由三至四层构成：外层阻燃 Nomex 织物，中间抗静电层，内层耐磨亲肤的芳纶衬里。缝线、拉链、弹力面板与热转印标识必须与主面料同等级阻燃，否则一处接缝失效就会让整套防护形同虚设。</p>
      <h2>12 秒意味着什么</h2>
      <p>现行 FIA 8856-2018 标准自 2020 年起在 F1、FE、WRC、WEC 等赛事强制执行：赛服须在 700℃ 火焰下提供至少 12 秒保护（此前为 10 秒），鞋与手套 11 秒，手套掌心 8 秒；内衣、防火头巾与袜子首次被纳入测试，须耐燃 5 秒以上。传热测试则以 1000℃ 燃烧器测量热量穿透至最内层、升温 24℃ 所需的时间。</p>
      <p>2020 年巴林大奖赛，罗曼·格罗斯让的赛车穿过护栏后起火，他在火球中滞留近 20 秒，仅手部轻度灼伤。除了 Halo 与赛道救援，整套符合新规的 Alpinestars 防火装备功不可没。</p>
      <h2>轻量化与热管理</h2>
      <p>早期赛服重约 1.5–2 公斤，如今已降到约 750 克。座舱温度可达 50℃，车手一场比赛流失数公斤汗水，因此透气分区、手臂与肘部的薄型面料、印刷取代刺绣的赞助标识，都服务于同一目标：在极限高温下，把防护与体重同时压到最低。</p>
    `
  },
  {
    id: "cafe-racer-leather",
    title: "Café Racer：一件皮衣如何变成反叛的制服",
    subtitle: "从伦敦 Ace Café 到摇滚舞台的百年机车服",
    date: "2026-12-26",
    readTime: "6 分钟",
    tags: ["机车文化", "皮衣", "Café Racer"],
    excerpt: "1950 年代伦敦年轻人把点唱机的一首歌当作计时器，在咖啡馆之间往返飙车。低把手、紧身皮衣与斜拉链，从此成了「不服从」的剪影。",
    content: `
      <p>Café Racer 诞生于 1950 年代伦敦的 Ace Café 与 Busy Bee Café。年轻人把 Triumph、Norton、BSA 拆到只剩骨架，换上分离低把手、细长油箱与单人座垫，为的是在点唱机放完一首歌之前冲到下一个路口再折返。速度是仪式，皮衣是入场券。</p>
      <h2>英伦剪裁与美式厚重</h2>
      <p>英式 Café Racer 偏向修身短款：Lewis Leathers 用厚皮革与 1958 年的 Lightning No.391 夹克塑造利落线条，Aero Leather 的 Cafe Racer 款以直立翻领、紧袖口方便趴低骑行。美式传统则更厚重，Schott Perfecto 的宽翻领、斜拉链与沉甸甸的 Talon 五金，在 1953 年《飞车党》之后成了全球反叛青年共同的符号。</p>
      <h2>从摇滚到日常</h2>
      <p>1960 年代 Mods 与 Rocker 的街头冲突、1970 年代 Ramones 的皮衣制服、1980 年代《终结者》的墨镜皮衣，一步步把机车皮衣从「骑车穿的东西」变成「表达态度的东西」。马皮随穿着产生的褶皱与光泽（patina），甚至被视作个人履历的一部分。</p>
      <h2>当街头风格回流向赛道</h2>
      <p>有意思的是，这条影响是双向的：复古骑行热让手工皮衣重新流行，而现代 MotoGP 的袋鼠皮、钛合金护肩与气囊技术，又不断被下放到城市骑行夹克中。今天的骑士衣柜里，往往同时挂着一件 Perfecto 风格的复古夹克和一件带 CE 护具的机能骑行服。</p>
    `
  },
  {
    id: "racing-graphics",
    title: "赞助商贴片的美学：一块布上的商业与身份",
    subtitle: "为什么赛车服与滑雪服都长满了矩形 logo",
    date: "2026-12-25",
    readTime: "5 分钟",
    tags: ["视觉文化", "涂装", "设计"],
    excerpt: "胸前与大腿上的矩形贴片看似杂乱，实则有一套严密的排版逻辑：它们既是车队经费的来源，也是速度年代最独特的平面设计。",
    content: `
      <p>把 1980 年代的 phenix 挪威高山滑雪队赛服、ellesse 滑雪夹克与同期 F1 赛车服并排看，会发现一个惊人相似之处：胸前、袖口、大腿整齐排列着大小不一的矩形色块与字标。这种「贴片美学」并不是谁抄了谁，而是三项运动共享的赞助机制在布料上的投影。</p>
      <h2>商业逻辑决定版面</h2>
      <p>顶级赛车与滑雪队需要巨额经费，车身、雪板与赛服便成为最显眼的广告位。主赞助商占据胸腹大面积区域，次级赞助商按级别排布在袖子、肩部与腿部；车队徽标与制造商标识则固定在领口、左胸等可见位置。为了避免破坏整体识别度，设计师把杂乱的商业信息组织成对称、带节奏的色块阵列。</p>
      <h2>从 ellesse 到 F1 联名</h2>
      <p>ellesse 在 1970 年代率先把商标外露当作设计元素，让 logo 本身成为视觉主体；FILA 则以竖条纹、红白蓝配色与大面积色块组织赛场识别，1981 年 SNOW TIME 之后这套语言在 Tomba 的比赛服上被推到极致；雅马哈的 speed block 把色块变成品牌识别；F1 车队则用热转印把赞助标识直接印在防火外层上以减轻重量。到了 2020 年代，Perfect Moment × Alpine F1 的 Race Track Ski Suit 甚至把「贴片位置」当作复古符号来复刻，只是换成了更干净的几何留白。</p>
      <blockquote><p>当一块布同时要防火、要减速、要拉赞助、要被镜头认出，它便不可避免地成为一件平面设计作品。</p></blockquote>
      <h2>收藏者的眼光</h2>
      <p>今天中古市场上，一件 80–90 年代队服的价值往往取决于年代、国家队/车队背景、贴片完整度与配色稀有度。那些曾经代表商业合作的矩形，如今反倒成了最迷人的时代印记。</p>
    `
  },
  {
    id: "japan-vs-italy",
    title: "日本机能与意大利剪裁：两大机车服体系对照",
    subtitle: "phenix / GW SPORT / ASICS 与 ellesse / Alpinestars / Dainese",
    date: "2026-12-24",
    readTime: "6 分钟",
    tags: ["工艺", "品牌比较", "日本", "意大利"],
    excerpt: "一边是分区面料、精密缝制与克制的工程理性，一边是立体版型、色彩魄力与竞技时尚感——两种制造哲学，共同定义了现代速度装备。",
    content: `
      <p>机车服与竞速雪服的版图上，日本与意大利长期各占一半江山。它们并非简单的「谁更好」，而是从不同的产业土壤里长出的两套解法。</p>
      <h2>日本：把功能拆到毫米</h2>
      <p>phenix 的一件滑雪服，肩部内层可能同时使用五种面料——这一块要弹性、那一块要透气、另一块要耐磨。1980 年代 phenix 就建立了上百人的基础研发中心，至今仍保留资深版师手工打版。GW SPORT 的 C.A.S.E. 理念与 Goldwin 的滑雪工艺一脉相承，把防水透湿、通风、穿脱便利性系统化。ASICS 的 90 年代黑银滑雪套装，则把运动科学带来的贴合感转化成利落轮廓。</p>
      <h2>意大利：把速度做成造型</h2>
      <p>ellesse 从裁缝家庭出身，敢把商标穿在外面、敢把滑雪裤做成喇叭形；FILA 从比耶拉的百年纺织厂出发，把面料工艺、竖条纹与 Tomba 年代的赛场配色沉淀为冰雪装备资产；Alpinestars 从阿尔卑斯山脚的皮革工坊起步，把滑雪靴、越野靴、F1 赛服与高级时尚联名连成一条线；Dainese 用驼峰与 D-Air® 气囊重新定义了赛道皮衣，也始终保持鲜明的意式线条。意大利体系更愿意让装备「被看见」。</p>
      <h2>交汇处：当代赛车服</h2>
      <p>今天的顶级装备越来越难用国别切分：日本品牌强化视觉与街头表达，意大利品牌深耕材料与传感器，F1 与 MotoGP 的队服则由跨国团队共同完成。但回看 phenix 的 FORMULA、GW SPORT 的红色尼龙夹克与 ellesse 的 Jet Ski Pants，那份各自鲜明的性格，恰恰是装备文化最值得收藏的部分。</p>
    `
  }
];
