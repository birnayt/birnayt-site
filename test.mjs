import assert from 'node:assert/strict';
import worker from './worker.mjs';
const request = async (path, method='GET') => worker.fetch(new Request('https://birnayt.com'+path,{method}));
const routes = ['/en/','/pt/','/en/about/','/pt/about/','/en/projects/','/pt/projects/','/en/tags/','/pt/tags/','/en/search/','/pt/search/','/en/tags/rust/','/pt/tags/bioinformatics/','/en/categories/research/','/pt/categories/engineering/','/en/posts/single-cell-immunotherapy-benchmark/','/pt/posts/single-cell-immunotherapy-benchmark/','/en/posts/numerical-edge-cases/','/pt/posts/numerical-edge-cases/','/en/feed.xml','/pt/feed.xml','/robots.txt','/sitemap.xml','/style.css','/site.js','/favicon.svg'];
for (const path of routes) {
 const result=await request(path);assert.equal(result.status,200,path);assert.ok((await result.text()).length>20,path);
}
const home=await request('/');assert.equal(home.status,302);assert.equal(home.headers.get('Location'),'https://birnayt.com/en/');
const projEn=await (await request('/en/projects/')).text();assert.match(projEn,/<strong>112<\/strong>/);assert.match(projEn,/27 external repositories/);assert.match(projEn,/figcraft/);assert.match(projEn,/glam-rs/);
const projPt=await (await request('/pt/projects/')).text();assert.match(projPt,/<strong>112<\/strong>/);assert.match(projPt,/27 repositórios externos/);
const query=await (await request('/en/search/?q=CXCL13')).text();assert.match(query,/What does a single-gene baseline/);assert.doesNotMatch(query,/Small numerical edge cases/);
const queryPt=await (await request('/pt/search/?q=estatistica')).text();assert.match(queryPt,/baseline de gene único/);
assert.match(await (await request('/en/search/?q=QWEFDSFDSF')).text(),/Nothing found/);
assert.equal((await request('/en/not-existing/')).status,404);
assert.equal((await request('/en/','POST')).status,405);
assert.equal(await (await request('/en/','HEAD')).text(),'');
assert.doesNotMatch(await (await request('/en/about/')).text(),/gmail\.com/i);
console.log(routes.length+' public routes, search, language, redirects, privacy, 404, HEAD and method checks pass');
const avatar=await request('/avatar.jpg');
assert.equal(avatar.status,200);assert.equal(avatar.headers.get('Content-Type'),'image/jpeg');
const avatarBytes=new Uint8Array(await avatar.arrayBuffer());assert.equal(avatarBytes[0],255);assert.equal(avatarBytes[1],216);
for(const lang of ['en','pt']){
 const about=await (await request('/'+lang+'/about/')).text();
 assert.match(about,/class="brand-avatar" src="\/avatar\.jpg"/);
 assert.match(about,/class="about-avatar" src="\/avatar\.jpg"/);
 assert.doesNotMatch(about,/avatar-fallback/);
 assert.doesNotMatch(about,/beyond.?anvil/i);
 const archive=await (await request('/'+lang+'/')).text();
 assert.match(archive,/class="ledger"/);assert.doesNotMatch(archive,/class="hero"/);
}
console.log('Public avatar, both language profile photos and direct archive layout pass');
