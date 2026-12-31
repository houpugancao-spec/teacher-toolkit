/* ============================================================
   内容清单 —— 全站唯一数据源，加内容只改这里
   结构：年级 → 类别(授课/练习/其它) → 课/项 → 节
   · 授课 lecture[] ：每门课 {no,title,sections[]}，section 是一「节」
   · 练习 practice{} ：按技能分 口语/阅读/作文，各是数组；带 overview 的是整门课（孔子/诸葛亮），点开先列各节
   · 其它 other[] ：项目数组
   · ready:false = 还没做好（显示"敬请期待"，不可点）
   ============================================================ */
window.CATALOG = {
  site: "VCE 中文",
  categories: [   // 顺序即显示顺序（12-22 用户定：作业 / 测验是空的，去掉）
    { id:"lecture",  name:"授课" },
    { id:"practice", name:"练习" },
    { id:"other",    name:"其它" }
  ],
  practiceSkills: ["口语","阅读","作文"],
  grades: [
    {
      id:"prep", name:"VCE准备",
      lecture:[
        // ── 10 年级教材（2026-11-23 起）：学期 T1–T4 › 周 WK1–9 › 分组 › 页 ──
        // 有 weeks[] 的条目是「学期」；index.html / lesson.js 按 学期›周›分组 显示；孔子/诸葛亮 12-22 移到 练习 › 阅读。
        // 生成脚本 2026_claude_VCEteaching\06_Scripts\y10_u1_jia\web_w1.py；听力题目和答案只在纸面卷，不上网站
        {
          id:"y10-t1", no:"T1", title:"第一学期", topic:"家 · 学校",
          weeks:[
            { id:"t1-wk1", no:"WK1", title:"自我介绍", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk1-1", n:1, title:"Text 1 · 新同学自我介绍", url:"units/t1-wk1/1.html", ready:true,
                  tags:["听力","自我介绍","新同学","词卡","跟读"] },
                { id:"t1-wk1-2", n:2, title:"Text 2 · 在学校办公室填入学表格", url:"units/t1-wk1/2.html", ready:true,
                  tags:["听力","入学表格","生日","电话号码","词卡","跟读"] },
                { id:"t1-wk1-3", n:3, title:"Text 3 · 新笔友的语音留言", url:"units/t1-wk1/3.html", ready:true,
                  tags:["听力","笔友","语音留言","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t1-wk1-7", n:4, title:"阅读 · 新学校的第一天", url:"units/t1-wk1/7.html", ready:true,
                  tags:["阅读","日记","记叙文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t1-wk1-5", n:5, title:"介绍自己 · 新朋友见面", url:"units/t1-wk1/5.html", ready:true,
                  tags:["口语","介绍自己","新朋友见面","对话"] }
              ]},
              // 12-01 用户定：原「本周大纲字」降一级，组改名「话题基础知识」，仍放最后
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t1-wk1-6", n:6, title:"大纲生字 · 67 字 74 张卡", url:"units/t1-wk1/6.html", ready:true,
                  tags:["大纲字","字卡","姓名","国籍","学校","爱好"] },
                { id:"t1-wk1-9", n:7, title:"常用词汇 · 自我介绍", url:"units/t1-wk1/9.html", ready:true,
                  tags:["词卡","性格","爱好","兴趣","华裔","移民","选词填空"] },
                { id:"t1-wk1-10", n:8, title:"常用句型表达 · 自我介绍", url:"units/t1-wk1/10.html", ready:true,
                  tags:["句型","关联词","语序","俗语","名言","万事开头难"] }
              ]}
            ]},
            // 12-01 用户定：一个话题两周 → WK2 = 自我介绍的完成与测验（🔒 内容在 Supabase vce_lessons，tier prep）；「家人」挪到 WK3
            { id:"t1-wk2", no:"WK2", title:"自我介绍 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk2-1", n:1, title:"Text 4 · 新同学自我介绍", url:"units/protected/index.html?id=t1-wk2-1", ready:true,
                  tags:["听力","原文填空","跟读"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t1-wk2-2", n:2, title:"听写 · 自我介绍", url:"units/protected/index.html?id=t1-wk2-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              // 12-01 用户：WK1 的「范文词句 · 认识新同学」移到这里（口语先放着，用户再定）
              { name:"写作", ico:"✍️", sections:[
                { id:"t1-wk2-3", n:3, title:"范文词句 · 认识新同学", url:"units/protected/index.html?id=t1-wk2-3", ready:true,
                  tags:["范文","词卡","结构内容","语言表达","既…又…","难道","果然"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t1-wk2-4", n:4, title:"基础知识测验 · 自我介绍", url:"units/protected/index.html?id=t1-wk2-4", ready:true,
                  tags:["测验","拼音","词义","关联词","语序"] }
              ]}
            ]},
            // 12-09 用户定：WK3「家人」= 学 + 准备（博客、记叙文）；🔒 内容在 Supabase vce_lessons t1-wk3-1…8，tier prep
            { id:"t1-wk3", no:"WK3", title:"家人", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk3-1", n:1, title:"Text 1 · 看全家福聊家人", url:"units/protected/index.html?id=t1-wk3-1", ready:true,
                  tags:["听力","家人","全家福","职业","外貌","词卡","跟读"] },
                { id:"t1-wk3-2", n:2, title:"Text 2 · 给外婆打电话", url:"units/protected/index.html?id=t1-wk3-2", ready:true,
                  tags:["听力","外婆","打电话","退休","词卡","跟读"] },
                { id:"t1-wk3-3", n:3, title:"Text 3 · 安娜的语音留言：我家的小狗", url:"units/protected/index.html?id=t1-wk3-3", ready:true,
                  tags:["听力","宠物","小狗","语音留言","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t1-wk3-4", n:4, title:"阅读 · 奶奶的八十岁生日", url:"units/protected/index.html?id=t1-wk3-4", ready:true,
                  tags:["阅读","博客","记叙文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t1-wk3-5", n:5, title:"介绍家人 · 看全家福", url:"units/protected/index.html?id=t1-wk3-5", ready:true,
                  tags:["口语","介绍家人","介绍宠物","对话"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t1-wk3-6", n:6, title:"大纲生字 · 37 字 43 张卡 + 22 个称谓", url:"units/protected/index.html?id=t1-wk3-6", ready:true,
                  tags:["大纲字","字卡","职业","外貌","性格","宠物","亲属称谓"] },
                { id:"t1-wk3-7", n:7, title:"常用词汇 · 家人", url:"units/protected/index.html?id=t1-wk3-7", ready:true,
                  tags:["词卡","家庭成员","称呼","职业","外貌","性格","宠物","选词填空"] },
                { id:"t1-wk3-8", n:8, title:"常用句型表达 · 家人", url:"units/protected/index.html?id=t1-wk3-8", ready:true,
                  tags:["句型","关联词","量词","改错","俗语","家和万事兴"] }
              ]}
            ]},
            // 12-09 用户定：WK4 = 家人的完成与测验（照 WK2）；12-09 先上第 3 页范文词句，12-10 补 Text 4 / 听写 / 测验；🔒 Supabase t1-wk4-N
            { id:"t1-wk4", no:"WK4", title:"家人 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk4-1", n:1, title:"Text 4 · 林小雨介绍家人", url:"units/protected/index.html?id=t1-wk4-1", ready:true,
                  tags:["听力","原文填空","跟读","介绍家人"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t1-wk4-2", n:2, title:"听写 · 家人", url:"units/protected/index.html?id=t1-wk4-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t1-wk4-3", n:3, title:"范文词句 · 我们家的海边一日", url:"units/protected/index.html?id=t1-wk4-3", ready:true,
                  tags:["范文","词卡","结构内容","细节描写","感官","修辞","语言表达","不是…就是…","家和万事兴"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t1-wk4-4", n:4, title:"基础知识测验 · 家人", url:"units/protected/index.html?id=t1-wk4-4", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-13 用户定：WK5「学校生活」= 学 + 准备（日记、记叙文）；🔒 内容在 Supabase vce_lessons t1-wk5-1…8，tier prep
            { id:"t1-wk5", no:"WK5", title:"学校生活", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk5-1", n:1, title:"Text 1 · 新学期的课表", url:"units/protected/index.html?id=t1-wk5-1", ready:true,
                  tags:["听力","课表","科目","食堂","操场","词卡","跟读"] },
                { id:"t1-wk5-2", n:2, title:"Text 2 · 明年选什么课", url:"units/protected/index.html?id=t1-wk5-2", ready:true,
                  tags:["听力","选修课","历史","地理","将来","词卡","跟读"] },
                { id:"t1-wk5-3", n:3, title:"Text 3 · 李老师的语音留言：明天的课有变化", url:"units/protected/index.html?id=t1-wk5-3", ready:true,
                  tags:["听力","语音留言","实验室","推迟","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t1-wk5-4", n:4, title:"阅读 · 林小雨的日记：忙碌的一天", url:"units/protected/index.html?id=t1-wk5-4", ready:true,
                  tags:["阅读","日记","记叙文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t1-wk5-5", n:5, title:"介绍我的学校生活", url:"units/protected/index.html?id=t1-wk5-5", ready:true,
                  tags:["口语","课表","最喜欢的科目","我的一天","对话"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t1-wk5-6", n:6, title:"大纲生字 · SL 53 字 + SLA 17 字*", url:"units/protected/index.html?id=t1-wk5-6", ready:true,
                  tags:["大纲字","字卡","SLA","科目","时间","学校","功课","感受"] },
                { id:"t1-wk5-7", n:7, title:"常用词汇 · 学校生活", url:"units/protected/index.html?id=t1-wk5-7", ready:true,
                  tags:["词卡","科目","课表","学校设施","功课","老师同学","校规","感受","选词填空"] },
                { id:"t1-wk5-8", n:8, title:"常用句型表达 · 学校生活", url:"units/protected/index.html?id=t1-wk5-8", ready:true,
                  tags:["句型","比较句","越…越…","量词","改错","俗语","熟能生巧"] }
              ]}
            ]},
            // 12-14：WK6 = 学校生活的完成与测验（照 WK4）；🔒 Supabase t1-wk6-N
            { id:"t1-wk6", no:"WK6", title:"学校生活 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk6-1", n:1, title:"Text 4 · 王明介绍学校生活", url:"units/protected/index.html?id=t1-wk6-1", ready:true,
                  tags:["听力","原文填空","跟读","学校生活"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t1-wk6-2", n:2, title:"听写 · 学校生活", url:"units/protected/index.html?id=t1-wk6-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t1-wk6-3", n:3, title:"范文词句 · 难忘的一节科学课", url:"units/protected/index.html?id=t1-wk6-3", ready:true,
                  tags:["范文","日记","词卡","结构内容","细节描写","感官","修辞","语言表达","刚…就…","百闻不如一见"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t1-wk6-4", n:4, title:"基础知识测验 · 学校生活", url:"units/protected/index.html?id=t1-wk6-4", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-15 用户定：WK7「课外活动」= 学 + 准备（听说练课外活动、读写练想象作文「十年后的学校」）；🔒 Supabase t1-wk7-1…8，tier prep
            { id:"t1-wk7", no:"WK7", title:"课外活动", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk7-1", n:1, title:"Text 1 · 课外活动报名日", url:"units/protected/index.html?id=t1-wk7-1", ready:true,
                  tags:["听力","课外活动","俱乐部","报名","词卡","跟读"] },
                { id:"t1-wk7-2", n:2, title:"Text 2 · 校报采访：篮球队得了第一名", url:"units/protected/index.html?id=t1-wk7-2", ready:true,
                  tags:["听力","采访","篮球队","比赛","训练","词卡","跟读"] },
                { id:"t1-wk7-3", n:3, title:"Text 3 · 张老师的广播：这个星期的课外活动有变化", url:"units/protected/index.html?id=t1-wk7-3", ready:true,
                  tags:["听力","广播","通知","取消","做义工","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t1-wk7-4", n:4, title:"阅读 · 林小雨的想象作文：2036年的一个星期六", url:"units/protected/index.html?id=t1-wk7-4", ready:true,
                  tags:["阅读","想象作文","记叙文","十年后的学校","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t1-wk7-5", n:5, title:"介绍我的课外活动 · 想象十年后的学校", url:"units/protected/index.html?id=t1-wk7-5", ready:true,
                  tags:["口语","课外活动","俱乐部","对话","想象","将来"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t1-wk7-6", n:6, title:"大纲生字 · SL 28 字 + SLA 12 字*", url:"units/protected/index.html?id=t1-wk7-6", ready:true,
                  tags:["大纲字","字卡","SLA","活动","运动","表演","将来"] },
                { id:"t1-wk7-7", n:7, title:"常用词汇 · 课外活动", url:"units/protected/index.html?id=t1-wk7-7", ready:true,
                  tags:["词卡","俱乐部","运动","频率","表演","得奖","收获","想象未来","做好事","选词填空"] },
                { id:"t1-wk7-8", n:8, title:"常用句型表达 · 课外活动", url:"units/protected/index.html?id=t1-wk7-8", ready:true,
                  tags:["句型","次数","只有…才…","变得","改错","俗语","生命在于运动"] }
              ]}
            ]},
            // 12-15：WK8 = 课外活动的完成与测验（照 WK6）；🔒 Supabase t1-wk8-N
            { id:"t1-wk8", no:"WK8", title:"课外活动 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t1-wk8-1", n:1, title:"Text 4 · 安娜介绍课外活动", url:"units/protected/index.html?id=t1-wk8-1", ready:true,
                  tags:["听力","原文填空","跟读","课外活动"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t1-wk8-2", n:2, title:"听写 · 课外活动", url:"units/protected/index.html?id=t1-wk8-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t1-wk8-3", n:3, title:"范文词句 · 十年后的学校", url:"units/protected/index.html?id=t1-wk8-3", ready:true,
                  tags:["范文","想象作文","词卡","结构内容","细节描写","语言表达","一…就…","有的…有的…还有…","要是…就好了"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t1-wk8-4", n:4, title:"基础知识测验 · 课外活动", url:"units/protected/index.html?id=t1-wk8-4", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-15：WK9 = 复习 + T1 小测 + 基础字（最基础的字不占每周名额，放每学期 WK9）；🔒 Supabase t1-wk9-1…5，tier prep
            { id:"t1-wk9", no:"WK9", title:"复习 + T1 小测", groups:[
              { name:"复习", ico:"📚", sections:[
                { id:"t1-wk9-1", n:1, title:"格式复习 · 日记 / 博客 / 文章", url:"units/protected/index.html?id=t1-wk9-1", ready:true,
                  tags:["复习","格式","日记","博客","文章","记叙文"] },
                { id:"t1-wk9-2", n:2, title:"T1 词汇句型大复习", url:"units/protected/index.html?id=t1-wk9-2", ready:true,
                  tags:["复习","词卡","选词填空","句型"] }
              ]},
              { name:"小测", ico:"📝", sections:[
                { id:"t1-wk9-3", n:3, title:"T1 小测（50 分）", url:"units/protected/index.html?id=t1-wk9-3", ready:true,
                  tags:["测验","听力","阅读","博客","拼音","词义","句型","语序","俗语"] }
              ]},
              { name:"基础字", ico:"🔤", sections:[
                { id:"t1-wk9-4", n:4, title:"基础字（一）· 人称 · 疑问 · 小词", url:"units/protected/index.html?id=t1-wk9-4", ready:true,
                  tags:["大纲生字","基础字","字卡"] },
                { id:"t1-wk9-5", n:5, title:"基础字（二）· 方位 · 动作 · 多少", url:"units/protected/index.html?id=t1-wk9-5", ready:true,
                  tags:["大纲生字","基础字","字卡"] }
              ]}
            ]}
          ]
        },
        // T2 起（12-17）：脚本 2026_claude_VCEteaching\06_Scripts\y10_u2_yinshi\；🔒 内容在 Supabase vce_lessons t2-wkN-M，tier prep
        { id:"y10-t2", no:"T2", title:"第二学期", weeks:[
            // 12-17：WK1「一日三餐与中国菜」= 学 + 准备（说明文、期刊文章）；🔒 Supabase t2-wk1-1…8
            { id:"t2-wk1", no:"WK1", title:"一日三餐与中国菜", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk1-1", n:1, title:"Text 1 · 中国人的一日三餐", url:"units/protected/index.html?id=t2-wk1-1", ready:true,
                  tags:["听力","一日三餐","早饭","主食","南方北方","词卡","跟读"] },
                { id:"t2-wk1-2", n:2, title:"Text 2 · 在中餐馆点菜", url:"units/protected/index.html?id=t2-wk1-2", ready:true,
                  tags:["听力","中餐馆","点菜","菜单","买单","词卡","跟读"] },
                { id:"t2-wk1-3", n:3, title:"Text 3 · 李老师的通知：学校中国美食节", url:"units/protected/index.html?id=t2-wk1-3", ready:true,
                  tags:["听力","通知","美食节","包饺子比赛","小吃","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t2-wk1-4", n:4, title:"北方人最爱的饺子", url:"units/protected/index.html?id=t2-wk1-4", ready:true,
                  tags:["阅读","期刊文章","说明文","饺子","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t2-wk1-5", n:5, title:"说说一日三餐和中国菜", url:"units/protected/index.html?id=t2-wk1-5", ready:true,
                  tags:["口语","一日三餐","点菜","介绍一道菜","对话"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t2-wk1-6", n:6, title:"大纲生字 · SL 38 字 + SLA 10 字*", url:"units/protected/index.html?id=t2-wk1-6", ready:true,
                  tags:["大纲字","字卡","SLA","食物","颜色","味道","方位","比较"] },
                { id:"t2-wk1-7", n:7, title:"常用词汇 · 饮食", url:"units/protected/index.html?id=t2-wk1-7", ready:true,
                  tags:["词卡","一日三餐","主食","水果饮料","味道","做菜","餐馆","中国菜","选词填空"] },
                { id:"t2-wk1-8", n:8, title:"常用句型表达 · 饮食", url:"units/protected/index.html?id=t2-wk1-8", ready:true,
                  tags:["句型","以…为主","…之一","把字句","量词","改错","俗语","民以食为天"] }
              ]}
            ]},
            // 12-17：WK2「一日三餐与中国菜 · 完成与测验」；🔒 Supabase t2-wk2-1…5
            { id:"t2-wk2", no:"WK2", title:"一日三餐与中国菜 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk2-1", n:1, title:"Text 4 · 安娜谈学校的中国美食节", url:"units/protected/index.html?id=t2-wk2-1", ready:true,
                  tags:["听力","原文填空","跟读","美食节","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t2-wk2-2", n:2, title:"听写 · 饮食", url:"units/protected/index.html?id=t2-wk2-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t2-wk2-3", n:3, title:"看材料写作 · 中国小吃", url:"units/protected/index.html?id=t2-wk2-3", ready:true,
                  tags:["看材料写作","说明文","期刊文章","审题","记叙变说明","提纲","小吃"] },
                { id:"t2-wk2-4", n:4, title:"范文词句 · 中国小吃", url:"units/protected/index.html?id=t2-wk2-4", ready:true,
                  tags:["范文","说明文","期刊文章","总分总","说明方法","客观","词卡","小吃","民以食为天"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t2-wk2-5", n:5, title:"基础知识测验 · 饮食", url:"units/protected/index.html?id=t2-wk2-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-18：WK3「健康的生活习惯」= 学 + 准备（说明文、报告·调查报告）；🔒 Supabase t2-wk3-1…8
            { id:"t2-wk3", no:"WK3", title:"健康的生活习惯", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk3-1", n:1, title:"Text 1 · 张医生的健康讲座", url:"units/protected/index.html?id=t2-wk3-1", ready:true,
                  tags:["听力","健康","早饭","运动","睡眠","手机","医务室","词卡","跟读"] },
                { id:"t2-wk3-2", n:2, title:"Text 2 · 王明感冒了", url:"units/protected/index.html?id=t2-wk3-2", ready:true,
                  tags:["听力","看病","感冒","发烧","量体温","吃药","词卡","跟读"] },
                { id:"t2-wk3-3", n:3, title:"Text 3 · 我们班的健康调查", url:"units/protected/index.html?id=t2-wk3-3", ready:true,
                  tags:["听力","调查","问卷","百分之","平均","建议","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t2-wk3-4", n:4, title:"中学生的睡眠情况", url:"units/protected/index.html?id=t2-wk3-4", ready:true,
                  tags:["阅读","报告","调查报告","说明文","睡眠","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t2-wk3-5", n:5, title:"我的生活习惯 · 看病 · 说说调查结果", url:"units/protected/index.html?id=t2-wk3-5", ready:true,
                  tags:["口语","生活习惯","看病","对话","调查结果"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t2-wk3-6", n:6, title:"大纲生字 · SL 25 字 + SLA 7 字*", url:"units/protected/index.html?id=t2-wk3-6", ready:true,
                  tags:["大纲字","字卡","SLA","身体","生病","睡眠","习惯","调查报告"] },
                { id:"t2-wk3-7", n:7, title:"常用词汇 · 健康", url:"units/protected/index.html?id=t2-wk3-7", ready:true,
                  tags:["词卡","健康","饮食","运动","睡眠","生病","看病","心情","调查报告","选词填空"] },
                { id:"t2-wk3-8", n:8, title:"常用句型表达 · 健康", url:"units/protected/index.html?id=t2-wk3-8", ready:true,
                  tags:["句型","应该","最好","调查显示","由此可见","在…方面","既…又…","改错","俗语","病从口入"] }
              ]}
            ]},
            // 12-18：WK4「健康的生活习惯 · 完成与测验」；🔒 Supabase t2-wk4-1…5
            { id:"t2-wk4", no:"WK4", title:"健康的生活习惯 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk4-1", n:1, title:"Text 4 · 王明谈自己生活习惯的变化", url:"units/protected/index.html?id=t2-wk4-1", ready:true,
                  tags:["听力","原文填空","跟读","生活习惯","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t2-wk4-2", n:2, title:"听写 · 健康", url:"units/protected/index.html?id=t2-wk4-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t2-wk4-3", n:3, title:"看材料写作 · 健康的生活习惯", url:"units/protected/index.html?id=t2-wk4-3", ready:true,
                  tags:["看材料写作","说明文","期刊文章","审题","记叙变说明","提纲","好习惯"] },
                { id:"t2-wk4-4", n:4, title:"范文词句 · 中学生的健康生活习惯", url:"units/protected/index.html?id=t2-wk4-4", ready:true,
                  tags:["范文","说明文","总分总","说明方法","客观","词卡","设问","俗话说"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t2-wk4-5", n:5, title:"基础知识测验 · 健康", url:"units/protected/index.html?id=t2-wk4-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-19：WK5「节日① 春节」= 学 + 准备（说明文、报纸文章·校报）；🔒 Supabase t2-wk5-1…8
            { id:"t2-wk5", no:"WK5", title:"春节", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk5-1", n:1, title:"Text 1 · 李老师介绍春节", url:"units/protected/index.html?id=t2-wk5-1", ready:true,
                  tags:["听力","演讲稿","春节","过年","除夕","年夜饭","拜年","红包","词卡","跟读"] },
                { id:"t2-wk5-2", n:2, title:"Text 2 · 王明和林小雨视频拜年", url:"units/protected/index.html?id=t2-wk5-2", ready:true,
                  tags:["听力","对话","视频拜年","压岁钱","季节","祝福","词卡","跟读"] },
                { id:"t2-wk5-3", n:3, title:"Text 3 · 去博士山看春节活动", url:"units/protected/index.html?id=t2-wk5-3", ready:true,
                  tags:["听力","对话","博士山","舞龙舞狮","庆祝活动","免费","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t2-wk5-4", n:4, title:"中国人怎么过春节", url:"units/protected/index.html?id=t2-wk5-4", ready:true,
                  tags:["阅读","报纸文章","校报","说明文","春节","习俗","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t2-wk5-5", n:5, title:"介绍春节 · 视频拜年 · 澳洲华人怎么过春节", url:"units/protected/index.html?id=t2-wk5-5", ready:true,
                  tags:["口语","介绍春节","视频拜年","对话","说明文"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t2-wk5-6", n:6, title:"大纲生字 · SL 21 字 + SLA 7 字*", url:"units/protected/index.html?id=t2-wk5-6", ready:true,
                  tags:["大纲字","字卡","SLA","春节","季节","习俗","祝福","华人"] },
                { id:"t2-wk5-7", n:7, title:"常用词汇 · 春节", url:"units/protected/index.html?id=t2-wk5-7", ready:true,
                  tags:["词卡","春节","节日","年夜饭","新年活动","祝福语","在澳洲过春节","季节","说明文","选词填空"] },
                { id:"t2-wk5-8", n:8, title:"常用句型表达 · 春节", url:"units/protected/index.html?id=t2-wk5-8", ready:true,
                  tags:["句型","也叫","把…贴在…","听起来像","期间","象征","不只是…也是…","改错","俗语","年年有余"] }
              ]}
            ]},
            // 12-20：WK6「春节 · 完成与测验」；🔒 Supabase t2-wk6-1…5
            { id:"t2-wk6", no:"WK6", title:"春节 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk6-1", n:1, title:"Text 4 · 马克第一次在中国过春节", url:"units/protected/index.html?id=t2-wk6-1", ready:true,
                  tags:["听力","原文填空","跟读","春节","讲究","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t2-wk6-2", n:2, title:"听写 · 春节", url:"units/protected/index.html?id=t2-wk6-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t2-wk6-3", n:3, title:"看材料写作 · 过春节的讲究", url:"units/protected/index.html?id=t2-wk6-3", ready:true,
                  tags:["看材料写作","说明文","报纸文章","校报","审题","记叙变说明","提纲","讲究"] },
                { id:"t2-wk6-4", n:4, title:"范文词句 · 过春节要注意什么", url:"units/protected/index.html?id=t2-wk6-4", ready:true,
                  tags:["范文","说明文","总分总","说明方法","客观","词卡","入乡随俗","要不然","千万"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t2-wk6-5", n:5, title:"基础知识测验 · 春节", url:"units/protected/index.html?id=t2-wk6-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-20：WK7「中秋节 · 在澳洲过中国节」；🔒 Supabase t2-wk7-1…8
            { id:"t2-wk7", no:"WK7", title:"中秋节", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk7-1", n:1, title:"Text 1 · 李老师介绍中秋节", url:"units/protected/index.html?id=t2-wk7-1", ready:true,
                  tags:["听力","演讲稿","中秋节","团圆","月饼","赏月","嫦娥","静夜思","词卡","跟读"] },
                { id:"t2-wk7-2", n:2, title:"Text 2 · 安娜和马克商量参加中秋晚会", url:"units/protected/index.html?id=t2-wk7-2", ready:true,
                  tags:["听力","对话","中秋晚会","报名","表演节目","外套","词卡","跟读"] },
                { id:"t2-wk7-3", n:3, title:"Text 3 · 林小雨的语音留言", url:"units/protected/index.html?id=t2-wk7-3", ready:true,
                  tags:["听力","语音留言","北京","中秋节","视频","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t2-wk7-4", n:4, title:"中秋晚会的通知", url:"units/protected/index.html?id=t2-wk7-4", ready:true,
                  tags:["阅读","通知","说明文","中秋晚会","学生会","生词","阅读理解","审题","邮件"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t2-wk7-5", n:5, title:"介绍中秋节 · 商量参加中秋晚会 · 给笔友留言", url:"units/protected/index.html?id=t2-wk7-5", ready:true,
                  tags:["口语","介绍中秋节","对话","留言","说明文"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t2-wk7-6", n:6, title:"大纲生字 · SL 21 字 + SLA 5 字*", url:"units/protected/index.html?id=t2-wk7-6", ready:true,
                  tags:["大纲字","字卡","SLA","中秋节","月亮","古诗","通知","邮件"] },
                { id:"t2-wk7-7", n:7, title:"常用词汇 · 中秋节", url:"units/protected/index.html?id=t2-wk7-7", ready:true,
                  tags:["词卡","中秋节","中秋习俗","嫦娥","古诗","天气","中秋晚会","通知","邮件","在澳洲过中国节","说明文","选词填空"] },
                { id:"t2-wk7-8", n:8, title:"常用句型表达 · 中秋节", url:"units/protected/index.html?id=t2-wk7-8", ready:true,
                  tags:["句型","欢迎…参加…","请…在…以前…","定于","之所以…是因为…","以及","改错","俗语","静夜思","每逢佳节倍思亲"] }
              ]}
            ]},
            // 12-20：WK8「中秋节 · 完成与测验」；🔒 Supabase t2-wk8-1…5
            { id:"t2-wk8", no:"WK8", title:"中秋节 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t2-wk8-1", n:1, title:"Text 4 · 安娜去博士山看中秋灯会", url:"units/protected/index.html?id=t2-wk8-1", ready:true,
                  tags:["听力","原文填空","跟读","中秋节","灯会","博士山","演讲稿","记叙文","千里共婵娟"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t2-wk8-2", n:2, title:"听写 · 中秋节", url:"units/protected/index.html?id=t2-wk8-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t2-wk8-3", n:3, title:"看材料写作 · 博士山中秋灯会的通知", url:"units/protected/index.html?id=t2-wk8-3", ready:true,
                  tags:["看材料写作","通知","说明文","审题","记叙变说明","提纲","注意事项"] },
                { id:"t2-wk8-4", n:4, title:"范文词句 · 博士山中秋灯会的通知", url:"units/protected/index.html?id=t2-wk8-4", ready:true,
                  tags:["范文","通知","说明文","说明方法","客观","词卡","定于","集合","只要"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t2-wk8-5", n:5, title:"基础知识测验 · 中秋节", url:"units/protected/index.html?id=t2-wk8-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-20：WK9 = 复习 + T2 小测 + 基础字（照 T1 WK9）；🔒 Supabase t2-wk9-1…5，tier prep
            { id:"t2-wk9", no:"WK9", title:"复习 + T2 小测", groups:[
              { name:"复习", ico:"📚", sections:[
                { id:"t2-wk9-1", n:1, title:"格式复习 · 期刊 / 报告 / 报纸 / 通知 / 邮件", url:"units/protected/index.html?id=t2-wk9-1", ready:true,
                  tags:["复习","格式","期刊文章","报告","报纸文章","通知","电子邮件","演讲稿","说明文"] },
                { id:"t2-wk9-2", n:2, title:"T2 词汇句型大复习", url:"units/protected/index.html?id=t2-wk9-2", ready:true,
                  tags:["复习","词卡","选词填空","句型"] }
              ]},
              { name:"小测", ico:"📝", sections:[
                { id:"t2-wk9-3", n:3, title:"T2 小测（50 分）", url:"units/protected/index.html?id=t2-wk9-3", ready:true,
                  tags:["测验","听力","阅读","校报","拼音","词义","句型","语序","俗语"] }
              ]},
              { name:"基础字", ico:"🔤", sections:[
                { id:"t2-wk9-4", n:4, title:"基础字（三）· 人 · 颜色 · 小词", url:"units/protected/index.html?id=t2-wk9-4", ready:true,
                  tags:["大纲生字","基础字","字卡"] },
                { id:"t2-wk9-5", n:5, title:"基础字（四）· 时间 · 动作 · 量词", url:"units/protected/index.html?id=t2-wk9-5", ready:true,
                  tags:["大纲生字","基础字","字卡"] }
              ]}
            ]}
          ]
        },
        { id:"y10-t3", no:"T3", title:"第三学期", weeks:[
            // 12-21：T3 = 说服文学期（作文 = 给材料，约 150 字）；WK1「爱好运动① 运动与比赛」= 学 + 准备（演讲稿·说服文）；🔒 Supabase t3-wk1-1…8
            { id:"t3-wk1", no:"WK1", title:"运动与比赛", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk1-1", n:1, title:"Text 1 · 张老师介绍学校运动队", url:"units/protected/index.html?id=t3-wk1-1", ready:true,
                  tags:["听力","演讲稿","运动队","训练","比赛","报名","马拉松","词卡","跟读"] },
                { id:"t3-wk1-2", n:2, title:"Text 2 · 安娜劝王明参加乒乓球队", url:"units/protected/index.html?id=t3-wk1-2", ready:true,
                  tags:["听力","对话","劝说","乒乓球队","招新","再说","正因为…才…","词卡","跟读"] },
                { id:"t3-wk1-3", n:3, title:"Text 3 · 安娜的语音留言：训练改时间了", url:"units/protected/index.html?id=t3-wk1-3", ready:true,
                  tags:["听力","留言","改时间","青少年比赛","约好","短信","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t3-wk1-4", n:4, title:"我在乒乓球队的一年", url:"units/protected/index.html?id=t3-wk1-4", ready:true,
                  tags:["阅读","校报","记叙文","乒乓球","演讲稿","说服文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t3-wk1-5", n:5, title:"我喜欢的运动 · 劝朋友参加球队 · 一分钟劝说", url:"units/protected/index.html?id=t3-wk1-5", ready:true,
                  tags:["口语","我喜欢的运动","劝说","对话","说服"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t3-wk1-6", n:6, title:"大纲生字 · SL 8 字 + SLA 8 字*", url:"units/protected/index.html?id=t3-wk1-6", ready:true,
                  tags:["大纲字","字卡","SLA","运动","比赛","劝说","多音字"] },
                { id:"t3-wk1-7", n:7, title:"常用词汇 · 运动与比赛", url:"units/protected/index.html?id=t3-wk1-7", ready:true,
                  tags:["词卡","运动","球队","训练","比赛","运动的好处","劝别人","说服","选词填空"] },
                { id:"t3-wk1-8", n:8, title:"常用句型表达 · 运动与比赛", url:"units/protected/index.html?id=t3-wk1-8", ready:true,
                  tags:["句型","建议…赶紧…","多着呢","不是吗","难道…吗","再说","正因为…才…","俗语","心动不如行动"] }
              ]}
            ]},
            // 12-21：WK2「运动与比赛 · 完成与测验」（材料 = Text 4 记叙文 → 写演讲稿·说服文）；🔒 Supabase t3-wk2-1…5
            { id:"t3-wk2", no:"WK2", title:"运动与比赛 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk2-1", n:1, title:"Text 4 · 安娜第一次跑马拉松", url:"units/protected/index.html?id=t3-wk2-1", ready:true,
                  tags:["听力","原文填空","跟读","马拉松","坚持","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t3-wk2-2", n:2, title:"听写 · 运动与比赛", url:"units/protected/index.html?id=t3-wk2-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t3-wk2-3", n:3, title:"看材料写作 · 劝同学们参加墨尔本马拉松", url:"units/protected/index.html?id=t3-wk2-3", ready:true,
                  tags:["看材料写作","说服文","演讲稿","审题","从材料里找理由","提纲","马拉松"] },
                { id:"t3-wk2-4", n:4, title:"范文词句 · 一起去跑墨尔本马拉松吧", url:"units/protected/index.html?id=t3-wk2-4", ready:true,
                  tags:["范文","说服文","观点理由号召","反问","设问","鼓动性","词卡","心动不如行动"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t3-wk2-5", n:5, title:"基础知识测验 · 运动与比赛", url:"units/protected/index.html?id=t3-wk2-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-21：WK3「爱好娱乐① 爱好与娱乐」= 学 + 准备（材料 = 文化社招新广告 → 写私人信件·说服文）；🔒 Supabase t3-wk3-1…8
            { id:"t3-wk3", no:"WK3", title:"爱好与娱乐", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk3-1", n:1, title:"Text 1 · 玛丽老师介绍中国文化社", url:"units/protected/index.html?id=t3-wk3-1", ready:true,
                  tags:["听力","演讲稿","文化社","招新","书法","弹古筝","展览","词卡","跟读"] },
                { id:"t3-wk3-2", n:2, title:"Text 2 · 马克和林小雨聊爱好", url:"units/protected/index.html?id=t3-wk3-2", ready:true,
                  tags:["听力","对话","爱好","电影迷","京剧","好奇","一言为定","词卡","跟读"] },
                { id:"t3-wk3-3", n:3, title:"Text 3 · 王明的语音留言：周末去看中国电影", url:"units/protected/index.html?id=t3-wk3-3", ready:true,
                  tags:["听力","留言","邀请","电影节","喜剧","学生票","取票","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t3-wk3-4", n:4, title:"中国文化社招新会员啦！", url:"units/protected/index.html?id=t3-wk3-4", ready:true,
                  tags:["阅读","广告","文化社","私人信件","说服文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t3-wk3-5", n:5, title:"我的爱好 · 邀请同学参加活动 · 一分钟邀请", url:"units/protected/index.html?id=t3-wk3-5", ready:true,
                  tags:["口语","我的爱好","邀请","对话","说服"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t3-wk3-6", n:6, title:"大纲生字 · SL 7 字 + SLA 10 字*", url:"units/protected/index.html?id=t3-wk3-6", ready:true,
                  tags:["大纲字","字卡","SLA","爱好","娱乐","社团","邀请","多音字"] },
                { id:"t3-wk3-7", n:7, title:"常用词汇 · 爱好与娱乐", url:"units/protected/index.html?id=t3-wk3-7", ready:true,
                  tags:["词卡","爱好","电影","社团","邀请","感受和评价","习惯表达","选词填空"] },
                { id:"t3-wk3-8", n:8, title:"常用句型表达 · 爱好与娱乐", url:"units/protected/index.html?id=t3-wk3-8", ready:true,
                  tags:["句型","我对…很好奇","一点儿也不","你担心…？其实…","何乐而不为","连…都…","俗语","兴趣是最好的老师"] }
              ]}
            ]},
            // 12-21：WK4「爱好娱乐② 完成与测验」（材料 = 马克的发言 → 写私人信件·说服文）；🔒 Supabase t3-wk4-1…5
            { id:"t3-wk4", no:"WK4", title:"爱好与娱乐 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk4-1", n:1, title:"Text 4 · 马克参加中国文化社", url:"units/protected/index.html?id=t3-wk4-1", ready:true,
                  tags:["听力","原文填空","跟读","文化社","书法","毛笔字","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t3-wk4-2", n:2, title:"听写 · 爱好与娱乐", url:"units/protected/index.html?id=t3-wk4-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t3-wk4-3", n:3, title:"看材料写作 · 劝王明参加中国文化社", url:"units/protected/index.html?id=t3-wk4-3", ready:true,
                  tags:["看材料写作","说服文","私人信件","审题","从材料里找好处","提纲","文化社"] },
                { id:"t3-wk4-4", n:4, title:"范文词句 · 安娜给王明的信", url:"units/protected/index.html?id=t3-wk4-4", ready:true,
                  tags:["范文","说服文","私人信件","首先其次另外","反问","鼓动性","词卡","何乐而不为"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t3-wk4-5", n:5, title:"基础知识测验 · 爱好与娱乐", url:"units/protected/index.html?id=t3-wk4-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-21：WK5「旅游① 旅游景点」= 学 + 准备（材料 = 大洋路旅游广告 → 写邮件·说服文）；🔒 Supabase t3-wk5-1…8
            { id:"t3-wk5", no:"WK5", title:"旅游景点", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk5-1", n:1, title:"Text 1 · 张导游介绍菲利普岛", url:"units/protected/index.html?id=t3-wk5-1", ready:true,
                  tags:["听力","导游","菲利普岛","企鹅","海边","风景","词卡","跟读"] },
                { id:"t3-wk5-2", n:2, title:"Text 2 · 马克和安娜商量放假的时候去哪儿玩", url:"units/protected/index.html?id=t3-wk5-2", ready:true,
                  tags:["听力","对话","大洋路","冲浪","暖和","与其…不如…","词卡","跟读"] },
                { id:"t3-wk5-3", n:3, title:"Text 3 · 林小雨的语音留言：北京的景点", url:"units/protected/index.html?id=t3-wk5-3", ready:true,
                  tags:["听力","留言","长城","故宫","颐和园","不到长城非好汉","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t3-wk5-4", n:4, title:"大洋路 · 来了就不想走！", url:"units/protected/index.html?id=t3-wk5-4", ready:true,
                  tags:["阅读","广告","大洋路","十二门徒石","邮件","说服文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t3-wk5-5", n:5, title:"介绍去过的地方 · 商量去哪儿玩 · 一分钟推荐景点", url:"units/protected/index.html?id=t3-wk5-5", ready:true,
                  tags:["口语","介绍地方","对话","推荐","说服"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t3-wk5-6", n:6, title:"大纲生字 · SL 12 字 + SLA 5 字*", url:"units/protected/index.html?id=t3-wk5-6", ready:true,
                  tags:["大纲字","字卡","SLA","山水","天气","季节","计划","多音字"] },
                { id:"t3-wk5-7", n:7, title:"常用词汇 · 旅游景点", url:"units/protected/index.html?id=t3-wk5-7", ready:true,
                  tags:["词卡","旅游","景点","天气和季节","交通和住宿","旅游活动","感受和评价","选词填空"] },
                { id:"t3-wk5-8", n:8, title:"常用句型表达 · 旅游景点", url:"units/protected/index.html?id=t3-wk5-8", ready:true,
                  tags:["句型","离…有…公里","最有名的是","与其…不如…","以…闻名","俗语","不到长城非好汉"] }
              ]}
            ]},
            // 12-21：WK6「旅游② 完成与测验」（材料 = 林小雨的发言 → 写邮件·说服文）；🔒 Supabase t3-wk6-1…5
            { id:"t3-wk6", no:"WK6", title:"旅游景点 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk6-1", n:1, title:"Text 4 · 林小雨的墨尔本之旅", url:"units/protected/index.html?id=t3-wk6-1", ready:true,
                  tags:["听力","原文填空","跟读","大洋路","冲浪","企鹅","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t3-wk6-2", n:2, title:"听写 · 旅游景点", url:"units/protected/index.html?id=t3-wk6-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t3-wk6-3", n:3, title:"看材料写作 · 劝王明放假的时候来墨尔本玩", url:"units/protected/index.html?id=t3-wk6-3", ready:true,
                  tags:["看材料写作","说服文","邮件","审题","从材料里找好处","提纲","旅游"] },
                { id:"t3-wk6-4", n:4, title:"范文词句 · 安娜给王明的邮件", url:"units/protected/index.html?id=t3-wk6-4", ready:true,
                  tags:["范文","说服文","邮件","首先其次另外","反问","与其…不如…","词卡","鼓动性"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t3-wk6-5", n:5, title:"基础知识测验 · 旅游景点", url:"units/protected/index.html?id=t3-wk6-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK7「出行与游学」= 学 + 准备（材料 = 中国游学团七日行程 → 给校长写公务信件·说服文）；🔒 Supabase t3-wk7-1…8
            { id:"t3-wk7", no:"WK7", title:"出行与游学", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk7-1", n:1, title:"Text 1 · 马克在火车站买票", url:"units/protected/index.html?id=t3-wk7-1", ready:true,
                  tags:["听力","对话","买票","火车站","高铁","西安","银行卡","词卡","跟读"] },
                { id:"t3-wk7-2", n:2, title:"Text 2 · 李老师介绍中国游学团", url:"units/protected/index.html?id=t3-wk7-2", ready:true,
                  tags:["听力","演讲稿","游学","北京","西安","上海","词卡","跟读"] },
                { id:"t3-wk7-3", n:3, title:"Text 3 · 安娜在上海问路", url:"units/protected/index.html?id=t3-wk7-3", ready:true,
                  tags:["听力","对话","问路","地铁","往左转","上海","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t3-wk7-4", n:4, title:"中国游学团七日行程", url:"units/protected/index.html?id=t3-wk7-4", ready:true,
                  tags:["阅读","行程表","计划","游学","公务信件","说服文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t3-wk7-5", n:5, title:"买票 · 问路 · 酒店前台 · 一分钟建议", url:"units/protected/index.html?id=t3-wk7-5", ready:true,
                  tags:["口语","角色扮演","买票","问路","酒店","建议","说服"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t3-wk7-6", n:6, title:"大纲生字 · SL 9 字 + SLA 11 字*", url:"units/protected/index.html?id=t3-wk7-6", ready:true,
                  tags:["大纲字","字卡","SLA","交通","买票","付钱","旅途","多音字"] },
                { id:"t3-wk7-7", n:7, title:"常用词汇 · 出行与游学", url:"units/protected/index.html?id=t3-wk7-7", ready:true,
                  tags:["词卡","交通工具","买票订票","付钱","车站和机场","住酒店","问路","游学","选词填空"] },
                { id:"t3-wk7-8", n:8, title:"常用句型表达 · 出行与游学", url:"units/protected/index.html?id=t3-wk7-8", ready:true,
                  tags:["句型","买票","问路","公务信件","尊敬的","此致敬礼","俗语","读万卷书行万里路"] }
              ]}
            ]},
            // 12-22：WK8「出行与游学 · 完成与测验」（材料 = 安娜的发言 → 给校长写公务信件·说服文，建议结成姐妹学校）；🔒 Supabase t3-wk8-1…5
            { id:"t3-wk8", no:"WK8", title:"出行与游学 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t3-wk8-1", n:1, title:"Text 4 · 安娜的中国游学", url:"units/protected/index.html?id=t3-wk8-1", ready:true,
                  tags:["听力","原文填空","跟读","游学","上海","姐妹学校","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t3-wk8-2", n:2, title:"听写 · 出行与游学", url:"units/protected/index.html?id=t3-wk8-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t3-wk8-3", n:3, title:"看材料写作 · 建议学校结成姐妹学校", url:"units/protected/index.html?id=t3-wk8-3", ready:true,
                  tags:["看材料写作","说服文","公务信件","审题","从材料里找理由","提纲","游学"] },
                { id:"t3-wk8-4", n:4, title:"范文词句 · 马克给校长的信", url:"units/protected/index.html?id=t3-wk8-4", ready:true,
                  tags:["范文","说服文","公务信件","首先其次另外","反问","有朋自远方来","孔子","词卡","鼓动性"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t3-wk8-5", n:5, title:"基础知识测验 · 出行与游学", url:"units/protected/index.html?id=t3-wk8-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK9「复习 + T3 小测 + 基础字」（格式复习六种 + 说服文；小测 Text 5 + 倡议书；基础字（五）（六）全是 SLA）；🔒 Supabase t3-wk9-1…5
            { id:"t3-wk9", no:"WK9", title:"复习 + T3 小测", groups:[
              { name:"复习", ico:"📚", sections:[
                { id:"t3-wk9-1", n:1, title:"格式复习 · 演讲稿 / 书信 / 广告 / 邮件 / 行程表 / 公务信件", url:"units/protected/index.html?id=t3-wk9-1", ready:true,
                  tags:["复习","格式","演讲稿","书信","广告","电子邮件","行程表","公务信件","说服文"] },
                { id:"t3-wk9-2", n:2, title:"T3 词汇句型大复习", url:"units/protected/index.html?id=t3-wk9-2", ready:true,
                  tags:["复习","词卡","选词填空","句型"] }
              ]},
              { name:"小测", ico:"📝", sections:[
                { id:"t3-wk9-3", n:3, title:"T3 小测（50 分）", url:"units/protected/index.html?id=t3-wk9-3", ready:true,
                  tags:["测验","听力","阅读","倡议书","拼音","词义","句型","语序","俗语"] }
              ]},
              { name:"基础字", ico:"🔤", sections:[
                { id:"t3-wk9-4", n:4, title:"基础字（五）· 人和生活", url:"units/protected/index.html?id=t3-wk9-4", ready:true,
                  tags:["大纲生字","基础字","字卡","SLA"] },
                { id:"t3-wk9-5", n:5, title:"基础字（六）· 小词和动作", url:"units/protected/index.html?id=t3-wk9-5", ready:true,
                  tags:["大纲生字","基础字","字卡","SLA","多音字"] }
              ]}
            ]}
        ] },
        { id:"y10-t4", no:"T4", title:"第四学期", weeks:[
            // 12-22：T4 = 评估文学期（作文 = 给材料，约 150 字）；WK1「环保① 学校里的环保」= 学 + 准备（材料 = 校报采访 → 给校长写公务信件·评估文）；🔒 Supabase t4-wk1-1…8
            { id:"t4-wk1", no:"WK1", title:"学校里的环保", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk1-1", n:1, title:"Text 1 · 李老师介绍学校的环保活动", url:"units/protected/index.html?id=t4-wk1-1", ready:true,
                  tags:["听力","演讲稿","环保","垃圾分类","回收","节约","无垃圾午餐日","词卡","跟读"] },
                { id:"t4-wk1-2", n:2, title:"Text 2 · 马克和安娜聊「无垃圾午餐日」", url:"units/protected/index.html?id=t4-wk1-2", ready:true,
                  tags:["听力","对话","无垃圾午餐日","餐盒","塑料袋","好处","问题","词卡","跟读"] },
                { id:"t4-wk1-3", n:3, title:"Text 3 · 王明的语音留言：环保小组开会改地点", url:"units/protected/index.html?id=t4-wk1-3", ready:true,
                  tags:["听力","留言","环保小组","开会","征求意见","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t4-wk1-4", n:4, title:"「无垃圾午餐日」的反馈意见", url:"units/protected/index.html?id=t4-wk1-4", ready:true,
                  tags:["阅读","报纸文章","校报","采访","公务信件","评估文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t4-wk1-5", n:5, title:"学校的环保 · 说说好处和问题 · 一分钟客观评价", url:"units/protected/index.html?id=t4-wk1-5", ready:true,
                  tags:["口语","环保","两人对话","好处","问题","客观评价","评估"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t4-wk1-6", n:6, title:"大纲生字 · SL 4 字 + SLA 5 字*", url:"units/protected/index.html?id=t4-wk1-6", ready:true,
                  tags:["大纲字","字卡","SLA","环保","垃圾","规定","评价"] },
                { id:"t4-wk1-7", n:7, title:"常用词汇 · 学校里的环保", url:"units/protected/index.html?id=t4-wk1-7", ready:true,
                  tags:["词卡","环保","垃圾","午饭","节约","学校的规定","评价和意见","改变和习惯","选词填空"] },
                { id:"t4-wk1-8", n:8, title:"常用句型表达 · 学校里的环保", url:"units/protected/index.html?id=t4-wk1-8", ready:true,
                  tags:["句型","评估文","不可否认","然而","总的来说","三思而行","俗语","勿以善小而不为"] }
              ]}
            ]},
            // 12-22：WK2「学校里的环保 · 完成与测验」（材料 = Text 4 安娜的发言 → 给校长写公务信件·评估文）；🔒 Supabase t4-wk2-1…5
            { id:"t4-wk2", no:"WK2", title:"学校里的环保 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk2-1", n:1, title:"Text 4 · 安娜谈「每个人带自己的水瓶」", url:"units/protected/index.html?id=t4-wk2-1", ready:true,
                  tags:["听力","原文填空","跟读","环保","水瓶","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t4-wk2-2", n:2, title:"听写 · 学校里的环保", url:"units/protected/index.html?id=t4-wk2-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t4-wk2-3", n:3, title:"看材料写作 · 客观评价「每个人带自己的水瓶」", url:"units/protected/index.html?id=t4-wk2-3", ready:true,
                  tags:["看材料写作","评估文","公务信件","审题","好处和问题","提纲","环保"] },
                { id:"t4-wk2-4", n:4, title:"范文词句 · 马克给校长的信", url:"units/protected/index.html?id=t4-wk2-4", ready:true,
                  tags:["范文","评估文","公务信件","不可否认","然而","在……的同时","三思而行","客观","词卡"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t4-wk2-5", n:5, title:"基础知识测验 · 学校里的环保", url:"units/protected/index.html?id=t4-wk2-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK3「环保② 绿色出行」= 学 + 准备（材料 = 调查结果 → 写报纸文章·评估文）；🔒 Supabase t4-wk3-1…8
            { id:"t4-wk3", no:"WK3", title:"绿色出行", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk3-1", n:1, title:"Text 1 · 张老师介绍「骑车上学周」", url:"units/protected/index.html?id=t4-wk3-1", ready:true,
                  tags:["听力","演讲稿","骑车上学周","绿色出行","安全","头盔","词卡","跟读"] },
                { id:"t4-wk3-2", n:2, title:"Text 2 · 马克和安娜商量怎么上学", url:"units/protected/index.html?id=t4-wk3-2", ready:true,
                  tags:["听力","对话","怎么上学","电车","自行车道","词卡","跟读"] },
                { id:"t4-wk3-3", n:3, title:"Text 3 · 林小雨的语音留言：北京的共享单车", url:"units/protected/index.html?id=t4-wk3-3", ready:true,
                  tags:["听力","留言","共享单车","北京","二维码","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t4-wk3-4", n:4, title:"我们班同学怎么上学？", url:"units/protected/index.html?id=t4-wk3-4", ready:true,
                  tags:["阅读","调查结果","报纸文章","评估文","给材料作文","生词","阅读理解","审题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t4-wk3-5", n:5, title:"我怎么上学 · 比较两种出行方式 · 一分钟客观评价", url:"units/protected/index.html?id=t4-wk3-5", ready:true,
                  tags:["口语","怎么上学","出行方式","比较","客观评价","评估"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t4-wk3-6", n:6, title:"大纲生字 · SL 2 字 + SLA 5 字*", url:"units/protected/index.html?id=t4-wk3-6", ready:true,
                  tags:["大纲字","字卡","SLA","出行","法律","调查","研究"] },
                { id:"t4-wk3-7", n:7, title:"常用词汇 · 绿色出行", url:"units/protected/index.html?id=t4-wk3-7", ready:true,
                  tags:["词卡","绿色出行","出行方式","安全","共享单车","调查和研究","评价","选词填空"] },
                { id:"t4-wk3-8", n:8, title:"常用句型表达 · 绿色出行", url:"units/protected/index.html?id=t4-wk3-8", ready:true,
                  tags:["句型","评估文","尽管如此","弊端","显而易见","各有利弊","俗语","千里之行"] }
              ]}
            ]},
            // 12-22：WK4「绿色出行 · 完成与测验」（材料 = Text 4 马克的发言 → 报纸文章·评估文）；🔒 Supabase t4-wk4-1…5
            { id:"t4-wk4", no:"WK4", title:"绿色出行 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk4-1", n:1, title:"Text 4 · 马克谈「骑车上学周」", url:"units/protected/index.html?id=t4-wk4-1", ready:true,
                  tags:["听力","原文填空","跟读","绿色出行","骑车上学周","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t4-wk4-2", n:2, title:"听写 · 绿色出行", url:"units/protected/index.html?id=t4-wk4-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t4-wk4-3", n:3, title:"看材料写作 · 客观评价「骑车上学周」", url:"units/protected/index.html?id=t4-wk4-3", ready:true,
                  tags:["看材料写作","评估文","报纸文章","审题","好处和问题","提纲","绿色出行"] },
                { id:"t4-wk4-4", n:4, title:"范文词句 · 「骑车上学周」的利与弊", url:"units/protected/index.html?id=t4-wk4-4", ready:true,
                  tags:["范文","评估文","报纸文章","不可否认","尽管如此","弊端","凡事都有两面","共同努力","客观","词卡"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t4-wk4-5", n:5, title:"基础知识测验 · 绿色出行", url:"units/protected/index.html?id=t4-wk4-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK5「科技① 手机与网上学习」= 学 + 准备（材料 = 网上留言 → 写博客·评估文）；🔒 Supabase t4-wk5-1…8
            { id:"t4-wk5", no:"WK5", title:"手机与网上学习", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk5-1", n:1, title:"Text 1 · 玛丽老师介绍网上学习平台", url:"units/protected/index.html?id=t4-wk5-1", ready:true,
                  tags:["听力","演讲稿","学习平台","教学视频","登录","词卡","跟读"] },
                { id:"t4-wk5-2", n:2, title:"Text 2 · 王明和林小雨聊网课", url:"units/protected/index.html?id=t4-wk5-2", ready:true,
                  tags:["听力","对话","网课","专心","孤单","词卡","跟读"] },
                { id:"t4-wk5-3", n:3, title:"Text 3 · 马克的语音留言：今天的作业", url:"units/protected/index.html?id=t4-wk5-3", ready:true,
                  tags:["听力","语音留言","作业","官网","上传","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t4-wk5-4", n:4, title:"你喜欢网上学习吗？", url:"units/protected/index.html?id=t4-wk5-4", ready:true,
                  tags:["阅读","网上留言","评估文","博客","写作","审题","提纲","好处和问题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t4-wk5-5", n:5, title:"我怎么用手机 · 上课该不该用手机 · 一分钟客观评价", url:"units/protected/index.html?id=t4-wk5-5", ready:true,
                  tags:["口语","手机","网上学习","客观评价"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t4-wk5-6", n:6, title:"大纲生字 · SL 3 字 + SLA 4 字*", url:"units/protected/index.html?id=t4-wk5-6", ready:true,
                  tags:["大纲字","字卡","SLA","网络","学习平台"] },
                { id:"t4-wk5-7", n:7, title:"常用词汇 · 手机与网上学习", url:"units/protected/index.html?id=t4-wk5-7", ready:true,
                  tags:["词卡","手机","电脑","网络","学习平台","网上学习","评价","选词填空"] },
                { id:"t4-wk5-8", n:8, title:"常用句型表达 · 手机与网上学习", url:"units/protected/index.html?id=t4-wk5-8", ready:true,
                  tags:["句型","评估文","不容忽视","优劣共存","显而易见","俗语","双刃剑","温故而知新"] }
              ]}
            ]},
            // 12-22：WK6「手机与网上学习 · 完成与测验」（材料 = Text 4 记叙文 → 博客·评估文）；🔒 Supabase t4-wk6-1…5
            { id:"t4-wk6", no:"WK6", title:"手机与网上学习 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk6-1", n:1, title:"Text 4 · 王明谈「一个星期不用手机」", url:"units/protected/index.html?id=t4-wk6-1", ready:true,
                  tags:["听力","原文填空","跟读","手机","一个星期不用手机","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t4-wk6-2", n:2, title:"听写 · 手机与网上学习", url:"units/protected/index.html?id=t4-wk6-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t4-wk6-3", n:3, title:"看材料写作 · 客观评价中学生用手机", url:"units/protected/index.html?id=t4-wk6-3", ready:true,
                  tags:["看材料写作","评估文","博客","审题","好处和问题","提纲","手机"] },
                { id:"t4-wk6-4", n:4, title:"范文词句 · 中学生用手机的利与弊", url:"units/protected/index.html?id=t4-wk6-4", ready:true,
                  tags:["范文","评估文","博客","不可否认","议论纷纷","褒贬不一","事有一利，必有一弊","共同努力","客观","词卡"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t4-wk6-5", n:5, title:"基础知识测验 · 手机与网上学习", url:"units/protected/index.html?id=t4-wk6-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK7「科技② 智能生活」= 学 + 准备（材料 = 餐馆通知 + 顾客留言 → 写公务信件给老板·评估文）；🔒 Supabase t4-wk7-1…8
            { id:"t4-wk7", no:"WK7", title:"智能生活", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk7-1", n:1, title:"Text 1 · 安娜在餐馆扫码点餐", url:"units/protected/index.html?id=t4-wk7-1", ready:true,
                  tags:["听力","对话","扫码点餐","菜单","结帐","词卡","跟读"] },
                { id:"t4-wk7-2", n:2, title:"Text 2 · 李老师谈智能家居", url:"units/protected/index.html?id=t4-wk7-2", ready:true,
                  tags:["听力","演讲稿","智能家居","门锁","扫地机器人","词卡","跟读"] },
                { id:"t4-wk7-3", n:3, title:"Text 3 · 安娜的语音留言：网上订了电影票", url:"units/protected/index.html?id=t4-wk7-3", ready:true,
                  tags:["听力","语音留言","订票","电影票","电子票","词卡","跟读"] }
              ]},
              { name:"阅读加写作", ico:"📖", sections:[
                { id:"t4-wk7-4", n:4, title:"餐馆的通知和顾客留言", url:"units/protected/index.html?id=t4-wk7-4", ready:true,
                  tags:["阅读","通知","顾客留言","评估文","公务信件","写作","审题","提纲","好处和问题"] }
              ]},
              { name:"口语", ico:"🗣️", sections:[
                { id:"t4-wk7-5", n:5, title:"我家的智能产品 · 教奶奶扫码点餐 · 一分钟客观评价", url:"units/protected/index.html?id=t4-wk7-5", ready:true,
                  tags:["口语","智能产品","扫码点餐","角色扮演","客观评价"] }
              ]},
              { name:"话题基础知识", ico:"🧱", sections:[
                { id:"t4-wk7-6", n:6, title:"大纲生字 · SLA 6 字*", url:"units/protected/index.html?id=t4-wk7-6", ready:true,
                  tags:["大纲字","字卡","SLA","智能产品","结帐"] },
                { id:"t4-wk7-7", n:7, title:"常用词汇 · 智能生活", url:"units/protected/index.html?id=t4-wk7-7", ready:true,
                  tags:["词卡","扫码点餐","餐馆","付钱","智能家居","网上订票","安全","评价","选词填空"] },
                { id:"t4-wk7-8", n:8, title:"常用句型表达 · 智能生活", url:"units/protected/index.html?id=t4-wk7-8", ready:true,
                  tags:["句型","评估文","权衡利弊","褒贬不一","面面俱到","俗语","众口难调","与时俱进"] }
              ]}
            ]},
            // 12-22：WK8「智能生活 · 完成与测验」（材料 = Text 4 记叙文 → 公务信件给超市经理·评估文）；🔒 Supabase t4-wk8-1…5
            { id:"t4-wk8", no:"WK8", title:"智能生活 · 完成与测验", groups:[
              { name:"听力", ico:"🎧", sections:[
                { id:"t4-wk8-1", n:1, title:"Text 4 · 马克谈「第一次自助结帐」", url:"units/protected/index.html?id=t4-wk8-1", ready:true,
                  tags:["听力","原文填空","跟读","超市","自助结帐","演讲稿","记叙文"] }
              ]},
              { name:"听写", ico:"✏️", sections:[
                { id:"t4-wk8-2", n:2, title:"听写 · 智能生活", url:"units/protected/index.html?id=t4-wk8-2", ready:true,
                  tags:["听写","听音选词"] }
              ]},
              { name:"写作", ico:"✍️", sections:[
                { id:"t4-wk8-3", n:3, title:"看材料写作 · 客观评价自助结帐", url:"units/protected/index.html?id=t4-wk8-3", ready:true,
                  tags:["看材料写作","评估文","公务信件","审题","好处和问题","提纲","自助结帐"] },
                { id:"t4-wk8-4", n:4, title:"范文词句 · 给超市经理的信", url:"units/protected/index.html?id=t4-wk8-4", ready:true,
                  tags:["范文","评估文","公务信件","不可置疑","褒贬不一","凡事有利有弊","权衡利弊","客观","词卡"] }
              ]},
              { name:"测验", ico:"📝", sections:[
                { id:"t4-wk8-5", n:5, title:"基础知识测验 · 智能生活", url:"units/protected/index.html?id=t4-wk8-5", ready:true,
                  tags:["测验","拼音","词义","反义词","关联词","语序"] }
              ]}
            ]},
            // 12-22：WK9「复习 + T4 小测 + 基础字」（格式复习五种 + 评估文；小测 Text 5 + 校报文章；基础字（七）哲央 → 大纲字全齐）；🔒 Supabase t4-wk9-1…4
            { id:"t4-wk9", no:"WK9", title:"复习 + T4 小测", groups:[
              { name:"复习", ico:"📚", sections:[
                { id:"t4-wk9-1", n:1, title:"格式复习 · 公务信件 / 报纸文章 / 博客 / 通知 / 网上留言", url:"units/protected/index.html?id=t4-wk9-1", ready:true,
                  tags:["复习","格式","公务信件","报纸文章","博客","通知","网上留言","评估文"] },
                { id:"t4-wk9-2", n:2, title:"T4 词汇句型大复习", url:"units/protected/index.html?id=t4-wk9-2", ready:true,
                  tags:["复习","词卡","选词填空","句型"] }
              ]},
              { name:"小测", ico:"📝", sections:[
                { id:"t4-wk9-3", n:3, title:"T4 小测（50 分）", url:"units/protected/index.html?id=t4-wk9-3", ready:true,
                  tags:["测验","听力","阅读","电子课本","拼音","词义","句型","语序","俗语"] }
              ]},
              { name:"基础字", ico:"🔤", sections:[
                { id:"t4-wk9-4", n:4, title:"基础字（七）· 最后两个字", url:"units/protected/index.html?id=t4-wk9-4", ready:true,
                  tags:["大纲生字","基础字","字卡","SLA"] }
              ]}
            ]}
        ] }
      ],
      practice:{ "口语":[
        { title:"介绍人物-孔子", url:"units/renwu-practice/index.html",
          tags:["人物介绍","外貌","孔子","孔子名言","排序","填空","口语"], ready:true,
          sections:[   // 有 sections 才有「上一节/下一节」
            { id:"renwu-practice-1", n:1, title:"词汇", url:"units/renwu-practice/1.html", ready:true },
            { id:"renwu-practice-2", n:2, title:"介绍孔子", url:"units/renwu-practice/2.html", ready:true },
            { id:"renwu-practice-3", n:3, title:"介绍一个名人／熟悉的人", url:"units/renwu-practice/3.html", ready:true }
          ] },
        { title:"介绍人物-诸葛亮", url:"units/renwu-zhuge-practice/index.html",
          tags:["人物介绍","诸葛亮","孔明","草船借箭","名言","排序","填空","口语"], ready:true,
          sections:[
            { id:"renwu-zhuge-practice-1", n:1, title:"词汇", url:"units/renwu-zhuge-practice/1.html", ready:true },
            { id:"renwu-zhuge-practice-2", n:2, title:"介绍诸葛亮", url:"units/renwu-zhuge-practice/2.html", ready:true },
            { id:"renwu-zhuge-practice-3", n:3, title:"介绍一个熟悉的人", url:"units/renwu-zhuge-practice/3.html", ready:true }
          ] },
        { title:"个人情况-介绍自己", url:"units/geren-ziwo/index.html",
          tags:["个人情况","介绍自己","自我介绍","性格","兴趣爱好","优点","缺点","理想","专业","职业",
                "句型","关联词","中西合璧","乐天派","开心果","SL","SLA","词卡","纠错","口语"], ready:true,
          sections:[
            { id:"geren-ziwo-1", n:1, title:"字词 · 基础 SL",  url:"units/geren-ziwo/1.html", ready:true },
            { id:"geren-ziwo-2", n:2, title:"句式 · 基础 SL",  url:"units/geren-ziwo/2.html", ready:true },
            { id:"geren-ziwo-3", n:3, title:"文章 · 基础 SL",  url:"units/geren-ziwo/3.html", ready:true },
            { id:"geren-ziwo-4", n:4, title:"字词 · 进阶 SLA", url:"units/geren-ziwo/4.html", ready:true },
            { id:"geren-ziwo-5", n:5, title:"句式 · 进阶 SLA", url:"units/geren-ziwo/5.html", ready:true },
            { id:"geren-ziwo-6", n:6, title:"文章 · 进阶 SLA", url:"units/geren-ziwo/6.html", ready:true },
            { id:"geren-ziwo-7", n:7, title:"综合练习 · 计分", url:"units/geren-ziwo/7.html", ready:true }
          ] },
        { title:"个人情况-介绍家庭", url:"units/geren-jiating/index.html",
          tags:["个人情况","介绍家庭","家庭","家人","家庭成员","职业","量词","语序","句型","关联词",
                "中西合璧","百善孝为先","家和万事兴","语气词","SL","SLA","词卡","纠错","跑题","口语"], ready:true,
          sections:[
            { id:"geren-jiating-1", n:1, title:"字词 · 基础 SL",  url:"units/geren-jiating/1.html", ready:true },
            { id:"geren-jiating-2", n:2, title:"句式 · 基础 SL",  url:"units/geren-jiating/2.html", ready:true },
            { id:"geren-jiating-3", n:3, title:"文章 · 基础 SL",  url:"units/geren-jiating/3.html", ready:true },
            { id:"geren-jiating-4", n:4, title:"字词 · 进阶 SLA", url:"units/geren-jiating/4.html", ready:true },
            { id:"geren-jiating-5", n:5, title:"句式 · 进阶 SLA", url:"units/geren-jiating/5.html", ready:true },
            { id:"geren-jiating-6", n:6, title:"文章 · 进阶 SLA", url:"units/geren-jiating/6.html", ready:true },
            { id:"geren-jiating-7", n:7, title:"综合练习 · 计分", url:"units/geren-jiating/7.html", ready:true }
          ] }
      ], "阅读":[
        // 12-22 用户定：孔子、诸葛亮从「授课」移到这里；id / 网址不变，成绩和旧链接照旧
        {
          id:"kongzi", no:"第九课", title:"孔子", topic:"人物·文化",
          url:"units/kongzi/index.html", ready:true, overview:"units/kongzi/index.html",      // 课文总览页（《学而不厌》全文朗读+划线词+分节）
          sections:[
            { id:"kongzi-1", n:1, title:"孔子是谁？", url:"units/kongzi/1.html",
              tags:["孔子","身高","长人","出身","自学","圣人","生词"], ready:true },
            { id:"kongzi-2", n:2, title:"六艺 & 独立思考", url:"units/kongzi/2.html",
              tags:["六艺","射箭","打仗","独立思考","射御书数礼乐"], ready:true },
            { id:"kongzi-3", n:3, title:"好学 & 有教无类", url:"units/kongzi/3.html",
              tags:["好学","有教无类","三人行","平等","反省","老师"], ready:true },
            { id:"kongzi-4", n:4, title:"两小儿辩日 & 真智慧", url:"units/kongzi/4.html",
              tags:["两小儿辩日","知之为知之","智慧","诚实","承认","复习"], ready:true },
            { id:"kongzi-5", n:5, title:"词汇练习", url:"units/kongzi/5.html",
              tags:["词汇","描写外貌","描写性格","近义词","反义词","四字词","选词填空"], ready:true },
            { id:"kongzi-6", n:6, title:"名言", url:"units/kongzi/6.html",
              tags:["名言","论语","学而不思则罔","三人行必有我师","知之为知之","学而不厌","接龙","造句"], ready:true },
            { id:"kongzi-7", n:7, title:"复述故事", url:"units/kongzi/7.html",
              tags:["复述","概述","两小儿辩日","起因经过结果","顺序词","口语","实事求是"], ready:true },
            { id:"kongzi-8", n:8, title:"介绍孔子", url:"units/kongzi/8.html",
              tags:["介绍人物","称呼","籍贯","身世","外貌","成就","性格","看法","介绍自己","口语"], ready:true }
          ]
        },
        {
          id:"zhuge", no:"第十课", title:"诸葛亮", topic:"人物·文化",
          url:"units/zhuge/index.html", ready:true, overview:"units/zhuge/index.html",      // 课文总览页（全文朗读+分节导航）
          sections:[
            { id:"zhuge-1", n:1, title:"他是真人吗？开场", url:"units/zhuge/1.html",
              tags:["诸葛亮","三国","厉害","历史人物"], ready:true },
            { id:"zhuge-2", n:2, title:"卧龙出身", url:"units/zhuge/2.html",
              tags:["卧龙","刘备","才华","富贵","种田读书"], ready:true },
            { id:"zhuge-3", n:3, title:"三顾茅庐", url:"units/zhuge/3.html",
              tags:["三顾茅庐","诚意","尽心尽力","辅佐","老板"], ready:true },
            { id:"zhuge-4", n:4, title:"草船借箭（上）", url:"units/zhuge/4.html",
              tags:["草船借箭","不慌不忙","扎满","大雾","草人"], ready:true },
            { id:"zhuge-5", n:5, title:"草船借箭（下）", url:"units/zhuge/5.html",
              tags:["应战","拼命","虚实","靠近","十万支箭","轻轻松松"], ready:true },
            { id:"zhuge-6", n:6, title:"借箭成功 · 忠诚", url:"units/zhuge/6.html",
              tags:["家喻户晓","忠诚","操劳","忠心报国"], ready:true },
            { id:"zhuge-7", n:7, title:"智慧的象征", url:"units/zhuge/7.html",
              tags:["象征","尊敬","智慧","臭皮匠","三个臭皮匠","动脑筋"], ready:true },
            { id:"zhuge-8", n:8, title:"词汇练习", url:"units/zhuge/8.html",
              tags:["词汇","聪明才智","忠诚品格","足智多谋","近义词","反义词","成语","选词填空"], ready:true },
            { id:"zhuge-9", n:9, title:"名言", url:"units/zhuge/9.html",
              tags:["名言","诫子书","淡泊明志","宁静致远","鞠躬尽瘁","三个臭皮匠","接龙","造句"], ready:true },
            { id:"zhuge-10", n:10, title:"复述故事", url:"units/zhuge/10.html",
              tags:["复述","概述","草船借箭","起因经过结果","顺序词","口语","足智多谋"], ready:true },
            { id:"zhuge-11", n:11, title:"介绍诸葛亮", url:"units/zhuge/11.html",
              tags:["介绍人物","称呼","籍贯","身世","外貌","成就","性格","看法","介绍自己","口语"], ready:true }
          ]
        }
      ], "作文":[
        // T4 Wk1 课堂练习的网站版：学生先做网站（选择题），再做纸面（练书写，答案从网站找）。脚本 06_Scripts\shuofu_jhs\build.py
        { title:"说服文-到北京中学做交换生", url:"units/shuofu-jiaohuansheng/index.html",
          tags:["说服文","交换生","交换生项目","寄宿家庭","北京","宣传","体验","品尝","故宫","开阔眼界",
                "读万卷书不如行万里路","心动不如行动","选词填空","造句","改错","阅读理解","词卡","拼音","作文",
                "范文词句","说服语气","连接词","熟能生巧","受益匪浅","机不可失时不再来"], ready:true,
          sections:[
            { id:"shuofu-jiaohuansheng-1", n:1, title:"读文章", url:"units/shuofu-jiaohuansheng/1.html", ready:true },
            { id:"shuofu-jiaohuansheng-2", n:2, title:"字词",   url:"units/shuofu-jiaohuansheng/2.html", ready:true },
            { id:"shuofu-jiaohuansheng-3", n:3, title:"句子",   url:"units/shuofu-jiaohuansheng/3.html", ready:true },
            { id:"shuofu-jiaohuansheng-4", n:4, title:"范文词句", url:"units/shuofu-jiaohuansheng/4.html", ready:true }
          ] },
        // 第二篇说服文（阅读 + 听力）。与 Y11 小作文材料库第 1 节同一篇，用户特许只这一篇公开；Y11 那份不动。脚本 06_Scripts\shuofu_luying\build.py
        { title:"说服文-秋季露营", url:"units/shuofu-luying/index.html",
          tags:["说服文","露营","秋季露营","搭帐篷","徒步","篝火晚会","生存技能","睡袋","保暖","手电筒",
                "携带","专门","担心","无聊","听力","阅读理解","选词填空","造句","改错","词卡","拼音","作文",
                "范文词句","说服语气","开头","结尾","中心句","犹豫","多虑","动心","一举多得","千载难逢","心动不如行动"], ready:true,
          sections:[
            { id:"shuofu-luying-1", n:1, title:"读文章", url:"units/shuofu-luying/1.html", ready:true },
            { id:"shuofu-luying-2", n:2, title:"字词",   url:"units/shuofu-luying/2.html", ready:true },
            { id:"shuofu-luying-3", n:3, title:"句子",   url:"units/shuofu-luying/3.html", ready:true },
            { id:"shuofu-luying-4", n:4, title:"范文词句", url:"units/shuofu-luying/4.html", ready:true }
          ] },
        // 第一篇评估文（对话：先听后读）。源：小作文材料库 Word「电动车的利弊」，不在 Y11 受保护库。脚本 06_Scripts\pinggu_ddc\build.py
        { title:"评估文-电动车的利弊", url:"units/pinggu-diandongche/index.html",
          tags:["评估文","电动车","燃油车","利与弊","环保","续航里程","充电桩","充电设施","电池老化","空气污染",
                "对话","听力","阅读理解","选词填空","造句","改错","词卡","拼音","作文","报告",
                "范文词句","中心句","过渡句","文章结构","客观","不可否认","凡事皆有两面","不容忽视","少得可怜","到处可见"], ready:true,
          sections:[
            { id:"pinggu-diandongche-1", n:1, title:"读文章", url:"units/pinggu-diandongche/1.html", ready:true },
            { id:"pinggu-diandongche-2", n:2, title:"字词",   url:"units/pinggu-diandongche/2.html", ready:true },
            { id:"pinggu-diandongche-3", n:3, title:"句子",   url:"units/pinggu-diandongche/3.html", ready:true },
            { id:"pinggu-diandongche-4", n:4, title:"范文词句", url:"units/pinggu-diandongche/4.html", ready:true }
          ] }
      ] },
      other:[
        // 止部分四节（止/足/行/辶），旧「足部」并入第 2 节（units/other/foot/ 只留跳转页）。页面生成：06_Scripts\bushou_zhi\build_pages.py
        { id:"other-zhibu", drill:true, title:"止部", url:"units/other/stop/index.html",
          tags:["止部","足部","行部","辶部","走之旁","汉字","词卡","拼音","读音","例句"], ready:true,
          sections:[
            { id:"other-zhibu-1", n:1, title:"止", url:"units/other/stop/1.html", ready:true },
            { id:"other-zhibu-2", n:2, title:"足", url:"units/other/stop/2.html", ready:true },
            { id:"other-zhibu-3", n:3, title:"行", url:"units/other/stop/3.html", ready:true },
            { id:"other-zhibu-4", n:4, title:"辶", url:"units/other/stop/4.html", ready:true }
          ] }
      ]
    },
    {
      id:"y11", name:"Y11",
      // Y11 用自己的一级目录，不走全站那五类（index.html 的 catsOf 支持按年级覆盖）
      categories:[
        { id:"listening", name:"听力-阅读", ico:"🎧" },
        { id:"speaking",  name:"口语",      ico:"🗣️" },
        { id:"writing",   name:"小作文",    ico:"✍️" },
        { id:"essay",     name:"大作文",    ico:"📝" },
        { id:"review",    name:"复习材料",  ico:"📚" }
      ],
      listening:[], speaking:[],
      essay:[
        // ⚠ 受保护内容：正文存 Supabase vce_lessons（y11-dzw-01…13），公开仓只有目录条目、音频和数据图
        // 数据源 03_Input\大作文\大作文-材料-热点话题-网站上传-新增一个.docx（第 13 节起），构建脚本 06_Scripts\dazuowen\build.py
        { id:"y11-dzw", drill:true,
          title:"大作文-热点话题", url:"units/protected/index.html?id=y11-dzw-01",
          tags:["大作文","热点话题","议论文","说服文","评估文","阅读","好词","好句","关联词","仿写",
                "小贴士","词卡","拼音","读音","人工智能","AI","无人驾驶","机器人","老人","社交媒体",
                "创业","退学","教育","兼职","四天工作日","短剧","影视","医疗","自由职业","数字游民",
                "电动车","新能源","环保","汽车","范文","成语","俗语","句型"], ready:true,
          sections:[
            { id:"y11-dzw-01", n:1,  title:"人工智能",                           url:"units/protected/index.html?id=y11-dzw-01", ready:true },
            { id:"y11-dzw-02", n:2,  title:"人工智能：机遇与挑战",               url:"units/protected/index.html?id=y11-dzw-02", ready:true },
            { id:"y11-dzw-03", n:3,  title:"无人驾驶出租车",                     url:"units/protected/index.html?id=y11-dzw-03", ready:true },
            { id:"y11-dzw-04", n:4,  title:"机器人陪伴老人",                     url:"units/protected/index.html?id=y11-dzw-04", ready:true },
            // 2026-10-29 第4节范文「机器人陪伴老人的利弊」的词句用法（词卡+选择题，范文全文不上线），紧跟第4节、编号同为 4；脚本 06_Scripts\dzw_fanwen04\
            { id:"y11-dzw-04fw", n:4,  title:"机器人·范文词句用法",              url:"units/protected/index.html?id=y11-dzw-04fw", ready:true },
            { id:"y11-dzw-05", n:5,  title:"社交媒体",                           url:"units/protected/index.html?id=y11-dzw-05", ready:true },
            { id:"y11-dzw-06", n:6,  title:"大学退学去创业",                     url:"units/protected/index.html?id=y11-dzw-06", ready:true },
            { id:"y11-dzw-07", n:7,  title:"AI对教育的双重影响",                 url:"units/protected/index.html?id=y11-dzw-07", ready:true },
            { id:"y11-dzw-08", n:8,  title:"中学生兼职工作",                     url:"units/protected/index.html?id=y11-dzw-08", ready:true },
            { id:"y11-dzw-09", n:9,  title:"四天工作日",                         url:"units/protected/index.html?id=y11-dzw-09", ready:true },
            { id:"y11-dzw-10", n:10, title:"AI短剧对影视行业的冲击",             url:"units/protected/index.html?id=y11-dzw-10", ready:true },
            { id:"y11-dzw-11", n:11, title:"AI推动医疗发展的影响",               url:"units/protected/index.html?id=y11-dzw-11", ready:true },
            { id:"y11-dzw-12", n:12, title:"青年人选择自由职业，到低消费地区生活", url:"units/protected/index.html?id=y11-dzw-12", ready:true },
            // 2026-10-24 第12节范文「数字游民的得与失」的词句用法（词卡+选择题，范文全文不上线），紧跟第12节、编号同为 12；脚本 06_Scripts\dzw_fanwen12\
            { id:"y11-dzw-12fw", n:12, title:"青年人·范文词句用法",              url:"units/protected/index.html?id=y11-dzw-12fw", ready:true },
            { id:"y11-dzw-13", n:13, title:"电动车的现状",                       url:"units/protected/index.html?id=y11-dzw-13", ready:true },
            // 2026-10-17 第13节范文的词句用法（词卡+选择题，范文全文不上线），紧跟第13节、编号同为 13；脚本 06_Scripts\dzw_fanwen\
            { id:"y11-dzw-13fw", n:13, title:"电动车·范文词句用法",              url:"units/protected/index.html?id=y11-dzw-13fw", ready:true }
          ] },
        // ⚠ 受保护内容：正文存 Supabase vce_lessons（y11-sfcy-01、y11-pgcy-01/02），公开仓只有目录条目和音频
        // 构建脚本 06_Scripts\changyongci\build.py；词卡用 vocab enFront（正面 词+拼音+英文，背面例句）
        // 说服文只有一节：不加 drill，主页直接进；留 sections 是为了课页面包屑能认出单元
        { id:"y11-sfcy",
          title:"说服文-常用词", url:"units/protected/index.html?id=y11-sfcy-01",
          tags:["大作文","说服文","常用词","词卡","拼音","读音","例句","建议","呼吁","机会",
                "犹豫","选择","后悔","机不可失","千载难逢"], ready:true,
          sections:[
            { id:"y11-sfcy-01", n:1, title:"14 张词卡", url:"units/protected/index.html?id=y11-sfcy-01", ready:true }
          ] },
        { id:"y11-pgcy", drill:true,
          title:"评估文-常用词", url:"units/protected/index.html?id=y11-pgcy-01",
          tags:["大作文","评估文","常用词","词卡","拼音","读音","例句","过渡","开头","结尾",
                "显而易见","众所周知","毋庸置疑","不可否认","客观","利弊","见仁见智","褒贬不一","拭目以待"], ready:true,
          sections:[
            { id:"y11-pgcy-01", n:1, title:"过渡作用的词汇",     url:"units/protected/index.html?id=y11-pgcy-01", ready:true },
            { id:"y11-pgcy-02", n:2, title:"开头结尾常用的词汇", url:"units/protected/index.html?id=y11-pgcy-02", ready:true }
          ] }
      ],
      writing:[
        // ⚠ 受保护内容：正文存 Supabase vce_lessons（y11-xzw-01…10），公开仓只有目录条目
        // 数据源 03_Input\小作文\小作文材料库-网站上传.docx，构建脚本 06_Scripts\xiaozuowen\build.py
        { id:"y11-xzw", drill:true,
          title:"小作文材料库", url:"units/protected/index.html?id=y11-xzw-01",
          tags:["小作文","材料","阅读","听力","作文题","书信","邮件","日记","演讲稿","校报文章",
                "露营","人工智能","AI","开放日","大学","丽江","旅游","文化演出","川剧变脸",
                "汉服","学生代表理事会","SRC","美食","北京","烤鸭","成都","火锅","饮食文化",
                "智能设备","隐私","数据图表"], ready:true,
          sections:[
            { id:"y11-xzw-01", n:1, title:"学校秋季露营活动介绍",           url:"units/protected/index.html?id=y11-xzw-01", ready:true },
            { id:"y11-xzw-02", n:2, title:"中学生使用人工智能（AI）写作业的调查", url:"units/protected/index.html?id=y11-xzw-02", ready:true },
            { id:"y11-xzw-03", n:3, title:"天星大学2022年开放日",           url:"units/protected/index.html?id=y11-xzw-03", ready:true },
            { id:"y11-xzw-04", n:4, title:"丽江旅游介绍",                   url:"units/protected/index.html?id=y11-xzw-04", ready:true },
            { id:"y11-xzw-05", n:5, title:"中国传统文化演出",               url:"units/protected/index.html?id=y11-xzw-05", ready:true },
            { id:"y11-xzw-06", n:6, title:"认识我们的学生代表理事会",       url:"units/protected/index.html?id=y11-xzw-06", ready:true },
            { id:"y11-xzw-07", n:7, title:"北京美食简介",                   url:"units/protected/index.html?id=y11-xzw-07", ready:true },
            { id:"y11-xzw-08", n:8, title:"寻味成都：美食与文化的交响",     url:"units/protected/index.html?id=y11-xzw-08", ready:true },
            { id:"y11-xzw-09", n:9, title:"AI走入我们的生活——便利还是烦恼？", url:"units/protected/index.html?id=y11-xzw-09", ready:true },
            { id:"y11-xzw-10", n:10, title:"我们如何与AI相处",              url:"units/protected/index.html?id=y11-xzw-10", ready:true }
          ] }
      ],
      review:[
        // ⚠ 受保护内容：正文存 Supabase vce_lessons，公开仓只有这个目录条目和音频
        // drill:true —— 这个单元的每一节都是独立课页、没有自己的首页，
        // 所以主页要能展开节列表直接进（index.html 见到 drill 才下钻；
        // 孔子／诸葛亮那几个练习有自己的 index.html，不加这个标记，行为不变）。
        { id:"y11-zwcj", drill:true,
          title:"作文-话题-基础词句", url:"units/protected/index.html?id=y11-zwcj-03",
          tags:["作文","词汇","短语","句式","话题","VCE真题","SL","SLA","词卡","拼音","读音",
                "文体","格式","连接词","升格句","教育","科技","文化","旅游","健康","社会",
                "媒体","艺术","环境","成长","家庭","职业"], ready:true,
          sections:[
            { id:"y11-zwcj-01", n:1,  title:"文体五式",            url:"units/protected/index.html?id=y11-zwcj-01", ready:true  },
            { id:"y11-zwcj-02", n:2,  title:"写作格式十七种",      url:"units/protected/index.html?id=y11-zwcj-02", ready:true  },
            { id:"y11-zwcj-03", n:3,  title:"教育、学习与未来",    url:"units/protected/index.html?id=y11-zwcj-03", ready:true  },
            { id:"y11-zwcj-04", n:4,  title:"科技、AI 与数字生活", url:"units/protected/index.html?id=y11-zwcj-04", ready:true  },
            { id:"y11-zwcj-05", n:5,  title:"中国文化传统",        url:"units/protected/index.html?id=y11-zwcj-05", ready:true  },
            { id:"y11-zwcj-06", n:6,  title:"旅游、城市与跨文化",  url:"units/protected/index.html?id=y11-zwcj-06", ready:true  },
            { id:"y11-zwcj-07", n:7,  title:"健康与生活方式",      url:"units/protected/index.html?id=y11-zwcj-07", ready:true  },
            { id:"y11-zwcj-08", n:8,  title:"社会热点与社会责任",  url:"units/protected/index.html?id=y11-zwcj-08", ready:true  },
            { id:"y11-zwcj-09", n:9,  title:"媒体、网络与传播",    url:"units/protected/index.html?id=y11-zwcj-09", ready:true  },
            { id:"y11-zwcj-10", n:10, title:"艺术、娱乐与体育",    url:"units/protected/index.html?id=y11-zwcj-10", ready:true  },
            { id:"y11-zwcj-11", n:11, title:"环境与可持续发展",    url:"units/protected/index.html?id=y11-zwcj-11", ready:true  },
            { id:"y11-zwcj-12", n:12, title:"个人与成长",          url:"units/protected/index.html?id=y11-zwcj-12", ready:true  },
            { id:"y11-zwcj-13", n:13, title:"家庭、人际与社区",    url:"units/protected/index.html?id=y11-zwcj-13", ready:true  },
            { id:"y11-zwcj-14", n:14, title:"工作、职业与未来社会",url:"units/protected/index.html?id=y11-zwcj-14", ready:true  },
            { id:"y11-zwcj-15", n:15, title:"连接词与升格句",      url:"units/protected/index.html?id=y11-zwcj-15", ready:true  }
          ] },
        { id:"y11-silu", drill:true,
          title:"说服文-评估文-思路集锦", url:"units/protected/index.html?id=y11-silu-01",
          tags:["作文","说服文","评估文","思路","角度","好处","坏处","利弊","短语","词卡",
                "拼音","读音","例句","SL","SLA","经济","健康","教育","环境","社会","文化",
                "科技","家庭","社交","公平","安全"], ready:true,
          sections:[
            { id:"y11-silu-01", n:1, title:"对个人的好处",            url:"units/protected/index.html?id=y11-silu-01", ready:true },
            { id:"y11-silu-02", n:2, title:"对个人的坏处",            url:"units/protected/index.html?id=y11-silu-02", ready:true },
            { id:"y11-silu-03", n:3, title:"对自然环境 / 社会的好处", url:"units/protected/index.html?id=y11-silu-03", ready:true },
            { id:"y11-silu-04", n:4, title:"对自然环境 / 社会的坏处", url:"units/protected/index.html?id=y11-silu-04", ready:true }
          ] },
        // <dghz> 大纲必备汉字：dagang_hanzi/build.py 生成，别手改
        // ⚠ 受保护内容：正文存 Supabase vce_lessons（y11-dghz-NN），公开仓只有目录条目和音频
        // arabic:true —— 37 节，序号用阿拉伯数字（第23节），用户 2026-09-26 定
        { id:"y11-dghz", drill:true, arabic:true,
          title:"大纲必备汉字", url:"units/protected/index.html?id=y11-dghz-01",
          tags:["汉字","字卡","大纲","必会","SL","SLA","拼音","读音","词语","成语","俗语","名言","复习"], ready:true,
          sections:[
            { id:"y11-dghz-01", n:1, title:"本果片山风水日月星雨电气身手心口自肉子儿", url:"units/protected/index.html?id=y11-dghz-01", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-02", n:2, title:"孩考女男头人文字音书工力功网业车两乐京门", url:"units/protected/index.html?id=y11-dghz-02", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-03", n:3, title:"象牛羊马龙狗猫物蛋鱼再上下左右前后里外内", url:"units/protected/index.html?id=y11-dghz-03", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-04", n:4, title:"东南西北中方面边今昨早午晚夜年岁季期春夏", url:"units/protected/index.html?id=y11-dghz-04", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-05", n:5, title:"秋冬黑白红黄蓝绿米菜茶药花饭汤味酒馆官饺", url:"units/protected/index.html?id=y11-dghz-05", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-06", n:6, title:"家室客堂店商参楼校杯城景影院园元国部场所", url:"units/protected/index.html?id=y11-dghz-06", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-07", n:7, title:"衣表医床笔班科路街房间时史事旅社市海汉河", url:"units/protected/index.html?id=y11-dghz-07", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-08", n:8, title:"汽法规友朋师课歌情理诗技题图信息颜色篮球", url:"units/protected/index.html?id=y11-dghz-08", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-09", n:9, title:"队英语话级节体意脑姓名票钱机觉经始样我你", url:"units/protected/index.html?id=y11-dghz-09", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-10", n:10, title:"您他她它己谁这那哪什么者些然最亚怎出回发", url:"units/protected/index.html?id=y11-dghz-10", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-11", n:11, title:"到开关来去飞离行起还进送迎运走坐站住合会", url:"units/protected/index.html?id=y11-dghz-11", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-12", n:12, title:"从化变生画写习易是有爱感怕办为包跑唱吵吃", url:"units/protected/index.html?id=y11-dghz-12", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-13", n:13, title:"告喝号问听谢叫知收处报服挺接打订找换受丢", url:"units/protected/index.html?id=y11-dghz-13", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-14", n:14, title:"将度穿带计说记识谈诉试请让认访放分划刻见", url:"units/protected/index.html?id=y11-dghz-14", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-15", n:15, title:"看睡观视现望玩改教数学候假借作做停休练给", url:"units/protected/index.html?id=y11-dghz-15", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-16", n:16, title:"买卖容赛闹骑庆思想忘喜兴笑等养应活洗泳游", url:"units/protected/index.html?id=y11-dghz-16", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-17", n:17, title:"漂建交较动努种祝丰几公私久旧古故长短高平", url:"units/protected/index.html?id=y11-dghz-17", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-18", n:18, title:"末先正大太小少多美亲新鲜安宜富福饱饿便病", url:"units/protected/index.html?id=y11-dghz-18", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-19", n:19, title:"瘦胖差错同真常费贵过远近迷趣好坏华欢难紧", url:"units/protected/index.html?id=y11-dghz-19", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-20", n:20, title:"累剧利空冷热乱舒快慢忙轻重晴明没半点另别", url:"units/protected/index.html?id=y11-dghz-20", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-21", n:21, title:"可已以用比非不成对该共历能如次刚更很就每", url:"units/protected/index.html?id=y11-dghz-21", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-22", n:22, title:"完相要总但当都或也了的得地和在吗呢个件块", url:"units/protected/index.html?id=y11-dghz-22", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-23", n:23, title:"条位只", url:"units/protected/index.html?id=y11-dghz-23", ready:true, group:"SL、SLA 都必学的汉字" },
            { id:"y11-dghz-24", n:24, title:"众乒乓央世式阳台财产胡脏价值卡沙浪律农租", url:"units/protected/index.html?id=y11-dghz-24", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-25", n:25, title:"皮权司孙态弹屋戏形性哲志眼雪血圆愿则章帐", url:"units/protected/index.html?id=y11-dghz-25", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-26", n:26, title:"政启取采争宣传付管奖结显组联骂免拍批拼提", url:"units/protected/index.html?id=y11-dghz-26", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-27", n:27, title:"投推择招折挣指评训讨培增设误证神逃通退造", url:"units/protected/index.html?id=y11-dghz-27", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-28", n:28, title:"征越舞消注效整压研移阅赞展照专转装永青尤", url:"units/protected/index.html?id=y11-dghz-28", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-29", n:29, title:"优幽幼约杂反困幸满暖普奇软实顺速随限温污", url:"units/protected/index.html?id=y11-dghz-29", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-30", n:30, title:"细香修严预原周主准必才而及其双未无向由允", url:"units/protected/index.html?id=y11-dghz-30", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-31", n:31, title:"之支", url:"units/protected/index.html?id=y11-dghz-31", ready:true, group:"以下是 SLA 必学汉字（SLA only）" },
            { id:"y11-dghz-32", n:32, title:"数字 零一二三四五六七八九十百千万亿", url:"units/protected/index.html?id=y11-dghz-32", ready:true, group:"专项词汇" },
            { id:"y11-dghz-33", n:33, title:"亲属称谓 爷爷奶奶爸爸妈妈哥哥姐姐…", url:"units/protected/index.html?id=y11-dghz-33", ready:true, group:"专项词汇" },
            { id:"y11-dghz-34", n:34, title:"姓氏 高李刘王黄林毛张赵孙", url:"units/protected/index.html?id=y11-dghz-34", ready:true, group:"专项词汇" },
            { id:"y11-dghz-35", n:35, title:"名人 孔子李白孙中山毛泽东蒋介石邓小平", url:"units/protected/index.html?id=y11-dghz-35", ready:true, group:"专项词汇" },
            { id:"y11-dghz-36", n:36, title:"地名 澳大利亚墨尔本北京上海香港…", url:"units/protected/index.html?id=y11-dghz-36", ready:true, group:"专项词汇" },
            { id:"y11-dghz-37", n:37, title:"节日 春节元旦中秋节端午节圣诞节", url:"units/protected/index.html?id=y11-dghz-37", ready:true, group:"专项词汇" }
          ] },
        // </dghz>
      ],
      // 下面这些保留原样：7 月的访问锁样板课还在数据里，只是不在上面四个目录里露面
      lecture:[
        {
          id:"y11-demo", no:"样板", title:"访问锁样板课", topic:"测试用·可删",
          sections:[
            { id:"y11-1", n:1, title:"受保护内容测试（登录后可见）", url:"units/protected/index.html?id=y11-1",
              tags:["样板","登录","受保护","水印","测试"], ready:true }
          ]
        }
      ],
      practice:{ "口语":[], "听力":[], "阅读":[], "作文":[], "综合":[] },
      homework:[], exam:[], other:[]
    },
    {
      id:"y12", name:"Y12",
      // 2026-12-27 用户定：授课（T1–T3 各 9 周、T4 6 周）/ 基础知识 / 作文题库。内容全部上锁进 Supabase（tier y12）
      // 周次照 05_Knowledge\2026-12-27_Y12框架草案.md。做好一页：填 url、ready:true，单元也去掉 ready:false；范文全文不上网站，只放范文里的词汇句型等
      categories:[
        { id:"lecture", name:"授课",     ico:"📖" },
        { id:"basics",  name:"基础知识", ico:"🧱" },
        { id:"essays",  name:"作文题库", ico:"📝" }
      ],
      lecture:[
        { id:"y12-t1", no:"T1", title:"第一学期", topic:"家庭 · 学校 · 社区", weeks:[
          { id:"y12-t1-wk1", no:"WK1", title:"日常生活与家庭（一）", tags:["听力", "口语 GC"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk1-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk1-1", "ready": true, "tags": ["听力", "SL", "妈妈出差", "新同学介绍自己", "选择题"]}, {"id": "y12-t1-wk1-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk1-2", "ready": true, "tags": ["听力", "SLA", "哥哥想搬出去住", "在家说中文", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t1-wk1-3", "n": 3, "title": "口语（一）个人和家庭 · 词汇句型和范例", "url": "units/protected/index.html?id=y12-t1-wk1-3", "ready": true, "tags": ["口语", "GC", "介绍自己", "性格", "介绍家庭", "词卡", "范例"]}, {"id": "y12-t1-wk1-4", "n": 4, "title": "口语（二）个人和家庭 · 追问和模拟", "url": "units/protected/index.html?id=y12-t1-wk1-4", "ready": true, "tags": ["口语", "GC", "追问", "两人模拟"]}]}] },
          { id:"y12-t1-wk2", no:"WK2", title:"日常生活与家庭（二）", tags:["听力", "口语 GC"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk2-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk2-1", "ready": true, "tags": ["听力", "SL", "给朋友过生日", "语音留言", "选择题"]}, {"id": "y12-t1-wk2-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk2-2", "ready": true, "tags": ["听力", "SLA", "网上认识的朋友", "帮留学生交朋友", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t1-wk2-3", "n": 3, "title": "口语（一）朋友 · 词汇句型和范例", "url": "units/protected/index.html?id=y12-t1-wk2-3", "ready": true, "tags": ["口语", "GC", "介绍朋友", "友谊", "矛盾", "词卡", "范例"]}, {"id": "y12-t1-wk2-4", "n": 4, "title": "口语（二）朋友 · 追问和模拟", "url": "units/protected/index.html?id=y12-t1-wk2-4", "ready": true, "tags": ["口语", "GC", "朋友", "追问", "两人模拟"]}]}] },
          { id:"y12-t1-wk3", no:"WK3", title:"学校与学习", tags:["听力", "口语 GC"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk3-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk3-1", "ready": true, "tags": ["听力", "SL", "参加社团", "学习方法", "选择题"]}, {"id": "y12-t1-wk3-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk3-2", "ready": true, "tags": ["听力", "SLA", "退出乐队", "在西安上学", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t1-wk3-3", "n": 3, "title": "口语（一）学校和爱好 · 词汇句型和范例", "url": "units/protected/index.html?id=y12-t1-wk3-3", "ready": true, "tags": ["口语", "GC", "介绍学校", "科目", "学中文", "爱好", "安排时间", "词卡", "范例"]}, {"id": "y12-t1-wk3-4", "n": 4, "title": "口语（二）学校和爱好 · 追问和模拟", "url": "units/protected/index.html?id=y12-t1-wk3-4", "ready": true, "tags": ["口语", "GC", "学校", "爱好", "追问", "两人模拟"]}]}] },
          { id:"y12-t1-wk4", no:"WK4", title:"工作与理想", tags:["听力", "口语 GC"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk4-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk4-1", "ready": true, "tags": ["听力", "SL", "兼职工作", "动物医生", "选择题"]}, {"id": "y12-t1-wk4-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk4-2", "ready": true, "tags": ["听力", "SLA", "先工作一年", "面包师", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t1-wk4-3", "n": 3, "title": "口语（一）将来打算 · 词汇句型和范例", "url": "units/protected/index.html?id=y12-t1-wk4-3", "ready": true, "tags": ["口语", "GC", "将来打算", "理想", "兼职", "词卡", "范例"]}, {"id": "y12-t1-wk4-4", "n": 4, "title": "口语（二）六题模拟", "url": "units/protected/index.html?id=y12-t1-wk4-4", "ready": true, "tags": ["口语", "GC", "六题模拟", "模拟卡", "追问", "两人模拟"]}]}] },
          { id:"y12-t1-wk5", no:"WK5", title:"社区、家庭与养老（一）", tags:["听力 1 + 2"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk5-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk5-1", "ready": true, "tags": ["听力", "SL", "周末去养老院", "社区菜园", "选择题"]}, {"id": "y12-t1-wk5-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk5-2", "ready": true, "tags": ["听力", "SLA", "奶奶来城里带弟弟", "修理咖啡馆", "选择题"]}]}] },
          { id:"y12-t1-wk6", no:"WK6", title:"社区、家庭与养老（二）", tags:["听力 3 + 阅读"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t1-wk6-4", "n": 4, "title": "第三题 SL · 每个月一次的邻居晚饭", "url": "units/protected/index.html?id=y12-t1-wk6-4", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "选择题"]}, {"id": "y12-t1-wk6-5", "n": 5, "title": "★ 第三题 SLA · 养老院里的幼儿园", "url": "units/protected/index.html?id=y12-t1-wk6-5", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t1-wk6-1", "n": 1, "title": "说服文 · 劝朋友当社区志愿者", "url": "units/protected/index.html?id=y12-t1-wk6-1", "ready": true, "tags": ["小作文", "说服文", "邮件", "志愿者", "SL"]}, {"id": "y12-t1-wk6-2", "n": 2, "title": "★ 说服文 · 支持「老少互助」项目", "url": "units/protected/index.html?id=y12-t1-wk6-2", "ready": true, "tags": ["小作文", "说服文", "演讲稿", "SLA"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t1-wk6-3", "n": 3, "title": "家里的老人和我的社区", "url": "units/protected/index.html?id=y12-t1-wk6-3", "ready": true, "tags": ["口语", "GC", "爷爷奶奶", "家务", "志愿者", "三代同堂"]}]}] },
          { id:"y12-t1-wk7", no:"WK7", title:"社区、家庭与养老（三）", tags:["听力 3 + 阅读"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t1-wk7-1", "n": 1, "title": "第三题 SL · 小狗去养老院", "url": "units/protected/index.html?id=y12-t1-wk7-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "选择题"]}, {"id": "y12-t1-wk7-2", "n": 2, "title": "★ 第三题 SLA · 时间银行", "url": "units/protected/index.html?id=y12-t1-wk7-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "选择题"]}]}, {"name": "综合题", "ico": "🧩", "sections": [{"id": "y12-t1-wk7-3", "n": 3, "title": "综合题：从两篇里归纳", "url": "units/protected/index.html?id=y12-t1-wk7-3", "ready": true, "tags": ["第三题", "综合题", "归纳", "打分", "SL", "SLA"]}]}] },
          { id:"y12-t1-wk8", no:"WK8", title:"听力 + 阅读限时练习", tags:[], groups:[{"name": "错题再练", "ico": "🎧", "sections": [{"id": "y12-t1-wk8-1", "n": 1, "title": "听得懂、译不准", "url": "units/protected/index.html?id=y12-t1-wk8-1", "ready": true, "tags": ["听力", "词卡", "限定词", "翻译", "选择题", "SL", "SLA"]}]}] },
          { id:"y12-t1-wk9", no:"WK9", title:"旅游与跨文化（一）", tags:["记叙文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t1-wk9-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk9-1", "ready": true, "tags": ["听力", "SL", "改酒店预订", "去西安研学以前", "选择题"]}, {"id": "y12-t1-wk9-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t1-wk9-2", "ready": true, "tags": ["听力", "SLA", "跟团还是自己去", "古镇的游客太多了", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t1-wk9-3", "n": 3, "title": "记叙文 · 下雨天的北京", "url": "units/protected/index.html?id=y12-t1-wk9-3", "ready": true, "tags": ["小作文", "记叙文", "日记", "SL"]}, {"id": "y12-t1-wk9-4", "n": 4, "title": "★ 记叙文 · 住进山里的民宿", "url": "units/protected/index.html?id=y12-t1-wk9-4", "ready": true, "tags": ["小作文", "记叙文", "邮件", "民宿", "SLA"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t1-wk9-5", "n": 5, "title": "大作文开头 · 三种写法", "url": "units/protected/index.html?id=y12-t1-wk9-5", "ready": true, "tags": ["大作文", "记叙文", "开头", "提纲", "SL", "SLA"]}]}] }
        ] },
        { id:"y12-t2", no:"T2", title:"第二学期", topic:"旅游 · 文化 · 科技", weeks:[
          { id:"y12-t2-wk1", no:"WK1", title:"旅游与跨文化（二）", tags:["记叙文"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t2-wk1-1", "n": 1, "title": "第三题 SL · 家里来了一位中国学生", "url": "units/protected/index.html?id=y12-t2-wk1-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "寄宿家庭", "选择题"]}, {"id": "y12-t2-wk1-2", "n": 2, "title": "★ 第三题 SLA · 口袋里的翻译", "url": "units/protected/index.html?id=y12-t2-wk1-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "翻译软件", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t2-wk1-3", "n": 3, "title": "大作文 SL · 写细、结尾和修改", "url": "units/protected/index.html?id=y12-t2-wk1-3", "ready": true, "tags": ["大作文", "记叙文", "邮件", "日记", "SL", "选择题"]}, {"id": "y12-t2-wk1-4", "n": 4, "title": "★ 大作文 SLA · 写细、结尾和修改", "url": "units/protected/index.html?id=y12-t2-wk1-4", "ready": true, "tags": ["大作文", "记叙文", "博客", "邮件", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk2", no:"WK2", title:"中国文化与艺术（一）", tags:["想象文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t2-wk2-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk2-1", "ready": true, "tags": ["听力", "SL", "换一个节目", "我和书法", "选择题"]}, {"id": "y12-t2-wk2-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk2-2", "ready": true, "tags": ["听力", "SLA", "灯笼店要不要变", "博物馆里的年轻人", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t2-wk2-3", "n": 3, "title": "想象文 SL · 从真事走进想象", "url": "units/protected/index.html?id=y12-t2-wk2-3", "ready": true, "tags": ["大作文", "想象文", "看图编故事", "SL", "选择题"]}, {"id": "y12-t2-wk2-4", "n": 4, "title": "★ 想象文 SLA · 从真事走进想象", "url": "units/protected/index.html?id=y12-t2-wk2-4", "ready": true, "tags": ["大作文", "想象文", "改写", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk3", no:"WK3", title:"中国文化与艺术（二）", tags:["说明文"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t2-wk3-1", "n": 1, "title": "第三题 SL · 学校里的舞狮队", "url": "units/protected/index.html?id=y12-t2-wk3-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "舞狮", "选择题"]}, {"id": "y12-t2-wk3-2", "n": 2, "title": "★ 第三题 SLA · 小城里的中国园林", "url": "units/protected/index.html?id=y12-t2-wk3-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "园林", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t2-wk3-3", "n": 3, "title": "说明文 SL · 剪纸和中国结", "url": "units/protected/index.html?id=y12-t2-wk3-3", "ready": true, "tags": ["小作文", "说明文", "剪纸", "中国结", "SL", "选择题"]}, {"id": "y12-t2-wk3-4", "n": 4, "title": "★ 说明文 SLA · 皮影戏", "url": "units/protected/index.html?id=y12-t2-wk3-4", "ready": true, "tags": ["小作文", "说明文", "皮影戏", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk4", no:"WK4", title:"科技与数字生活（一）", tags:["说明文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t2-wk4-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk4-1", "ready": true, "tags": ["听力", "SL", "公共汽车上的手机", "一个星期没有手机", "选择题"]}, {"id": "y12-t2-wk4-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk4-2", "ready": true, "tags": ["听力", "SLA", "爷爷家的摄像头", "大山里的直播间", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t2-wk4-3", "n": 3, "title": "说明文 SL · 自己想内容", "url": "units/protected/index.html?id=y12-t2-wk4-3", "ready": true, "tags": ["大作文", "说明文", "邮件", "给建议", "SL", "选择题"]}, {"id": "y12-t2-wk4-4", "n": 4, "title": "★ 说明文 SLA · 说给老人听", "url": "units/protected/index.html?id=y12-t2-wk4-4", "ready": true, "tags": ["大作文", "说明文", "演讲稿", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk5", no:"WK5", title:"科技与数字生活（二）", tags:["限时写作"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t2-wk5-1", "n": 1, "title": "第三题 SL · 门口的纸箱", "url": "units/protected/index.html?id=y12-t2-wk5-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "网上购物", "负面影响", "选择题"]}, {"id": "y12-t2-wk5-2", "n": 2, "title": "★ 第三题 SLA · 谁在替你选？", "url": "units/protected/index.html?id=y12-t2-wk5-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "算法", "负面影响", "选择题"]}]}] },
          { id:"y12-t2-wk6", no:"WK6", title:"工作与理想（一）", tags:["听力 + 阅读"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t2-wk6-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk6-1", "ready": true, "tags": ["听力", "SL", "换一个班", "在电视台实习的一个星期", "选择题"]}, {"id": "y12-t2-wk6-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk6-2", "ready": true, "tags": ["听力", "SLA", "儿子想接爸爸的面馆", "安静的咖啡馆", "选择题"]}]}, {"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t2-wk6-3", "n": 3, "title": "第三题 SL · 一瓶果酱，一辆自行车", "url": "units/protected/index.html?id=y12-t2-wk6-3", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "选择题"]}, {"id": "y12-t2-wk6-4", "n": 4, "title": "★ 第三题 SLA · 天亮以前", "url": "units/protected/index.html?id=y12-t2-wk6-4", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "选择题"]}]}, {"name": "错题再练", "ico": "🎯", "sections": [{"id": "y12-t2-wk6-5", "n": 5, "title": "听得准，写完整", "url": "units/protected/index.html?id=y12-t2-wk6-5", "ready": true, "tags": ["听力", "一句话听力", "限定词", "归纳", "SL", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk7", no:"WK7", title:"工作与理想（二）", tags:["听力 + 阅读"], groups:[{"name": "综合题", "ico": "🧩", "sections": [{"id": "y12-t2-wk7-1", "n": 1, "title": "综合题：好处和原因 + 译得准", "url": "units/protected/index.html?id=y12-t2-wk7-1", "ready": true, "tags": ["第三题", "综合题", "归纳", "翻译", "SL", "SLA", "选择题"]}]}] },
          { id:"y12-t2-wk8", no:"WK8", title:"听力 + 阅读限时练习", tags:[], groups:[{"name": "错题再练", "ico": "🎧", "sections": [{"id": "y12-t2-wk8-1", "n": 1, "title": "听得懂，译得准", "url": "units/protected/index.html?id=y12-t2-wk8-1", "ready": true, "tags": ["听力", "词卡", "限定词", "翻译", "选择题", "SL", "SLA"]}]}] },
          { id:"y12-t2-wk9", no:"WK9", title:"环保与健康（一）", tags:["评估文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t2-wk9-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk9-1", "ready": true, "tags": ["听力", "SL", "一起去跑步", "海边的星期六早晨", "选择题"]}, {"id": "y12-t2-wk9-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t2-wk9-2", "ready": true, "tags": ["听力", "SLA", "女儿想吃素", "关灯的小镇", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t2-wk9-3", "n": 3, "title": "评估文 SL · 好处和问题", "url": "units/protected/index.html?id=y12-t2-wk9-3", "ready": true, "tags": ["小作文", "评估文", "报告", "校报文章", "SL", "选择题"]}, {"id": "y12-t2-wk9-4", "n": 4, "title": "★ 评估文 SLA · 利与弊", "url": "units/protected/index.html?id=y12-t2-wk9-4", "ready": true, "tags": ["小作文", "评估文", "博客", "SLA", "选择题"]}]}] }
        ] },
        { id:"y12-t3", no:"T3", title:"第三学期", topic:"环保 · 人工智能 · 社会热点", weeks:[
          { id:"y12-t3-wk1", no:"WK1", title:"环保与健康（二）", tags:["评估文"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t3-wk1-1", "n": 1, "title": "第三题 SL · 歪胡萝卜", "url": "units/protected/index.html?id=y12-t3-wk1-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "食物浪费", "原因", "选择题"]}, {"id": "y12-t3-wk1-2", "n": 2, "title": "★ 第三题 SLA · 一件 T 恤的代价", "url": "units/protected/index.html?id=y12-t3-wk1-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "快时尚", "假如", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t3-wk1-3", "n": 3, "title": "评估文 SL · 自己想内容，新旧比较", "url": "units/protected/index.html?id=y12-t3-wk1-3", "ready": true, "tags": ["大作文", "评估文", "博客", "信", "SL", "选择题"]}, {"id": "y12-t3-wk1-4", "n": 4, "title": "★ 评估文 SLA · 自己想内容，新旧比较", "url": "units/protected/index.html?id=y12-t3-wk1-4", "ready": true, "tags": ["大作文", "评估文", "博客", "报告", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk2", no:"WK2", title:"科技与人工智能（一）", tags:["评估文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t3-wk2-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk2-1", "ready": true, "tags": ["听力", "SL", "新来的扫地机器人", "海滩上的无人机", "选择题"]}, {"id": "y12-t3-wk2-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk2-2", "ready": true, "tags": ["听力", "SLA", "AI 写的生日祝福", "留住外公的家乡话", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t3-wk2-3", "n": 3, "title": "评估文 SL · 从谁的角度写", "url": "units/protected/index.html?id=y12-t3-wk2-3", "ready": true, "tags": ["大作文", "评估文", "说服文", "正式信件", "校刊文章", "SL", "选择题"]}, {"id": "y12-t3-wk2-4", "n": 4, "title": "★ 评估文 SLA · 从谁的角度写", "url": "units/protected/index.html?id=y12-t3-wk2-4", "ready": true, "tags": ["大作文", "评估文", "说服文", "博客", "报纸文章", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk3", no:"WK3", title:"科技与人工智能（二）", tags:["说服文"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t3-wk3-1", "n": 1, "title": "第三题 SL · 奶奶接到的电话", "url": "units/protected/index.html?id=y12-t3-wk3-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "防骗", "办法和理由", "选择题"]}, {"id": "y12-t3-wk3-2", "n": 2, "title": "★ 第三题 SLA · 会讲故事的声音", "url": "units/protected/index.html?id=y12-t3-wk3-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "有声书", "比较", "选择题"]}]}, {"name": "小作文 + 大作文", "ico": "📝", "sections": [{"id": "y12-t3-wk3-3", "n": 3, "title": "说服文 SL · 把材料变成劝人的话", "url": "units/protected/index.html?id=y12-t3-wk3-3", "ready": true, "tags": ["小作文", "大作文", "说服文", "邮件", "演讲稿", "SL", "选择题"]}, {"id": "y12-t3-wk3-4", "n": 4, "title": "★ 说服文 SLA · 用比较来说服", "url": "units/protected/index.html?id=y12-t3-wk3-4", "ready": true, "tags": ["小作文", "大作文", "说服文", "演讲稿", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk4", no:"WK4", title:"社会热点（一）", tags:["说服文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t3-wk4-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk4-1", "ready": true, "tags": ["听力", "SL", "先试养一个月", "学校的共享雨伞", "选择题"]}, {"id": "y12-t3-wk4-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk4-2", "ready": true, "tags": ["听力", "SLA", "外公的网上棋友", "老人和老狗", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t3-wk4-3", "n": 3, "title": "说服文 SL · 抓题眼", "url": "units/protected/index.html?id=y12-t3-wk4-3", "ready": true, "tags": ["大作文", "说服文", "评估文", "演讲稿", "邮件", "限时写", "SL", "选择题"]}, {"id": "y12-t3-wk4-4", "n": 4, "title": "★ 说服文 SLA · 抓题眼", "url": "units/protected/index.html?id=y12-t3-wk4-4", "ready": true, "tags": ["大作文", "说服文", "评估文", "报刊文章", "邮件", "博客", "限时写", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk5", no:"WK5", title:"社会热点（二）", tags:["限时写作"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t3-wk5-1", "n": 1, "title": "第三题 SL · 舞会上的旧礼服", "url": "units/protected/index.html?id=y12-t3-wk5-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "共享衣橱", "克服困难", "选择题"]}, {"id": "y12-t3-wk5-2", "n": 2, "title": "★ 第三题 SLA · 老电影院的灯又亮了", "url": "units/protected/index.html?id=y12-t3-wk5-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "电影院", "克服困难", "选择题"]}]}] },
          { id:"y12-t3-wk6", no:"WK6", title:"中国文化 · 老传统新做法（一）", tags:["文化讨论"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t3-wk6-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk6-1", "ready": true, "tags": ["听力", "SL", "跟奶奶学包粽子", "每天十五分钟太极", "选择题"]}, {"id": "y12-t3-wk6-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk6-2", "ready": true, "tags": ["听力", "SLA", "去云南过年", "不用钉子的积木", "选择题"]}]}, {"name": "文化讨论", "ico": "🗣️", "sections": [{"id": "y12-t3-wk6-3", "n": 3, "title": "文化讨论（一）定题目、选图片、找资料", "url": "units/protected/index.html?id=y12-t3-wk6-3", "ready": true, "tags": ["口语", "文化讨论", "题目", "图片", "资料", "SL", "SLA", "选择题"]}, {"id": "y12-t3-wk6-4", "n": 4, "title": "文化讨论（二）从事实到看法", "url": "units/protected/index.html?id=y12-t3-wk6-4", "ready": true, "tags": ["口语", "文化讨论", "饺子", "汉服", "范例", "SL", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk7", no:"WK7", title:"中国文化 · 老传统新做法（二）", tags:["文化讨论"], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t3-wk7-1", "n": 1, "title": "第三题 SL · 风筝和茶车", "url": "units/protected/index.html?id=y12-t3-wk7-1", "ready": true, "tags": ["第三题", "阅读", "听力", "SL", "风筝", "茶", "共同的地方", "选择题"]}, {"id": "y12-t3-wk7-2", "n": 2, "title": "★ 第三题 SLA · 木偶醒了", "url": "units/protected/index.html?id=y12-t3-wk7-2", "ready": true, "tags": ["第三题", "阅读", "听力", "SLA", "木偶", "期待", "选择题"]}]}, {"name": "文化讨论", "ico": "🗣️", "sections": [{"id": "y12-t3-wk7-3", "n": 3, "title": "文化讨论（三）听范例，看着图片说", "url": "units/protected/index.html?id=y12-t3-wk7-3", "ready": true, "tags": ["口语", "文化讨论", "图片", "饺子", "汉服", "范例", "SL", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk8", no:"WK8", title:"中国文化 · 老传统新做法（三）", tags:["文化讨论"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t3-wk8-1", "n": 1, "title": "听力 SL · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk8-1", "ready": true, "tags": ["听力", "SL", "龙舟上少了一个人", "会画画的糖", "选择题"]}, {"id": "y12-t3-wk8-2", "n": 2, "title": "★ 听力 SLA · Part A + B", "url": "units/protected/index.html?id=y12-t3-wk8-2", "ready": true, "tags": ["听力", "SLA", "今年的清明节", "把古诗唱出来", "选择题"]}]}, {"name": "文化讨论", "ico": "🗣️", "sections": [{"id": "y12-t3-wk8-3", "n": 3, "title": "文化讨论（四）应对追问", "url": "units/protected/index.html?id=y12-t3-wk8-3", "ready": true, "tags": ["口语", "文化讨论", "追问", "饺子", "汉服", "量词", "SL", "SLA", "选择题"]}]}] },
          { id:"y12-t3-wk9", no:"WK9", title:"模拟听力", tags:["文化讨论"], groups:[] }
        ] },
        { id:"y12-t4", no:"T4", title:"第四学期", topic:"考前练习", weeks:[
          { id:"y12-t4-wk1", no:"WK1", title:"口试练习（一）", tags:["限时听力", "小作文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t4-wk1-1", "n": 1, "title": "听得懂、译得准", "url": "units/protected/index.html?id=y12-t4-wk1-1", "ready": true, "tags": ["听力", "一句话听力", "计划变了", "时间", "小词", "SL", "SLA", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t4-wk1-2", "n": 2, "title": "口试练习（一）从对话接到讨论", "url": "units/protected/index.html?id=y12-t4-wk1-2", "ready": true, "tags": ["口语", "示范对话", "比较题", "饺子", "汉服", "SL", "SLA", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t4-wk1-3", "n": 3, "title": "说服文 SL · 用材料劝人", "url": "units/protected/index.html?id=y12-t4-wk1-3", "ready": true, "tags": ["小作文", "说服文", "信", "图表", "SL", "选择题"]}, {"id": "y12-t4-wk1-4", "n": 4, "title": "★ 说服文 SLA · 从材料里挑好处", "url": "units/protected/index.html?id=y12-t4-wk1-4", "ready": true, "tags": ["小作文", "说服文", "邮件", "SLA", "选择题"]}]}] },
          { id:"y12-t4-wk2", no:"WK2", title:"口试练习（二）", tags:["限时听力", "小作文"], groups:[{"name": "听力", "ico": "🎧", "sections": [{"id": "y12-t4-wk2-1", "n": 1, "title": "听得懂、译得准（二）", "url": "units/protected/index.html?id=y12-t4-wk2-1", "ready": true, "tags": ["听力", "一句话听力", "原因", "大数字", "熟语", "SL", "SLA", "选择题"]}]}, {"name": "口语", "ico": "🗣️", "sections": [{"id": "y12-t4-wk2-2", "n": 2, "title": "口试练习（二）一个题目往深里说", "url": "units/protected/index.html?id=y12-t4-wk2-2", "ready": true, "tags": ["口语", "示范对话", "学校乐队", "篮球队", "SL", "SLA", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t4-wk2-3", "n": 3, "title": "评估文 SL · 分好处和问题", "url": "units/protected/index.html?id=y12-t4-wk2-3", "ready": true, "tags": ["小作文", "评估文", "文章", "客观", "SL", "选择题"]}, {"id": "y12-t4-wk2-4", "n": 4, "title": "★ 评估文 SLA · 看博客和图表", "url": "units/protected/index.html?id=y12-t4-wk2-4", "ready": true, "tags": ["小作文", "评估文", "文章", "图表", "SLA", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t4-wk2-5", "n": 5, "title": "★ 说服文 SLA · 找题眼", "url": "units/protected/index.html?id=y12-t4-wk2-5", "ready": true, "tags": ["大作文", "说服文", "演讲稿", "SLA", "选择题"]}]}] },
          { id:"y12-t4-wk3", no:"WK3", title:"整卷限时练习（一）", tags:[], groups:[{"name": "第三题：阅读 + 听力", "ico": "📖", "sections": [{"id": "y12-t4-wk3-1", "n": 1, "title": "证据写得准", "url": "units/protected/index.html?id=y12-t4-wk3-1", "ready": true, "tags": ["第三题", "英文回答", "证据", "SL", "SLA", "选择题"]}]}, {"name": "小作文", "ico": "✍️", "sections": [{"id": "y12-t4-wk3-2", "n": 2, "title": "记叙文 SL · 写自己的经历", "url": "units/protected/index.html?id=y12-t4-wk3-2", "ready": true, "tags": ["小作文", "记叙文", "日记", "感受", "SL", "选择题"]}, {"id": "y12-t4-wk3-3", "n": 3, "title": "★ 记叙文 SLA · 写自己的经历", "url": "units/protected/index.html?id=y12-t4-wk3-3", "ready": true, "tags": ["小作文", "记叙文", "邮件", "图表", "感受", "SLA", "选择题"]}]}, {"name": "大作文", "ico": "📝", "sections": [{"id": "y12-t4-wk3-4", "n": 4, "title": "大作文 SL · 选题和找题眼", "url": "units/protected/index.html?id=y12-t4-wk3-4", "ready": true, "tags": ["大作文", "说明文", "评估文", "题眼", "SL", "选择题"]}, {"id": "y12-t4-wk3-5", "n": 5, "title": "★ 大作文 SLA · 选题和找题眼", "url": "units/protected/index.html?id=y12-t4-wk3-5", "ready": true, "tags": ["大作文", "说明文", "想象文", "题眼", "SLA", "选择题"]}]}] },
          { id:"y12-t4-wk4", no:"WK4", title:"整卷限时练习（二）", tags:[], groups:[] },
          { id:"y12-t4-wk5", no:"WK5", title:"整卷限时练习（三）", tags:[], groups:[] },
          { id:"y12-t4-wk6", no:"WK6", title:"考前总复习", tags:[], groups:[] }
        ] }
      ],
      basics:[
        { id:"y12-ctl", drill:true, plain:true, title:"话题词汇句型-听力阅读", url:"", tags:[], sections:[
          { id:"y12-ctl-01", n:1, title:"社区、家庭与养老", url:"units/protected/index.html?id=y12-ctl-01", ready:true },
          { id:"y12-ctl-02", n:2, title:"科技与数字生活", url:"units/protected/index.html?id=y12-ctl-02", ready:true },
          { id:"y12-ctl-03", n:3, title:"中国文化与艺术", url:"units/protected/index.html?id=y12-ctl-03", ready:true },
          { id:"y12-ctl-04", n:4, title:"学校与学习", url:"", ready:false },
          { id:"y12-ctl-05", n:5, title:"旅游与跨文化", url:"units/protected/index.html?id=y12-ctl-05", ready:true },
          { id:"y12-ctl-06", n:6, title:"工作与理想", url:"units/protected/index.html?id=y12-ctl-06", ready:true },
          { id:"y12-ctl-07", n:7, title:"环保与健康", url:"units/protected/index.html?id=y12-ctl-07", ready:true },
          { id:"y12-ctl-08", n:8, title:"日常生活、消费与娱乐", url:"units/protected/index.html?id=y12-ctl-08", ready:true }
        ] },
        { id:"y12-czw", drill:true, plain:true, title:"话题词汇句型-作文", url:"", tags:[], sections:[
          { id:"y12-czw-01", n:1, title:"社区、家庭与养老", url:"units/protected/index.html?id=y12-czw-01", ready:true },
          { id:"y12-czw-02", n:2, title:"科技与数字生活", url:"units/protected/index.html?id=y12-czw-02", ready:true },
          { id:"y12-czw-03", n:3, title:"中国文化与艺术", url:"units/protected/index.html?id=y12-czw-03", ready:true },
          { id:"y12-czw-04", n:4, title:"学校与学习", url:"units/protected/index.html?id=y12-czw-04", ready:true },
          { id:"y12-czw-05", n:5, title:"旅游与跨文化", url:"units/protected/index.html?id=y12-czw-05", ready:true },
          { id:"y12-czw-06", n:6, title:"工作与理想", url:"units/protected/index.html?id=y12-czw-06", ready:true },
          { id:"y12-czw-07", n:7, title:"环保与健康", url:"units/protected/index.html?id=y12-czw-07", ready:true },
          { id:"y12-czw-08", n:8, title:"日常生活、消费与娱乐", url:"units/protected/index.html?id=y12-czw-08", ready:true }
        ] },
        { id:"y12-cky", drill:true, plain:true, title:"话题词汇句型-口语", url:"", tags:[], sections:[
          { id:"y12-cky-01", n:1, title:"个人", url:"units/protected/index.html?id=y12-cky-01", ready:true, group:"GC" },
          { id:"y12-cky-02", n:2, title:"家庭", url:"units/protected/index.html?id=y12-cky-02", ready:true, group:"GC" },
          { id:"y12-cky-03", n:3, title:"朋友", url:"units/protected/index.html?id=y12-cky-03", ready:true, group:"GC" },
          { id:"y12-cky-04", n:4, title:"学校", url:"units/protected/index.html?id=y12-cky-04", ready:true, group:"GC" },
          { id:"y12-cky-05", n:5, title:"爱好", url:"units/protected/index.html?id=y12-cky-05", ready:true, group:"GC" },
          { id:"y12-cky-06", n:6, title:"将来打算", url:"units/protected/index.html?id=y12-cky-06", ready:true, group:"GC" },
          { id:"y12-cky-07", n:7, title:"文化讨论常用词汇句型", url:"units/protected/index.html?id=y12-cky-07", ready:true, group:"文化讨论" }
        ] },
        { id:"y12-ksff", drill:true, plain:true, ready:false, title:"考试方法", url:"", tags:[], sections:[
          { id:"y12-ksff-01", n:1, title:"听力为什么扣分", url:"", ready:false },
          { id:"y12-ksff-02", n:2, title:"第三题 7 步", url:"", ready:false },
          { id:"y12-ksff-03", n:3, title:"五种文体的要求", url:"", ready:false }
        ] }
      ],
      essays:[
        { id:"y12-xzw", drill:true, plain:true, ready:false, title:"小作文", url:"", tags:[], sections:[
          { id:"y12-xzw-01", n:1, title:"记叙文", url:"", ready:false },
          { id:"y12-xzw-02", n:2, title:"说明文", url:"", ready:false },
          { id:"y12-xzw-03", n:3, title:"评估文", url:"", ready:false },
          { id:"y12-xzw-04", n:4, title:"说服文", url:"", ready:false }
        ] },
        { id:"y12-dzw", drill:true, plain:true, ready:false, title:"大作文", url:"", tags:[], sections:[
          { id:"y12-dzw-01", n:1, title:"记叙文", url:"", ready:false },
          { id:"y12-dzw-02", n:2, title:"说明文", url:"", ready:false },
          { id:"y12-dzw-03", n:3, title:"评估文", url:"", ready:false },
          { id:"y12-dzw-04", n:4, title:"说服文", url:"", ready:false },
          { id:"y12-dzw-05", n:5, title:"想象文", url:"", ready:false }
        ] }
      ]
    }
  ]
};
