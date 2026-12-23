import {readFileSync,writeFileSync} from 'node:fs'
const [commit,timestamp]=process.argv.slice(2)
if(!/^[0-9a-f]{40}$/.test(commit)||!/^\d{10}$/.test(timestamp))throw Error('Pass the full release commit and Unix timestamp in seconds')
const json=p=>JSON.parse(readFileSync(p,'utf8'))
const pkg=json('package.json')
const url=pkg.repository.url.replace(/^git\+/,'').replace(/\.git$/,'')
const text=field=>Object.fromEntries(['en','zh'].map(lang=>[lang,json(`locale/${lang}.json`).meta[field]]))
const item={name:pkg.name,author:pkg.author,title:text('title'),description:text('description'),keywords:pkg.keywords,
  homepage:pkg.homepage,repository:{url},icon:'data:image/svg+xml;base64,'+readFileSync('icon.svg').toString('base64'),
  versions:[{version:pkg.version,publishTimestamp:Number(timestamp),engines:pkg.engines,source:{type:'git',url,commit}}]}
writeFileSync('index.json',JSON.stringify({format:1,title:{en:'FlyRabbit plugins',zh:'FlyRabbit 插件源'},plugins:[item]},null,2)+'\n',{flag:'wx'})
