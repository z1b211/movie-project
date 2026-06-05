const moviesData = [
    {
        id: 1,
        title: "蜘蛛侠：纵横宇宙",
        year: 2024,
        rating: 9.3,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Spider-Man%20animated%20movie%20poster%20colorful%20action%20hero&image_size=portrait_4_3",
        synopsis: "迈尔斯·莫拉莱斯与关·史黛西重聚，二人穿梭多元宇宙。当他们与其他蜘蛛侠联手对抗威胁所有现实的强敌时，迈尔斯发现自己与其他蜘蛛侠产生分歧，必须重新审视英雄的含义，否则将面临失去一切的风险。",
        director: "乔伊姆·多斯·桑托斯",
        duration: "140分钟",
        tags: ["超级英雄", "动作", "冒险", "家庭"]
    },
    {
        id: 2,
        title: "奥本海默",
        year: 2023,
        rating: 8.5,
        category: "剧情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Oppenheimer%20movie%20poster%20dramatic%20scientist%20atomic%20bomb&image_size=portrait_4_3",
        synopsis: "影片讲述美国'原子弹之父'罗伯特·奥本海默在二战期间领导曼哈顿计划，成功研制出世界上第一颗原子弹的故事。影片深入探讨了奥本海默的天才、野心、恐惧以及他对人类命运的深刻思考，展现了他内心的挣扎与矛盾。",
        director: "克里斯托弗·诺兰",
        duration: "180分钟",
        tags: ["传记", "历史", "战争", "人性"]
    },
    {
        id: 3,
        title: "精灵宝可梦：大侦探皮卡丘",
        year: 2022,
        rating: 7.8,
        category: "喜剧",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=detective%20pikachu%20movie%20poster%20cute%20pokemon%20city&image_size=portrait_4_3",
        synopsis: "一名男孩来到莱姆市寻找失踪的父亲，意外与父亲的前搭档大侦探皮卡丘相遇。他们组队揭开一个惊天阴谋，过程中发现了人类与宝可梦和谐共存的秘密，经历了充满欢笑与感动的冒险旅程。",
        director: "罗伯·莱特曼",
        duration: "105分钟",
        tags: ["奇幻", "冒险", "家庭", "搞笑"]
    },
    {
        id: 4,
        title: "巨齿鲨2：深渊",
        year: 2023,
        rating: 7.2,
        category: "动作",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Meg%20shark%20movie%20poster%20deep%20sea%20monster%20action&image_size=portrait_4_3",
        synopsis: "乔纳斯·泰勒与研究团队潜入海底深渊，意外发现一个前所未知的生态系统，必须面对史前巨兽巨齿鲨的威胁，展开一场惊心动魄的生存之战，同时探索深海的秘密。",
        director: "本·维特利",
        duration: "123分钟",
        tags: ["科幻", "惊悚", "冒险", "灾难"]
    },
    {
        id: 5,
        title: "蜘蛛侠：平行宇宙",
        year: 2021,
        rating: 8.4,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Spider-Man%20into%20the%20spiderverse%20animated%20poster%20colorful&image_size=portrait_4_3",
        synopsis: "迈尔斯·莫拉莱斯意外被放射性蜘蛛咬伤，获得了蜘蛛侠的能力。当他发现多元宇宙的存在后，必须与来自不同宇宙的蜘蛛侠联手，共同对抗威胁所有现实的敌人，同时学会接受自己的命运。",
        director: "鲍勃·佩尔西凯蒂",
        duration: "117分钟",
        tags: ["超级英雄", "动作", "冒险", "科幻"]
    },
    {
        id: 6,
        title: "黑豹",
        year: 2018,
        rating: 7.3,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Black%20Panther%20movie%20poster%20superhero%20african%20kingdom&image_size=portrait_4_3",
        synopsis: "特查拉在父亲去世后回到瓦坎达继承王位，却面临来自外部的挑战。他必须在保护国家的同时，面对自己的过去，成为真正的黑豹，守护瓦坎达的荣耀与未来。",
        director: "瑞恩·库格勒",
        duration: "134分钟",
        tags: ["超级英雄", "动作", "冒险", "科幻"]
    },
    {
        id: 7,
        title: "银翼杀手2049",
        year: 2017,
        rating: 8.1,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Blade%20Runner%202049%20movie%20poster%20cyberpunk%20futuristic&image_size=portrait_4_3",
        synopsis: "在2049年的洛杉矶，新一代银翼杀手K发现了一个秘密，这个秘密可能会使已经混乱的社会陷入混乱。他必须找到消失已久的前银翼杀手瑞克·戴克，一起揭开真相。",
        director: "丹尼斯·维伦纽瓦",
        duration: "164分钟",
        tags: ["赛博朋克", "科幻", "悬疑", "哲学"]
    },
    {
        id: 8,
        title: "盗梦空间",
        year: 2010,
        rating: 9.3,
        category: "悬疑",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Inception%20movie%20poster%20dream%20surreal%20city%20bending&image_size=portrait_4_3",
        synopsis: "道姆·柯布是一名专门从事意识深层盗窃的高手。他被给予一个机会来洗清自己的罪名，条件是完成一项几乎不可能的任务：在目标的潜意识中植入一个想法，在梦境与现实的边缘游走。",
        director: "克里斯托弗·诺兰",
        duration: "148分钟",
        tags: ["科幻", "悬疑", "动作", "心理"]
    },
    {
        id: 9,
        title: "速度与激情10",
        year: 2023,
        rating: 7.5,
        category: "动作",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fast%20and%20Furious%20movie%20poster%20racing%20cars%20action&image_size=portrait_4_3",
        synopsis: "多米尼克·托雷托和他的团队面临他们最致命的敌人：一个从过去阴影中走出的威胁，他发誓要为家人复仇。团队必须环游世界，阻止一场全球性的灾难，同时保护他们最珍视的家庭。",
        director: "路易斯·莱特里尔",
        duration: "141分钟",
        tags: ["动作", "犯罪", "家庭", "赛车"]
    },
    {
        id: 10,
        title: "泰坦尼克号",
        year: 1997,
        rating: 9.4,
        category: "爱情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Titanic%20movie%20poster%20ship%20romantic%20ocean&image_size=portrait_4_3",
        synopsis: "一段跨越阶级的爱情故事，发生在1912年泰坦尼克号豪华游轮上。杰克和露丝的爱情在这艘注定沉没的巨轮上绽放，成为永恒的经典。当灾难降临时，他们的爱情也面临着最严峻的考验。",
        director: "詹姆斯·卡梅隆",
        duration: "194分钟",
        tags: ["爱情", "灾难", "历史", "史诗"]
    },
    {
        id: 11,
        title: "星际穿越",
        year: 2014,
        rating: 9.4,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Interstellar%20movie%20poster%20space%20black%20hole%20astronaut&image_size=portrait_4_3",
        synopsis: "在不远的未来，地球环境恶化，人类面临灭绝危机。宇航员库珀穿越虫洞寻找适合人类居住的新家园，同时必须面对时间与空间的考验，做出最艰难的选择，在爱与科学之间寻找平衡。",
        director: "克里斯托弗·诺兰",
        duration: "169分钟",
        tags: ["科幻", "冒险", "家庭", "哲学"]
    },
    {
        id: 12,
        title: "疯狂动物城",
        year: 2016,
        rating: 9.2,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zootopia%20movie%20poster%20rabbit%20fox%20animated%20city&image_size=portrait_4_3",
        synopsis: "兔子朱迪来到动物城实现成为警察的梦想，却发现这个城市并不像表面那样和谐。她与狐狸尼克联手，揭开了一个威胁整个城市的阴谋，同时学会了理解与包容。",
        director: "拜伦·霍华德",
        duration: "108分钟",
        tags: ["喜剧", "冒险", "动物", "社会"]
    },
    {
        id: 13,
        title: "复仇者联盟：终局之战",
        year: 2019,
        rating: 9.0,
        category: "动作",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Avengers%20Endgame%20movie%20poster%20superheroes%20epic%20battle&image_size=portrait_4_3",
        synopsis: "超级英雄们集结，进行最终决战，逆转无限，拯救宇宙。在灭霸的响指后，世界陷入黑暗，复仇者们必须找到方法扭转一切，付出巨大的牺牲来恢复秩序。",
        director: "安东尼·罗素",
        duration: "181分钟",
        tags: ["超级英雄", "动作", "科幻", "史诗"]
    },
    {
        id: 14,
        title: "侏罗纪世界3",
        year: 2022,
        rating: 7.0,
        category: "动作",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jurassic%20World%20movie%20poster%20dinosaurs%20action%20adventure&image_size=portrait_4_3",
        synopsis: "恐龙在世界各地自由生活，人类必须学会与这些史前巨兽共存。当新的威胁出现时，老角色们必须重新联手，阻止一场全球性的灾难，寻找人类与恐龙和谐共存的方式。",
        director: "科林·特莱沃若",
        duration: "146分钟",
        tags: ["科幻", "冒险", "恐龙", "动作"]
    },
    {
        id: 15,
        title: "碟中谍7",
        year: 2023,
        rating: 8.2,
        category: "动作",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mission%20Impossible%20movie%20poster%20spy%20action%20thriller&image_size=portrait_4_3",
        synopsis: "伊森·亨特和他的团队面临最危险的任务，对抗一个神秘的敌人组织，阻止一场全球性的威胁。他们必须在世界各地展开行动，面对前所未有的挑战。",
        director: "克里斯托夫·麦奎里",
        duration: "163分钟",
        tags: ["动作", "间谍", "惊悚", "冒险"]
    },
    {
        id: 16,
        title: "你好，李焕英",
        year: 2021,
        rating: 8.8,
        category: "喜剧",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hello%20Li%20Huanying%20comedy%20movie%20poster%20chinese%20family&image_size=portrait_4_3",
        synopsis: "贾晓玲在母亲意外去世后，穿越回1981年，试图改变母亲的命运。在这个过程中，她重新认识了自己的母亲，也明白了母爱的伟大，在欢笑中收获了最深刻的感动。",
        director: "贾玲",
        duration: "128分钟",
        tags: ["喜剧", "亲情", "穿越", "感动"]
    },
    {
        id: 17,
        title: "西虹市首富",
        year: 2018,
        rating: 8.2,
        category: "喜剧",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hello%20Mr%20Billionaire%20comedy%20movie%20poster%20funny%20wealth&image_size=portrait_4_3",
        synopsis: "落魄守门员王多鱼意外获得巨额遗产，必须在30天内花光10亿才能继承更多财富。在这个过程中，他经历了金钱带来的种种诱惑，最终明白了人生真正的价值。",
        director: "闫非",
        duration: "118分钟",
        tags: ["喜剧", "荒诞", "金钱", "人性"]
    },
    {
        id: 18,
        title: "夏洛特烦恼",
        year: 2015,
        rating: 8.5,
        category: "喜剧",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Goodbye%20Mr%20Loser%20comedy%20movie%20poster%20chinese%20school&image_size=portrait_4_3",
        synopsis: "夏洛在梦中穿越回学生时代，重新体验青春，追求自己的女神，成为明星。在经历了一切之后，他最终明白珍惜眼前人的道理，学会了爱与被爱。",
        director: "闫非",
        duration: "104分钟",
        tags: ["喜剧", "穿越", "青春", "爱情"]
    },
    {
        id: 19,
        title: "流浪地球2",
        year: 2023,
        rating: 9.2,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wandering%20Earth%202%20movie%20poster%20space%20earth%20sci-fi&image_size=portrait_4_3",
        synopsis: "太阳即将毁灭，人类启动流浪地球计划，带着地球踏上寻找新家园的旅程。在这个过程中，无数人付出了巨大的牺牲，展现了人类的勇气与希望，以及对家园的执着守护。",
        director: "郭帆",
        duration: "173分钟",
        tags: ["科幻", "灾难", "人性", "史诗"]
    },
    {
        id: 20,
        title: "阿凡达：水之道",
        year: 2022,
        rating: 8.0,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Avatar%202%20movie%20poster%20blue%20aliens%20ocean%20world&image_size=portrait_4_3",
        synopsis: "杰克·萨利和妮特丽组建了家庭，他们必须为保护家人和家园而战。当人类重新返回潘多拉，带来新的威胁时，他们必须团结其他部落，共同守护这片美丽的星球。",
        director: "詹姆斯·卡梅隆",
        duration: "192分钟",
        tags: ["科幻", "冒险", "动作", "环保"]
    },
    {
        id: 21,
        title: "沙丘",
        year: 2021,
        rating: 8.1,
        category: "科幻",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dune%20movie%20poster%20desert%20planet%20sci-fi%20epic&image_size=portrait_4_3",
        synopsis: "保罗·亚崔迪家族被派往沙漠星球厄拉科斯，卷入了一场关于珍贵资源的战争。保罗必须面对自己的命运，成为带领人民走向光明的领袖，在权力与信仰间寻找平衡。",
        director: "丹尼斯·维伦纽瓦",
        duration: "155分钟",
        tags: ["科幻", "史诗", "奇幻", "政治"]
    },
    {
        id: 22,
        title: "消失的爱人",
        year: 2014,
        rating: 8.7,
        category: "悬疑",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gone%20Girl%20movie%20poster%20mystery%20thriller%20suspense&image_size=portrait_4_3",
        synopsis: "妻子在结婚五周年当天突然失踪，丈夫成为嫌疑人，真相逐渐浮出水面。随着调查深入，夫妻之间的秘密被一一揭开，展现了一段扭曲婚姻背后的惊人真相。",
        director: "大卫·芬奇",
        duration: "149分钟",
        tags: ["悬疑", "惊悚", "心理", "犯罪"]
    },
    {
        id: 23,
        title: "寄生虫",
        year: 2019,
        rating: 9.0,
        category: "悬疑",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Parasite%20movie%20poster%20korean%20thriller%20mystery&image_size=portrait_4_3",
        synopsis: "贫穷家庭通过精心策划，逐渐渗透到富裕家庭的生活中，引发了一系列意外事件。在阶级差距的巨大鸿沟面前，人性的光明与黑暗被彻底暴露，展现了社会的冷酷现实。",
        director: "奉俊昊",
        duration: "132分钟",
        tags: ["悬疑", "犯罪", "社会", "人性"]
    },
    {
        id: 24,
        title: "利刃出鞘",
        year: 2019,
        rating: 8.2,
        category: "悬疑",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Knives%20Out%20movie%20poster%20mystery%20detective%20whodunit&image_size=portrait_4_3",
        synopsis: "侦探布兰科调查一桩离奇的谋杀案，家庭成员之间的秘密逐渐揭开。在这场充满谎言与欺骗的调查中，真相远比想象中复杂，每个人都有自己的秘密与动机。",
        director: "莱恩·约翰逊",
        duration: "130分钟",
        tags: ["悬疑", "犯罪", "推理", "幽默"]
    },
    {
        id: 25,
        title: "爱在黎明破晓前",
        year: 1995,
        rating: 8.8,
        category: "爱情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Before%20Sunrise%20movie%20poster%20romantic%20love%20story&image_size=portrait_4_3",
        synopsis: "美国青年杰西和法国女孩塞琳在火车上相遇，共度浪漫的维也纳之夜。在一夜的交谈与漫步中，他们从相识到相知，在黎明到来之际，许下了重逢的约定。",
        director: "理查德·林克莱特",
        duration: "101分钟",
        tags: ["爱情", "浪漫", "文艺", "对话"]
    },
    {
        id: 26,
        title: "恋恋笔记本",
        year: 2004,
        rating: 8.5,
        category: "爱情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Notebook%20movie%20poster%20romantic%20love%20story%20vintage&image_size=portrait_4_3",
        synopsis: "一段跨越阶级的爱情，经历种种考验，最终在晚年重逢。当诺亚和艾莉的故事被一位老人在养老院中讲述时，真爱与记忆的主题感动了每一个人。",
        director: "尼克·卡萨维蒂",
        duration: "123分钟",
        tags: ["爱情", "浪漫", "经典", "感人"]
    },
    {
        id: 27,
        title: "爱",
        year: 2012,
        rating: 8.6,
        category: "爱情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Amour%20movie%20poster%20love%20old%20couple%20drama&image_size=portrait_4_3",
        synopsis: "一对老年夫妻在妻子患病后，面对疾病和衰老的考验，展现出深刻的爱情。乔治一直守护在安娜身边，用行动诠释了什么是真正的爱与陪伴，在生命的最后阶段依然相守。",
        director: "迈克尔·哈内克",
        duration: "127分钟",
        tags: ["爱情", "家庭", "老年", "生命"]
    },
    {
        id: 28,
        title: "寻梦环游记",
        year: 2017,
        rating: 9.1,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Coco%20movie%20poster%20animated%20disney%20mexico%20day%20of%20dead&image_size=portrait_4_3",
        synopsis: "男孩米格尔意外进入亡灵世界，踏上一段寻找祖先记忆的冒险之旅。在这个五彩斑斓的世界里，他发现了家族的秘密，也理解了家人与梦想的真谛，在爱与理解中完成了成长。",
        director: "李·昂克里奇",
        duration: "105分钟",
        tags: ["动画", "奇幻", "家庭", "音乐"]
    },
    {
        id: 29,
        title: "玩具总动员4",
        year: 2019,
        rating: 8.7,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Toy%20Story%204%20movie%20poster%20animated%20toys%20adventure&image_size=portrait_4_3",
        synopsis: "胡迪和他的朋友们踏上新的冒险，寻找自己的人生意义。在与新玩具和旧朋友的重逢中，胡迪必须面对自己的未来，做出一个改变一切的决定。",
        director: "乔什·库雷",
        duration: "100分钟",
        tags: ["动画", "冒险", "喜剧", "友情"]
    },
    {
        id: 30,
        title: "哪吒之魔童降世",
        year: 2019,
        rating: 8.9,
        category: "动画",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nezha%20animated%20movie%20poster%20chinese%20mythology%20fantasy&image_size=portrait_4_3",
        synopsis: "哪吒出生时被注入魔丸，面对命运的不公，他选择逆天而行，打破成见。在与敖丙的友情和与父母的亲情中，他最终找到了自己的道路，用行动证明了'我命由我不由天'。",
        director: "饺子",
        duration: "110分钟",
        tags: ["动画", "神话", "动作", "成长"]
    },
    {
        id: 31,
        title: "肖申克的救赎",
        year: 1994,
        rating: 9.7,
        category: "剧情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shawshank%20Redemption%20movie%20poster%20prison%20hope%20drama&image_size=portrait_4_3",
        synopsis: "银行家安迪被冤枉入狱，在监狱中他保持希望，最终通过自己的智慧获得自由。在漫长的铁窗岁月里，他与瑞德建立了深厚的友谊，用音乐和书籍点亮了囚徒们的生活。",
        director: "弗兰克·德拉邦特",
        duration: "142分钟",
        tags: ["剧情", "犯罪", "希望", "友谊"]
    },
    {
        id: 32,
        title: "阿甘正传",
        year: 1994,
        rating: 9.5,
        category: "剧情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Forrest%20Gump%20movie%20poster%20running%20life%20inspirational&image_size=portrait_4_3",
        synopsis: "智商只有75的阿甘，凭借自己的努力和善良，创造了不平凡的人生。他经历了美国历史的多个重要时刻，用单纯与坚持影响了身边的每一个人，最终找到了属于自己的幸福。",
        director: "罗伯特·泽米吉斯",
        duration: "142分钟",
        tags: ["剧情", "励志", "人生", "爱情"]
    },
    {
        id: 33,
        title: "辛德勒的名单",
        year: 1993,
        rating: 9.6,
        category: "剧情",
        poster: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Schindlers%20List%20movie%20poster%20holocaust%20drama%20black%20white&image_size=portrait_4_3",
        synopsis: "德国商人辛德勒在二战期间，挽救了1200名犹太人的生命。起初只是为了牟利，但在目睹了纳粹的暴行后，他决心用自己的工厂拯救更多的人，展现了人性中最伟大的光芒。",
        director: "史蒂文·斯皮尔伯格",
        duration: "195分钟",
        tags: ["历史", "战争", "人性", "救赎"]
    }
];

