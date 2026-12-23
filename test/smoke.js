import assert from 'node:assert/strict'
import {mkdtempSync, readFileSync, writeFileSync, rmSync} from 'node:fs'
import {resolve,join,dirname} from 'node:path'
import {spawnSync} from 'node:child_process'
import {apply} from '../index.js'
const root=process.cwd()
const json=p=>JSON.parse(readFileSync(p,'utf8'))
const pkg=json('package.json')
assert.ok(readFileSync(pkg.dsh.bundle.patch,'utf8').includes(`name: '${pkg.name}'`))
for(const lang of ['en','zh']) {
  const {title,description,detail}=json(`locale/${lang}.json`).meta
  assert.ok(title && description)
  assert.match(readFileSync(detail,'utf8'),/^!\[.+\]\(preview\.svg\)\s*$/)
  assert.match(readFileSync(join(dirname(detail),'preview.svg'),'utf8'),/<svg /)
}
let skill,section
apply({skills:{register:s=>skill=s},systemPrompt:{section:s=>section=s}})
assert.equal(skill.name,'smart-diagrams')
assert.ok(section.text.includes(skill.name))
const dir=mkdtempSync(join(root,'.diagram-test-'))
function run(name,expected=0){
  const result=spawnSync(process.execPath,[resolve('renderer/draw.js'),join(dir,name)],{stdio:'inherit',timeout:30000})
  assert.equal(result.status,expected,result.error?.message)
}
try {
  writeFileSync(join(dir,'demo.mmd'),readFileSync('examples/flow.mmd'))
  run('demo.mmd')
  assert.match(readFileSync(join(dir,'demo.svg'),'utf8'),/采集信号/)
  writeFileSync(join(dir,'static.svg'),readFileSync('docs/preview.svg'))
  run('static.svg')
  for(const f of ['static','demo'])assert.equal(readFileSync(join(dir,f+'.png')).subarray(0,8).toString('hex'),'89504e470d0a1a0a')
  run('demo.mmd',1)
} finally {
  if(dirname(dir)===root && dir.startsWith(join(root,'.diagram-test-')))rmSync(dir,{recursive:true,force:true})
}
