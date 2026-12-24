# 跨年版文案清单（交给 Gemini 写）

> 把本文件整份发给 Gemini，让它按「槽位 ID」返回一份 JSON 或表格即可。
> 写完后我按 ID 填进仓库（大部分在 `index.html`、`src/ui.js`、`src/dedication.js`、`src/newyear.js`、`src/story-performance.js`、`src/ticket.js`、`film/type.js`）。

## 0. 项目与基调

- 原版：圣诞主题的 3D 纸艺立体书《寄给你的第一个冬天 · Christmas Folded Atlas》，五章 + 可编辑礼物 + 可离线导出 HTML。
- 跨年版：公历跨年（12/31 → 1/1），公开发到抖音，**给谁都可以用 / 送谁都可以**，不要具体人名。
- 核心隐喻：**翻页 = 翻年**；一列开往明年的火车；零点第一分钟；雪夜 → 烟花 → 新年的第一缕晨光。
- 视觉：午夜蓝 + 金箔 + 少量红金年味；可提 2027 丁未羊年（可选，不要硬塞）。
- 语气：克制、温柔、有画面感，像旧式立体绘本里的短句。避免营销号腔、土味情话、堆砌感叹号、过度网络梗。
- 语言：界面按钮/章节名保留英文（排版需要），其余以中文为主；英文要短、优雅、能进衬线体大字。

## 1. 槽位表

### A. 品牌与开场（P0）

| ID | 位置 | 现占位文案 | 限制 / 备注 |
|---|---|---|---|
| `brand.zh` | 开场大标题、`start.html` H1、封面 | 寄给你的第一个冬天 | 5–10 个汉字；如需保留原版可复用 |
| `brand.en` | 封面 / 开场副标题 / `<title>` | Christmas Folded Atlas | 2–4 个英文词，建议 `New Year Folded Atlas` 或自创 |
| `brand.meta` | `index.html` meta description | A Christmas pop-up atlas in five hand-crafted paper scenes. | ≤ 120 英文字符 |
| `start.header` | `start.html` 顶部小字 | ✦ CHRISTMAS FOLDED ATLAS | 大写英文，可换 `NEW YEAR FOLDED ATLAS` |
| `start.tagline` | `start.html` 一句引导 | 点一下小火车，跟它一起去小满的圣诞小镇。 | ≤ 26 字；**去掉「小满」** |
| `start.cta1` | 主按钮 | 走进书里 | 4 字 |
| `start.cta2` | 次按钮 | 自己翻阅 | 4 字 |
| `start.cta3` | 底部链接 | 做一本送给 TA | ≤ 8 字 |
| `start.previewAlt` | 预览图 alt | 驶过雪夜木屋的圣诞列车 | ≤ 16 字 |
| `openBook.label` | 封面按钮 | 拆开这份圣诞礼物 | ≤ 10 字 |
| `mail.seal` | 信封 aria | 揭开火漆，拆开礼物 | ≤ 10 字 |
| `cover.postage` | 信封邮戳小字 | DEC 25 / NOËL / NORTH POLE / AIR MAIL / CHRISTMAS POST ✦ 25 DEC | 可改 `DEC 31`、`JAN 1`、`NEW YEAR POST` 等 |

### B. 开场动画文字（`film/type.js`，P0）

| ID | 现占位文案 | 限制 / 备注 |
|---|---|---|
| `intro.hook` | 这趟列车，只卖两张票。 | ≤ 14 字；开书瞬间第一句 |
| `intro.title` | 复用 `brand.zh` + `brand.en` | 开场动画第 2 段大字 + 斜体英文 |
| `note.defaultL1` | 周六，老车站见。 | ≤ 10 字；无自定义内容时的信纸两行 |
| `note.defaultL2` | 你带相机，我带热可可。 | ≤ 10 字 |
| `ticket.route` | NORTH POLE EXPRESS | 车票顶部英文，≤ 20 字符 |
| `ticket.title` | 圣 诞 双 人 票 | 6–7 个汉字（建议用「跨 年 双 人 票」） |
| `ticket.sampleTime` | 06:07（无约定时显示） | `HH:MM`，可给 `00:00` |

### C. 五章（`src/ui.js` + `src/book.js` + `src/dedication.js` + `src/story-performance.js`，P0）

每章需要：英文标题 2 段（第 2 段做斜体强调，也印在书页页脚）、英文动作名、中文邀请语、开/关两个中文动作（开关灯按钮）、章节中文描述、底部金色 CTA、探索模式提示。

