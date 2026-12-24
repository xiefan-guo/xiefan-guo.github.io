# 论文封面使用方法

在项目根目录打开 Codex，复制下面的请求并替换方括号里的内容。直接指定 [SKILL.md](SKILL.md) 的路径即可，无需安装技能。

## 绘制新封面

```text
请读取并按 assets/skills/paper-cover/SKILL.md 的说明，为《[论文标题]》绘制一张专属封面。
论文的核心贡献是[一句话概括]。请用 GPT Image 绘制，保留方形原图，
将 432 × 432 px 的 WebP 保存到 assets/images/papers/，并给出最终提示词。
```

如果 [Research 画廊](../../../papers.html) 已有这篇论文，可以只给标题。补充一句核心贡献，有助于选择更贴切的画面。

## 按需调整

- **只看构图**　把示例最后的绘制和保存要求换成“请先给出两个构图方案和英文提示词，暂时不生成图片。”
- **更新论文画廊**　在请求末尾加上“将封面用于 papers.html 中的对应论文，保留原有分类并加入 Selected。把缩略图、构图说明和最终提示词补充到提示词库。”
- **手动使用 GPT Image**　打开[提示词库](references/prompts.md)，参考已有插图，填写[通用英文模板](references/prompts.md#template)。
