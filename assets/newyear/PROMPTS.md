# 跨年素材 AI 生图提示词

生成工具：gpt-image-2.6-sunburst（对话式生图，支持文生图 / 图生图）。
把生成结果存到本目录（`assets/newyear/`），文件名见每节。尺寸按表里选；**透明底**优先在「高级设置」里打开透明背景，不支持就退而求其次：纯白 `#FFFFFF` 背景、无投影、外轮廓清晰（回来我再抠图）。

| 文件 | 用途 | 推荐尺寸 | 建议方式 | 参考图（图生图时附上） |
|---|---|---|---|---|
| `cover-foil-v2.png` | 3D 书封烫金封面 | **4:5 竖版**（没有就 3:4，别选 9:16） | 图生图 | `assets/cover-foil.png` |
| `train-poster-v2.png` | `start.html` 落地页预览图 | **9:16 竖版 4K** | 图生图 | `film/Train.jpg` |
| `station-v2.png` | 样例礼物里的“照片”占位 | **1:1 方图** | 图生图 | `film/station.png` |
| `market-toys-v2.png` | 集市 2×2 纸件图集（替换原 `market-toys.png`） | **1:1 方图，透明底** | 图生图 | `assets/collection/market-toys.png` |
| `winters-edge-v2.png` | 雪地前景 3 行纸件图集（替换原 `winters-edge.png`） | **1:1 方图，透明底** | 图生图 | `assets/collection/winters-edge.png` |
| `midnight-flight-v2.png`（可选） | 夜空中飞过的金箔剪影（替换圣诞老人雪橇） | **3:1 横版**（或 16:9，我来裁） | 图生图 | `assets/midnight-flight.png` |

> 提示词里的 “Image 1” 指你在图生图里附上的参考图；如果用文生图，把 “Image 1 is …” 那半句删掉也能单独用。

---

## 1. 封面 `cover-foil-v2.png`（4:5 竖版 · 图生图，参考 `assets/cover-foil.png`）

```text
Image 1 is the EXACT reference cover for this hardback pop-up book. Keep its heirloom late-Victorian fairy-tale bookbinding style, gilded engraving technique, full-bleed rectangular layout, double gilt border, corner ornaments, lettering style, ornament placement and illustration composition. Change ONLY the theme from Christmas Eve to New Year midnight, keeping everything else identical:

- Woven linen cloth ground: change from oxblood cranberry red to a deep velvety midnight navy-indigo blue, with the same subtle textile tooth.
- The exact gold foil title, two centered lines in the upper third: first line “New Year”, second line “Folded Atlas”. Same magnificent large, gracefully swashed old-style serif lettering with small flourishes on the capitals, richly gilded, bold and legible at small size. Adjust letter size/spacing so both lines fill the same width gracefully. This is the ONLY text. Keep the small radiant eight-pointed gold North Star centered above the title.
- Lower 55% engraved gilt vignette: keep the tiny snowbound steep-gabled wooden cottage with glowing honey windows, tall tiered snowy fir trees on both sides, curling plume of smoke and the tiny red fox in the snow looking up. In the distant sky keep a thin crescent moon and tiny stars, and add a small antique clock tower striking midnight plus a few delicate gold-line fireworks bursting among the stars (restrained, vintage woodcut gold hatching, creamy ivory snow, muted midnight green firs, the fox as the only warm crimson accent).
- Keep the fine double gilt rectangular rule 5% from the edge with delicate gold pine sprigs and berry corner ornaments, tiny snowflakes, perfectly symmetrical, all four corners visible with the same thin margin of cloth outside.
- Edge-to-edge flat front artwork only, orthographic head-on flat scan, perfect rectangle, uniformly lit. No physical book mockup, no perspective, no spine or page edges, no page block, no surface behind it, no outer shadows, no other objects. No author, date, logo, publisher, watermark, extra wording, modern cartoon or CGI.
```

---

