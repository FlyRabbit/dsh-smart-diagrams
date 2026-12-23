# DSH Smart Diagrams · 智能工程绘图

DeepSeek Harness 的非官方本地插件。为助手注册 `smart-diagrams` 技能和绘图偏好：流程图优先使用 Beautiful Mermaid，工程示意图使用静态 SVG，在回答中展示 PNG 预览并链接矢量图。它不会替换聊天界面或转换历史消息。

![信号处理流程](examples/preview.png)

## 安装

已测试环境：Windows、PowerShell、Node.js 24、DeepSeek Harness Desktop 0.3.0-rc.4。需要可写工作区和本地 Node.js，中文示例使用 Microsoft YaHei 字体。

1. 克隆或下载此仓库并解压到固定目录，在仓库根目录运行：

   ```powershell
   npm ci --prefix renderer --ignore-scripts
   ```

2. 在 DeepSeek Harness 的「插件 → 添加插件」中选择本地目录，指向本仓库根目录，而不是 `renderer`。确认启用「智能工程绘图」。本地安装会链接目录，安装后不要删除或移动它。
3. 新建对话，尝试「画出信号采集、滤波、特征提取和输出的流程图」或「用 SVG 画出两个正交线圈的空间关系」。是否自动绘图由模型判断，可明确要求使用 `smart-diagrams`。如要恢复默认行为，在插件管理中禁用该插件。

## 单独运行与验证

```powershell
node renderer/draw.js examples/flow.mmd
```

应得到 `examples/flow.svg` 和 `examples/flow.png`。输入自绘的 `.svg` 时只生成同名 PNG。输出已存在时会拒绝覆盖，重新测试请换一个输入文件名。渲染过程不需要在线绘图服务。

仅处理可信、大小合理的本地输入。渲染器会拒绝部分活动内容，但不是 SVG 安全清洗器。Beautiful Mermaid 支持的语法与 Mermaid 不完全相同，复杂图建议直接绘制静态 SVG。

## License

MIT（见 [LICENSE](LICENSE)）。第三方依赖各自保留原许可证，包括 [Beautiful Mermaid](https://github.com/lukilabs/beautiful-mermaid)（MIT）和 [resvg-js](https://github.com/thx/resvg-js)（MPL-2.0）。
