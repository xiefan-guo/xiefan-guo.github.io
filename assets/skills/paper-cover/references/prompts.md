# 论文封面 · GPT-Image 提示词库

这里收录了 [Research 画廊](../../../../papers.html) 和 [Blog 画廊](../../../../blog.html) 的 GPT-Image 封面和英文提示词，风格参考 [Anthropic Research](https://www.anthropic.com/research)。点击缩略图可查看插图。

[HunyuanImage 3.5](https://hy.tencent.com/research/hy-image35) 和 [HunyuanImage 3.5 Preview](https://hy.tencent.com/research/hy-image35-preview) 均使用 GPT-Image 根据发布图重绘。正式版参考腾讯混元官网，预览版参考[项目列表](https://ephemeral182.github.io/publications/)收录的[带 preview 字标的发布图](https://ephemeral182.github.io/images/hunyuan-image35-preview.png)。两张封面均保留了发布图的字标和配色。复绘时分别上传对应的发布图，校色时以正式版封面为准。

[使用方法与示例](../USAGE.md) · [技能说明](../SKILL.md)

<a id="template"></a>

## 通用英文模板

直接使用 GPT-Image 时，先填写下方的方括号。把研究方法转成一个具体动作，例如让散点聚成轮廓，或让错位的图案重合。论文名用于理解主题，画面内不排文字。

```text
Create an original full-bleed square editorial illustration for a research paper titled “[TITLE]”. The title is context only. The central idea is [ONE-SENTENCE CONTRIBUTION].

Show [ONE FAMILIAR SUBJECT] undergoing [ONE VISIBLE CHANGE THAT CONVEYS THE IDEA]. Place [THE FOCAL SHAPE] in [POSITION] and let [SPECIFIC DETAIL] reveal the change from [START] to [END]. Leave quiet negative space around the decisive contour. Use one continuous composition with a bold silhouette that remains clear at 96 × 96 pixels.

Aim for the tactile print quality of Anthropic Research editorial art. Use [WOOD ENGRAVING, RISOGRAPH, OR CUT-PAPER SCREENPRINT] with [TWO OR THREE INK COLORS] on [PAPER COLOR] uncoated paper. Use flat areas of color, fine paper grain and restrained ink texture. Keep the finest marks close to the focal point.

The art fills the entire 1:1 square. No text, letters, numbers, logos, watermark, borders, captions, UI, mockups, glossy 3D effects or comparison panels.
```

## 插图索引

| 封面 | 论文、项目、文章与提示词 | 画面构思 |
| --- | --- | --- |
| [<img src="../../../images/papers/hunyuanimage-35-ivory.webp" width="96" height="96" alt="HunyuanImage 3.5">](../../../images/papers/hunyuanimage-35-ivory.webp) | [HunyuanImage 3.5](#cover-hunyuanimage-35) | 米白纸上以黑色排线刻画花瓶，保留两道椭圆截线、淡黄色圆球与浅蓝色圆点。 |
| [<img src="../../../images/papers/hunyuanimage-35-preview-ivory.webp" width="96" height="96" alt="HunyuanImage 3.5 Preview">](../../../images/papers/hunyuanimage-35-preview-ivory.webp) | [HunyuanImage 3.5 Preview](#cover-hunyuanimage-35-preview) | 沿用米白、黑色与淡黄色，保留预览版的单道椭圆截线和右下角的 preview 字标。 |
| [<img src="../../../images/papers/erudiff.webp" width="96" height="96" alt="EruDiff">](../../../images/papers/erudiff.webp) | [EruDiff](#cover-erudiff) | 重组知识。用几条错位的橙色纸片重新拼成蝴蝶的右翼。 |
| [<img src="../../../images/papers/g3aft.webp" width="96" height="96" alt="G3AFT">](../../../images/papers/g3aft.webp) | [G3AFT](#cover-g3aft) | 视觉自回归微调。羊驼肖像从左到右逐行成形，镊子轻转下一块，让颈部的绒毛纹理接续起来。 |
| [<img src="../../../images/papers/ctcal.webp" width="96" height="96" alt="CTCal">](../../../images/papers/ctcal.webp) | [CTCal](#cover-ctcal) | 跨时间步校准。五个月相沿对角线叠放，一条细轨道将它们连起来。 |
| [<img src="../../../images/papers/shortft.webp" width="96" height="96" alt="ShortFT">](../../../images/papers/shortft.webp) | [ShortFT](#cover-shortft) | 缩短路径。一条橙红直线抄近路穿过绿色等高线间的发夹弯。 |
| [<img src="../../../images/papers/i4vgen.webp" width="96" height="96" alt="I4VGen">](../../../images/papers/i4vgen.webp) | [I4VGen](#cover-i4vgen) | 从静止到运动。同一只燕子的三次曝光从浅蓝渐变为深蓝。 |
| [<img src="../../../images/papers/initno.webp" width="96" height="96" alt="InitNO">](../../../images/papers/initno.webp) | [InitNO](#cover-initno) | 从噪声到图像。散落的黑红墨点逐渐聚合成一朵虞美人。 |
| [<img src="../../../images/papers/dreamoving.webp" width="96" height="96" alt="DreaMoving">](../../../images/papers/dreamoving.webp) | [DreaMoving](#cover-dreamoving) | 人物视频生成。同一位舞者的三个连续姿态由浅红叠印到深紫，保持发髻与红花不变，让裙摆连成一道弧线。 |
| [<img src="../../../images/papers/script-to-screen.webp" width="96" height="96" alt="From Idea to Script to Screen">](../../../images/papers/script-to-screen.webp) | [From Idea to Script to Screen](#cover-script-to-screen) | 故事化为影像。卷曲的胶片在地平线处延伸成连绵山脊。 |
| [<img src="../../../images/papers/ctsdg.webp" width="96" height="96" alt="CTSDG">](../../../images/papers/ctsdg.webp) | [CTSDG](#cover-ctsdg) | 修复缺失区域。斜贴的彩色撕纸接续了黑白山脊的轮廓和纹理。 |
| [<img src="../../../images/papers/diffusion-4k.webp" width="96" height="96" alt="Diffusion-4K">](../../../images/papers/diffusion-4k.webp) | [Diffusion-4K](#cover-diffusion-4k) | 从粗到细。海浪底部的大像素块逐渐过渡到精细的浪花刻线。 |
| [<img src="../../../images/papers/abpn.webp" width="96" height="96" alt="ABPN">](../../../images/papers/abpn.webp) | [ABPN](#cover-abpn) | 局部修图。三枚透明色片叠印在面颊上，保留下方的雕版细线。 |
| [<img src="../../../images/papers/collaboration.webp" width="96" height="96" alt="共用插图">](../../../images/papers/collaboration.webp) | [共用插图](#cover-collaboration) | 合作。两条蓝灰色线带在浅蓝纸面上交织成结。 |
| [<img src="../../../images/papers/reward-backprop.webp" width="96" height="96" alt="Reward Backpropagation in Diffusion RL">](../../../images/papers/reward-backprop.webp) | [Reward Backpropagation in Diffusion RL](#cover-reward-backprop) | 逆流跃起的鲑鱼与向下的水流，分别表现反向传递的奖励梯度和正向生成过程。 |
| [<img src="../../../images/papers/coding-video.webp" width="96" height="96" alt="Frontier LLMs Powering Coding Agents for Video Generation">](../../../images/papers/coding-video.webp) | [Frontier LLMs Powering Coding Agents for Video Generation](#cover-coding-video) | 打孔纸带渐变为电影胶片，连续的画格里出现奔马的不同步态。 |
| [<img src="../../../images/papers/image-models.webp" width="96" height="96" alt="A Survey of Image Models">](../../../images/papers/image-models.webp) | [A Survey of Image Models](#cover-image-models) | 同一只梨由雕版、套色和网点三种印刷手法拼合，表现对图像模型的并列观察。 |

## 封面提示词

提示词中的尺寸是创作时的缩略图参考值。画廊使用 432 × 432 px 的 WebP，显示尺寸随窗口宽度和列数变化。文字列表不使用封面。

<a id="cover-reward-backprop"></a>

### Reward Backpropagation in Diffusion RL

```text
Use case: stylized-concept
Asset type: original full-bleed, square 1:1 editorial illustration for a technical article titled “Reward Backpropagation in Diffusion RL”. The title is context only.
Primary request: Show one powerful vermilion salmon in a gracefully curved leap back up a rushing slate-teal waterfall. The fish is very large, angled from lower left to upper right and facing upstream, with fine dark indigo engraved scales on an orange-red body. Behind it the broad waterfall is an energetic sweep of parallel cream and deep teal carved lines cascading down in the opposite direction, breaking into just a few droplets. A quiet patch of pale jade sky. The silhouette against the current makes the reward signal traveling backward instantly legible.
Style: beautifully tactile mid-century scientific wood engraving combined with a spare modern risograph print, in the spirit of Anthropic Research editorial art. A single striking graphic idea, bold silhouette readable at 96 pixels, flat spot colors, fine ink marks and subtle grain of uncoated stock. Fill the entire square edge to edge.
No letters, words, numbers, labels, captions, watermarks, borders, logos, decorative frame, 3D render, UI or mockups.
```

<a id="cover-coding-video"></a>

### Frontier LLMs Powering Coding Agents for Video Generation

```text
Use case: stylized-concept
Asset type: original full-bleed, square 1:1 editorial illustration for a technical article titled “Frontier LLMs Powering Coding Agents for Video Generation”. The title is context only.
Primary request: A vintage strip of perforated punched paper tape turns into motion-picture film. One broad gently curved diagonal ribbon entering from lower left, exiting at upper right, unmistakable sprocket holes, clear graphic shapes. A simple arrangement of punch holes at the lower left resolves into two successive frames with detailed silhouettes of the same black horse galloping right in different phases of a stride, in the spirit of early animal motion studies. Keep the two horses large and elegant with anatomically convincing legs. Use midnight-violet ink, warm apricot and creamy yellow on light dusty lavender paper. Keep the paper field quiet and abstract.
Style: beautifully tactile mid-century scientific wood engraving combined with a spare modern risograph print, in the spirit of Anthropic Research editorial art. A single striking graphic idea, bold silhouette readable at 96 pixels, flat spot colors, fine ink marks and subtle grain of uncoated stock. Fill the entire square edge to edge.
No letters, words, numbers, labels, captions, watermarks, borders, logos, decorative frame, 3D render, UI or mockups.
```

<a id="cover-image-models"></a>

### A Survey of Image Models

```text
Use case: stylized-concept
Asset type: original full-bleed, square 1:1 editorial illustration for a technical article titled “A Survey of Image Models”. The title is context only.
Primary request: A single huge pear upright with a gracefully bent stem and one leaf. The silhouette stays perfectly aligned across three broad overlapping vertical torn-paper bands, each showing a different way of depicting the very same pear. The left third is a dark Prussian-blue botanical copper engraving, the middle is a strong golden yellow flat screenprint with an organic highlight, and the right third is a field of cobalt halftone dots. One continuous pear, never several fruits or a grid. Print on soft pale powder-blue paper with a warm ivory center band. Leave the background bare and softly textured. Strong bold close-up, no table or scenery.
Style: beautifully tactile mid-century scientific wood engraving combined with a spare modern risograph print, in the spirit of Anthropic Research editorial art. A single striking graphic idea, bold silhouette readable at 96 pixels, flat spot colors, fine ink marks and subtle grain of uncoated stock. Fill the entire square edge to edge.
No letters, words, numbers, labels, captions, watermarks, borders, logos, decorative frame, 3D render, UI or mockups.
```

<a id="cover-hunyuanimage-35"></a>

### HunyuanImage 3.5

复绘时只需上传[官方发布图](../../../images/papers/hunyuanimage-35.png)。[查看现用封面](../../../images/papers/hunyuanimage-35-ivory.webp)

```text
Use case: style-transfer. One full-bleed 1:1 square illustration for a list of research publications. Redraw the supplied official diagram as a finely engraved small scientific plate.
Use the supplied release artwork for the palette, lettering, shapes and diagram details. Fit the complete diagram inside a square by trimming the empty side margins and extending the ivory paper above and below. Preserve the relative positions and proportions of all elements. Render the shading with fine hand-cut wood engraving.
Use a very light, neutral, warm ivory paper ground #F9F0E2 across the entire square. Very subtle natural paper grain. The vase has NO color fill. Its open highlights are the exact same pale ivory as this paper. Shade it with carefully spaced elegant BLACK curved contour-line engraving on the left side, inside lip and near the base, leaving at least half the body luminous untouched ivory towards the upper right. Crisp black outline, legible fine black construction lines and dense, pure black serif lettering. The only large colored area is the fresh pale citron lemon-yellow ball #FDFD9F with its tiny lemon top node, just a few delicate black engraved lines along its lower-left curve, keeping the majority of the ball bright pale yellow. Tiny outlined sky-blue node #BFEFF6 under vase on baseline. No colored wash anywhere on the vase. No green, peach, pink, rust, ochre, brown, teal or blue tint to paper, vase, typography, or shadows. No amber or orange sphere.
The low round-bellied short-necked vessel sits on the left, the smaller yellow sphere on the right, both sharing one thin black horizontal baseline from x=5% to x=95% at y=74%. Preserve the black dashed vertical axis through center of neck with its small arrow, and both elliptical sections (dashed rear arcs and solid near arcs) at center and lower down, as in the official release diagram. At upper right, reproduce the large upright black serif "Hy" and smaller italic "Image3.5" exactly beneath it. Leave all space under the baseline empty except the short tail of the axis. No text below it. No other words or decorations. Preserve all margins and letter shapes. A flat front-on scan of a tactile limited-ink print, clear at 96px. No panels, no borders, no other subjects, no distraction, no digital gradients, scenery, cast shadows or 3D.
```

<a id="cover-hunyuanimage-35-preview"></a>

### HunyuanImage 3.5 Preview

复绘时只需上传[官方发布图](../../../images/papers/hunyuanimage-35-preview.png)。[查看现用封面](../../../images/papers/hunyuanimage-35-preview-ivory.webp)

```text
Use case: style-transfer. One full-bleed 1:1 square illustration for a list of research publications. Redraw the supplied official diagram as a finely engraved small scientific plate.
Use the supplied release artwork for the palette, lettering, shapes and diagram details. Fit the complete diagram inside a square by trimming the empty side margins and extending the ivory paper above and below. Preserve the relative positions and proportions of all elements. Render the shading with fine hand-cut wood engraving.
Use a very light, neutral, warm ivory paper ground #F9F0E2 across the entire square. Very subtle natural paper grain. The vase has NO color fill. Its open highlights are the exact same pale ivory as this paper. Shade it with carefully spaced elegant BLACK curved contour-line engraving on the left side, inside lip and near the base, leaving at least half the body luminous untouched ivory towards the upper right. Crisp black outline, legible fine black construction lines and dense, pure black serif lettering. The only large colored area is the fresh pale citron lemon-yellow ball #FDFD9F with its tiny lemon top node, just a few delicate black engraved lines along its lower-left curve, keeping the majority of the ball bright pale yellow. Tiny outlined sky-blue node #BFEFF6 under vase on baseline. No colored wash anywhere on the vase. No green, peach, pink, rust, ochre, brown, teal or blue tint to paper, vase, typography, or shadows. No amber or orange sphere.
The low round-bellied short-necked vessel sits on the left, the smaller yellow sphere on the right, both sharing one thin black horizontal baseline from x=5% to x=95% at y=74%. Preserve the black dashed vertical axis through center of neck with its small arrow, and a single elliptical section (dashed rear arc and solid near arc) halfway down the vessel, exactly like the official Preview diagram. No lower ellipse. At upper right, reproduce the large upright black serif "Hy" and smaller italic "Image3.5" exactly beneath it. Include lowercase italic "preview" immediately under the far right of the baseline as in the supplied artwork, large and clear enough to read at thumbnail size. No other words or decorations. Preserve all margins and letter shapes. A flat front-on scan of a tactile limited-ink print, clear at 96px. No panels, no borders, no other subjects, no distraction, no digital gradients, scenery, cast shadows or 3D.
```

#### 统一两版配色

在 GPT-Image 中依次上传 [Preview 封面](../../../images/papers/hunyuanimage-35-preview-ivory.webp)和[正式版封面](../../../images/papers/hunyuanimage-35-ivory.webp)。只调整第一张，第二张用作色彩参考。导出 WebP 后，分别取样比较纸张留白、黄球中央和浅蓝圆点，避开墨线。

```text
Use case: precise-object-edit. This is a minimal print color match of two nearly identical scientific plates. Image 1 (the engraving that says "preview") is the only edit target. Image 2 (the companion engraving without preview) is the exact reference for ink colors and paper stock only. Return only image 1 as a single square, with the precise paper, yellow ink and cyan ink of image 2. Do not redesign or reposition anything.
Sample the pale warm ivory from the background of image 2 and use that SAME ivory consistently on the full background and the uninked part of the vase. Keep its very light warm ivory, ever so slightly rosy rather than greenish, targeting sRGB #F9F0E2 for unprinted paper. Match image 2's flat pale lemon yellow (#FDFD9F) on the ball and its small top dot. Give the tiny blue marker at the foot of the vase image 2’s clear light cyan (#BFEFF6). Match the neutral black ink and the subtle fine-grain uncoated texture of image 2. Clean even field, no mottling or vignette.
Lock every other part of image 1. Keep the exact black horizontal engraving strokes, line weights, contour, positions, dimensions, negative space, baseline, dashed arrow, single upper ellipse and short-necked vessel from the PREVIEW version. Only ONE ellipse inside the vase with the back dashed and front solid. No lower ellipse. Copy the typography of image 1 verbatim: "Hy" and italic "Image3.5" above the sphere, and the lowercase italic "preview" just BELOW the baseline at lower right. No additional text. Preserve all margins and original scale. One single full-bleed square print, no frame, no color swatches, no side-by-side comparison.
```

<a id="cover-erudiff"></a>

### EruDiff

```text
Use case: stylized-concept. Asset type: one original full-bleed 1:1 square editorial illustration for a research paper listing. Art direction inspired by Anthropic Research's handcrafted scientific print collages. Flat scan of a beautifully art-directed illustration, tactile analog ink and fine uncoated paper grain, economical composition, limited ink palette. The picture itself fills the entire square. Keep it striking and legible at 140px. No lettering of any kind, no words, numbers, title, logos, watermark, surrounding border, mockup or type. No gradients or glossy 3D rendering.
Subject: Reassembling knowledge into an image. One large iconic natural-history butterfly with widely spread wings, seen straight from above, occupies about 82% of the square. Its left half is a finely detailed, high contrast black-and-ivory antique scientific engraving of a butterfly wing; the right wing is reconstructed from three aligned but slightly shifted broad horizontal cut-paper strips in vermilion orange and rich black, with the bold markings and veins of the same butterfly wing reappearing in each piece. They cohere to make one exquisite butterfly. Deliberately spare background of pale warm apricot paper, with a single area of faint drafting grid revealed in the lower right. A few small black halftone flecks dissolve at the edge of the orange wing. Contemporary fine-art collage with a bold silhouette, quiet negative space, clear visual hierarchy.
```

<a id="cover-g3aft"></a>

### G3AFT

可直接使用下方提示词复绘，也可上传[现用羊驼封面](../../../images/papers/g3aft.webp)参考方格、镊子与排线。

```text
Use case: stylized-concept
Asset type: a 1:1 square editorial print for G3AFT, conveying visual autoregressive generation and fine-tuning. Show a portrait being assembled from left to right, one square at a time, with fine tweezers carefully adjusting the newest square.

Subject: ONE gentle, unmistakable alpaca in the style of a vintage natural-history block print. Make it calm, soft and quietly curious. Frame the alpaca so its two upright tapered ears, fluffy tousled forelock, soft round dark eyes with small catchlights, short rounded cream muzzle, tiny nostrils and subtly smiling closed mouth are all clearly visible in the four completed rows. A slightly tilted head, a halo of fluffy ivory fleece, and a long woolly neck continuing into the unfinished fifth row. Give the animal a distinct silhouette against a flat warm apricot-orange printed background. Bold midnight blue carved lines and warm ochre shadows describing the curls in its fleece. Gentle natural proportions. No clothing or cartoon face.

Use a six-by-six grid of equal square picture tiles divided by thin pale mint seams. They form one continuous portrait. Four complete rows, then three more squares from the left in row five. At the next position in row five, the dark engraved tweezers from the lower right gently rotate one matching square printed with cream, deep navy and a curl of ochre neck fleece, aligning it with the last completed square. The animal's whole face stays well above the tool. The remaining positions and entire bottom row are empty pale mint paper with a faint grid. No other missing pieces.

Keep the beautiful hand-cut linework, subtle uneven spot inks, tactile uncoated paper grain and clear shapes legible at 90 pixels. Flat print, square full bleed. No text, numbers, logos, frames, hands, watermarks, gloss or 3D.
```

<a id="cover-ctcal"></a>

### CTCal

```text
Use case: stylized-concept. Asset type: one original full-bleed 1:1 square editorial illustration for a research paper listing. Art direction inspired by Anthropic Research's handcrafted scientific print collages. Flat scan of a beautifully art-directed illustration, tactile analog ink and fine uncoated paper grain, economical composition, limited ink palette. The picture itself fills the entire square. Keep it striking and legible at 140px. No lettering of any kind, no words, numbers, title, logos, watermark, surrounding border, mockup or type. No gradients or glossy 3D rendering.
Subject: an elegant sequence of lunar phases capturing the calibration of time. A precise vintage astronomical print, with five large, partially overlapping round discs stepping diagonally upwards from the lower left to upper right. Within the discs the same finely stippled ivory moon gradually waxes from a thin crescent through half to full. Nearly black ink for the shadows. A single slender vermilion ellipse tilts around the sequence like the path of an orbit, disappearing behind the center moon and coming back to the front. Entire ground is a solid, muted lilac-violet paper with a barely visible dot grid. Restrained, poetic, abstracted scientific diagram. The chain of moons is the sole bold graphic. No stars or scenery.
```

<a id="cover-shortft"></a>

### ShortFT

```text
Use case: stylized-concept. Asset type: one original full-bleed 1:1 square editorial illustration for a research paper listing. Art direction inspired by Anthropic Research's handcrafted scientific print collages. Flat scan of a beautifully art-directed illustration, tactile analog ink and fine uncoated paper grain, economical composition, limited ink palette. The picture itself fills the entire square. Keep it striking and legible at 140px. No lettering of any kind, no words, numbers, title, logos, watermark, surrounding border, mockup or type. No gradients or glossy 3D rendering.
Subject: taking a shortcut. A tightly cropped top-down map of a mountain pass, rendered in an unusually graphic linocut style. Sweeping irregular nested contours in deep forest green ink fill a pistachio green paper field like the ripples of a topographic survey. A broad warm ivory serpentine road winds in a long, almost complete U-shaped hairpin detour across the frame. A single, bold, perfectly straight vivid orange-red line with small solid round endpoints cuts directly across the gap between the two arms of this hairpin, a shortcut over the green. Flat color, graphic, understated and immediately readable. No symbols, vehicles, buildings, landmarks or arrows. This is a gorgeously printed modernist book cover without text.
```

<a id="cover-i4vgen"></a>

### I4VGen

```text
Use case: stylized-concept
Asset type: 1:1 square, full-bleed editorial artwork for a machine learning research paper about turning a single still image into a moving video.
Create a spare, striking analog chronophotography collage evoking the illustrated covers on Anthropic Research. A swallow takes flight from a still, captured at three successive instants ascending diagonally from the lower left toward the upper right. Start with the bird in soft blue halftone on a single pale blue rectangular photographic scrap rising from the lower left; the next, overlapping exposure is ultramarine, mid flap; in the foreground the largest and most crisply detailed swallow in near-black blue, wings stretched high, graceful forked tail and white belly, breaks free into open sky. Three swift successive exposures of the very same anatomically convincing swallow in different phases of one wingbeat. Make them a strong unified composition, a clear rhythmic progression, not a grid.
Medium: 19th-century scientific motion study remixed as a bold contemporary offset print. Restrained cyanotype palette of cornflower blue, ultramarine and almost-black navy on a flat pale sky-blue paper ground. Tactile halftone dots and subtle matte paper tooth. Big clean silhouettes legible as a 140px thumbnail, striking negative space. Square format, background extends to the edges. No typography, letters, labels, grid of panels, film strips, added objects, borders, logos, or watermark.
```

<a id="cover-initno"></a>

### InitNO

```text
Use case: stylized-concept
Asset type: square 1:1 full bleed editorial illustration for an AI research paper on creating images from noise. Original art, no words.
Primary request: A single huge, expressive vermilion-red poppy flower with a dark center and an arcing black stem coalesces out of coarse random ink dots. One beautifully simple shape that reads from a distance. On the left third an energetic field of scattered black and red stochastic halftone particles; toward the center, they visibly organize and thicken, becoming the left edge of the poppy. At right the curving petals resolve into clean, solid red. The flower head fills much of the square, slightly right of center, set diagonally, with one slim curved stem running off bottom edge. Warm light cream paper visible in the negative space.
Style: spare, striking, art-directed science journal cover in the editorial spirit of Anthropic Research; analog 2-ink risograph on lightly fibrous paper, red-orange and near-black ink only. Large deliberate shapes, slight print imperfections, natural dots, crisp contrast. Sophisticated and iconic when shrunk to 140px. No gradients, no drop shadows, no border, no mockups, no frames, no typography, numbers, symbols, logos, or watermark.
```

<a id="cover-dreamoving"></a>

### DreaMoving

```text
Use case: stylized-concept
Asset type: one original 1:1 full-bleed editorial print for the research paper “DreaMoving: A Human Video Generation Framework based on Diffusion Models.” The idea is keeping one person's identity consistent through a sequence of changing poses. No text in the artwork.

Subject: a time-lapse of a single adult modern dancer turning gracefully from left to right, captured in exactly THREE successive exposures on the same sheet. The same unmistakable high bun, small red flower in her hair, elegant profile, fitted short-sleeved top, bare feet and wide swirling calf-length circle skirt in all three. Three distinct phases of a single dance turn. At the left, a pale salmon ink impression beginning the turn with arms low. In the middle, a saturated vermilion impression halfway through the turn, arms opening. At the right of center, the dominant final figure printed in very dark aubergine, lifted onto the ball of one foot, her other leg extended back with toes pointed, chin raised in profile facing right, one arm swept up in an arc overhead, the other reaching out gracefully. She looks serene. Lively, convincing anatomy. Her skirt fans out in a great arc with a few deftly engraved curved pleats. The three skirts overlap like translucent printing inks and form ONE continuous sweeping shape across the lower middle. Keep the three heads clearly separated and their profiles distinct. Show each phase at the same scale, on one shared baseline. The darkest figure is cleanly silhouetted in front.

Art direction: an early scientific motion study reimagined as a midcentury dance poster in the spirit of Anthropic Research editorial illustrations. Flat, beautifully cut paper silhouettes with a few fine wood-engraved highlights, tactile screenprint, restrained halftone in the pale impression and subtle dry ink on pale pistachio-green uncoated paper. Only coral, vermilion and deep aubergine inks. Fill nearly the entire square with the movement, all heads, hands and feet within the image. Bold, quiet, readable at 90 × 90 pixels. Empty paper around the gesture. No stage, scenery, shadows, motion lines, filmstrip, panels, typography, letters, numbers, borders, logos, watermark, photography, digital gradients or glossy 3D.
```

<a id="cover-script-to-screen"></a>

### From Idea to Script to Screen

```text
Use case: stylized-concept
Asset type: square 1:1 full-bleed editorial illustration for a research paper about turning a story into long-form video.
Create an original, economical visual metaphor in the spirit of the editorial art on Anthropic Research. A single curling ribbon of dark aubergine movie film unfurls from a bold loose loop in the lower foreground, sweeping in one fluid S bend into distant overlapping mountain ridges. At the horizon the waving edge of the film seamlessly becomes the mountain silhouette under a big pale apricot sun. Two tidy rows of square sprocket holes along the edges of the film identify it instantly. Make this a unified ingenious shape, not a set of pictures. The viewer should feel a film coming to life as a landscape.
Style: midcentury paper cutout screenprint, hand-cut silhouettes, just a little ink grain, striking simple graphic shapes and lots of quiet open sky. Deep eggplant purple ink, muted lavender distant ridge, and a rich golden ochre background with apricot sun. Flat planes, no digital gradients, no 3D gloss. Large dramatic film curl that stays legible at 140px. Full bleed all the way to every edge. No typography, letters, writing, labels, camera, projector, people, decorative borders, logo or watermark.
```

<a id="cover-ctsdg"></a>

### CTSDG · Image Inpainting via Conditional Texture and Structure Dual Generation

```text
Use case: stylized-concept
Asset type: 1:1 full-bleed square editorial illustration for a computer vision research article about image inpainting and restoring structure and texture.
Primary request: A single panoramic, jagged alpine ridge in a striking black ink vintage wood engraving fills the square edge to edge, with a bold central peak, a pale open sky above it and a dark forest along the lower edge. A large, irregular, angular piece of colored paper, with visibly handmade torn edges, patches the middle of the image. The patch reproduces EXACTLY the section of the SAME landscape it covers, now rendered in rich jade-green ink on blush pink paper. The mountain contours, texture marks, and sky line continue seamlessly across the torn patch edge. Compose the colored piece diagonally, spanning about two thirds the width and height of the square, over part of the summit and across the slope, leaving black and white engraving around it. Make the restoration extremely clear and graphic, like color returning through one torn window.
Style: refined scientific editorial photomontage in the spirit of Anthropic Research. Bold cut-paper shape, vintage engraving hatch marks and a restrained tactile print texture. Limited palette of black ink and ivory outside the patch, saturated jade green and soft pink inside. Clear silhouette and strong contrast for legibility at 140 pixels. Flat front-on art, no shadow, no separate frame, no border, no additional subjects, no paper mockup, no text, no letters, no logos, no watermark.
```

<a id="cover-diffusion-4k"></a>

### Diffusion-4K

```text
Use case: stylized-concept
Asset type: original square full-bleed editorial illustration for a research paper on synthesizing high resolution images, designed to be striking at 112 pixels in an academic publications list.
Create one bold breaking ocean wave that resolves from coarse low-resolution squares into exquisite fine detail. Out of a mosaic of chunky teal and deep ink blue pixel squares at the lower left, the same continuous wave arcs high in the middle, curling over to the right into a sharply engraved foamy crest. The wave is the hero, huge and unmistakable, a single sweeping spiral. Make the progressive change in resolution feel intentional and clearly visible. A few large square blocks near the base become smaller squares in the current, then long elegant hand-cut curves and crisp flecks of ivory spray, all on one continuous surface. An isolated small flat vermilion sun in the pale mint sky at upper right. Keep open space around the crest.
Style: tactile mid-century scientific bookplate meets contemporary editorial illustration in the spirit of Anthropic Research covers. Flattened, graphic woodblock print using very few spot inks, midnight indigo, vivid deep turquoise and ivory on pale seafoam paper with a single vermilion accent. Fine uncoated paper grain across the entire square, quiet and beautifully crafted. Powerful silhouette, minimal composition. Original design. No words, numbers, letters, symbols, frames, watermarks, UI, borders, grids, comparison panels, mountains, ships or figures. No photo, no 3D. Square 1:1.
```

<a id="cover-abpn"></a>

### ABPN

```text
Use case: stylized-concept
Asset type: A new full-bleed 1:1 square editorial illustration for a research paper on multi-scale blending for local photo retouching. A strong, recognizable silhouette at 112px.
Primary request: A single elegant adult woman's face in true side profile looking LEFT, very close up. A natural, beautifully engraved eye, nose, and lips, and swept-back dark hair. A large, commanding portrait on a plain dusty warm rose-pink paper ground, cropped by the top, right and bottom edges. Leave calm breathing room in front of her face. Render the portrait entirely in deep dark plum ink on pink, with delicate vintage engraving lines, graceful contour hatching and rich dark areas of hair.
The central visual metaphor: on the cheek only, overprint exactly three transparent flat color discs of different sizes, pale apricot, coral, and vermilion red. Cluster them in a strongly overlapping, slightly offset arrangement centered on her cheekbone. All three circles are visible and the fine plum hatching of her cheek shows through their ink, with clean, luminous intersections. The circles keep the eye, lips and nose clear.
Style: spare, sophisticated vintage print collage in the spirit of a contemporary science journal and Anthropic Research. Highly graphic, few ink colors, flat composition, restrained tactile paper grain. No words or letters, border, watermark, mockup, tools, extra objects, diagram, UI, 3D, drop shadows, or photography.
```

<a id="cover-collaboration"></a>

### 其他合作论文的共用插图

```text
Use case: stylized-concept. Asset type: one original full-bleed 1:1 square editorial illustration for a research paper listing. Art direction inspired by Anthropic Research's handcrafted scientific print collages. Flat scan of a beautifully art-directed illustration, tactile analog ink and fine uncoated paper grain, economical composition, limited ink palette. The picture itself fills the entire square. Keep it striking and legible at 140px. No lettering of any kind, no words, numbers, title, logos, watermark, surrounding border, mockup or type. No gradients or glossy 3D rendering.
Subject: collaboration as overprinting. A quiet, refined, purely abstract mathematical screenprint. On a uniform, pale desaturated powder-blue paper ground, two broad looping bands made of many parallel dark slate blue ink lines weave across one another into an elegant, airy, asymmetrical guilloché knot. A small pale cream circular disc tucked between them. The continuous fine-line curves pass above and below each other, creating pockets of negative space and a subtle moiré effect where they overlap. A beautifully restrained scientific etching with clear rhythm, like 1960s plotter art. One centered, generously sized motif covering 75% of the picture, no frame. Calm muted blue-on-blue, suitable for repeating down the page as a common illustration for co-authored papers. No other elements.
```