| 章 | `chN.en`（现占位） | `chN.play`（EN） | `chN.invite`（CN） | `chN.actions` [开, 关] | `chN.passage`（CN） | `chN.cta` | `chN.hint` |
|---|---|---|---|---|---|---|---|
| 1 | Christmas / Eve | Blow the whistle | 让小火车鸣笛 | Light the windows / Dim the windows | 第一份礼物，在小屋门口。 | 拆红礼盒 | 轻点跟车，按住火车沿轨道推行 |
| 2 | Winter / Market | Play the star chimes | 弹一串星光 | Ring the market bell / Dim the garland | 灯串一响，就想让你也听见。 | （无） | 手指划过灯串，逐个点亮星星 |
| 3 | Reindeer / Forest | Call the trout | 唤小鱼跃出水面 | Light the lanterns / Dim the lanterns | 走慢一点吧，让雪地上多留几行并排的脚印。 | （无） | 轻点溪水或木桥，看看水面 |
| 4 | Santa’s / Workshop | Wind the toys | 给玩具上发条 | Wind the workshop / Rest the workshop | 把发条再拧一圈，今晚就能过得慢一点。 | （无） | 按住金色齿轮转一圈，再松手 |
| 5 | Christmas / Morning | Wish on the star | 向树顶的星星许愿 | Light the tree / Dim the tree | 最后一颗星，替我保管着一封信。 | 点星星，读信 | 点一下树顶的星星，跟着星光找礼物 |

- 英文标题约束：每段 1 个词左右（会排成大号衬线体 2 行），如 `['New Year’s','Eve']`、`['Midnight','Countdown']`、`['Wish','Lanterns']`、`['Clockwork','Workshop']`、`['First','Morning']`。
- `chN.passage` ≤ 24 字；`chN.invite` ≤ 10 字；`chN.hint` ≤ 18 字。
- 跨年章节意象参考（任选/重排）：最后一班雪国列车 / 年货灯市与祈福钟 / 河灯与愿望 / 倒计时工坊 / 零点烟花与树顶星。

探索模式小文案（`src/story-performance.js`，P1）：
- `explore.hints[5]`：同 `chN.hint`
- `explore.labels`（13）现：跟上小火车 / 敲敲木门 / 拆开门前的礼物 / 拨动星星灯串 / 摇响铜铃 / 轻点溪水，唤出小鱼 / 转动发条 / 点亮树顶星星 / 拆开星星下的礼盒 / 取出信笺 / 看看这张照片
- `explore.prompts`（7）现：回看全景 / 拖动齿轮上发条 / 划过灯串，弹一曲 / 再唤一次小鱼 / 再鸣一次笛 / 按住齿轮转动，松手送出礼物 / 按住火车停下，沿轨道拖动 / 从左向右划过灯串 / 点右上角扬声器，听星星的声音

### D. 信件 / 礼物编辑器 / 车票（P0–P1）

**D1 默认示例礼物**（`src/dedication.js` 的 `sample`；没填内容时展示）

| ID | 现占位 | 限制 |
|---|---|---|
| `gift.sample.to` | 你 | ≤ 16 字 |
| `gift.sample.from` | 给你留座的人 | ≤ 16 字 |
| `gift.sample.letter` | 逛到圣诞集市的时候，第一口热可可有点烫……（三段，约 150 字） | ≤ 2000 字；建议 120–220 字，2–4 段，跨年版重写 |
| `gift.sample.caption` | （空） | ≤ 96 字，礼盒照片留言 |
| `gift.sample.promise` | 一起坐一趟慢车，去看一场雪。回来的路上，买两杯热可可。 | **≤ 44 字**（车票约定，会排版成 1–3 行） |

**D2 编辑器界面**（`index.html` `#writer` 与 `src/dedication.js`，P1）
- 标题：编辑信封与书信 / 编辑礼物；信封抬头 / 收件人 / 寄件人和信末落款 / 信封寄语 / 信的称呼 / 最后一页的信 / 双人车票上的约定（可留空）/ 红礼盒里的照片和留言
- 按钮：应用修改 / 下载可编辑版 / 下载赠送版 / 导入已有礼物 / 撤销导入 / 返回原绘本
- 说明与状态：`delivery-info`、正在冲印照片…、照片会从第一章门口的红礼盒里弹出来。、正在装订五页纸景和来信…、已生成可编辑版…、已生成赠送版…、写几个字再封好这份礼物吧。、正在印车票…
- 下载文件名：`圣诞礼物_可编辑_<名字>.html` / `圣诞礼物_<名字>.html` → 可改 `跨年礼物_…`；车票图片 `北极特快-圣诞双人车票.png` → 可改 `跨年车票.png`