## 2. 落地页海报 `train-poster-v2.png`（9:16 竖版 4K · 图生图，参考 `film/Train.jpg`）

```text
Image 1 is the reference poster. Recreate its exact composition, camera angle, lighting, shallow depth of field and charming miniature diorama / vintage painted-storybook look, with these changes:

A green-and-red toy-like steam locomotive with gold trim, snow on its cab roof and warm glowing arched windows, pulling a small green baggage coach piled with wrapped gifts, running on brass rails on the open pop-up book page in the foreground. Behind it a soft-focus snow-covered timber cottage with warm glowing windows and a wreath on the red door, tall snowy firs on the left, a big festive red gift box on the right, all under gentle snowfall and warm golden bokeh. Rich midnight-blue shadows, deep navy night sky with tiny stars and a crescent moon in the upper-left.

Replace the flying sleigh ornament in the sky with one small, distant golden-and-rose firework burst. IMPORTANT: keep the upper third as calm dark navy night sky, and include ABSOLUTELY NO text, no letters, no captions, no watermark, no logo, no border. Vertical 9:16, fill the frame edge to edge.
```

> 需要图里直接带文案的话，把 “ABSOLUTELY NO text” 那句改成：`Put the exact Chinese caption “跨年专列，只卖两张票。” in elegant cream serif lettering, centered near the top of the dark sky.`（模型写中文有翻车风险，建议无字版，我回头用 HTML 叠字。）

---

## 3. 样例照片 `station-v2.png`（1:1 方图 · 图生图，参考 `film/station.png`）

```text
Image 1 is the reference photograph. Keep its exact realistic camera style, square 1:1 framing, and the same two people seen from behind: a young woman in a burgundy coat and thick cream knit scarf with long dark hair, and a young man in a dark wool coat with his arm around her shoulder; standing on a snowy little mountain railway platform. Keep the old wooden station shelter with a warm glowing lantern at the left, snow-dusted fir trees, snowy mountains, the winding snowy railway track on the right with a red steam train approaching and emitting a little steam, and the breath vapour in the cold air.

Change ONLY the time of day and sky: from orange sunset to New Year's midnight — deep indigo-blue starry sky, large elegant golden, champagne and soft rose fireworks blooming above the snowy mountains and the couple, reflected faintly on the snow; the lantern, train windows and the couple remain warmly rim-lit from the left. Keep gentle falling snow. Photorealistic, tactile, cinematic warm-cool contrast, no text, no letters, no watermark, no border, no extra people.
```

---

## 4. 集市纸件图集 `market-toys-v2.png`（1:1 方图透明底 · 图生图，参考 `assets/collection/market-toys.png`）

```text
Image 1 is the style reference. Use case: illustration-story. Asset type: an exactly 2 by 2 sprite atlas for an intricately hand-cut pop-up book. Keep Image 1's exact vintage gouache-and-watercolor-on-textured-paper look, warm illuminated amber highlights, softly inked edge details, cool snow-blue half-tones, muted ruby red, aged brass, dark cedar greens, delicate realistic snowy-miniature detail, and its transparent background style. Do NOT draw the grid; NO sticker outlines, NO text or letters, NO watermark.

A square transparent PNG containing FOUR completely separate die-cut pieces, ONE single object CENTERED IN EACH quadrant, with a perfectly empty transparent cross through the center and generous gaps between them. Each object is a frontal view at eye level, with a level straight bottom edge, seen completely, filling most of its quadrant. Period German New Year handicraft circa 1900:

TOP LEFT: a hanging cluster of two or three ornate round red paper lanterns with gold caps, gold ribs and long silk tassels, lightly dusted with snow and glowing warmly from within.
TOP RIGHT: a quaint symmetrical New Year hot-drinks and treats stall with a red-and-cream striped snowy sloping awning, two thin upright posts with hanging golden lanterns, evergreen garland, three steaming mugs and an antique copper urn on a wooden counter, a little pile of mandarins and red envelopes on the counter (NO letters, NO text).
BOTTOM LEFT: a small potted kumquat tree in a deep crimson glazed pot, glossy dark green leaves, many bright orange fruits, red ribbons and tiny gold coins hanging from the branches, thick snow resting on the top leaves.
BOTTOM RIGHT: one tall vertical string of traditional red paper firecrackers, gold bands, tied with a big festive burgundy bow and two deep green leaves, gently dusted with snow (tall and narrow, like an old candy-cane silhouette).

Render each whole object isolated, without a ground or cast shadow. No extra objects, no people, no text/lettering, no watermark, no border. Square 1:1 image.
```

