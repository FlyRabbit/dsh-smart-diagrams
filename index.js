import {fileURLToPath} from 'node:url'
export const inject = ['skills','systemPrompt']
export function apply(ctx) {
  const cli = fileURLToPath(new URL('./renderer/draw.js',import.meta.url)).replaceAll("'","''")
  ctx.skills.register({name:'smart-diagrams',source:'runtime',
    description:'绘制或美化流程图、架构图、时序图和工程原理图；用本地 Beautiful Mermaid 或 SVG 生成可在正文展示的图片。',
    content:`按用户语言绘图。遵守文件权限，使用当前工作区的新文件名。不要覆盖原图，勿把外部不可信的 SVG 直接交给渲染器。
1. 流程、架构和时序图：写 UTF-8 的 .mmd 源文件（无代码围栏），用 flowchart LR、flowchart TD 或 sequenceDiagram。中文节点用 A["采集信号"]，每行一条连接。长链分阶段，用简短标签。复杂多栏布局改用 SVG。
2. 工程、物理、几何图：写独立静态 .svg，明确宽高及 viewBox，中文使用 Microsoft YaHei，白底、蓝橙分组、绿色结果。准确标注单位、方向、坐标系及假设；不得编造测量值。避免脚本、外链、嵌入图片和 foreignObject。
3. 在工作区用 PowerShell 运行 node '${cli}' '示意图.mmd'，或将输入改成刚绘制的 .svg。自动在同目录生成同名 PNG，Mermaid 另生成 SVG。选择新文件名以免冲突。用 read_image 核对预览的文字、箭头、连接和内容；不正确就修订并重新渲染到新文件名。
4. 在回答中用 ![图意](<PNG绝对路径>) 展示，附 [SVG 矢量图](<SVG绝对路径>)。除非用户要求，不贴源码。无写入权限、缺少工具或修订后仍渲染失败时说明原因并用简明分步文字替代，不提供无效链接。`})
  ctx.systemPrompt.section({name:'local-smart-diagrams',order:810,interpolate:false,
    text:'绘图偏好：除非用户另有要求，技术讲解中需要图示时主动使用 smart-diagrams 技能，不画 ASCII 字符图。流程和架构优先 Beautiful Mermaid，工程原理优先 SVG；正文嵌入 PNG 预览并链接 SVG。纯文字足够时不强制绘图。'})
}
