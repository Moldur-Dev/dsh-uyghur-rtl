# DSH 维吾尔文 RTL/LTR 与 UKIJ CJK 字体插件

这个插件为 DeepSeek Harness（DSH）的对话内容和输入框提供 RTL/LTR 方向切换，并使用 **UKIJ CJK** 字体显示对话文字，方便维吾尔族用户阅读和输入维吾尔文。

## 功能

- **方向切换按钮**：在输入框工具栏（模型选择器左侧）显示 `LTR` / `RTL` 按钮。点击即可在从左到右和从右到左之间切换。
- **设置项**：在 **设置 → 通用** 中提供“文字方向”一行，包含 `LTR` / `RTL` 两个选项，方便在任意页面切换。
- **对话内容**：切换后，只有消息里的文字内容按所选方向排版（段落、列表、引用、表格等）。消息本身的位置与布局不变：用户消息气泡仍在右侧，助手消息仍占满内容列，操作按钮行、时间戳、附件行都不移动。
- **输入框**：输入框里的文字、占位提示、光标和输入方向随所选方向切换，并使用 UKIJ CJK 字体。输入框下方的控制条（添加附件、模式、权限、模型选择、发送，以及本插件的 `LTR`/`RTL` 按钮）始终保持在从左到右的位置和顺序，不做镜像。
- **思考过程**：RTL 模式下助手回复里的思考/推理过程保持原有的从左到右显示，不跟着正文变成 RTL。
- **代码与公式**：Markdown 代码块、行内代码、KaTeX 公式，以及工具卡片中的终端输出、diff、文件读取块保持从左到右，并使用原有的等宽/数学字体。
- **字体**：对话内容和输入框优先使用系统已安装的 `UKIJ CJK` 字体；如果系统没有安装，插件会通过本机 Host 路由加载内置的 `assets/UKIJCJK.ttf`。
- **持久化**：方向选择保存在浏览器 `localStorage` 的 `dsh.uyghur-rtl.direction` 键中，刷新页面或重启后仍然保留。

## 安装

当前通过 GitHub Release 分发（尚未发布到 npm）：

- 在 DSH 里：**插件 → 添加插件**，填入下面的 Release 包地址，安装后启用：

  ```
  https://github.com/Moldur-Dev/dsh-uyghur-rtl/releases/download/v1.0.5/dsh-uyghur-rtl-1.0.5.tgz
  ```

- 或者命令行：`dsh plugin add https://github.com/Moldur-Dev/dsh-uyghur-rtl/releases/download/v1.0.5/dsh-uyghur-rtl-1.0.5.tgz`
- 也可以直接从仓库安装：`dsh plugin add github:Moldur-Dev/dsh-uyghur-rtl`

### 让 AI 帮你安装

把下面这段发给 DSH 里的 AI 助手：

```text
请帮我安装 DeepSeek Harness 插件 dsh-uyghur-rtl（维吾尔文 RTL/LTR 方向切换与 UKIJ CJK 字体）。

仓库：https://github.com/Moldur-Dev/dsh-uyghur-rtl
安装包：https://github.com/Moldur-Dev/dsh-uyghur-rtl/releases/download/v1.0.5/dsh-uyghur-rtl-1.0.5.tgz

请用插件管理安装这个安装包并启用它；如果插件管理只接受本地目录，请先下载并解压这个 tgz，再安装解压出来的目录。安装完成后告诉我结果，并提醒我重启 DSH、刷新页面。如果安装失败，请把完整报错发给我，不要改动其他插件。
```


## 使用

1. 在插件管理中启用“维吾尔文方向与字体”。
2. 打开任意会话，在输入框工具栏中点击 `LTR` / `RTL` 按钮切换方向。
3. 也可以进入 **设置 → 通用**，在“文字方向”一行选择 `LTR` 或 `RTL`。
4. 按钮显示当前方向；再次点击即可切换回另一方向。

## 字体来源与许可

- 字体文件：`assets/UKIJCJK.ttf`（UKIJ CJK，Version 3.10）。
- 版权信息（来自字体元数据）：Uyghur Computer Science Association，Free distributed and all rights reserved，<http://www.ukij.org>。
- 同目录的 `assets/UKIJCJK.LICENSE.txt` 保留了字体元数据中的版权与分发声明。
- 插件仅在本地加载该字体，不会把对话内容发送到任何外部服务。

## 已知范围

- 方向切换只作用于消息文字内容和输入框文字，不镜像任何行、气泡或工具栏的位置：对话流的列布局、用户气泡的右对齐、输入框下方控制条、侧边栏与设置页都保持原样。
- 代码块、工具终端/diff/读取块和公式固定为从左到右，避免代码和数学公式错位。
- 若浏览器无法访问本机 Host 路由且系统未安装 UKIJ CJK，文字会回退到常见阿拉伯文/中文系统字体。