---

## 5. 雪地前景图集 `winters-edge-v2.png`（1:1 方图透明底 · 图生图，参考 `assets/collection/winters-edge.png`）

```text
Image 1 is the style reference. Use case: illustration-story. A SQUARE asset atlas on transparent background with THREE individual, panoramic, isolated die-cut scenery pieces in THREE SEPARATE HORIZONTAL ROWS stacked vertically; each row fills the available width and about 26 percent of the image height, with perfectly clear empty transparent gaps between the 3 rows. Keep Image 1's exact intricately executed naturalistic vintage gouache and watercolour illustration on fibrous paper, sepia fine ink etched detail, powder snow with soft blue shadows, warm tiny highlights, straight-on low frontal elevation, and transparent-background style.

First row: a short run of six small traditional wooden picket fence boards with a generous cap of fresh snow, strung with a deep green spruce garland and five small glowing round red paper lanterns, muted crimson ribbon bows at either end, little antique golden bells in the middle, snowy tufts at the base.
Second row: a single irregular clump of small evergreen winter shrubs with sprigs sticking upright, deep green distinct serrated leaves, scarlet berries, three pine cones half hidden in snow, and three or four small red envelopes with gold patterns tucked half-hidden into the snow among the leaves, powdered with fat patches of thick snow.
Third row: a small cluster of three different-height baby spruce saplings crowded together on the left with dips of blue-white snow resting on every branch; on the right spreading into a low cluster of red winterberry twigs, exquisitely delicate fluffy dry grasses, three tiny frosted pine cones and three slender golden sparkler sticks glowing with tiny golden sparks, with a little base of snow underneath.

All rows oriented horizontally and wide (about 3.4 to 1), level baseline for each. Each ornament must be a separate silhouette. Entire objects fully visible with margin around, no cast shadows, no horizon line, NO text, no letters, no people, no other objects, no background, no decorative border, no white sticker stroke, isolated with alpha. Square 1:1 image.
```

---

## 6. 可选：夜空剪影 `midnight-flight-v2.png`（3:1 横版 · 图生图，参考 `assets/midnight-flight.png`）

```text
Image 1 is the reference: an antique pop-up book's single horizontal die-cut silhouette that flies across the night sky. Recreate the exact same Victorian German scherenschnitt cut-paper style, same horizontal wide panoramic strip (about 3.2 to 1), same dark inky midnight navy-black matte paper with sparse muted antique-gold gilt touches along the rims, same generous transparent margin around all edges, and the same transparent background.

New subject: ONE small traditional steam locomotive in profile facing right, with a tall flared chimney, a round boiler, a cab with a single tiny glowing gold window, a snowplow pilot on the front, an old-fashioned curve-scrolling brass wheel and connecting rod, pulling exactly TWO small attached carriages; a long curling ribbon of smoke trailing behind to the left and dissolving into tiny gold star sparks and a few tiny clockwork gears. Elegant, magical and readable even at small scale. Keep the whole silhouette travelling slightly upwards to the right.

ABSOLUTELY NO text, no ground, no moon, no snow, no motion blur, no cast shadows, no scene, no background, no border, no outline around the whole ornament. Do not include people or animals.
```

---

## 7. 第三轮：跨年钟楼与孔明灯（API 直出，透明 PNG）

`newyear-clock-tower.png`（1024×1536 · 文生图）：

