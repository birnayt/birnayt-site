import assert from 'node:assert/strict';
import worker from './worker.mjs';
const request = async (path, method='GET') => worker.fetch(new Request('https://birnayt.com'+path,{method}));
const routes = ['/en/','/pt/','/en/about/','/pt/about/','/en/projects/','/pt/projects/','/en/tags/','/pt/tags/','/en/search/','/pt/search/','/en/tags/rust/','/en/tags/python/','/en/tags/bioinformatics/','/en/categories/research/','/pt/categories/engineering/','/en/posts/single-cell-immunotherapy-benchmark/','/pt/posts/single-cell-immunotherapy-benchmark/','/en/posts/numerical-edge-cases/','/pt/posts/numerical-edge-cases/','/en/feed.xml','/pt/feed.xml','/robots.txt','/sitemap.xml','/pgp.asc','/style.css','/site.js','/favicon.svg'];
for (const path of routes) {
 const result=await request(path);assert.equal(result.status,200,path);assert.ok((await result.text()).length>20,path);
}
const home=await request('/');assert.equal(home.status,302);assert.equal(home.headers.get('Location'),'https://birnayt.com/en/');
const projEn=await (await request('/en/projects/')).text();assert.match(projEn,/<strong>112<\/strong>/);assert.match(projEn,/27 external repositories/);assert.match(projEn,/figcraft/);assert.match(projEn,/glam-rs/);
const projPt=await (await request('/pt/projects/')).text();assert.match(projPt,/<strong>112<\/strong>/);assert.match(projPt,/27 repositórios externos/);
const query=await (await request('/en/search/?q=CXCL13')).text();assert.match(query,/What a single-gene baseline reveals/);assert.doesNotMatch(query,/Four numerical bugs/);
const queryPt=await (await request('/pt/search/?q=wide')).text();assert.match(queryPt,/Quatro bugs numéricos/);
assert.match(await (await request('/en/search/?q=QWEFDSFDSF')).text(),/Nothing found/);
assert.equal((await request('/en/not-existing/')).status,404);
assert.equal((await request('/en/','POST')).status,405);
assert.equal(await (await request('/en/','HEAD')).text(),'');
assert.doesNotMatch(await (await request('/en/about/')).text(),/gmail\.com/i);
assert.doesNotMatch(await (await request('/en/about/')).text(),/independent researcher/i);
assert.doesNotMatch(await (await request('/en/about/')).text(),/mizorewww/i);
assert.match(await (await request('/en/about/')).text(),/B62C 12EB 2220 C24C/);
assert.match(await (await request('/en/about/')).text(),/0x5c28C63f3A618e7E228A28a6deD50A922Fef731A/);
assert.match(await (await request('/pt/about/')).text(),/0x5c28C63f3A618e7E228A28a6deD50A922Fef731A/);
assert.match(await (await request('/pgp.asc')).text(),/BEGIN PGP PUBLIC KEY BLOCK/);
const numPost=await (await request('/en/posts/numerical-edge-cases/')).text();
assert.match(numPost,/class="code-block"/);assert.match(numPost,/class="data-table"/);assert.match(numPost,/class="figure-svg"/);assert.match(numPost,/class="callout"/);
const bioPost=await (await request('/pt/posts/single-cell-immunotherapy-benchmark/')).text();
assert.match(bioPost,/class="code-block"/);assert.match(bioPost,/class="data-table"/);assert.match(bioPost,/class="figure-svg"/);
const avatar=await request('/avatar.jpg');
assert.equal(avatar.status,200);assert.equal(avatar.headers.get('Content-Type'),'image/jpeg');
const avatarBytes=new Uint8Array(await avatar.arrayBuffer());assert.equal(avatarBytes[0],255);assert.equal(avatarBytes[1],216);
for(const lang of ['en','pt']){
 const about=await (await request('/'+lang+'/about/')).text();
 assert.match(about,/class="brand-avatar" src="\/avatar\.jpg"/);
 assert.match(about,/class="about-avatar" src="\/avatar\.jpg"/);
 assert.doesNotMatch(about,/beyond.?anvil/i);
 const archive=await (await request('/'+lang+'/')).text();
 assert.match(archive,/class="ledger"/);assert.doesNotMatch(archive,/class="hero"/);
}
console.log(routes.length+' public routes, rich technical articles, dynamic projects, search, privacy and layout checks pass');
