import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,rmSync} from 'node:fs';
import {marked} from 'marked';
const template=read('template.html','utf8');
const files=readdirSync('posts').filter(f=>f.endsWith('.md')).sort().reverse();
rmSync('public/posts',{recursive:true,force:true});mkdirSync('public/posts',{recursive:true});
const cards=files.map(file=>{
 if(!/^\d{4}-\d\d-\d\d-[a-z0-9-]+\.md$/.test(file))throw Error(file);
 const [heading,...lines]=read('posts/'+file,'utf8').split(/\r?\n/);
 if(!heading.startsWith('# '))throw Error('Missing title: '+file);
 const title=heading.slice(2).replaceAll('&','&amp;').replaceAll('<','&lt;');
 const body=lines.join('\n').trim(), url='/posts/'+file.replace(/\.md$/,'.html');
 const meta=`<p class="post-meta">${file.slice(0,10)}</p>`;
 const article=`<main class="article">${meta}<h1>${title}</h1>${marked.parse(body)}<a class="read-more" href="/#posts">← 返回文章列表</a></main>`;
 write('public'+url,template.replace(/<main>[\s\S]*?<\/main>/,()=>article).replace('个人博客',()=>title).replace('href="#about"','href="/#about"'));
 return `<article class="post-card">${meta}<h2><a href="${url}">${title}</a></h2>${marked.parse(body.split(/\n\s*\n/)[0])}<a class="read-more" href="${url}">阅读文章 →</a></article>`;
});
write('public/index.html',template.replace('{{count}}',files.length).replace('{{posts}}',()=>cards.join('\n')));
