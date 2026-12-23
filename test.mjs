import assert from 'node:assert/strict';
import worker from './worker.mjs';
const request = async (path, method='GET') => worker.fetch(new Request('https://birnayt.com'+path,{method}));
const routes = ['/en/','/pt/','/en/about/','/pt/about/','/en/projects/','/pt/projects/','/en/tags/','/pt/tags/','/en/search/','/pt/search/','/en/tags/rust/','/en/tags/python/','/en/tags/bioinformatics/','/en/categories/research/','/pt/categories/engineering/','/en/posts/single-cell-immunotherapy-benchmark/','/pt/posts/single-cell-immunotherapy-benchmark/','/en/posts/numerical-edge-cases/','/pt/posts/numerical-edge-cases/','/en/feed.xml','/pt/feed.xml','/robots.txt','/sitemap.xml','/pgp.asc','/style.css','/site.js','/favicon.svg'];
for (const path of routes) {
 const result=await request(path);assert.equal(result.status,200,path);assert.ok((await result.text()).length>20,path);
}
const home=await request('/');assert.equal(home.status,302);assert.equal(home.headers.get('Location'),'https://birnayt.com/en/');
const projEn=await (await request('/en/projects/')).text();assert.match(projEn,/<strong>113<\/strong>/);assert.match(projEn,/27 external repositories/);assert.doesNotMatch(projEn,/figcraft|ghostex/i);assert.match(projEn,/glam-rs/);assert.match(projEn,/wide\/pull\/417/);assert.match(projEn,/isocline\/pull\/6/);assert.match(projEn,/cupella\/pull\/3/);assert.match(projEn,/orrery\/pull\/5/);assert.match(projEn,/septum\/pull\/3/);assert.match(projEn,/glam-rs\/pull\/926/);assert.match(projEn,/Open for review/);assert.match(projEn,/open pull requests as of 2026-12-23/);for(const n of [34591,4269,34819,74695,75198])assert.match(projEn,new RegExp('pull/'+n));
const projPt=await (await request('/pt/projects/')).text();assert.match(projPt,/<strong>113<\/strong>/);assert.match(projPt,/27 repositórios externos/);assert.doesNotMatch(projPt,/figcraft|ghostex/i);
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
for(const lang of ['en','pt']){
 const path='/'+lang+'/posts/mc38-reproducibility-audit/';
 const post=await request(path);assert.equal(post.status,200,path);
 const html=await post.text();
 assert.match(html,/7\/14/);assert.match(html,/1\/14/);assert.match(html,/9\/9/);assert.match(html,/0\/6/);
 assert.match(html,lang==='en'?/410,616 cells after QC/:/410\.616 células após controle de qualidade/);
 assert.match(html,lang==='en'?/p-value is 0\.100/:/p-valor exato bilateral de Mann-Whitney é 0,100/);
 assert.match(html,/Preprints-252553/);assert.match(html,/class="figure-svg figure-image"/);
 assert.match(html,/\/media\/mc38\/fig2\.png/);assert.match(html,/\/media\/mc38\/fig4\.png/);
 assert.match(html,/github\.com\/gustavolac\/mc38id\/issues\/1/);
 const home=await (await request('/'+lang+'/')).text();
 assert.match(home,/mc38-reproducibility-audit/);
 const feed=await (await request('/'+lang+'/feed.xml')).text();
 assert.match(feed,/mc38-reproducibility-audit/);
 const search=await (await request('/'+lang+'/search/?q=MC38')).text();
 assert.match(search,/mc38-reproducibility-audit/);
 for(const route of ['/about/','/projects/']){
  const content=await (await request('/'+lang+route)).text();
  for(const [doi,repo] of [['25548308','io-sc-loco-benchmark'],['25575724','mc38-scrna-io-audit'],['25575661','erfad-structural-audit'],['25582310','sc-audit'],['25582314','rnasel-hlai-audit']]){
   assert.match(content,new RegExp('https://doi.org/10\\.5281/zenodo\\.'+doi));
   assert.match(content,new RegExp('https://github.com/birnayt/'+repo));
  }
  assert.doesNotMatch(content,/beyond.?anvil/i);
 }
}
assert.match(await (await request('/sitemap.xml')).text(),/mc38-reproducibility-audit/);
// The two figure routes accept only fixed release assets. Test without network dependency.
const originalFetch=globalThis.fetch;
try{
 for(const [id,file] of [['fig2','fig2_malignant_and_tam_polarization.png'],['fig4','fig4_heldout_validation.png']]){
  globalThis.fetch=async url=>{
   assert.equal(url,'https://raw.githubusercontent.com/birnayt/mc38-scrna-io-audit/ac3e6dc318cfed4d7ec892fc6c4c7dc452c34d02/figures/'+file);
   return new Response(new Uint8Array([137,80,78,71]),{status:200,headers:{'content-type':'image/png'}});
  };
  const fig=await request('/media/mc38/'+id+'.png');
  assert.equal(fig.status,200);assert.equal(fig.headers.get('content-type'),'image/png');
  assert.equal((await fig.arrayBuffer()).byteLength,4);
 }
 globalThis.fetch=async()=>new Response('no',{status:404});
 assert.equal((await request('/media/mc38/fig4.png')).status,502);
}finally{globalThis.fetch=originalFetch}
console.log('MC38 article, denominators, both languages, feeds, search, archive records and fixed figure routes pass');
for(const lang of ['en','pt']){
 const path='/'+lang+'/posts/fpcert-gpu-ir-verifier/';
 const post=await request(path);assert.equal(post.status,200,path);
 const html=await post.text();
 assert.match(html,/github\.com\/birnayt\/fpcert/);
 assert.match(html,/141 \/ 147/);
 assert.match(html,/11 \/ 28/);
 assert.match(html,/0xc1880000/);
 assert.match(html,/pullrequestreview-6457076991/);
 assert.match(html,/0[.,]1336742/);
 assert.match(html,/4[.,]096 zeros/);
 assert.match(html,/RMSNorm/);
 assert.match(html,/3943/);
 assert.match(html,lang==='en'?/0\.00233/:/0,00233/);
 assert.match(html,lang==='en'?/expert 0 in layers 3 and 60/:/especialista 0 nas camadas 3 e 60/);
 assert.match(html,lang==='en'?/reference starts from the final variant/:/referência parte da saída da MoE/);
 assert.match(html,/verification\/vllm_bf16\/dsv3_bounds\.json/);
 assert.match(html,/verification\/infer_climb/);
 assert.match(html,/1d17129/);
 assert.match(html,/ARM64/);
 assert.equal((html.match(/class="data-table"/g)||[]).length,3);
 assert.doesNotMatch(html,/<title>[^<]*(?:Lean|nanoda)|141\s*\/\s*141/i);
 assert.match(html,/nanoda_bin/);
 assert.match(html,/--orig examples\/sglang_hash_topk\/orig\.ttir/);
 assert.match(html,/class="figure-svg"/);
 assert.match(html,/class="data-table"/);
 assert.match(html,/class="code-block"/);
 assert.match(html,/class="callout"/);
 assert.doesNotMatch(html,/schanuel|gmail\.com|situ_activation|gdn_prefill_conv|ZDAY-/i);
 const feed=await (await request('/'+lang+'/feed.xml')).text();
 assert.match(feed,/fpcert-gpu-ir-verifier/);
 const found=await (await request('/'+lang+'/search/?q=fpcert')).text();
 assert.match(found,/fpcert-gpu-ir-verifier/);
 const proj=await (await request('/'+lang+'/projects/')).text();
 assert.match(proj,/github\.com\/birnayt\/fpcert/);
 for(const n of [6896,24462,4180,11234,76940,60334,60620,7088,593])assert.match(proj,new RegExp('pull/'+n));
}
assert.match(await (await request('/sitemap.xml')).text(),/fpcert-gpu-ir-verifier/);
console.log('fpcert bilingual article, projects, open PRs, feeds, search, sitemap and privacy checks pass');
for(const lang of ['en','pt']){
 const p6=await request('/'+lang+'/posts/sc-audit-40-cohorts/');assert.equal(p6.status,200);
 const h6=await p6.text();
 assert.match(h6,/2[,.]506[,.]508/);assert.match(h6,/17\/40/);assert.match(h6,/17\/17/);assert.match(h6,/0[.,]8776/);assert.match(h6,/Preprints-252595/);assert.match(h6,/10\.5281\/zenodo\.25582310/);assert.match(h6,/class="figure-svg"/);assert.match(h6,/class="data-table"/);assert.match(h6,/class="code-block"/);assert.match(h6,/class="callout"/);assert.doesNotMatch(h6,/gmail\.com/i);
 const p7=await request('/'+lang+'/posts/rnasel-hlai-proteogenomics-audit/');assert.equal(p7.status,200);
 const h7=await p7.text();
 assert.match(h7,/170[.,]00x/);assert.match(h7,/5[.,]92x/);assert.match(h7,/16[,.]036/);assert.match(h7,/0[.,]044%/);assert.match(h7,/KLKHVLLKK/);assert.match(h7,/YDDALDVANKIG/);assert.match(h7,/Preprints-252599/);assert.match(h7,/10\.5281\/zenodo\.25582314/);assert.match(h7,/class="figure-svg"/);assert.match(h7,/class="data-table"/);assert.match(h7,/class="callout"/);assert.doesNotMatch(h7,/gmail\.com/i);
 const feed=await (await request('/'+lang+'/feed.xml')).text();
 assert.match(feed,/sc-audit-40-cohorts/);assert.match(feed,/rnasel-hlai-proteogenomics-audit/);
 const s6=await (await request('/'+lang+'/search/?q=sc-audit')).text();assert.match(s6,/sc-audit-40-cohorts/);
 const s7=await (await request('/'+lang+'/search/?q=KLKHVLLKK')).text();assert.match(s7,/rnasel-hlai-proteogenomics-audit/);
}
const sm=await (await request('/sitemap.xml')).text();
assert.match(sm,/sc-audit-40-cohorts/);assert.match(sm,/rnasel-hlai-proteogenomics-audit/);
console.log('sc-audit and RNase L bilingual articles, feeds, search, sitemap and archive checks pass');
