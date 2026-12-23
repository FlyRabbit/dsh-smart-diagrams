import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {resolve,extname} from 'node:path'
import {renderMermaidSVG} from 'beautiful-mermaid'
import {Resvg} from '@resvg/resvg-js'

function render(file) {
  const source=resolve(file||''), ext=extname(source).toLowerCase()
  if(!['.svg','.mmd'].includes(ext)) throw Error('请输入 .mmd 或 .svg 文件路径')
  const base=source.slice(0,-4), png=base+'.png', vector=base+'.svg'
  if(existsSync(png)||(ext==='.mmd'&&existsSync(vector))) throw Error('输出文件已存在，请换一个文件名。')
  const input=readFileSync(source,'utf8').trim()
  if(input.length>1500000) throw Error('图过大，请按阶段拆分。')
  let svg=input
  if(ext==='.mmd') {
    const palette={bg:'#ffffff',fg:'#172d49',accent:'#2563eb',muted:'#4b627d',surface:'#edf5ff',border:'#75a6db',line:'#407bc8'}
    const colors={...palette,_text:palette.fg,'_text-sec':palette.muted,'_text-muted':palette.muted,'_text-faint':'#92a8c1',_line:palette.line,_arrow:palette.accent,'_node-fill':palette.surface,'_node-stroke':palette.border,'_group-fill':'#f8fbff','_group-hdr':'#e5efff','_inner-stroke':'#c1d4ef','_key-badge':'#d8eaff'}
    svg=renderMermaidSVG(input,{...palette,font:'Microsoft YaHei',padding:24})
      .replace(/<style>[\s\S]*?<\/style>/g,'<style>text {font-family: Microsoft YaHei, sans-serif}</style>')
      .replace(/var\(--([\w-]+)\)/g,(all,key)=>colors[key]??all)
      .replace(/^(<svg[^>]*>)/,'$1<rect width="100%" height="100%" fill="#fff"/>')
  }
  if(/<(?:script|foreignObject|image|iframe)\b|\bon\w+\s*=|@import|<!DOCTYPE|(?:href\s*=\s*['"]|url\(\s*['"]?)(?!#)/i.test(svg)) throw Error('仅支持没有外部资源和脚本的静态图。')
  const opts={font:{defaultFontFamily:'Microsoft YaHei',sansSerifFamily:'Microsoft YaHei'},background:'#fff'}
  const {width,height}=new Resvg(svg,opts)
  const value=Math.min(3,3200/Math.max(width,height))
  const bytes=new Resvg(svg,{...opts,fitTo:{mode:'zoom',value}}).render().asPng()
  if(ext==='.mmd')writeFileSync(vector,svg,{flag:'wx'})
  writeFileSync(png,bytes,{flag:'wx'})
  console.log(png,ext==='.mmd'?vector:source)
}
try{render(process.argv[2])}catch(err){console.error(err.message);process.exitCode=1}