**D3 读信弹窗与贴纸**（`index.html` `#correspondence`、`src/dedication.js`、`src/interactive-note.js`，P1）
- 收好这封信 / 收好，继续翻页 / 编辑书信 / 编辑照片与留言 / 回到封面 / 展开来信 / 看看照片 / 看看明信片
- 致… / —— 落款；`还记得这一天吗？` / `给 X 留了靠窗的座位`；`我把这一刻，也折进了书里。` / `我就坐在你旁边。车票藏在最后一页的星星里。`
- 贴纸：圣诞来信、向下抽出车票、抽出/收回双人车票、展开信件
- 车票打印件（`src/ticket.js`、`film/type.js`）：`NORTH POLE EXPRESS`、`圣 诞 双 人 车 票`、`25 / DEC`、`ADMIT`、`02`、`SEATS`；开书动画里的 `CHRISTMAS POST` 也在此

### E. 收藏品 / 照片（P1）

- `keepsakes`（7 个，`src/gift-keepsakes.js`）：Winter Robin / Gingerbread Cottage / Sleigh Bells / Rocking Horse / Starlight Lantern / Toy Soldier / Frost Rosette
  - 如跨年版重画收藏品，需要 7 个新英文名（2–3 词），建议方向：零点烟花、守岁钟、红包、许愿签、年桔、跨年车票、生肖羊等（最终以实际 SVG 为准）。
- `places`（18 个照片礼盒地点，`src/gift-photos.js`）：Front steps / Gingerbread stall / Pavilion / Cocoa stall / Footbridge / Toy bench / Woodshop / Carver’s bench / Ribbon table / Delivery chute / Front centre / Left bough / Stocking / Under the pine / Mantel / Sleigh / Right bough / Hearth
- 抽屉文案：Your keepsakes / Photo gifts / Choose a present / Choose a photo / Replace / Remove / Open present / Add photo / View photo / Open a present / Presents opened / Added to keepsakes / In your keepsakes / `X of N presents opened` 等

### F. 倒计时与零点（新增，P0，在 `src/newyear.js`）

| ID | 现占位 | 限制 |
|---|---|---|
| `ny.label` | 距跨年 | ≤ 5 字，倒计时小卡片标题 |
| `ny.days` | 天 | 单位字 |
| `ny.midnightTitle` | 新年快乐 | ≤ 6 字，零点全屏大字 |
| `ny.midnightSub` | 第一分钟，和你一起。 | ≤ 16 字 |

> 零点时同时触发：全屏烟花 + 十二下钟声 + 上面这句贺词 + 生成「第一分钟纪念票」（纪念票文案可另给，≤ 24 字）。

### G. 其他（P2）

- `index.html` 的 aria-label / title（canvas、sound、reset、邮件、翻页、对话框等，多为英文）。
- `README.md` 使用说明（可最后改）。
- 样例礼物 `previews/Christmas-for-Xiaoman.html` 里的个人内容（现为虚构「小满/阿岚」），公共版建议改成通用示例或删除。

## 2. 请 Gemini 按这个 JSON 返回

```json
{
  "brand.zh": "",
  "brand.en": "",
  "brand.meta": "",
  "start.header": "",
  "start.tagline": "",
  "start.cta1": "",
  "start.cta2": "",
  "start.cta3": "",
  "start.previewAlt": "",
  "openBook.label": "",
  "mail.seal": "",
  "cover.postage": "",
  "intro.hook": "",
  "note.defaultL1": "",
  "note.defaultL2": "",
  "ticket.route": "",
  "ticket.title": "",
  "ticket.sampleTime": "",
  "ch1.en": ["", ""], "ch1.play": "", "ch1.invite": "", "ch1.actions": ["", ""], "ch1.passage": "", "ch1.cta": "", "ch1.hint": "",
  "ch2.en": ["", ""], "ch2.play": "", "ch2.invite": "", "ch2.actions": ["", ""], "ch2.passage": "", "ch2.cta": "", "ch2.hint": "",
  "ch3.en": ["", ""], "ch3.play": "", "ch3.invite": "", "ch3.actions": ["", ""], "ch3.passage": "", "ch3.cta": "", "ch3.hint": "",
  "ch4.en": ["", ""], "ch4.play": "", "ch4.invite": "", "ch4.actions": ["", ""], "ch4.passage": "", "ch4.cta": "", "ch4.hint": "",
  "ch5.en": ["", ""], "ch5.play": "", "ch5.invite": "", "ch5.actions": ["", ""], "ch5.passage": "", "ch5.cta": "", "ch5.hint": "",
  "explore.labels": {},
  "explore.prompts": {},
  "gift.sample.to": "",
  "gift.sample.from": "",
  "gift.sample.letter": "",
  "gift.sample.caption": "",
  "gift.sample.promise": "",
  "writer.copy": {},
  "letter.copy": {},
  "ticket.copy": {},
  "keepsakes": [],
  "places": [],
  "ny.label": "",
  "ny.days": "",
  "ny.midnightTitle": "",
  "ny.midnightSub": ""
}
```

凡是 `{}` 或 `[]` 的槽位，按第 1 节列出的原文逐条对应改写即可（保持条目数量与顺序）。字数超限的请自行压缩到限制内。
