/*
 * 南萤杯赛程数据
 *
 * 这是网页唯一的数据来源，可直接用记事本 / VS Code / 任意文本编辑器修改。
 *
 * 修改说明：
 * 1. event：赛事名称、阶段。
 * 2. teams：参赛位与学校的对应关系。
 *    - code    参赛位编号，必须与 groups[].teamCodes 中的编号一致
 *    - school  学校名称；未确定时填写 "待定"
 *    - logo    单个学校的校徽文件名；没有校徽时留空 ""
 *    - logos   联队的两个校徽文件名，例如 ["中国海洋大学.webp", "北京工业大学.webp"]
 * 3. groups：每个小组 3 支队伍，依次进行 1v2、2v3、3v1 三场比赛。
 *    - topic      辩题，正方与反方之间用 "/" 分隔
 *    - proTopic   正方完整辩题；可用 \n 或直接换行指定断行位置
 *    - conTopic   反方完整辩题；可用 \n 或直接换行指定断行位置
 *    - matches[].home / away 填参赛位编号
 *    - matches[].date / time 填比赛日期和时间
 * 4. extraMatches：十六强、八强、半决赛、决赛等额外场次。
 *    - 可在网页“修改数据 → 新增场次”中添加，也可在这里手动增加
 *    - home / away 直接填写学校名称、单校徽 logo 或联队校徽 logos
 * 5. 修改保存后刷新网页即可生效。
 *    也可以点击网页右上角“修改数据”，在页面中编辑并导出本文件。
 */

window.TOURNAMENT_DATA = {
  event: {
    name: "2026 南萤杯国际华语辩论赛",
    stage: "八强"
  },
  teams: [
    { code: "A3", school: "重庆大学", logo: "重庆大学.webp" },
    { code: "E2", school: "中国海洋大学 & 北京工业大学", logos: ["中国海洋大学.webp", "北京工业大学.webp"] },
    { code: "B2", school: "悉尼大学 & 新南威尔士大学", logos: ["悉尼大学.png", "新南威尔士大学.webp"] },
    { code: "F3", school: "台北科技大学 & 上海健康医学院", logos: ["台北科技大学.png", "上海健康医学院.webp"] },
    { code: "C2", school: "伦敦政治经济学院", logo: "伦敦政治经济学院.png" },
    { code: "G3", school: "墨尔本大学", logo: "墨尔本大学.png" },
    { code: "D1", school: "北京林业大学", logo: "北京林业大学.webp" },
    { code: "H3", school: "上海交通大学", logo: "上海交通大学.webp" }
  ],
  groups: [],
  extraMatches: [
    {
      id: "QF-1",
      stage: "八强",
      home: { school: "重庆大学", logo: "重庆大学.webp" },
      away: { school: "中国海洋大学 & 北京工业大学", logos: ["中国海洋大学.webp", "北京工业大学.webp"] },
      date: "12月12日",
      time: "18:00 - 20:00",
      topic: "社会发展的进步，更应体现为强者能够走得更远 / 弱者能够跟上脚步",
      proTopic: "社会发展的进步，更应体现为\n强者能够走得更远",
      conTopic: "社会发展的进步，更应体现为\n弱者能够跟上脚步"
    },
    {
      id: "QF-2",
      stage: "八强",
      home: { school: "悉尼大学 & 新南威尔士大学", logos: ["悉尼大学.png", "新南威尔士大学.webp"] },
      away: { school: "台北科技大学 & 上海健康医学院", logos: ["台北科技大学.png", "上海健康医学院.webp"] },
      date: "12月12日",
      time: "18:00 - 20:00",
      topic: "社会发展的进步，更应体现为强者能够走得更远 / 弱者能够跟上脚步",
      proTopic: "社会发展的进步，更应体现为\n强者能够走得更远",
      conTopic: "社会发展的进步，更应体现为\n弱者能够跟上脚步"
    },
    {
      id: "QF-3",
      stage: "八强",
      home: { school: "伦敦政治经济学院", logo: "伦敦政治经济学院.png" },
      away: { school: "墨尔本大学", logo: "墨尔本大学.png" },
      date: "12月12日",
      time: "18:00 - 20:00",
      topic: "社会发展的进步，更应体现为强者能够走得更远 / 弱者能够跟上脚步",
      proTopic: "社会发展的进步，更应体现为\n强者能够走得更远",
      conTopic: "社会发展的进步，更应体现为\n弱者能够跟上脚步"
    },
    {
      id: "QF-4",
      stage: "八强",
      home: { school: "北京林业大学", logo: "北京林业大学.webp" },
      away: { school: "上海交通大学", logo: "上海交通大学.webp" },
      date: "12月12日",
      time: "18:00 - 20:00",
      topic: "社会发展的进步，更应体现为强者能够走得更远 / 弱者能够跟上脚步",
      proTopic: "社会发展的进步，更应体现为\n强者能够走得更远",
      conTopic: "社会发展的进步，更应体现为\n弱者能够跟上脚步"
    }
  ]
};