```text
Use case: illustration-story. Asset type: a single tall die-cut paper centerpiece cutout for an antique Victorian New Year pop-up book. A grand old clock tower (campanile) in midnight navy-blue stone with warm aged-brass and gold trim, seen straight-on at eye level in frontal elevation, vertically symmetrical with a wide stable base. Near the top, a large round illuminated golden clock face with dark blue enamel dial, gold numerals and ornate gold hands pointing to midnight (12:00), surrounded by a carved gold bezel. Below the clock, a belfry arch with one golden bell, then warm amber glowing arched windows descending the tower over several stories, tiny decorative gold clockwork rosettes and snow-dusted ledges, a couple of small glowing crimson-red round paper lanterns with gold tassels hanging under the eaves, and a steep snowy midnight-blue slate spire with a gilded eight-pointed star finial. Thick soft snow caps rest on every ledge, roof and cornice. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows, rich and detailed like an heirloom illustration. The whole tower is fully visible, centered, fills about 92 percent of the frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No text, no letters, no numbers except the clock numerals, no people, no ground, no snow base, no cast shadow, no border, no watermark, no white sticker outline.
```

`newyear-sky-lantern.png`（1024×1024 · 文生图）：

```text
Use case: illustration-story. Asset type: a single die-cut paper ornament for an antique Victorian New Year pop-up book: one traditional Chinese sky lantern (Kongming lantern), a softly rounded tall dome of translucent warm golden-amber rice paper stretched over delicate thin bamboo ribs, glowing brightly from a small flame inside near the open circular bottom, subtle muted crimson-red and antique-gold painted bands and tiny gold star motes around its surface, a short thin gold tassel hanging below. Slightly tilted about 8 degrees as if drifting upward. Vintage hand-painted gouache and watercolour on fibrous paper, warm luminous amber and champagne gold highlights, aged brass, cool snow-blue shadows at the edges. Centered, fills about 80 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No text, no letters, no people, no sky, no ground, no clouds, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：裁掉透明边并保留 4px 透明边距，转为 WebP 透明底：`newyear-clock-tower.webp` 486×1535、`newyear-sky-lantern.webp` 571×992；孔明灯在第五章天空重复摆放 21 盏，第三章天空另放 9 盏。

`newyear-snow-pine.png`（1024×1536 · 文生图，替换第一章左侧圣诞树）：

```text
Use case: illustration-story. Asset type: a single tall die-cut paper cutout of a plain snow-covered spruce tree for an antique Victorian New Year pop-up book. A natural, unadorned evergreen spruce with layered drooping branches heavily laden with thick soft blue-white snow, visible dark teal-green needles underneath, a sturdy dark trunk at the base, seen dead-on from the front in flat elevation. NO baubles, NO baubles or colorful balls, NO ornaments, NO tinsel, NO star on top, NO garland, NO gifts, NO strings of lights. Just two small round crimson-red paper lanterns with antique-gold caps and short gold tassels hanging quietly from two lower branches. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, powdery snow with cool snow-blue shadows, warm muted highlights. The whole tree fills about 92 percent of the frame height, centered, isolated on a perfectly transparent background, crisp die-cut silhouette. No text, no letters, no people, no ground, no cast shadow, no border, no watermark, no white sticker outline.
```

`newyear-cocoa-stall.png`（1024×1024 · 文生图，替换第二章右侧红白条纹小摊）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a quaint symmetrical old-world hot cocoa and winter treats stall for an antique Victorian New Year pop-up book. Straight-on frontal elevation at eye level, level bottom edge. A midnight navy-blue sloping awning with antique-gold trim, tiny gold stars and a subtly scalloped valance (NO stripes, NO red-and-white stripes), a thick cap of snow on the awning; two thin dark wood posts with small warm glowing golden lanterns; an antique brass and copper urn, three steaming mugs, a little pile of mandarins and a few crimson-red envelopes on the wooden counter; muted crimson-red ribbons and tiny gold accents; warm amber glow from within; snow dusted on edges. Vintage hand-painted gouache and watercolour on fibrous paper, same style as an heirloom illustration, warm luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. The whole stall is fully visible, centered, fills about 90 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No text, no letters, no people, no ground, no extra objects, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：裁掉透明边并保留 4px 透明边距，转为 WebP 透明底：`newyear-snow-pine.webp` 934×1512、`newyear-cocoa-stall.webp` 932×974。

---

## 8. 第五轮：可点击的爆竹堆

`newyear-firecracker-bundle.png`（1024×1024 · 文生图，用于第三章、第五章前景可点击爆竹）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a festive Chinese New Year firecracker set for an antique Victorian pop-up book. One compact bundle of five or six bright crimson-red paper firecracker cylinders with antique-gold bands, tied together with a thick gold cord and a small red bow, leaning slightly; beside it two upright red-and-gold paper firework tubes/mortars with conical tops, gold patterns and short fuses, snow dusted on the tops and base; a few tiny gold star flecks and a subtle warm glow. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, the whole cluster fully visible, centered, fills about 78 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No text, no letters, no people, no ground, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：裁掉透明边并保留 4px 透明边距，转为 WebP 透明底：`newyear-firecracker-bundle.webp` 860×972。场景里用 `fireworkProp` 挂透明命中盒，点一下会在道具处炸出金红火花并向夜空发射两枚烟花。

---

## 9. 第六轮：清除剩余圣诞痕迹（API 直出，透明 PNG）

四张都用文生图，尺寸分别为 1536×1024 / 1536×1024 / 1024×1536 / 1024×1024，原图在 `assets/newyear/refs/`。

`newyear-plum-sprig.png`（替换每页地面的冬青红果丛）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a low, wide winter ground decoration for an antique Victorian pop-up book: snow-dusted branches of red plum blossom (wintersweet, mei hua) with small crimson and pink blossoms and buds on dark twigs, two red envelopes with gold patterns, a few antique-gold coins and two pinecones, all resting on a soft drift of snow. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, wide and low composition, the whole cluster fully visible, centered, fills about 90 percent of frame width and 45 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No holly leaves, no Christmas ornaments, no ribbon bow, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

`newyear-lantern-fence.png`（替换第一、五章的圣诞花环栅栏）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a snow-covered rustic wooden picket fence for an antique Victorian pop-up book, decorated for New Year with a string of five small round red paper lanterns with gold tassels hanging along the rail, one red diamond paper-cut with a gold pattern in the middle, and a short string of red firecrackers on one post; snow caps on every picket. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, wide and low composition, the whole fence fully visible, centered, fills about 90 percent of frame width and 55 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No holly, no garland, no ribbon bows, no baubles, no bells, no Christmas elements, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

`newyear-firecracker-string.png`（替换工坊树上的蝴蝶结鞭炮串）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a hanging string of Chinese New Year firecrackers for an antique Victorian pop-up book: a long vertical braid of bright crimson-red paper firecracker cylinders with antique-gold bands, hanging from a small gold ring with a red diamond paper-cut at the top, a red tassel at the bottom and a short fuse. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, the whole string fully visible, centered, fills about 88 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No ribbon bow, no holly, no Christmas elements, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

`newyear-kumquat-pot.png`（替换工坊里带红蝴蝶结的金桔盆景）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a potted kumquat tree for an antique Victorian pop-up book, decorated for Chinese New Year: a small round kumquat tree full of bright orange fruits and dark green leaves in a red-and-gold porcelain pot, with several small red envelopes with gold patterns hanging from the branches and one tiny red paper lantern, a light dusting of snow on top. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, the whole plant and pot fully visible, centered, fills about 85 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No ribbon bows, no baubles, no holly, no Christmas elements, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：按透明边界裁切并补成偶数尺寸，转为 WebP 透明底：`newyear-plum-sprig.webp` 1466×808、`newyear-lantern-fence.webp` 1468×660、`newyear-firecracker-string.webp` 304×1522、`newyear-kumquat-pot.webp` 800×994。四张都作为独立纸件放进 `collection`（`plum` / `lanternFence` / `crackerString` / `kumquat`），原图集里的 `holly`、`fence`、`cane`、`rocker` 裁切坐标已从 `sheets` 移除。

火漆印章没有用生图：`assets/vector/newyear-seal.svg` 是把原 `north-seal.svg` 里的驼鹿图案换成“十二道长短光芒的烟花 + 2027”（数字用路径绘制，不依赖字体），其余蜡质、边缘和高光沿用原文件；封面信封、信纸、车票和信笺的引用都已切换。

---

## 10. 第七轮：年味加强（API 直出，透明 PNG）

`newyear-firecracker-stall.png`（1024×1024 · 文生图，第二章前景可点击的鞭炮摊）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a small low wooden market stall for an antique Victorian pop-up book, selling Chinese New Year firecrackers and fireworks: a midnight navy-blue cloth canopy with antique-gold trim on two thin dark wooden posts, a wooden counter piled with bundles of crimson-red paper firecrackers with gold bands, three upright red-and-gold paper firework rockets, a short string of small round red paper lanterns hanging across the front, and a few red envelopes; snow on the canopy and around the base. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, level bottom edge, the whole stall fully visible, centered, fills about 85 percent of frame width and 75 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No holly, no garland, no ribbon bows, no baubles, no bells, no Christmas elements, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：按透明边界裁切并补成偶数尺寸，转为 WebP 透明底：`newyear-firecracker-stall.webp` 930×844，作为独立纸件 `crackerStall` 放在第二章前景，用 `fireworkProp` 挂透明命中盒，点一下在摊子处炸出火花并向夜空发射两枚烟花。

这一轮没有新图的另外两项是纯代码：
- 夜空偶发远景小烟花：`src/fireworks.js` 的 `ambient()`，`src/main.js` 里读者空闲时每 9–17 秒调用一次，音量 0.3。
- 翻页纸屑：`src/page-confetti.js`，金箔纸屑（加色混合，翻滚时闪烁）和梅花瓣（普通混合）两层点精灵，翻页时由 `src/main.js` 调用 `shower()`。

---

## 11. 第八轮：第三章主角换成羊（API 直出，透明 PNG）

原图是带蓝金围巾的驯鹿，“驯鹿 + 围巾”是圣诞贺卡的经典组合。2027 是羊年，换成挂中国结的盘羊。

`newyear-ram.png`（1024×1024 · 文生图，替换 `north-stag`）：

```text
Use case: illustration-story. Asset type: a single die-cut paper cutout of a noble white ram for an antique Victorian pop-up book, the Chinese New Year zodiac sheep: standing in full right-facing profile on a small low mound of snow, all four legs visible, head lifted and turned slightly towards the viewer, two large curled golden-brown horns, thick cream-white wool with soft curls and a light dusting of snow on the back, a small beard, a red Chinese knot with a gold tassel hanging from a red cord around its neck. Vintage hand-painted gouache and watercolour on fibrous paper, fine sepia ink detail, luminous amber highlights, muted ruby red, aged brass, cool snow-blue shadows. Straight-on frontal elevation, the whole animal and the snow mound fully visible, centered, fills about 88 percent of frame height, isolated on a perfectly transparent background, crisp die-cut silhouette. No scarf, no bell, no sleigh, no reindeer, no antlers, no Christmas elements, no text, no letters, no people, no cast shadow, no border, no watermark, no white sticker outline.
```

处理：按透明边界裁切并补成偶数尺寸，转为 WebP 透明底：`newyear-ram.webp` 946×986，作为独立纸件 `ram` 放在第三章原雄鹿的位置（高 2.7，朝向不变）。

喝水动作没有沿用原来的“头颈拼合”做法（那套接缝是按旧图的围巾量的）。新做法在 `src/forest-workshop-motion.js` 的 `drinkingRam`：把整张纸件换成 40×48 的网格，沿颈绳（从颈后到胸前的一条斜线，按 946×986 图量出的比例坐标）做连续的权重过渡，头和角绕颈根支点旋转，身体前半段略微下沉，四蹄不动。没有接缝，也不需要补片。

---

## 12. 落地页 `start.html` 的喜庆背景（API 直出）

`festive-night.png`（1536×1024 · 文生图，不透明背景）：

```text
Use case: illustration-story. Asset type: a wide background painting for the landing page of an antique Victorian New Year pop-up book. A calm midnight-blue mountain lake at night in deep winter: dark still water across the lower half, distant snow-covered mountains and a line of dark pine forest on the far shore, warm golden bokeh lights along the shore. In the sky: several golden and crimson fireworks blooming high on the right side, and dozens of small glowing golden sky lanterns drifting up. Deep navy-blue sky, gold and muted crimson accents, cool snow-blue shadows. Vintage hand-painted gouache and watercolour on fibrous paper, soft and fairly dark overall so text can sit on top. Wide landscape composition, the left-centre of the image is calm and dark with no bright details, the fireworks and lanterns are concentrated in the upper right. No text, no letters, no people, no boats, no buildings in the foreground, no Christmas elements, no border, no watermark.
```

处理：转成 JPEG（质量约 88）存为 `assets/newyear/festive-night.jpg`（约 360 KB），原图留在 `assets/newyear/refs/`。`start.html` 里右侧对齐并放大到 118%，让烟花落在海报两侧的空白处；手机竖屏改为按高度铺满、靠右对齐。

第一版的烟花只有金白和绯红两种色调，偏白偏粉、略显单一。之后以它为参考做了一次图生图 `festive-night-v2.png`（1536×1024），只改烟花：金、绯红、翠绿、宝蓝、紫、玫粉，多朵大小不一；湖面、远山、松林、岸灯、孔明灯和构图保持不变。转成 `assets/newyear/festive-night-v2.jpg`（约 370 KB），`start.html` 现在用的是这一张，第一版留在原处备用。

这一页另外两层氛围是纯代码：左上角一串会轻摆的红灯笼（内联 SVG），以及两层循环下落的金箔（CSS 径向渐变）。打开系统的“减少动态效果”时两者都停住。

---

## 13. 落地页主图去圣诞化（API 直出）

原图 `film/Train.jpg` 里是圣诞树、门上的圣诞花环、红绿礼物盒和绿皮火车，整张图像圣诞贺卡。用文生图重画了一张。

`newyear-train-poster.png`（1024×1536 · 文生图，不透明背景）：

```text
Use case: illustration-story. Asset type: a vertical poster illustration for the landing page of an antique Victorian New Year pop-up book: a miniature diorama scene on a snowy night. In the lower half, a small vintage steam locomotive in midnight navy-blue with antique-gold and brass trim, pulling two short carriages, stands on snow-dusted rails in the foreground, facing right, with warm amber light glowing from its windows and a soft plume of white steam. Behind it a small snow-covered wooden railway station with a tall glowing clock tower; the clock hands are two minutes before midnight. On the platform: a few vintage leather suitcases, a stack of cream envelopes tied with red string, and a small brass lantern. The upper third is a deep navy night sky with a thin crescent moon and two or three golden fireworks, kept dark and uncluttered. Hand-painted gouache and watercolour with fine sepia ink detail, soft depth-of-field miniature look, luminous amber highlights, midnight blue, antique gold and muted crimson accents, cool snow-blue shadows. Vertical 9:16 composition, the train and station fully visible in the lower two thirds, centered. No Christmas tree, no wreath, no holly, no gift boxes, no red-and-green colours, no Santa, no sleigh, no text, no letters, no numbers, no people, no watermark, no border.
```

处理：缩到 900×1350 转成 JPEG（质量约 88）存为 `film/train-poster-ny.jpg`（约 310 KB），原图留在 `assets/newyear/refs/`。卡片比例随之从 9:16 改成 2:3，不裁掉车头和车厢。钟面是 AI 画的，指针接近零点，但不保证正好是 23:59。

主图顶部那两朵金白色烟花也想重画成五彩的（同样用图生图），但没有成功：接口返回 409 `IMAGE_QUOTA_EXCEEDED`（图片存储空间不足，请清理可回收图片后重试）。需要清理之后再重试。

同一次修改里，`start.html` 还做了这些（都是代码）：
- 撤掉左上角的红灯笼串，换成一串细线暖金小灯。红灯笼的春节感太强，和右侧的欧美童话风雪屋放在一起会串味。
- 小标题改成 `✦ 2026 — 2027 · NEW YEAR FOLDED ATLAS`。
- 卡片底部加车票角标 `DEC 31 → JAN 01 · NO.2027 · 点击登车 ›`，卡片变窄时（手机竖屏）只留日期和登车签。“点击登车”是细金边小方签，不是红色按钮：页面上只留左侧“走进书里”一个暗红主按钮。
- 卡片顶部那句话背后垫一块暗影；左侧标题背后也垫一层，免得背景里的孔明灯和烟花顶到字上。
- “做一本送给 TA”加了钢笔图标和下划线。

---

## 14. 参考《星火跨年夜》HTML 的烟花（代码 + 本地处理，无生图）

用户提供了 `G:\agywork\星火跨年夜-2026-2027.html`（canvas 实时烟花：粉白棕榈、冰蓝菊花带金点、香槟+玫瑰金双环、金色垂柳、金扇）作为烟花观感参考。

- 立体书 `src/fireworks.js`：色板改为从 sRGB hex 按 `pow(v, 2.1)` 转到线性空间（之前直接拿 sRGB 数值当线性用，叠加后整体发白、发粉），白热项从 `.42/exp(-7.5t)` 降到 `.12/exp(-12t)`；花型改为粉白棕榈、冰蓝/翠绿菊花（每 4 颗金点）、香槟+玫瑰金双环、金色垂柳、紫罗兰光环、绯红牡丹、蓝紫双环；相应下调各花型粒子数；火箭/蒸汽/余烬颜色也改成线性金色，避免白色拖尾。
- 落地页 `start.html`：背景里的手绘烟花清理成干净夜空 `festive-night-v3.jpg`（1536×1024），做法是取源图左半干净夜空（x 0–699，含云、星、孔明灯）关于 x=700 镜像铺到右上天空，按 4× 网格对齐山脊线逐列裁掉多余部分，并保留山体上原有的积雪；原 `festive-night-v2.jpg` 和清理后的 PNG `refs/festive-night-v2-clean.png` 都保留。页面内联 canvas 按参考 HTML 重写了实时烟花：六种花型 + 升空火箭（带金尾/蒸汽/碎钻）+ 双色拖尾 + 绽放闪光 + 余晖，位置按海报/标题实测矩形自动选择（海报上方、右边缘、标题与卡片间隙、标题背后柔光；手机竖屏只在顶部夜空带），`prefers-reduced-motion` 时不创建画布。
- 试错记录：直接按亮色/饱和度做 mask + 多尺度模糊修补会把整片天空糊成色块，还会误伤孔明灯；镜像轴若超过 700 会把原图 x≈730 处的绿色烟花镜像出来，所以轴定在 x=700、接缝处再做 13px 羽化。

---

## 生成完怎么给我

把 6 张（至少前 5 张）原图放进 `assets/newyear/`，保留文件名里的 `-v2` 或直接按上表文件名。跑一张也行，我先接一张给你看效果。我这边会做：缩放/裁白边、必要时抠底、更新 `src/scenery.js` 里的 `sheets` 裁切坐标、同步 `src/gift-export.js` 的 `artwork` 白名单，然后重打包离线版并跑 QA。