const newMoviesGrid = document.getElementById('newMoviesGrid');
const topMoviesGrid = document.getElementById('topMoviesGrid');
const movieModal = document.getElementById('movieModal');
const closeModal = document.getElementById('closeModal');
const modalPoster = document.getElementById('modalPoster');
const modalTitle = document.getElementById('modalTitle');
const modalRating = document.getElementById('modalRating');
const modalYear = document.getElementById('modalYear');
const modalDuration = document.getElementById('modalDuration');
const modalCategory = document.getElementById('modalCategory');
const modalDirector = document.getElementById('modalDirector');
const movieTags = document.getElementById('movieTags');
const modalSynopsis = document.getElementById('modalSynopsis');
const likeBtn = document.getElementById('likeBtn');
const favoriteBtn = document.getElementById('favoriteBtn');
const watchBtn = document.getElementById('watchBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const moviesSections = document.querySelectorAll('.movies-section');

let currentMovie = null;
let likedMovies = JSON.parse(localStorage.getItem('likedMovies') || '[]');
let favoritedMovies = JSON.parse(localStorage.getItem('favoritedMovies') || '[]');

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <div class="movie-poster" style="background-image: url('${movie.poster}')">
            <div class="movie-rating">
                <i class="fas fa-star"></i>
                <span>${movie.rating}</span>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-year">${movie.year}</p>
        </div>
    `;
    card.addEventListener('click', () => openModal(movie));
    return card;
}

function renderMovies(grid, movies) {
    grid.innerHTML = '';
    movies.forEach(movie => {
        const card = createMovieCard(movie);
        grid.appendChild(card);
    });
}

function showDefaultView() {
    moviesSections.forEach(section => section.style.display = 'block');
    
    const newMovies = [...moviesData].sort((a, b) => b.year - a.year).slice(0, 8);
    const topMovies = [...moviesData].sort((a, b) => b.rating - a.rating).slice(0, 8);
    
    renderMovies(newMoviesGrid, newMovies);
    renderMovies(topMoviesGrid, topMovies);
}

function showFilterView(movies) {
    moviesSections.forEach((section, index) => {
        if (index === 0) {
            section.style.display = 'block';
            const grid = section.querySelector('.movies-grid');
            grid.id = 'tempGrid';
            renderMovies(grid, movies);
        } else {
            section.style.display = 'none';
        }
    });
}

function openModal(movie) {
    currentMovie = movie;
    modalPoster.src = movie.poster;
    modalTitle.textContent = movie.title;
    modalRating.textContent = movie.rating;
    modalYear.textContent = movie.year;
    modalDuration.textContent = movie.duration;
    modalCategory.textContent = movie.category;
    modalDirector.textContent = movie.director;
    modalSynopsis.textContent = movie.synopsis;
    
    // 渲染标签
    movieTags.innerHTML = '';
    movie.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'movie-tag';
        tagElement.textContent = tag;
        movieTags.appendChild(tagElement);
    });
    
    updateLikeButton();
    updateFavoriteButton();
    
    movieModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModalHandler() {
    movieModal.classList.remove('show');
    document.body.style.overflow = '';
    currentMovie = null;
}

function updateLikeButton() {
    const isLiked = likedMovies.includes(currentMovie.id);
    likeBtn.classList.toggle('liked', isLiked);
    const icon = likeBtn.querySelector('i');
    icon.className = isLiked ? 'fas fa-heart' : 'far fa-heart';
}

function updateFavoriteButton() {
    const isFavorited = favoritedMovies.includes(currentMovie.id);
    favoriteBtn.classList.toggle('favorited', isFavorited);
    const icon = favoriteBtn.querySelector('i');
    icon.className = isFavorited ? 'fas fa-bookmark' : 'far fa-bookmark';
}

function showToast(message) {
    const toast = document.getElementById('modalToast');
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => {
        toast.style.opacity = '0';
    }, 2000);
}

function toggleLike() {
    if (!currentMovie) return;
    
    const index = likedMovies.indexOf(currentMovie.id);
    if (index > -1) {
        likedMovies.splice(index, 1);
        showToast('已从喜欢中移除');
    } else {
        likedMovies.push(currentMovie.id);
        showToast('已添加到喜欢');
    }
    localStorage.setItem('likedMovies', JSON.stringify(likedMovies));
    updateLikeButton();
    updateLikedList();
}

function toggleFavorite() {
    if (!currentMovie) return;
    
    const index = favoritedMovies.indexOf(currentMovie.id);
    if (index > -1) {
        favoritedMovies.splice(index, 1);
        showToast('已从收藏中移除');
    } else {
        favoritedMovies.push(currentMovie.id);
        showToast('已添加到收藏');
    }
    localStorage.setItem('favoritedMovies', JSON.stringify(favoritedMovies));
    updateFavoriteButton();
    updateFavoritesList();
}

function watchMovie() {
    window.open('https://www.xiaobao168.com/', '_blank');
}

function filterMovies(category) {
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (category === '全部') {
        newMoviesGrid.id = 'newMoviesGrid';
        showDefaultView();
    } else {
        const filtered = moviesData.filter(movie => movie.category === category);
        showFilterView(filtered);
    }
}

closeModal.addEventListener('click', closeModalHandler);

movieModal.addEventListener('click', (e) => {
    if (e.target === movieModal) {
        closeModalHandler();
    }
});

likeBtn.addEventListener('click', toggleLike);
favoriteBtn.addEventListener('click', toggleFavorite);
watchBtn.addEventListener('click', watchMovie);

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => filterMovies(btn.dataset.category));
});

showDefaultView();

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && movieModal.classList.contains('show')) {
        closeModalHandler();
    }
});

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function searchMovies() {
    const keyword = searchInput.value.trim().toLowerCase();
    
    if (!keyword) {
        showDefaultView();
        categoryBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector('.category-btn[data-category="全部"]').classList.add('active');
        return;
    }
    
    const filtered = moviesData.filter(movie => 
        movie.title.toLowerCase().includes(keyword) ||
        movie.director.toLowerCase().includes(keyword) ||
        movie.tags.some(tag => tag.toLowerCase().includes(keyword))
    );
    
    if (filtered.length > 0) {
        showFilterView(filtered);
        categoryBtns.forEach(btn => btn.classList.remove('active'));
    } else {
        newMoviesGrid.innerHTML = '<p style="color: #888; text-align: center; grid-column: 1/-1;">未找到相关电影</p>';
        topMoviesGrid.innerHTML = '';
        categoryBtns.forEach(btn => btn.classList.remove('active'));
    }
}

searchBtn.addEventListener('click', searchMovies);

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchMovies();
    }
});

// 页面切换功能
const navBtns = document.querySelectorAll('.nav-btn');
const moviesPage = document.getElementById('movies-page');
const likedPage = document.getElementById('liked-page');
const favoritesPage = document.getElementById('favorites-page');
const profilePage = document.getElementById('profile-page');

const likedMoviesGrid = document.getElementById('likedMoviesGrid');
const favoritesMoviesGrid = document.getElementById('favoritesMoviesGrid');
const likedEmpty = document.getElementById('likedEmpty');
const favoritesEmpty = document.getElementById('favoritesEmpty');

function renderLikedMovies() {
    likedMoviesGrid.innerHTML = '';
    const likedData = moviesData.filter(movie => likedMovies.includes(movie.id));
    
    if (likedData.length === 0) {
        likedMoviesGrid.style.display = 'none';
        likedEmpty.style.display = 'block';
    } else {
        likedMoviesGrid.style.display = 'grid';
        likedEmpty.style.display = 'none';
        likedData.forEach(movie => {
            const card = createMovieCard(movie);
            likedMoviesGrid.appendChild(card);
        });
    }
}

function renderFavoritesMovies() {
    favoritesMoviesGrid.innerHTML = '';
    const favoritesData = moviesData.filter(movie => favoritedMovies.includes(movie.id));
    
    if (favoritesData.length === 0) {
        favoritesMoviesGrid.style.display = 'none';
        favoritesEmpty.style.display = 'block';
    } else {
        favoritesMoviesGrid.style.display = 'grid';
        favoritesEmpty.style.display = 'none';
        favoritesData.forEach(movie => {
            const card = createMovieCard(movie);
            favoritesMoviesGrid.appendChild(card);
        });
    }
}

function switchPage(page) {
    navBtns.forEach(btn => btn.classList.remove('active'));
    
    if (page === 'movies') {
        moviesPage.style.display = 'block';
        likedPage.style.display = 'none';
        favoritesPage.style.display = 'none';
        profilePage.style.display = 'none';
        document.querySelector('.nav-btn[data-page="movies"]').classList.add('active');
    } else if (page === 'liked') {
        moviesPage.style.display = 'none';
        likedPage.style.display = 'block';
        favoritesPage.style.display = 'none';
        profilePage.style.display = 'none';
        document.querySelector('.nav-btn[data-page="liked"]').classList.add('active');
        renderLikedMovies();
    } else if (page === 'favorites') {
        moviesPage.style.display = 'none';
        likedPage.style.display = 'none';
        favoritesPage.style.display = 'block';
        profilePage.style.display = 'none';
        document.querySelector('.nav-btn[data-page="favorites"]').classList.add('active');
        renderFavoritesMovies();
    } else if (page === 'profile') {
        moviesPage.style.display = 'none';
        likedPage.style.display = 'none';
        favoritesPage.style.display = 'none';
        profilePage.style.display = 'block';
        document.querySelector('.nav-btn[data-page="profile"]').classList.add('active');
        
        // 添加技能条动画
        setTimeout(() => {
            const skillBars = document.querySelectorAll('.skill-bar');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }, 200);
    }
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        switchPage(page);
    });
});

// 更新喜欢/收藏后刷新列表
function updateLikedList() {
    if (likedPage.style.display === 'block') {
        renderLikedMovies();
    }
}

function updateFavoritesList() {
    if (favoritesPage.style.display === 'block') {
        renderFavoritesMovies();
    }
}