const ORIGIN = 'https://birnayt.com';
// Public GitHub avatar snapshot, self-hosted to avoid third-party requests.
const AVATAR_JPEG = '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';
const LINKS = {github:'https://github.com/birnayt', fpcert:'https://github.com/birnayt/fpcert', linkedin:'https://www.linkedin.com/in/lucasfrodriguesb/', orcid:'https://orcid.org/0009-0006-5816-4771', zenodo:'https://doi.org/10.5281/zenodo.25548308', benchmark:'https://github.com/birnayt/io-sc-loco-benchmark', pipa:'https://pipadesk.com/', coffee:'https://buymeacoffee.com/birnayt', contributions:'https://github.com/search?q=author%3Abirnayt+is%3Apr+is%3Apublic+is%3Amerged+-user%3Abirnayt&type=pullrequests'};
const PGP_FPR = 'B62C 12EB 2220 C24C 92E2 3336 1671 D757 E784 DC62';
const EVM_ADDR = '0x5c28C63f3A618e7E228A28a6deD50A922Fef731A';
const PGP_KEY = `-----BEGIN PGP PUBLIC KEY BLOCK-----

mDMEaysz2BYJKwYBBAHaRw8BAQdA0E/Qxmh/PlPFAT1AXrPY6QQoIUyHCpr1+9o+
Xr0pbeq0LEx1Y2FzIFJvZHJpZ3VlcyAoYmlybmF5dCkgPGFwcHNAYmlybmF5dC5j
b20+iLUEExYKAF0WIQS2LBLrIiDCTJLiMzYWcddX54TcYgUCaysz2BsUgAAAAAAE
AA5tYW51MiwyLjUrMS4xMiwwLDMCGwMFCQPCZwAFCwkIBwICIgIGFQoJCAsCBBYC
AwECHgcCF4AACgkQFnHXV+eE3GKSZgEAuWuxrZ1ey0YsOIhm1q3WZw8Sb/Q4Lbzm
B7QIzJt7LVoBANcJ5lEWoLLhTkXNChUqF4vxmb8VcZLEDYxqz/RA2WkPtDBMdWNh
cyBSb2RyaWd1ZXMgKGJpcm5heXQpIDxyZXNlYXJjaEBiaXJuYXl0LmNvbT6ItQQT
FgoAXRYhBLYsEusiIMJMkuIzNhZx11fnhNxiBQJrKzPaGxSAAAAAAAQADm1hbnUy
LDIuNSsxLjEyLDAsMwIbAwUJA8JnAAULCQgHAgIiAgYVCgkICwIEFgIDAQIeBwIX
gAAKCRAWcddX54TcYpQFAQCnWpBWJT+FkBlVRPW3JR2MChjgCgngjhtIqRl7hqpC
zAEAuwomt7Kgs4s/osPzZYjKIOaaV3QCYBfBc3+HJ1K7kAm4OARrKzPYEgorBgEE
AZdVAQUBAQdAsn4GNUMk2TumKRgFZwu54eS3VzKnJzq2biLFqIAv90wDAQgHiJoE
GBYKAEIWIQS2LBLrIiDCTJLiMzYWcddX54TcYgUCaysz2BsUgAAAAAAEAA5tYW51
MiwyLjUrMS4xMiwwLDMCGwwFCQPCZwAACgkQFnHXV+eE3GK/8AEA2Ylq4EI47lm4
OdjUi7qbo6r2rud8RIXIS8FzCx5CXVoA/iUFUrtqNvF8ekC5aQZ4u6hc733YHn0j
8e+I9X9yQ8MJ
=k5lx
-----END PGP PUBLIC KEY BLOCK-----`;
const CONTRIBS_URL = 'https://raw.githubusercontent.com/birnayt/birnayt/main/data/contributions.json';
// Curated by mathematical/computational relevance, not upstream repository size or recency.
// Verified merged PRs by birnayt on 2026-12-23.
const CURATED_PRS=[
 {repo:'Lokathor/wide',short_repo:'wide',number:417,title:'Fix subnormal handling in ln, log2, and log10',url:'https://github.com/Lokathor/wide/pull/417'},
 {repo:'bitshifter/glam-rs',short_repo:'glam-rs',number:928,title:'fix(vec): avoid underflow and overflow in angle_between and angle_to',url:'https://github.com/bitshifter/glam-rs/pull/928'},
 {repo:'Lokathor/wide',short_repo:'wide',number:415,title:'Avoid premature overflow in sinh and cosh across f32x4/8/16 and f64x2/4/8',url:'https://github.com/Lokathor/wide/pull/415'},
 {repo:'openevidence/cupella',short_repo:'cupella',number:3,title:'fix(quant): use log2sumexp for overflow-safe MaxLFQ scale pinning',url:'https://github.com/openevidence/cupella/pull/3'},
 {repo:'openevidence/orrery',short_repo:'orrery',number:5,title:'fix(analysis): use scale-free Welch df, centered variance, and zero-variance handling in markers()',url:'https://github.com/openevidence/orrery/pull/5'},
 {repo:'openevidence/isocline',short_repo:'isocline',number:6,title:'Exclude saturated rows from residual kurtosis',url:'https://github.com/openevidence/isocline/pull/6'},
 {repo:'openevidence/septum',short_repo:'septum',number:3,title:'Shift moment accumulation around mu_init to avoid covariance cancellation',url:'https://github.com/openevidence/septum/pull/3'},
 {repo:'bitshifter/glam-rs',short_repo:'glam-rs',number:926,title:'Clamp acos_approx input to avoid NaN overflow',url:'https://github.com/bitshifter/glam-rs/pull/926'}
];
const OPEN_NUMERICAL_PRS=[
 {repo:'oneDNN',number:6896,title:'Avoid negative-tail cancellation in x64 gelu_erf (reviewer-approved)',url:'https://github.com/uxlfoundation/oneDNN/pull/6896'},
 {repo:'TensorRT-LLM',number:24462,title:'Guard zero-scale NVFP4 conversion against NaN -> +6.0 saturation (reviewer-approved)',url:'https://github.com/NVIDIA/TensorRT-LLM/pull/24462'},
 {repo:'TransformerEngine',number:4180,title:'Fix (+/-inf) - (+/-inf) NaN in context-parallel LseCorrectionFunctor',url:'https://github.com/NVIDIA/TransformerEngine/pull/4180'},
 {repo:'FlashInfer',number:11234,title:'Avoid negative-tail cancellation in Mamba softplus',url:'https://github.com/flashinfer-ai/flashinfer/pull/11234'},
 {repo:'vLLM',number:76940,title:'Saturate FP16 overflow and propagate NaN in _silu_mul_quant_sorted_kernel',url:'https://github.com/vllm-project/vllm/pull/76940'},
 {repo:'SGLang',number:60334,title:'Avoid negative-tail underflow in triton_hash_topk sqrt(softplus)',url:'https://github.com/sgl-project/sglang/pull/60334'},
 {repo:'SGLang',number:60620,title:'Prevent FP16 overflow NaN poisoning and propagate NaN in silu_and_mul_block_quant',url:'https://github.com/sgl-project/sglang/pull/60620'},
 {repo:'FBGEMM',number:7088,title:'Fix BF16 overflow NaN poisoning and NaN masking in _fbgemm_silu_mul_quant',url:'https://github.com/pytorch/FBGEMM/pull/7088'},
 {repo:'DeepGEMM',number:593,title:'Fix negative-tail underflow in mega_gate sqrt_softplus',url:'https://github.com/deepseek-ai/DeepGEMM/pull/593'},
 {repo:'ONNX Runtime',number:34591,title:'Clamp MlasTanhKernel FP32 output to [-1.0, 1.0] (NaN-preserving)',url:'https://github.com/microsoft/onnxruntime/pull/34591'},
 {repo:'Candle',number:4269,title:'Fix negative variance in CPU and CUDA layer normalization',url:'https://github.com/huggingface/candle/pull/4269'},
 {repo:'llama.cpp',number:34819,title:'Use expm1f to avoid cancellation near zero',url:'https://github.com/ggml-org/llama.cpp/pull/34819'},
 {repo:'vLLM',number:74695,title:'Use reciprocal scale in remaining FP8 quantization kernels',url:'https://github.com/vllm-project/vllm/pull/74695'},
 {repo:'vLLM',number:75198,title:'Avoid FP32 scale overflow in NVFP4 quant-dequant emulation',url:'https://github.com/vllm-project/vllm/pull/75198'}
];
const FALLBACK_CONTRIBS={updated_at:'2026-12-23',merged_pr_count:113,repo_count:27,upstream_stars:10873,featured_prs:CURATED_PRS};

const SVG_F32_BANDS = `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Float32 exponent scale showing premature overflow and underflow bands">
<rect x="0" y="0" width="680" height="210" fill="none"/>
<text x="16" y="24" font-family="var(--mono)" font-size="11" fill="var(--muted)">FLOAT32 REPRESENTABLE RANGE vs INTERMEDIATE COLLAPSE</text>
<text x="16" y="54" font-family="var(--mono)" font-size="11" fill="var(--ink)">1. wide::sinh / cosh (|x| near 88.72..89.42)</text>
<rect x="16" y="64" width="490" height="22" rx="2" fill="var(--wash)" stroke="var(--line)"/>
<rect x="506" y="64" width="96" height="22" rx="2" fill="var(--blue)"/>
<rect x="602" y="64" width="62" height="22" rx="2" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>
<text x="26" y="79" font-family="var(--mono)" font-size="10.5" fill="var(--body)">0 .. 88.72 (exp finite)</text>
<text x="513" y="79" font-family="var(--mono)" font-size="10" fill="var(--bg)">181,706 f32</text>
<text x="610" y="79" font-family="var(--mono)" font-size="10" fill="var(--muted)">inf</text>
<text x="506" y="101" font-family="var(--mono)" font-size="10" fill="var(--blue)">exp(|x|) = inf, but exp(|x|)/2 is finite</text>
<text x="16" y="132" font-family="var(--mono)" font-size="11" fill="var(--ink)">2. glam::angle_between (|a|, |b| exponent range)</text>
<rect x="16" y="142" width="128" height="22" rx="2" fill="var(--blue)"/>
<rect x="144" y="142" width="392" height="22" rx="2" fill="var(--wash)" stroke="var(--line)"/>
<rect x="536" y="142" width="128" height="22" rx="2" fill="var(--blue)"/>
<text x="24" y="157" font-family="var(--mono)" font-size="10" fill="var(--bg)">1e-38 .. 1e-10</text>
<text x="245" y="157" font-family="var(--mono)" font-size="10.5" fill="var(--body)">safe for |a|^2 * |b|^2</text>
<text x="546" y="157" font-family="var(--mono)" font-size="10" fill="var(--bg)">1e+10 .. 1e+38</text>
<text x="16" y="182" font-family="var(--mono)" font-size="10" fill="var(--blue)">Before: underflow (0/0 = NaN) or overflow (inf)</text>
<text x="396" y="182" font-family="var(--mono)" font-size="10" fill="var(--muted)">After: a.length() * b.length() stays finite</text>
</svg>`;

const SVG_PERM_CHART = `<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="False-positive call rate under donor-label permutation: cell-level vs donor-level tests">
<rect x="0" y="0" width="680" height="220" fill="none"/>
<text x="16" y="24" font-family="var(--mono)" font-size="11" fill="var(--muted)">NULL FALSE-POSITIVE RATE (25 DONOR-LABEL PERMUTATIONS x 2,000 GENES, FDR &lt; 0.05)</text>
<line x1="210" y1="42" x2="210" y2="188" stroke="var(--line)"/>
<line x1="320" y1="42" x2="320" y2="188" stroke="var(--line-soft)"/>
<line x1="430" y1="42" x2="430" y2="188" stroke="var(--line-soft)"/>
<line x1="540" y1="42" x2="540" y2="188" stroke="var(--line-soft)"/>
<line x1="650" y1="42" x2="650" y2="188" stroke="var(--line-soft)"/>
<text x="210" y="206" font-family="var(--mono)" font-size="10" fill="var(--muted)" text-anchor="middle">0%</text>
<text x="320" y="206" font-family="var(--mono)" font-size="10" fill="var(--muted)" text-anchor="middle">25%</text>
<text x="430" y="206" font-family="var(--mono)" font-size="10" fill="var(--muted)" text-anchor="middle">50%</text>
<text x="540" y="206" font-family="var(--mono)" font-size="10" fill="var(--muted)" text-anchor="middle">75%</text>
<text x="650" y="206" font-family="var(--mono)" font-size="10" fill="var(--muted)" text-anchor="middle">100%</text>
<text x="16" y="72" font-family="var(--mono)" font-size="11" fill="var(--ink)">Cell-level Welch (max)</text>
<rect x="210" y="56" width="348.5" height="24" rx="2" fill="var(--blue)"/>
<text x="566" y="72" font-family="var(--mono)" font-size="11" fill="var(--ink)">79.2%</text>
<text x="16" y="114" font-family="var(--mono)" font-size="11" fill="var(--ink)">Cell-level Welch (min)</text>
<rect x="210" y="98" width="159.3" height="24" rx="2" fill="var(--shade)"/>
<text x="377" y="114" font-family="var(--mono)" font-size="11" fill="var(--ink)">36.2%</text>
<text x="16" y="156" font-family="var(--mono)" font-size="11" fill="var(--ink)">Donor-level Welch / MW</text>
<rect x="210" y="140" width="3" height="24" rx="1" fill="var(--blue)"/>
<text x="222" y="156" font-family="var(--mono)" font-size="11" fill="var(--blue)">&lt;= 0.18%</text>
</svg>`;


const MC38_FIGURES={
 fig2:{file:'fig2_malignant_and_tam_polarization.png',width:4260,height:2280},
 fig4:{file:'fig4_heldout_validation.png',width:4200,height:1860}
};
const MC38_RELEASE_RAW='https://raw.githubusercontent.com/birnayt/mc38-scrna-io-audit/ac3e6dc318cfed4d7ec892fc6c4c7dc452c34d02/figures/';
const RESEARCH_RECORDS=[
 {label:'LOCO',name:'IO single-cell LOCO benchmark',doi:'10.5281/zenodo.25548308',repo:'io-sc-loco-benchmark',en:'Donor-level immunotherapy response benchmark across 1.5M harmonized single cells, with public code and data archive.',pt:'Benchmark de resposta à imunoterapia no nível do doador com 1,5 milhão de células harmonizadas, código e arquivo público.'},
 {label:'MC38',name:'MC38 single-cell reproducibility audit',doi:'10.5281/zenodo.25575724',repo:'mc38-scrna-io-audit',en:'Observational lineage and microenvironment audit across 24 GEO studies and 410,616 QC cells, including frozen holdout tests. Research archive, not peer reviewed.',pt:'Auditoria observacional de linhagens e microambiente tumoral em 24 estudos GEO e 410.616 células após controle de qualidade, incluindo testes congelados em dados inéditos. Arquivo de pesquisa sem revisão por pares.'},
 {label:'ERFAD',name:'ERFAD structural audit',doi:'10.5281/zenodo.25575661',repo:'erfad-structural-audit',en:'Structural, evolutionary and secretome audit of ERFAD and ERp90 as a candidate tryptophan 6-brominase. Hypothesis-generating research, not biochemical validation or peer reviewed.',pt:'Auditoria estrutural, evolutiva e de secretoma de ERFAD e ERp90 como candidata a triptofano 6-brominase. Pesquisa geradora de hipóteses, sem validação bioquímica ou revisão por pares.'},
 {label:'sc-audit',name:'sc-audit 40-cohort clinical scRNA-seq audit',doi:'10.5281/zenodo.25582310',repo:'sc-audit',en:'Open MIT Python CLI and empirical integrity, biological consistency, and AUROC leakage audit across 40 clinical scRNA-seq cohorts (2.5M cells, 20 CELLxGENE vs 20 GEO). Research archive, not peer reviewed.',pt:'CLI Python aberta (MIT) e auditoria empírica de integridade, consistência biológica e vazamento de AUROC em 40 coortes clínicas de scRNA-seq (2,5 milhões de células, 20 CELLxGENE vs 20 GEO). Arquivo de pesquisa sem revisão por pares.'},
 {label:'RNase L',name:'RNase L x HLA-I proteogenomic audit',doi:'10.5281/zenodo.25582314',repo:'rnasel-hlai-audit',en:'Two-stage RNA and HLA-I immunopeptidomics audit of RNase L chimeric junctions across Illumina, Nanopore Direct RNA, and four human MS cohorts (0 validated hits, < 0.044% pooled upper bound). Research archive, not peer reviewed.',pt:'Auditoria em duas etapas (RNA e imunopeptidômica HLA-I) de junções quiméricas de RNase L em Illumina, Nanopore Direct RNA e quatro coortes humanas de MS (0 hits validados, limite superior combinado < 0,044%). Arquivo de pesquisa sem revisão por pares.'}
];
const researchDoi=r=>'https://doi.org/'+r.doi;
const researchRepo=r=>'https://github.com/birnayt/'+r.repo;

function scAuditChart(lang){
 const en=lang==='en';
 const label=en?'Failure and leakage prevalence across 40 public clinical single-cell cohorts':'Prevalência de falhas e vazamento em 40 coortes clínicas públicas de single-cell';
 const rows=en?[
  ['Cell split leakage (17/17)',100,'var(--blue)'],
  ['Non-integer .X (24/40)',60,'var(--shade)'],
  ['Struct/bio fail (17/40)',42.5,'var(--shade)'],
  ['Donor sex flip (7/22)',31.8,'var(--blue)'],
  ['GEO zero raw counts (6/20)',30.0,'var(--shade)']
 ]:[
  ['Vazamento por célula (17/17)',100,'var(--blue)'],
  ['.X não inteiro (24/40)',60,'var(--shade)'],
  ['Falha estr./bio (17/40)',42.5,'var(--shade)'],
  ['Inversão de sexo (7/22)',31.8,'var(--blue)'],
  ['GEO sem counts (6/20)',30.0,'var(--shade)']
 ];
 return `<svg viewBox="0 0 640 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="font:12px var(--mono);fill:var(--ink)">
 ${rows.map(([name,pct,fill],i)=>`<g transform="translate(0 ${18+i*44})"><text x="8" y="20">${name}</text><rect x="242" y="4" width="${(pct*3.1).toFixed(1)}" height="24" rx="2" fill="${fill}"/><text x="${(252+pct*3.1).toFixed(1)}" y="20" fill="${fill==='var(--blue)'?'var(--blue)':'var(--ink)'}">${pct.toFixed(1)}%</text></g>`).join('')}
 </svg>`;
}

function rnaselChart(lang){
 const en=lang==='en';
 const label=en?'RNA-level enrichment vs zero validated HLA-I chimeric peptides across four human cohorts':'Enriquecimento no nível de RNA vs zero peptídeos quiméricos HLA-I validados em quatro coortes humanas';
 const rows=en?[
  ['PXD045265 ECN90 (3,062 RNL peps)',0.098,'< 0.098%'],
  ['PXD009935 A549 (2,403 RNL peps)',0.125,'< 0.125%'],
  ['PXD041578 Calu-3 (1,082 RNL peps)',0.277,'< 0.277%'],
  ['PXD036559 A375 (333 RNL peps)',0.900,'< 0.900%'],
  ['Pooled 4 cohorts (6,880 RNL peps)',0.044,'< 0.044%']
 ]:[
  ['PXD045265 ECN90 (3.062 peps RNL)',0.098,'< 0,098%'],
  ['PXD009935 A549 (2.403 peps RNL)',0.125,'< 0,125%'],
  ['PXD041578 Calu-3 (1.082 peps RNL)',0.277,'< 0,277%'],
  ['PXD036559 A375 (333 peps RNL)',0.900,'< 0,900%'],
  ['Combinado 4 coortes (6.880 peps)',0.044,'< 0,044%']
 ];
 return `<svg viewBox="0 0 640 248" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="font:11.5px var(--mono);fill:var(--ink)">
 ${rows.map(([name,val,txt],i)=>{const w=Math.max(6,val*280);const isPool=i===4;return `<g transform="translate(0 ${18+i*44})"><text x="8" y="20">${name}</text><rect x="272" y="4" width="${w.toFixed(1)}" height="24" rx="2" fill="${isPool?'var(--blue)':'var(--shade)'}"/><text x="${(282+w).toFixed(1)}" y="20" fill="${isPool?'var(--blue)':'var(--ink)'}">${txt}</text></g>`;}).join('')}
 </svg>`;
}

function fpcertChart(lang){
 const en=lang==='en';
 const label=en?'SAT alerts by IR format. Solid bars show genuine alerts. Hatching indicates false alerts.':'Alertas SAT por formato. Barras sólidas indicam alertas confirmados. Hachuras indicam alertas falsos.';
 const rows=[['CUDA PTX',6,0],['Triton TTIR',11,5],['Triton PTX',0,6]];
 return `<svg viewBox="0 0 640 222" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="font:17px var(--mono);fill:var(--ink)">
 <defs><pattern id="fp-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--line-soft)"/><path d="M0 0V7" stroke="var(--muted)" stroke-width="4"/></pattern></defs>
 <rect x="14" y="12" width="20" height="20" fill="var(--blue)"/><text x="44" y="28">${en?'Genuine':'Confirmados'}</text>
 <rect x="228" y="12" width="20" height="20" fill="url(#fp-hatch)"/><text x="258" y="28">${en?'False alerts':'Alertas falsos'}</text>
 ${rows.map(([name,ok,fp],i)=>`<g transform="translate(0 ${56+i*54})"><text x="14" y="22">${name}</text><rect x="150" width="${ok*24}" height="30" fill="var(--blue)"/><rect x="${150+ok*24}" width="${fp*24}" height="30" fill="url(#fp-hatch)"/><text x="624" y="22" text-anchor="end">${ok}/${ok+fp}</text></g>`).join('')}
 </svg>`;
}

const POSTS = [
{
 slug:'sc-audit-40-cohorts', date:'2026-12-23', category:'research', tags:['bioinformatics','single-cell','reproducibility','data-integrity','open-source'],
 en:{
  title:'What broke when I audited 40 public clinical single-cell cohorts (2.5M cells)',
  summary:'An open MIT Python CLI and empirical audit of 20 curated CELLxGENE Discover and 20 NCBI GEO cohorts find 42.5% structural or biological failures, donor sex inversions in primary archives, and 100% cell-level AUROC split leakage.',
  body:[
   ['p','Large single-cell foundation models and clinical biomarker benchmarks ingest hundreds of public matrices from CELLxGENE Discover and NCBI GEO. Schema validators confirm that files open and ontology fields are well formed, yet ingestion pipelines rarely test whether `.X` holds raw integer counts, whether biological sex matches `XIST` and chrY expression, whether two studies share the same donors, or how severely cell-level cross-validation inflates clinical AUROC through donor memorization.'],
   ['p','To measure how common these failure modes are outside a single disease area, I built [sc-audit](https://github.com/birnayt/sc-audit) (v0.1.0, MIT license), a lightweight Python CLI that runs on local CPU without a GPU, and audited a balanced panel of **40 public human clinical scRNA-seq cohorts** (`2,506,508` total cells, `1,208,727` scanned across oncology, autoimmunity, neurology, and infectious disease; `20` curated CELLxGENE Discover and `20` author-deposited NCBI GEO cohorts, including `3` tagged calibration controls from the IO LOCO benchmark).'],
   ['h','Curated portals and raw deposits fail at similar rates'],
   ['p','Excluding split-leakage checks, **17/40 (42.5%)** cohorts failed at least one structural or biological integrity check (`15/37 = 40.5%` on newly screened cohorts): **8/20 (40.0%)** in curated CELLxGENE versus **9/20 (45.0%)** in author-deposited GEO (Fisher `p = 1.000`). When AUROC split leakage is included, **27/40 (67.5%)** fail at least one pillar and **0/40** pass with zero warnings.'],
   ['p','Non-integer `.X` matrices are the norm (**24/40 = 60.0%**). While `20/20` CELLxGENE objects preserved raw integer counts in `.raw.X` or `.X`, **6/20 (30.0%)** GEO cohorts (`5/17 = 29.4%` unseen GEO) had zero raw integer counts in `.X`, `.raw.X`, or `.layers` (`p = 0.020`), including `2/20` storing negative z-scored matrices (`GSE314072` and `GSE188429`). Literal Excel date-mangled gene names (`1-Mar`, `Sep-01`) were **0/40** (honest null), although `14/20` GEO cohorts still carried pre-2020 Excel-prone HGNC symbols (`MARCH1`/`SEPT1`/`DEC1`, versus `0/20` CELLxGENE, `p = 3.3e-6`).'],
   ['svg','Prevalence of structural, biological, and split-leakage failures across the 40 audited clinical cohorts.',scAuditChart('en')],
   ['h','Donor sex flips verified in primary archives'],
   ['p','Metadata completeness diverged sharply: **17/20 (85.0%)** GEO cohorts omitted declared `sex` (`p = 4.1e-7`) and **6/20 (30.0%)** omitted donor IDs (`p = 0.020`). Across the `22` cohorts where biological sex could be audited against `XIST` and a 7-gene chrY panel (`657` donors), **7/22 (31.8%)** had sharp donor-level sex inversions (`9` donors total: `6/19 = 31.6%` CELLxGENE and `1/3 = 33.3%` GEO).'],
   ['p','Checking the primary submission tables directly confirmed that these errors originated upstream rather than during portal curation: in Pelka et al. 2021 (*Cell*, `GSE178341`), donor `C109` (`4,244` cells) is explicitly labeled `Sex = F` in the primary GEO metatable while expressing `XIST = 0.0%` and `chrY = 86.0%`; in Ganier et al. 2024 (*PNAS*, `E-MTAB-13085`), `bcc_ear2` is explicitly labeled `sex = male` in the primary ArrayExpress SDRF while expressing `XIST = 83.9%` and `chrY = 0.0%`. Another **8/40 (20.0%)** cohorts triggered `BOTH_HIGH` pooling flags (validated by `10/10` libraries literally named `XAUT1-POOL-SCG1..10` in `GSE250487`).'],
   ['h','Cross-cohort overlap and universal cell-level split leakage'],
   ['p','Compact `.npz` fingerprinting (`sc-audit compare`) screened all **780** cohort pairs and flagged **1** real cross-DOI donor overlap with **0** false positives: `12` exact shared donor IDs (including `nCoV 3_4`) between `CXG_INF_COVID_BCELL2021` (`10.1016/j.isci.2021.103115`) and `CXG_INF_COVID_FLU2020` (`10.1126/sciimmunol.abd1554`).'],
   ['p','Finally, across all **17/17 (100%)** cohorts with binary donor-level clinical endpoints, an in-fold 500-HVG L2 logistic probe showed that naive cell-level stratified cross-validation inflated AUROC from a median donor-grouped score of **0.7974** to **0.9439** (median inflation **+0.1705**, range `+0.0146` to `+0.2617`, paired Wilcoxon `p = 7.63e-6`). Even when donor labels were randomly permuted (`5x`), cell-level CV still achieved a median AUROC of **0.8776** (range `0.6705` to `0.9579`, `p = 7.63e-6`), measuring donor memorization rather than disease signal.'],
   ['table',['Audit pillar','Observed rate','Key detail'],[
    ['Structural or biological fail','17/40 (42.5%)','8/20 CELLxGENE vs 9/20 GEO (p = 1.000)'],
    ['Non-integer .X matrix','24/40 (60.0%)','6/20 GEO have zero raw integer counts anywhere (p = 0.020)'],
    ['Donor biological sex flip','7/22 (31.8%)','9 donors; Pelka 2021 (Cell) and Ganier 2024 (PNAS) confirmed in primary tables'],
    ['Cross-cohort donor overlap','1/780 pairs','12 shared donor IDs across two COVID DOIs; 0 false positives'],
    ['Cell-level AUROC split leakage','17/17 (100%)','Median +0.1705 real inflation; 0.8776 median on permuted donor labels']
   ]],
   ['code','bash',`pip install git+https://github.com/birnayt/sc-audit.git
sc-audit inspect cohort.h5ad --donor-col donor_id --sex-col sex --leakage --output-json audit.json
sc-audit compare data/fingerprints --output-json overlap.json`],
   ['callout','Scope and archival notes','Large matrices were subsampled to at most 40,000 cells per cohort to keep scanning memory-safe on local CPU. This is a reproducible computational audit, not a peer-reviewed journal publication. The manuscript was submitted to Preprints.org as Preprints-252595 (pending editorial screening). AI tools assisted software engineering and text editing; all scripts, 40 JSON audits, fingerprints, figures, and SHA-256 checksums are archived publicly.'],
   ['links',[
    ['Versioned research archive and manuscript (Zenodo DOI)','https://doi.org/10.5281/zenodo.25582310'],
    ['sc-audit CLI and 40-cohort audit on GitHub (v0.1.0)','https://github.com/birnayt/sc-audit'],
    ['Release v0.1.0 with MANUSCRIPT.pdf and SHA256SUMS','https://github.com/birnayt/sc-audit/releases/tag/v0.1.0']
   ]]
  ]
 },
 pt:{
  title:'O que quebrou quando auditei 40 coortes clínicas públicas de single-cell (2,5 milhões de células)',
  summary:'Uma CLI aberta em Python (MIT) e a auditoria empírica de 20 coortes curadas do CELLxGENE Discover e 20 do NCBI GEO mostram 42,5% de falhas estruturais ou biológicas, inversões de sexo nos metadados primários e 100% de vazamento de AUROC por célula.',
  body:[
   ['p','Modelos fundacionais de single-cell e benchmarks clínicos de biomarcadores ingerem centenas de matrizes públicas do CELLxGENE Discover e do NCBI GEO. Validadores de esquema garantem que o arquivo abre e usa termos de ontologia válidos, mas raramente verificam se `.X` contém contagens inteiras brutas, se o sexo biológico bate com `XIST` e chrY, se dois estudos repetem os mesmos doadores ou quanto a validação cruzada no nível da célula infla o AUROC por memorização de doador.'],
   ['p','Para medir a frequência dessas falhas fora de uma única doença, construí o [sc-audit](https://github.com/birnayt/sc-audit) (v0.1.0, licença MIT), uma CLI leve em Python que roda em CPU local sem GPU, e auditei um painel balanceado de **40 coortes clínicas humanas públicas de scRNA-seq** (`2.506.508` células no total, `1.208.727` escaneadas em oncologia, autoimunidade, neurologia e doenças infecciosas; `20` do CELLxGENE Discover e `20` depositadas por autores no NCBI GEO, incluindo `3` controles de calibração marcados do benchmark IO LOCO).'],
   ['h','Portais curados e depósitos brutos falham em taxas parecidas'],
   ['p','Excluindo os testes de vazamento de split, **17/40 (42,5%)** das coortes falharam em pelo menos uma checagem estrutural ou biológica (`15/37 = 40,5%` nas coortes inéditas): **8/20 (40,0%)** no CELLxGENE curado contra **9/20 (45,0%)** no GEO (Fisher `p = 1,000`). Incluindo o vazamento de AUROC, **27/40 (67,5%)** falham em pelo menos um pilar e **0/40** passam sem avisos.'],
   ['p','Matrizes `.X` não inteiras são a regra (**24/40 = 60,0%**). Enquanto `20/20` objetos do CELLxGENE preservaram contagens brutas em `.raw.X` ou `.X`, **6/20 (30,0%)** das coortes do GEO (`5/17 = 29,4%` inéditas) não tinham nenhuma contagem inteira bruta em `.X`, `.raw.X` ou `.layers` (`p = 0,020`), incluindo `2/20` com matrizes z-scored negativas (`GSE314072` e `GSE188429`). Corrupção literal de genes por data do Excel (`1-Mar`, `Sep-01`) ficou em **0/40** (nulo honesto), embora `14/20` coortes do GEO ainda mantenham símbolos HGNC pré-2020 propensos ao Excel (`MARCH1`/`SEPT1`/`DEC1`, contra `0/20` no CELLxGENE, `p = 3,3e-6`).'],
   ['svg','Prevalência de falhas estruturais, biológicas e de vazamento nas 40 coortes clínicas auditadas.',scAuditChart('pt')],
   ['h','Inversões de sexo confirmadas direto nos arquivos primários'],
   ['p','A completude de metadados divergiu fortemente: **17/20 (85,0%)** das coortes do GEO omitiram a coluna `sex` (`p = 4,1e-7`) e **6/20 (30,0%)** omitiram identificador de doador (`p = 0,020`). Entre as `22` coortes em que foi possível testar o sexo biológico via `XIST` e painel de 7 genes do chrY (`657` doadores), **7/22 (31,8%)** apresentaram inversões nítidas por doador (`9` doadores no total: `6/19 = 31,6%` no CELLxGENE e `1/3 = 33,3%` no GEO).'],
   ['p','A verificação direta nas tabelas de submissão originais confirmou erros upstream antes da curadoria do portal: em Pelka et al. 2021 (*Cell*, `GSE178341`), o doador `C109` (`4.244` células) está explicitamente marcado como `Sex = F` na tabela primária do GEO, mas expressa `XIST = 0,0%` e `chrY = 86,0%`; em Ganier et al. 2024 (*PNAS*, `E-MTAB-13085`), `bcc_ear2` está marcado como `sex = male` no SDRF do ArrayExpress, mas expressa `XIST = 83,9%` e `chrY = 0,0%`. Outras **8/40 (20,0%)** coortes acionaram alerta `BOTH_HIGH` de pooling de doadores (validado por `10/10` bibliotecas literalmente nomeadas `XAUT1-POOL-SCG1..10` em `GSE250487`).'],
   ['h','Sobreposição entre coortes e vazamento universal por célula'],
   ['p','A comparação por impressões digitais `.npz` (`sc-audit compare`) varreu todos os **780** pares de coortes e detectou **1** sobreposição real entre DOIs distintos com **0** falsos positivos: `12` IDs exatos de doadores compartilhados (incluindo `nCoV 3_4`) entre `CXG_INF_COVID_BCELL2021` (`10.1016/j.isci.2021.103115`) e `CXG_INF_COVID_FLU2020` (`10.1126/sciimmunol.abd1554`).'],
   ['p','Por fim, em **17/17 (100%)** das coortes com desfecho clínico binário por doador, uma sonda logística L2 com 500 HVGs dentro de cada fold mostrou que a validação cruzada estratificada por célula inflou o AUROC de uma mediana por doador de **0,7974** para **0,9439** (inflação mediana **+0,1705**, faixa de `+0,0146` a `+0,2617`, Wilcoxon pareado `p = 7,63e-6`). Mesmo com rótulos de doador permutados aleatoriamente (`5x`), o split por célula manteve AUROC mediano de **0,8776** (faixa `0,6705` a `0,9579`, `p = 7,63e-6`), medindo memorização de doador em vez de sinal clínico.'],
   ['table',['Pilar da auditoria','Taxa observada','Detalhe principal'],[
    ['Falha estrutural ou biológica','17/40 (42,5%)','8/20 CELLxGENE vs 9/20 GEO (p = 1,000)'],
    ['Matriz .X não inteira','24/40 (60,0%)','6/20 GEO sem nenhuma contagem inteira bruta (p = 0,020)'],
    ['Inversão biológica de sexo','7/22 (31,8%)','9 doadores; Pelka 2021 (Cell) e Ganier 2024 (PNAS) confirmados na origem'],
    ['Sobreposição entre coortes','1/780 pares','12 doadores compartilhados entre dois DOIs de COVID; 0 falsos positivos'],
    ['Vazamento de AUROC por célula','17/17 (100%)','Inflação real mediana +0,1705; mediana 0,8776 sob permutação nula']
   ]],
   ['code','bash',`pip install git+https://github.com/birnayt/sc-audit.git
sc-audit inspect cohort.h5ad --donor-col donor_id --sex-col sex --leakage --output-json audit.json
sc-audit compare data/fingerprints --output-json overlap.json`],
   ['callout','Escopo e arquivamento','Matrizes grandes foram subamostradas para no máximo 40.000 células por coorte para manter execução segura em CPU local. Esta é uma auditoria computacional reproduzível, não um artigo revisado por pares. O manuscrito foi submetido à Preprints.org como Preprints-252595 (em triagem editorial). Ferramentas de IA auxiliaram a engenharia de software e a redação; todos os scripts, 40 auditorias JSON, fingerprints, figuras e checksums SHA-256 estão arquivados publicamente.'],
   ['links',[
    ['Arquivo de pesquisa versionado e manuscrito (DOI Zenodo)','https://doi.org/10.5281/zenodo.25582310'],
    ['CLI sc-audit e auditoria de 40 coortes no GitHub (v0.1.0)','https://github.com/birnayt/sc-audit'],
    ['Release v0.1.0 com MANUSCRIPT.pdf e SHA256SUMS','https://github.com/birnayt/sc-audit/releases/tag/v0.1.0']
   ]]
  ]
 }
},
{
 slug:'rnasel-hlai-proteogenomics-audit', date:'2026-12-23', category:'research', tags:['bioinformatics','proteogenomics','reproducibility','mass-spectrometry','statistics'],
 en:{
  title:'When the RNA signal replicates 170x, but HLA-I mass spectrometry finds zero: six proteogenomic traps',
  summary:'An independent two-stage audit of RNase L chimeric mRNA junctions replicates the RNA deletion signal across Illumina and Nanopore Direct RNA, finds zero validated HLA-I peptides across four human cohorts (< 0.044% upper bound), and resolves six high-scoring MS2 traps.',
  body:[
   ['p','When viral double-stranded RNA activates 2-5A synthetase, RNase L cleaves single-stranded mRNAs at `UN^N` (`UU`/`UA`) dinucleotides, and internal coding-sequence cleavage products can be religated into chimeric deletion junctions. Claude Conjecture #26 asks whether those RNase L-dependent chimeric mRNAs are translated and presented on human HLA class I (HLA-I) molecules.'],
   ['p','To evaluate the hypothesis independently without relying on pre-built candidate lists, I ran a two-stage audit: first re-deriving internal CDS deletions from raw public A549 Illumina (`PRJNA510831`) and reverse-transcription-free Nanopore Direct RNA (`PRJNA1269731`) reads, and second screening `4,653` unique RNase L-dependent junction windows across four paired human HLA-I immunopeptidomics cohorts (`PXD041578`, `PXD036559`, `PXD045265`, and `PXD009935`) with sharded canonical Swiss-Prot competition, `I/L`-normalized isoform and altORF exclusion, and class-specific FDR control.'],
   ['h','Stage 1: the RNA mechanism replicates across labs and technologies'],
   ['p','After filtering within `+/-5 nt` of all-isoform MANE/GENCODE v44 exon boundaries (`mh <= 1`), canonical `BOTH_UU_UA` CDS deletions in Burke et al. 2019 (`PRJNA510831`) were enriched **170.00x** in WT + poly(I:C) versus *RNASEL* KO + poly(I:C) and **29.82x** versus WT untreated, while non-RNase L controls remained flat (`1.15x`). In Karasik et al. 2026 (`PRJNA1269731`, Nanopore Direct RNA with no reverse transcription), unique `BOTH_UU_UA` deletions were enriched **5.92x** in WT + 2-5A versus mock (`0.92x` in non-RNase L controls).'],
   ['p','Comparing exact coordinates across both laboratories yielded **38** shared junctions in WT + 2-5A (**37** exclusive to 2-5A, including `FTL`, `RPL27A`, `RPLP1`, `RPL10`, `RPLP0`, `SNF8`, and `UQCRFS1`) versus **1** in mock. Across the `34/37` translatable core overlap junctions, IEDB NetMHCpan-EL predicted `20.6%` to `38.2%` strong HLA-I binders (`<= 0.5%` rank) on the alleles of the four tested cell lines.'],
   ['h','Stage 2: zero validated chimeric HLA-I peptides across four human cohorts'],
   ['p','Searching the `4,653` RNase L junction windows alongside the full `20,414`-entry canonical human Swiss-Prot proteome, negative-control junctions, viral proteomes, and cRAP with Sage `0.14.6` recovered **16,036 canonical 1% FDR HLA-I peptides** (**6,880** from RNase L parent genes) and verified in-spectrum `OAS1/2/3/OASL`, ISG, and viral epitopes in every cohort. Yet **0** RNase L-derived chimeric peptides passed class-specific FDR `<= 1%` or `<= 5%` in any cohort, placing a pooled 95% Poisson upper bound of **< 0.044%** on detectable chimeric-to-canonical presentation from parent genes (`0.098%` to `0.900%` per cohort).'],
   ['svg','95% Poisson upper bounds on detectable chimeric-to-canonical HLA-I peptide ratio across four human cohorts (0 validated hits).',rnaselChart('en')],
   ['h','Six high-scoring traps that would have created false discoveries'],
   ['p','Without canonical competition, altORF filtering, and exhaustive de novo MS2 auditing, six high-scoring candidates looked superficially compelling: canonical `RPL27` (`DVFRDPALKR`, hyperscore `65.66`), linear downstream altORFs (`LCHQRIFQR` in `SURF4`, `RPRAACMPR` in `VIM`), a `+8.06 ppm` outlier (`IEERKERLRKK`), spontaneous Asn deamidation of canonical `RPS8` (`DELVRTKT` vs `NELVRTKT`), an exact `0.0000 Da` N-terminal `D/Y` swap isomer of canonical `RPL23A` (`YDDALDVANKIG` vs `DYDALDVANKIG` in a permissive 12 to 14-mer check), and an abundant `HLA-A3`-supertype peptide (`m/z 369.5973 z=3`) present in both untreated and stimulated A549 runs (`5/6` replicates).'],
   ['p','Exhaustive 2,520-permutation de novo scoring over composition `K4 (I/L)3 H1 V1` (with a `+1.13 Da` shifted-mass negative control yielding `0/0` ions and `0.0%` TIC) showed that both Sage (`KIHVLKLKK`, `RNL_FS_MACF1`, missing `y4/y5/y6`) and the original authors MaxQuant search (`VLKHLKLKK`, `SECISBP2`, rank `#540` to `#749`) mis-assigned this ligand. Its rank `#1` de novo sequence across four A549 and ECN90 spectra is **`KLKHVLLKK`** (`8/8 b`, `8/8 y`, `24.7%` to `33.5%` TIC), which has zero exact matches in UniProtKB (`154M` sequences) and 6-frame GENCODE v44 (`252,835` transcripts) and warrants heavy-standard LC-MS/MS verification.'],
   ['table',['Cohort','Canonical 1% FDR (RNL parent genes)','In-spectrum positive control','Validated RNL hits','95% Poisson UB'],[
    ['PXD041578 (Calu-3 +/- H3N2)','2,424 (1,082)','OAS1/OASL, ISGs, H3N2 HA VYRDEALNNRF','0','< 0.277%'],
    ['PXD036559 (A375 Reo+Palb TMT)','759 (333)','OAS3, ISGs, 43 Reovirus T3D PSMs','0','< 0.900%'],
    ['PXD045265 (ECN90 +/- IFN-alpha)','7,326 (3,062)','OAS1/2/3/OASL + 24 ISGs (5.16x)','0','< 0.098%'],
    ['PXD009935 (A549 +/- TNF+IFN-gamma)','5,527 (2,403)','OAS1/2/3/OASL + 25 ISGs (11.2x)','0','< 0.125%'],
    ['Pooled (4 cohorts)','16,036 (6,880)','All 4 cohorts OAS-active','0','< 0.044%']
   ]],
   ['callout','Limits of this negative result','No public human HLA-I immunopeptidomics dataset currently pairs direct 2-5A stimulation with an RNASEL knockout. The four cohorts test physiological viral, dsRNA, and interferon triggers and establish a DDA upper bound on unmodified 8 to 11-mer peptides; a definitive wet-lab test requires matched A549 WT vs RNASEL KO +/- 2-5A (4 h) HLA-I MS with targeted PRM on the 37 core overlap junctions. Submitted to Preprints.org as Preprints-252599 (pending screening); Zenodo DOI is the research archive, not a peer-reviewed journal publication. AI tools assisted scripting and text editing; all code, summary tables, spectra, and SHA-256 checksums are public.'],
   ['links',[
    ['Versioned research archive and manuscript (Zenodo DOI)','https://doi.org/10.5281/zenodo.25582314'],
    ['Code, scripts, and summary tables on GitHub (v1.0.0)','https://github.com/birnayt/rnasel-hlai-audit'],
    ['Release v1.0.0 with MANUSCRIPT.pdf and SHA256SUMS','https://github.com/birnayt/rnasel-hlai-audit/releases/tag/v1.0.0']
   ]]
  ]
 },
 pt:{
  title:'Quando o sinal de RNA replica 170x, mas a espectrometria de massa HLA-I encontra zero: seis armadilhas proteogenômicas',
  summary:'Uma auditoria independente em duas etapas das junções quiméricas de RNase L replica o sinal de RNA em Illumina e Nanopore Direct RNA, encontra zero peptídeos HLA-I validados em quatro coortes humanas (limite superior < 0,044%) e desmascara seis armadilhas de MS2.',
  body:[
   ['p','Quando RNA dupla fita viral ativa a 2-5A sintetase, a RNase L cliva mRNAs em dinucleotídeos `UN^N` (`UU`/`UA`), e fragmentos internos da região codificante podem ser religados em junções quiméricas de deleção. A Claude Conjecture #26 pergunta se esses mRNAs quiméricos dependentes de RNase L são traduzidos e apresentados em moléculas humanas HLA classe I (HLA-I).'],
   ['p','Para testar a hipótese de forma independente sem usar listas prontas, executei uma auditoria em duas etapas: primeiro rederivando deleções internas em CDS a partir de leituras públicas brutas de A549 em Illumina (`PRJNA510831`) e Nanopore Direct RNA sem transcrição reversa (`PRJNA1269731`), e depois varrendo `4.653` janelas únicas de junções dependentes de RNase L em quatro coortes humanas pareadas de imunopeptidômica HLA-I (`PXD041578`, `PXD036559`, `PXD045265` e `PXD009935`) com competição canônica completa no Swiss-Prot, exclusão de isoformas e altORFs normalizada para `I/L` e controle de FDR específico por classe.'],
   ['h','Etapa 1: o mecanismo de RNA replica entre laboratórios e tecnologias'],
   ['p','Após filtrar `+/-5 nt` ao redor de fronteiras de éxons de todas as isoformas MANE/GENCODE v44 (`mh <= 1`), deleções canônicas `BOTH_UU_UA` em Burke et al. 2019 (`PRJNA510831`) apresentaram enriquecimento de **170,00x** em WT + poly(I:C) contra *RNASEL* KO + poly(I:C) e **29,82x** contra WT não tratado, enquanto controles não RNase L permaneceram planos (`1,15x`). Em Karasik et al. 2026 (`PRJNA1269731`, Nanopore Direct RNA sem RT), deleções únicas `BOTH_UU_UA` mostraram enriquecimento de **5,92x** em WT + 2-5A contra mock (`0,92x` no controle).'],
   ['p','A sobreposição por coordenadas exatas entre os dois laboratórios encontrou **38** junções compartilhadas em WT + 2-5A (**37** exclusivas de 2-5A, incluindo `FTL`, `RPL27A`, `RPLP1`, `RPL10`, `RPLP0`, `SNF8` e `UQCRFS1`) contra **1** em mock. Entre as `34/37` junções traduzíveis do núcleo compartilhado, o IEDB NetMHCpan-EL previu de `20,6%` a `38,2%` de ligantes fortes (`<= 0,5%`) nos alelos HLA-I das quatro linhagens celulares testadas.'],
   ['h','Etapa 2: zero peptídeos quiméricos HLA-I validados em quatro coortes humanas'],
   ['p','A busca das `4.653` janelas de RNase L junto com o proteoma canônico Swiss-Prot completo (`20.414` entradas), junções controle, proteomas virais e cRAP usando Sage `0.14.6` recuperou **16.036 peptídeos HLA-I canônicos a 1% FDR** (**6.880** dos próprios genes parentais de RNase L) e confirmou controles positivos de `OAS1/2/3/OASL`, ISGs e epítopos virais diretamente nos espectros de todas as coortes. Ainda assim, **0** peptídeos quiméricos de RNase L passaram FDR específico de classe `<= 1%` ou `<= 5%` em qualquer coorte, estabelecendo limite superior combinado de 95% de Poisson de **< 0,044%** para a razão quimérico/canônico (`0,098%` a `0,900%` por coorte).'],
   ['svg','Limites superiores de 95% de Poisson para a razão de peptídeos HLA-I quiméricos sobre canônicos nas quatro coortes humanas (0 hits validados).',rnaselChart('pt')],
   ['h','Seis armadilhas de alto escore que gerariam falsas descobertas'],
   ['p','Sem competição canônica, filtragem de altORFs e auditoria espectral de novo, seis candidatos de alto escore pareceriam descobertas reais: o canônico `RPL27` (`DVFRDPALKR`, hyperscore `65,66`), altORFs lineares downstream (`LCHQRIFQR` em `SURF4`, `RPRAACMPR` em `VIM`), um outlier de `+8,06 ppm` (`IEERKERLRKK`), desamidação espontânea de Asn do canônico `RPS8` (`DELVRTKT` vs `NELVRTKT`), um isômero exato de `0,0000 Da` por troca N-terminal `D/Y` do canônico `RPL23A` (`YDDALDVANKIG` vs `DYDALDVANKIG` na busca permissiva de 12 a 14-mers) e um peptídeo superabundante do supertipo `HLA-A3` (`m/z 369,5973 z=3`) presente tanto em A549 basal quanto estimulado (`5/6` réplicas).'],
   ['p','Uma varredura exaustiva de novo com 2.520 permutações sobre a composição `K4 (I/L)3 H1 V1` (com controle negativo deslocado em `+1,13 Da` dando `0/0` íons e `0,0%` de TIC) mostrou que tanto o Sage (`KIHVLKLKK`, `RNL_FS_MACF1`, sem `y4/y5/y6`) quanto o MaxQuant dos autores originais (`VLKHLKLKK`, `SECISBP2`, posição `#540` a `#749`) erraram esse ligante. A sequência número `#1` em quatro espectros de A549 e ECN90 é **`KLKHVLLKK`** (`8/8 b`, `8/8 y`, `24,7%` a `33,5%` do TIC), ausente do UniProtKB (`154M` sequências) e dos 6 frames do GENCODE v44 (`252.835` transcritos), pedindo confirmação futura com padrão sintético pesado.'],
   ['table',['Coorte','Canônicos 1% FDR (genes parentais RNL)','Controle positivo no espectro','Hits RNL validados','Limite sup. 95%'],[
    ['PXD041578 (Calu-3 +/- H3N2)','2.424 (1.082)','OAS1/OASL, ISGs, H3N2 HA VYRDEALNNRF','0','< 0,277%'],
    ['PXD036559 (A375 Reo+Palb TMT)','759 (333)','OAS3, ISGs, 43 PSMs de Reovirus T3D','0','< 0,900%'],
    ['PXD045265 (ECN90 +/- IFN-alfa)','7.326 (3.062)','OAS1/2/3/OASL + 24 ISGs (5,16x)','0','< 0,098%'],
    ['PXD009935 (A549 +/- TNF+IFN-gama)','5.527 (2.403)','OAS1/2/3/OASL + 25 ISGs (11,2x)','0','< 0,125%'],
    ['Combinado (4 coortes)','16.036 (6.880)','Todas as 4 coortes com OAS ativo','0','< 0,044%']
   ]],
   ['callout','Limites deste resultado negativo','Não existe ainda um conjunto público de imunopeptidômica HLA-I humana combinando estímulo direto com 2-5A e knockout de RNASEL. As quatro coortes testam estímulos virais, dsRNA e interferon fisiológicos e estabelecem um teto DDA para peptídeos 8 a 11-mers sem modificações; o teste experimental definitivo exige A549 WT vs RNASEL KO +/- 2-5A (4 h) com PRM direcionado nas 37 junções compartilhadas. Submetido à Preprints.org como Preprints-252599 (em triagem); o DOI do Zenodo identifica o arquivo de pesquisa, não um periódico revisado por pares. Ferramentas de IA auxiliaram scripts e redação; código, tabelas, espectros e checksums SHA-256 são públicos.'],
   ['links',[
    ['Arquivo de pesquisa versionado e manuscrito (DOI Zenodo)','https://doi.org/10.5281/zenodo.25582314'],
    ['Código, scripts e tabelas no GitHub (v1.0.0)','https://github.com/birnayt/rnasel-hlai-audit'],
    ['Release v1.0.0 com MANUSCRIPT.pdf e SHA256SUMS','https://github.com/birnayt/rnasel-hlai-audit/releases/tag/v1.0.0']
   ]]
  ]
 }
},
{
 slug:'fpcert-gpu-ir-verifier', date:'2026-12-23', category:'engineering', tags:['numerics','compilers','gpu','formal-verification','open-source'],
 en:{
  title:"How −17 turns into NaN in a GPU router",
  summary:"Reproduce a routing failure on a CPU with fpcert, then see why a vLLM stress test on an H200 turned 4,096 NaNs into 4,096 zeros.",
  body:[
   ["p", "Set every selected logit in an SGLang mixture-of-experts router to `−17`. The scores should be small and positive. In the affected Triton path, every score becomes zero. The first visible failure is a NaN in the routing weights. The rounding error happens three operations earlier."],
   ["p", "The router computes `sqrt(log(1 + exp(x)))`. At `x = −17`, the exponential is about `4.14 × 10⁻⁸`. The midpoint between 1 and the next larger FP32 value is `1 + 2⁻²⁴`. The sum falls below that midpoint and rounds to 1. The logarithm and square root both give zero. When every selected score vanishes, normalizing the scores gives `0 / 0`."],
   ["h", "Reproduce the failure on a CPU"],
   ["p", "I built [fpcert](https://github.com/birnayt/fpcert) to turn floating-point failures into concrete inputs for a regression test. The example below needs Python 3.11 or newer and a POSIX shell. It runs on CPU without CUDA."],
   ["code", "bash", "git clone https://github.com/birnayt/fpcert.git\ncd fpcert\npython3 -m venv .venv\n. .venv/bin/activate\npython -m pip install -e \".[smt]\"\nfpcert verify-ir \\\n  --orig examples/sglang_hash_topk/orig.ttir \\\n  --patched examples/sglang_hash_topk/patched.ttir \\\n  --property NO_UNEXPECTED_NAN"],
   ["p", "On the original TTIR, fpcert reports `load_6 = 0xc1880000`, the FP32 encoding of `−17`. Replaying the input in the model produces `NaN`. On the patched TTIR, the same property returns `UNSAT`. Inspect the witness with `--json`."],
   ["callout", "What the example covers", "The reduced TTIR divides one score by itself. Its patch uses a negative-tail branch and a safe denominator. [SGLang #60334](https://github.com/sgl-project/sglang/pull/60334) uses a compensated formula and adds an epsilon to the sum. A [reviewer](https://github.com/sgl-project/sglang/pull/60334#pullrequestreview-6457076991) reproduced the upstream failure and checked the patch on eight H20 GPUs with synthetic inputs."],
   ["h", "Eight finite weights. Do they sum to one?"],
   ["p", "I called the [upstream Triton wrapper](https://github.com/birnayt/fpcert/tree/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/sglang) directly on two RTX 5090s with eight identical selected logits. At `−17` the original kernel returned eight NaNs. The proposed patch returned eight weights of `0.125`, exactly what I expected. Then I changed just the logit."],
   ["table", ["Each logit", "Patched weight per expert", "Sum of eight weights"], [["−17", "0.125", "1"], ["−100", "≈ 0.0167093", "≈ 0.1336742"], ["−250", "0", "0"]]],
   ["p", "The patch adds a small constant to the denominator. If the scores sum to `S`, the weights sum to `S / (S + ε)` in exact arithmetic. At `−100` the fallback computes `exp(−50)`, a normal FP32 number small enough for epsilon to dominate the sum. At `−250` even `exp(−125)` rounds to zero. A caller that needs a probability distribution has to check the sum as well as finiteness."],
   ["h", "How 4,096 NaNs became 4,096 zeros"],
   ["p", "In a [separate vLLM stress test on an H200](https://github.com/birnayt/fpcert/tree/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/vllm_bf16), I injected `gate = up = 2e19` for one token. The harness used synthetic weights, routing and a 4,096-way output projection. I changed one operation at a time and inspected the same token after each change."],
   ["table", ["Cumulative change", "Output for token 0"], [["Stock vLLM 0.35.0", "4,096 NaNs"], ["Apply the quantizer patch in PR #76940", "4,096 NaNs"], ["Multiply the two GEMM2 scales together first", "4,096 zeros"], ["Rescale by the largest magnitude before squaring in RMSNorm", "4,096 finite logits, top index 3943"]]],
   ["p", "The third row would pass a check for NaNs and infinities. GEMM2 produced finite values as large as `2.035 × 10³⁶` in magnitude. Squaring one of them in FP32 overflowed. The reciprocal square root became zero, erasing the entire vector. Dividing by the largest magnitude first bounds each square by one."],
   ["p", "The last row matched the top index of a downstream FP64 reference, with a relative L2 error of `0.00233`. That reference starts from the final variant’s captured MoE output. It recomputes the residual addition, RMSNorm and output projection. It says nothing about errors already present in the MoE output."],
   ["callout", "Could these inputs occur in DeepSeek-V3?", "The [weight audit](https://github.com/birnayt/fpcert/blob/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/vllm_bf16/dsv3_bounds.json) examined expert 0 in layers 3 and 60. Under the assumed normalization bound, the magnitude of `SiLU(gate) × up` is at most about 206 and 16,164 respectively. That rules out the injected pair for those two experts. No trained model was served in the H200 test."],
   ["h", "Why the instruction matters"],
   ["p", "In the [vLLM example](https://github.com/birnayt/fpcert/tree/main/examples/vllm_silu_mul_quant), two positive FP16 inputs, `427.5` and `252`, have a product of `107730`. Narrowing that product to FP16 produces infinity. The next division yields NaN, which `maxnum` turns into `−448`. Both versions use the same load IDs for the bounds. This scalar example isolates the sign flip. The [GPU tests](https://github.com/vllm-project/vllm/pull/76940) separately show 127 finite neighbors becoming NaN during dequantization."],
   ["p", "In [TensorRT-LLM #24462](https://github.com/NVIDIA/TensorRT-LLM/pull/24462), Blackwell encodes a pair of NaNs as `0x77` in E2M1. A zero block should contain `0x00`. Both payloads dequantize to zero because the scale is zero. The difference matters to callers that inspect the bytes."],
   ["p", "The PR checks `vecMax != 0`. The reduced PTX checks `SFValue != 0` after E4M3 conversion. A zero lane next to `2⁻¹⁰` at global scale 1 illustrates the difference. The maximum is positive but the scale rounds to zero. The example verifies the stronger guard in that model. Whether this mixed case reaches the deployed kernel is a separate question."],
   ["h", "How much of a patch did I check?"],
   ["p", "fpcert lifts PTX, Triton MLIR and LLVM IR into a shared graph. Stage A tracks intervals, nine IEEE value classes and flush-to-zero behavior. Stage B traces the dependencies of a target and asks Z3 for a violating input using floating-point and bit-vector constraints. I use MPFR selectively, including for cancellation checks. Approximate operations and loop summaries can limit the result. `UNKNOWN` is inconclusive."],
   ["p", "`PATCH_VERIFIED_FIX` covers the selected property and input assumptions. A clean-domain equivalence check is a separate Python API option. For supported patterns, optional Lean 4 theorems describe an extracted arithmetic model. `nanoda_bin` can independently check these theorems. The frontend, guard extraction and Z3 remain trusted. A [separate certification job](https://github.com/birnayt/fpcert/actions/runs/51439670521) requires all six checks to pass without skips."],
   ["p", "Two saturation checks had intermittently returned `UNKNOWN` on Linux ARM64. I added a concrete FP16 overflow probe with an unrestricted fallback and isolated cross-lane queries in fresh Z3 contexts. The time limits stayed the same. [CI now exercises ARM64 and x86-64](https://github.com/birnayt/fpcert/actions/runs/51439670657). A [separate runner](https://github.com/birnayt/fpcert/actions/runs/51439670539) used nanoda to check the eight composition theorems. Those cover integer bounds and an algebraic identity. The H200 measurements come from replaying the kernels."],
   ["h", "Auditing an external Triton softmax kernel (`infer-climb`)"],
   ["p", "I also audited the retained Inkling Triton online-softmax kernel from `Sudhendra/infer-climb` (`393,216` columns, `BLOCK = 8192`, `8` warps), which passed all finite checks in that repository's `v5` verifier. When a leading `8,192`-element block is masked with `−inf` and the rest of the row is `0.0`, the first tile reduction yields `m_new = −inf`, so `m − m_new` evaluates `(−inf) − (−inf) = NaN` and poisons the entire row. Native execution on an [RTX 4090 (`sm_89`)](https://github.com/birnayt/fpcert/tree/1d171292ec285b59536eb100839bc556a2a57682/verification/infer_climb) confirmed `1,610,612,736 / 1,610,612,736` NaNs on `(4096, 393216)`, dropping to `0` NaNs after guarding `shift = tl.where(m_new == -float('inf'), 0.0, m_new)` with `0` extra registers (`48` regs, `0` spills) and `+0.041%` median paired latency delta."],
   ["p", "This is a domain-boundary finding, not a comparator bug in `infer-climb`: when given that masked input explicitly, `v5` rejects the NaN output immediately. Running fpcert on the compiled `sm_89` IR also exposed and fixed three analyzer gaps in [commit `1d17129`](https://github.com/birnayt/fpcert/commit/1d171292ec285b59536eb100839bc556a2a57682): preserving `scf.for` multi-result `#index` projections and `iter_args` in the Triton frontend, keeping `--allow-neginf` sound on untyped `ld.global.b32` PTX loads, and suppressing speculative `sub.f32` alerts guarded by `selp` in Stage A."],
   ["h", "What the 28 alerts tell us"],
   ["p", "I compared three development snapshots on 270 compiled GPU IR units. The 60 Triton PTX files come from a subset of the 129 Triton TTIR units. The other 81 units are CUDA C++ PTX. Multiple settings changed together, including the default input contract."],
   ["svg", "Genuine findings / SAT alerts. Each segment counts alerts. Triton TTIR preserved useful mask and layout information.",fpcertChart('en')],
   ["table", ["Measure", "Baseline", "Iteration 2", "v0.1.0"], [["PTX targets resolved", "0 / 147", "141 / 147", "141 / 147"], ["Excluded targets", "0", "6", "6"], ["SIGKILL timeouts", "64", "0", "0"], ["Genuine / SAT", "0 / 21", "10 / 39", "17 / 28"], ["False alerts / SAT", "21 / 21", "29 / 39", "11 / 28"]]],
   ["p", "Stage B resolved 95.9% of the original PTX targets. Six were excluded for unsupported operations. I classified 11 of 28 SAT alerts as false (39.3%). Ten depended on caller or cross-kernel assumptions and one involved a masked store. The [aggregate results](https://github.com/birnayt/fpcert/blob/8e1fddc/benchmarks/production_ablation.md) cannot establish recall or a false-positive rate. The full corpus and per-alert labels are unavailable."],
   ["p", "For a Triton kernel I would start with TTIR, record the assumptions about the inputs and replay the counterexample in the actual kernel. The upstream reports below describe the hardware tests, register counts and timings available for each case."],
   ["links", [["fpcert on GitHub", "https://github.com/birnayt/fpcert"], ["H200 3-stage MoE composition & Lean 4 proofs", "https://github.com/birnayt/fpcert/tree/main/verification/vllm_bf16"], ["Infer-climb Triton softmax audit (RTX 4090)", "https://github.com/birnayt/fpcert/tree/1d171292ec285b59536eb100839bc556a2a57682/verification/infer_climb"], ["NVIDIA/TensorRT-LLM #24462", "https://github.com/NVIDIA/TensorRT-LLM/pull/24462"], ["uxlfoundation/oneDNN #6896", "https://github.com/uxlfoundation/oneDNN/pull/6896"], ["NVIDIA/TransformerEngine #4180", "https://github.com/NVIDIA/TransformerEngine/pull/4180"], ["flashinfer-ai/flashinfer #11234", "https://github.com/flashinfer-ai/flashinfer/pull/11234"], ["vllm-project/vllm #76940", "https://github.com/vllm-project/vllm/pull/76940"], ["sgl-project/sglang #60334", "https://github.com/sgl-project/sglang/pull/60334"], ["sgl-project/sglang #60620", "https://github.com/sgl-project/sglang/pull/60620"], ["pytorch/FBGEMM #7088", "https://github.com/pytorch/FBGEMM/pull/7088"], ["deepseek-ai/DeepGEMM #593", "https://github.com/deepseek-ai/DeepGEMM/pull/593"]]]
  ]
 },
 pt:{
  title:"Como −17 vira NaN em um roteador de GPU",
  summary:"Reproduza uma falha de roteamento na CPU com o fpcert e veja por que, em um teste do vLLM na H200, 4.096 NaNs viraram 4.096 zeros.",
  body:[
   ["p", "Atribua `−17` a todos os logits selecionados pelo roteador de uma mistura de especialistas do SGLang. Cada especialista deveria receber uma pontuação pequena e positiva. No caminho afetado em Triton, todas as pontuações viram zero. O primeiro sinal visível é um NaN nos pesos de roteamento. A perda de precisão começa três operações antes."],
   ["p", "O roteador calcula `sqrt(log(1 + exp(x)))`. Para `x = −17`, a exponencial vale cerca de `4,14 × 10⁻⁸`. O ponto médio entre 1 e o próximo número maior em FP32 é `1 + 2⁻²⁴`. A soma fica abaixo desse ponto e arredonda para 1. O logaritmo e a raiz quadrada dão zero. Quando todas as pontuações se anulam, a normalização calcula `0 / 0`."],
   ["h", "Como reproduzir o problema na CPU"],
   ["p", "Criei o [fpcert](https://github.com/birnayt/fpcert) para encontrar entradas concretas que eu pudesse usar em testes de regressão de ponto flutuante. Para rodar este exemplo na CPU, basta ter Python 3.11 ou superior e um shell POSIX. Ele dispensa CUDA."],
   ["code", "bash", "git clone https://github.com/birnayt/fpcert.git\ncd fpcert\npython3 -m venv .venv\n. .venv/bin/activate\npython -m pip install -e \".[smt]\"\nfpcert verify-ir \\\n  --orig examples/sglang_hash_topk/orig.ttir \\\n  --patched examples/sglang_hash_topk/patched.ttir \\\n  --property NO_UNEXPECTED_NAN"],
   ["p", "Na TTIR original, o fpcert retorna `load_6 = 0xc1880000`, a representação de `−17` em FP32. Quando o modelo executa essa entrada, o resultado é `NaN`. Na TTIR corrigida, a consulta para a mesma propriedade retorna `UNSAT`. A opção `--json` mostra os detalhes do contraexemplo."],
   ["callout", "O que o exemplo cobre", "A TTIR reduzida divide uma pontuação por ela mesma. A correção trata a cauda negativa separadamente e protege o denominador. O [PR #60334 do SGLang](https://github.com/sgl-project/sglang/pull/60334) usa uma fórmula compensada e soma um épsilon ao denominador. Um [revisor](https://github.com/sgl-project/sglang/pull/60334#pullrequestreview-6457076991) reproduziu a falha no kernel original e testou a correção em oito GPUs H20 com entradas sintéticas."],
   ["h", "Os oito pesos são finitos. A soma dá um?"],
   ["p", "Chamei diretamente a [função Triton do SGLang](https://github.com/birnayt/fpcert/tree/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/sglang) em duas RTX 5090, com oito logits selecionados iguais. Com `−17`, o kernel original devolveu oito NaNs. A correção proposta devolveu oito pesos de `0,125`, exatamente o que eu esperava. Aí mudei apenas o valor dos logits."],
   ["table", ["Cada logit", "Peso por especialista após a correção", "Soma dos oito pesos"], [["−17", "0,125", "1"], ["−100", "≈ 0,0167093", "≈ 0,1336742"], ["−250", "0", "0"]]],
   ["p", "A correção acrescenta uma constante pequena ao denominador. Se as pontuações somam `S`, os pesos somam `S / (S + ε)` em aritmética exata. Com `−100`, a fórmula alternativa calcula `exp(−50)`. O resultado é um número normal em FP32, mas tão pequeno que o épsilon domina a soma. Com `−250`, até `exp(−125)` arredonda para zero. Quem precisa de uma distribuição de probabilidade deve conferir também a soma dos pesos."],
   ["h", "Como 4.096 NaNs viraram 4.096 zeros"],
   ["p", "Em um [teste de estresse do vLLM em uma H200](https://github.com/birnayt/fpcert/tree/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/vllm_bf16), injetei `gate = up = 2e19` em um token. Usei pesos e rotas sintéticos e uma projeção de saída com 4.096 posições. Mudei uma operação por vez e conferi o mesmo token a cada etapa."],
   ["table", ["Alterações cumulativas", "Saída do token 0"], [["vLLM 0.35.0 original", "4.096 NaNs"], ["Aplicar a correção do quantizador do PR #76940", "4.096 NaNs"], ["Multiplicar primeiro as duas escalas da GEMM2", "4.096 zeros"], ["Dividir pelo maior módulo antes de elevar ao quadrado na RMSNorm", "4.096 logits finitos, índice vencedor 3943"]]],
   ["p", "A terceira linha passaria em um teste que procura NaNs e infinitos. A GEMM2 produziu valores finitos com módulo de até `2,035 × 10³⁶`. Elevar um deles ao quadrado ultrapassou o limite de FP32. O inverso da raiz quadrada virou zero e zerou o vetor inteiro. Dividir antes pelo maior módulo limita cada quadrado a um."],
   ["p", "Na última linha, o índice vencedor coincidiu com o da referência em FP64. O erro L2 relativo foi `0,00233`. A referência parte da saída da MoE capturada na última variante e recalcula a soma residual, a RMSNorm e a projeção de saída. Erros que já estavam na saída da MoE ficam fora dessa comparação."],
   ["callout", "Essas entradas poderiam ocorrer no DeepSeek-V3?", "A [análise dos pesos](https://github.com/birnayt/fpcert/blob/10d9b910c85d3dfbd5b64740087a86e4650bcdf3/verification/vllm_bf16/dsv3_bounds.json) examinou o especialista 0 nas camadas 3 e 60. Sob a hipótese de normalização adotada, o módulo de `SiLU(gate) × up` tem limites superiores de aproximadamente 206 e 16.164, respectivamente. Isso exclui o par de valores injetado nesses dois especialistas. O teste na H200 não executou um modelo treinado."],
   ["h", "Por que a instrução importa"],
   ["p", "No [exemplo do vLLM](https://github.com/birnayt/fpcert/tree/main/examples/vllm_silu_mul_quant), duas entradas positivas em FP16, `427,5` e `252`, têm produto `107730`. Ao converter esse produto para FP16, obtemos infinito. A divisão seguinte gera NaN, que `maxnum` transforma em `−448`. Os limites de entrada usam os mesmos identificadores nas duas versões. O exemplo escalar isola a troca de sinal. Os [testes na GPU](https://github.com/vllm-project/vllm/pull/76940) mostram outro efeito, em que 127 valores vizinhos finitos viram NaN na dequantização."],
   ["p", "No [PR #24462 do TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM/pull/24462), a Blackwell codifica dois NaNs em E2M1 como `0x77`. O valor canônico para um bloco zerado é `0x00`. Os dois padrões de bits resultam em zero na dequantização porque a escala é zero. A diferença aparece quando o consumidor lê os bytes diretamente."],
   ["p", "O PR testa `vecMax != 0`. O PTX reduzido testa `SFValue != 0` depois da conversão para E4M3. Considere um zero ao lado de `2⁻¹⁰` com escala global 1. O máximo é positivo, mas a escala arredonda para zero. O exemplo verifica a condição mais forte nesse modelo. Ainda é preciso confirmar se esse caso misto chega ao kernel em produção."],
   ["h", "Quanto da correção consegui verificar?"],
   ["p", "O fpcert converte PTX, Triton MLIR e LLVM IR em um grafo comum. O estágio A acompanha intervalos, nove classes de valores IEEE e o tratamento de subnormais. O estágio B rastreia as dependências de uma operação e pede ao Z3 uma entrada que viole a propriedade, usando restrições de ponto flutuante e vetores de bits. Uso MPFR em casos específicos, como cancelamento numérico. Operações aproximadas e laços podem limitar a análise. `UNKNOWN` indica um resultado inconclusivo."],
   ["p", "`PATCH_VERIFIED_FIX` vale para a propriedade e as hipóteses selecionadas. A API Python permite solicitar uma comparação separada de equivalência no domínio sem falhas. Para alguns padrões, o fpcert também gera teoremas em Lean 4 sobre um modelo aritmético extraído. O `nanoda_bin` pode checar esses teoremas de forma independente. Ainda dependemos da tradução da IR, da extração das condições e do Z3. Um [job de certificação separado](https://github.com/birnayt/fpcert/actions/runs/51439670521) exige que os seis testes passem sem pular nenhum."],
   ["p", "Duas verificações de saturação às vezes retornavam `UNKNOWN` no Linux ARM64. Passei a testar uma entrada extrema em FP16 antes da busca geral e a isolar em contextos novos do Z3 as consultas que envolvem várias lanes. Mantive os limites de tempo. A [CI agora roda em ARM64 e x86-64](https://github.com/birnayt/fpcert/actions/runs/51439670657). Em [outro ambiente](https://github.com/birnayt/fpcert/actions/runs/51439670539), o nanoda conferiu os oito teoremas de composição. Eles cobrem limites inteiros e uma identidade algébrica. As medições na H200 vêm da execução dos kernels."],
   ["h", "Auditando um kernel Triton externo de softmax (`infer-climb`)"],
   ["p", "Também auditei o kernel Triton de online softmax retido em `Sudhendra/infer-climb` (`393.216` colunas, `BLOCK = 8192`, `8` warps), que passou em todas as verificações finitas do verificador `v5` daquele repositório. Quando o bloco inicial de `8.192` logits vem mascarado com `−inf` e o restante da linha vale `0.0`, a redução do primeiro bloco resulta em `m_new = −inf`, fazendo `m − m_new` calcular `(−inf) − (−inf) = NaN` e contaminar a linha inteira. A execução nativa em uma [RTX 4090 (`sm_89`)](https://github.com/birnayt/fpcert/tree/1d171292ec285b59536eb100839bc556a2a57682/verification/infer_climb) confirmou `1.610.612.736 / 1.610.612.736` NaNs em `(4096, 393216)`, caindo para `0` NaNs após proteger `shift = tl.where(m_new == -float('inf'), 0.0, m_new)` com `0` registradores extras (`48` registradores, `0` spills) e delta mediano de `+0,041%`."],
   ["p", "Trata-se de uma fronteira de domínio, não de falha no comparador `v5` do `infer-climb`, que rejeita a saída NaN assim que recebe essa entrada mascarada. Rodar o fpcert na IR compilada para `sm_89` também expôs e corrigiu três lacunas do analisador no [commit `1d17129`](https://github.com/birnayt/fpcert/commit/1d171292ec285b59536eb100839bc556a2a57682): preservação das projeções `#index` e `iter_args` de `scf.for` no frontend Triton, restrição exata de `--allow-neginf` sobre loads `ld.global.b32` no PTX e supressão de alertas especulativos de `sub.f32` protegidos por `selp` no estágio A."],
   ["h", "O que dizem os 28 alertas"],
   ["p", "Comparei três versões em desenvolvimento com 270 unidades compiladas de IR de GPU. Os 60 arquivos PTX do Triton vieram de um subconjunto das 129 unidades TTIR. As outras 81 unidades são PTX de CUDA C++. Várias configurações mudaram juntas, inclusive as hipóteses padrão sobre as entradas."],
   ["svg", "Achados confirmados / alertas SAT. Cada segmento conta alertas. A TTIR do Triton preservou informações úteis de máscaras e layout.",fpcertChart('pt')],
   ["table", ["Métrica", "Inicial", "Iteração 2", "v0.1.0"], [["Alvos PTX resolvidos", "0 / 147", "141 / 147", "141 / 147"], ["Alvos excluídos", "0", "6", "6"], ["Timeouts com SIGKILL", "64", "0", "0"], ["Confirmados / SAT", "0 / 21", "10 / 39", "17 / 28"], ["Alertas falsos / SAT", "21 / 21", "29 / 39", "11 / 28"]]],
   ["p", "O estágio B resolveu 95,9% dos alvos PTX originais. Seis foram excluídos por operações sem suporte. Classifiquei 11 de 28 alertas SAT como falsos (39,3%). Dez dependiam de hipóteses do chamador ou de outros kernels, e um envolvia uma escrita com máscara. Os [resultados agregados](https://github.com/birnayt/fpcert/blob/8e1fddc/benchmarks/production_ablation.md) não permitem estimar a sensibilidade nem a taxa de falsos positivos. O corpus completo e os rótulos por alerta não estão disponíveis."],
   ["p", "Para investigar um kernel Triton, eu começaria pela TTIR, registraria as hipóteses sobre as entradas e testaria o contraexemplo no kernel real. Os relatos a seguir detalham os testes em hardware, as contagens de registradores e os tempos disponíveis para cada caso."],
   ["links", [["fpcert no GitHub", "https://github.com/birnayt/fpcert"], ["Composição MoE em 3 estágios na H200 e provas Lean 4", "https://github.com/birnayt/fpcert/tree/main/verification/vllm_bf16"], ["Auditoria do softmax Triton do infer-climb (RTX 4090)", "https://github.com/birnayt/fpcert/tree/1d171292ec285b59536eb100839bc556a2a57682/verification/infer_climb"], ["NVIDIA/TensorRT-LLM #24462", "https://github.com/NVIDIA/TensorRT-LLM/pull/24462"], ["uxlfoundation/oneDNN #6896", "https://github.com/uxlfoundation/oneDNN/pull/6896"], ["NVIDIA/TransformerEngine #4180", "https://github.com/NVIDIA/TransformerEngine/pull/4180"], ["flashinfer-ai/flashinfer #11234", "https://github.com/flashinfer-ai/flashinfer/pull/11234"], ["vllm-project/vllm #76940", "https://github.com/vllm-project/vllm/pull/76940"], ["sgl-project/sglang #60334", "https://github.com/sgl-project/sglang/pull/60334"], ["sgl-project/sglang #60620", "https://github.com/sgl-project/sglang/pull/60620"], ["pytorch/FBGEMM #7088", "https://github.com/pytorch/FBGEMM/pull/7088"], ["deepseek-ai/DeepGEMM #593", "https://github.com/deepseek-ai/DeepGEMM/pull/593"]]]
  ]
 }
},
{
 slug:'mc38-reproducibility-audit', date:'2026-12-23', category:'research', tags:['bioinformatics','reproducibility','statistics','single-cell','immuno-oncology'],
 en:{
  title:"When the same tumor model isn't the same tumor: a 410,616-cell reproducibility audit",
  summary:'A frozen out-of-sample calling rule and a 24-study single-cell audit expose an overlooked source of variation in public MC38 immuno-oncology data. The denominators and limitations matter.',
  body:[
   ['p','Two laboratories can both call their tumor model `MC38` while working with genetically different tumor lineages. This is a practical reproducibility problem. If the underlying stocks differ, comparisons across published preclinical immuno-oncology studies can mix distinct biological systems under one name.'],
   ['p','Claude Conjecture #290 raised this question. Gustavo Costa then developed [mc38id](https://github.com/gustavolac/mc38id), a public lineage-genotyping tool. Building directly on that work, this audit asks whether the same lineage panel is usable in sparse 10x single-cell RNA sequencing and whether lineage labels are associated with differences in the tumor microenvironment across existing studies.'],
   ['h','A rule that works with sparse reads'],
   ['p','Bulk genotyping thresholds require enough reads covering informative variants. In 10x 3′ single-cell libraries, reads are concentrated toward transcript ends, and host immune cells can dilute tumor signal. The bulk default requires depth of at least 8 and at least 10 evaluable sites. I evaluated a one-sided Fisher exact rule on the existing `mc38id` v3 panel instead, using depth >= 1, alternate evidence >= 1, p < 0.0001 and at least 5 detected foreground sites. The MC38-B versus MCA205 checks were retained. No k-mers were added.'],
   ['p','The rule was set in the discovery phase and then frozen before testing 29 new runs in three validation arms. The full denominator is essential. On 14 completely unseen MC38 cohorts, seven were callable under the frozen rule, versus one under the default. The other seven were not classified. This is not a 100% recovery claim for all unseen cohorts.'],
   ['table',['Frozen validation arm','Observed result','Interpretation'],[
    ['14 completely unseen MC38 cohorts','7/14 callable with the frozen rule vs 1/14 default','7 remained unclassified'],
    ['9 biological replicates','9/9 exact lineage concordance','Prespecified comparison with the primary call'],
    ['6 non-MC38 controls','0/6 false-positive MC38 calls','Limited to tested controls']
   ]],
   ['image','Fig. 4 from release v1.1.0. Panel A uses the seven callable unseen cohorts as its denominator. Across all 14 unseen cohorts, the rates were 7/14 and 1/14. Panel B shows six completely unseen studies, three per lineage.', 'fig4','Frozen classifier comparisons and held-out study marker values for MC38-A and MC38-B'],
   ['h','What changes when studies are separated by lineage?'],
   ['p','I harmonized **37 single-cell libraries from 24 independent GEO studies, containing 410,616 cells after QC**. The workflow applied common thresholds for detected genes, UMIs and mitochondrial reads. For inference, cells were aggregated to study-level means instead of treated as independent experimental replicates. Discovery comparisons and held-out studies were kept separate.'],
   ['p','The discovery analysis associated MC38-B with higher malignant-cell Mmp2 and lower Isg15 and Ifit1. The host tumor-associated macrophage compartment also showed differences, including higher Arg1, Spp1 and Fn1. These are associations in observational data, not evidence that the tumor genotype causes those differences.'],
   ['image','Fig. 2 from release v1.1.0. Each point represents a GEO study rather than a single cell. The plots show discovery associations in malignant cells and host tumor-associated macrophages.','fig2','Study-level marker comparisons across the MC38-A, MC38-B and MC38-C lineages'],
   ['h','Held-out replication without retuning'],
   ['p','Six previously unseen studies contained 66,937 additional QC cells, with three MC38-A and three MC38-B studies. All **9/9 prespecified markers or modules** moved in the predicted direction. Seven had no overlap between the three study means of each lineage. That gives AUROC = 1.00 on these six study means, but the exact two-sided Mann-Whitney p-value is 0.100. With three observations per group, it is the smallest attainable p-value. Directional replication and statistical significance are not the same thing.'],
   ['callout','What the audit does not establish','This is a cross-laboratory observational analysis of published mouse-model data. Facility, vendor, host substrain, microbiome and dissociation protocols may confound the lineage associations. Broad immune cell proportions and CD8 exhaustion or stemness did not show significant differences in this audit. No clinical effect is established. These results have not been independently validated by an outside group or peer reviewed.'],
   ['h','What I would like to see next'],
   ['p','Treat MC38 lineage authentication as an explicit metadata field in preclinical studies. Compare authenticated tumor stocks under the same facility and protocol before interpreting differences as causal. The optional low-depth 10x mode is also being discussed in [mc38id issue #1](https://github.com/gustavolac/mc38id/issues/1). It is a feature request, not a merged implementation.'],
   ['p','The audit is archived with scripts, derived tables, the manuscript, figures and checksums. The manuscript was submitted to Preprints.org as Preprints-252553 and has not been posted there. The Zenodo DOI refers to the research archive, not a peer-reviewed journal publication. AI tools assisted the computational research workflow and writing. The reproducible evidence is in the public code, frozen rule, tables and checksums. The article and archive build on Costa’s `mc38id` and Claude Conjecture #290.'],
   ['links',[
    ['Versioned research archive and manuscript (Zenodo DOI)','https://doi.org/10.5281/zenodo.25575724'],
    ['Code and data on GitHub (v1.1.0)','https://github.com/birnayt/mc38-scrna-io-audit/tree/v1.1.0'],
    ['Release v1.1.0 and verification checksums','https://github.com/birnayt/mc38-scrna-io-audit/releases/tag/v1.1.0'],
    ['Upstream discussion in mc38id #1','https://github.com/gustavolac/mc38id/issues/1'],
    ['Gustavo Costa’s mc38id','https://github.com/gustavolac/mc38id'],
    ['Claude Conjectures (question #290)','https://conjectures.claude.com/']
   ]]
  ]
 },
 pt:{
  title:'Quando o mesmo modelo tumoral não é o mesmo tumor: uma auditoria de reprodutibilidade com 410.616 células',
  summary:'Uma regra de classificação congelada e uma auditoria single-cell de 24 estudos revelam uma fonte de variação pouco considerada nos dados públicos de imuno-oncologia MC38. Os denominadores e os limites importam.',
  body:[
   ['p','Dois laboratórios podem chamar seu modelo tumoral de `MC38` e, ainda assim, trabalhar com linhagens tumorais geneticamente distintas. Isso é um problema prático de reprodutibilidade. Se as linhagens de origem forem diferentes, comparações entre estudos pré-clínicos de imuno-oncologia podem misturar sistemas biológicos distintos sob o mesmo nome.'],
   ['p','A Claude Conjecture #290 levantou essa questão. Gustavo Costa desenvolveu então o [mc38id](https://github.com/gustavolac/mc38id), ferramenta pública de genotipagem de linhagens. A partir desse trabalho, esta auditoria investiga se o mesmo painel funciona em sequenciamento de RNA single-cell esparso da 10x e se as linhagens se associam a diferenças no microambiente tumoral entre estudos existentes.'],
   ['h','Uma regra adequada a leituras esparsas'],
   ['p','Limiares de genotipagem em bulk exigem leituras suficientes sobre variantes informativas. Em bibliotecas 10x 3′ single-cell, as leituras se concentram nas extremidades dos transcritos, e células imunes do hospedeiro podem diluir o sinal tumoral. A regra bulk padrão exige profundidade mínima de 8 e pelo menos 10 sítios avaliáveis. Avaliei uma regra unilateral de Fisher sobre o painel v3 do próprio `mc38id`, com profundidade >= 1, evidência alternativa >= 1, p < 0,0001 e pelo menos 5 sítios-alvo detectados. As verificações que distinguem MC38-B de MCA205 foram mantidas. Nenhum k-mer foi acrescentado.'],
   ['p','A regra foi definida na fase de descoberta e congelada antes do teste de 29 novas execuções em três grupos de validação. O denominador completo é fundamental. Das 14 coortes MC38 totalmente inéditas, sete puderam receber uma classificação com a regra congelada e uma com a regra padrão. As outras sete ficaram sem classificação. Isso não significa recuperação de 100% de todas as coortes inéditas.'],
   ['table',['Grupo de validação congelada','Resultado observado','Interpretação'],[
    ['14 coortes MC38 inéditas','7/14 classificadas pela regra congelada vs 1/14 padrão','7 permaneceram sem classificação'],
    ['9 réplicas biológicas','9/9 concordâncias exatas de linhagem','Comparação predefinida com a classificação primária'],
    ['6 controles não MC38','0/6 falsos positivos MC38','Restrito aos controles testados']
   ]],
   ['image','Fig. 4 da versão v1.1.0. O painel A usa como denominador as sete coortes inéditas classificáveis. Considerando as 14 coortes inéditas, os resultados foram 7/14 e 1/14. O painel B mostra seis estudos inéditos, três por linhagem.','fig4','Comparação da regra congelada e valores dos marcadores nos estudos inéditos MC38-A e MC38-B'],
   ['h','O que muda quando os estudos são separados por linhagem?'],
   ['p','Harmonizei **37 bibliotecas single-cell de 24 estudos GEO independentes, com 410.616 células após controle de qualidade**. O fluxo aplicou os mesmos critérios para genes detectados, UMIs e proporção mitocondrial. Para inferência, as células foram agregadas em médias por estudo em vez de tratadas como réplicas experimentais independentes. As comparações de descoberta e os estudos reservados para validação permaneceram separados.'],
   ['p','Na descoberta, MC38-B se associou a maior Mmp2 e menores Isg15 e Ifit1 em células malignas. O compartimento de macrófagos associados ao tumor do hospedeiro também apresentou diferenças, incluindo maiores Arg1, Spp1 e Fn1. São associações observacionais, não evidência de que o genótipo tumoral causa essas diferenças.'],
   ['image','Fig. 2 da versão v1.1.0. Cada ponto representa um estudo GEO, e não uma única célula. Os gráficos mostram associações da fase de descoberta em células malignas e macrófagos associados ao tumor do hospedeiro.','fig2','Comparação de marcadores por estudo entre as linhagens MC38-A, MC38-B e MC38-C'],
   ['h','Replicação em estudos inéditos sem reajustar a regra'],
   ['p','Seis estudos inéditos reuniram 66.937 células adicionais após controle de qualidade, com três estudos MC38-A e três MC38-B. Todos os **9/9 marcadores ou módulos predefinidos** apresentaram a direção esperada. Sete não tiveram sobreposição entre as três médias de cada linhagem. Isso produz AUROC = 1,00 nessas seis médias por estudo, mas o p-valor exato bilateral de Mann-Whitney é 0,100. Com três observações em cada grupo, esse é o menor p-valor possível. Replicação direcional e significância estatística não são a mesma coisa.'],
   ['callout','O que a auditoria não estabelece','Esta é uma análise observacional entre laboratórios de dados publicados de modelos murinos. Instalações, fornecedores, subcepas dos hospedeiros, microbioma e protocolos de dissociação podem confundir as associações. As proporções amplas de células imunes e exaustão ou stemness de CD8 não apresentaram diferenças significativas nesta auditoria. Nenhum efeito clínico foi estabelecido. Os resultados não foram validados independentemente por um grupo externo nem revisados por pares.'],
   ['h','O que gostaria de ver a seguir'],
   ['p','A autenticação da linhagem MC38 deve ser um campo explícito nos metadados dos estudos pré-clínicos. Comparações entre linhagens tumorais autenticadas na mesma instalação e sob o mesmo protocolo são necessárias antes de interpretar diferenças como causais. O modo opcional 10x de baixa profundidade também está em discussão na [issue #1 do mc38id](https://github.com/gustavolac/mc38id/issues/1). É uma proposta de recurso, não uma implementação incorporada.'],
   ['p','A auditoria foi arquivada com scripts, tabelas derivadas, manuscrito, figuras e checksums. O manuscrito foi submetido à Preprints.org com o identificador Preprints-252553 e ainda não foi publicado lá. O DOI do Zenodo refere-se ao arquivo da pesquisa, não a uma publicação em periódico com revisão por pares. Ferramentas de IA auxiliaram o fluxo computacional da pesquisa e a redação. As evidências reproduzíveis estão no código público, na regra congelada, nas tabelas e nos checksums. O artigo e a auditoria se apoiam no `mc38id` de Costa e na Claude Conjecture #290.'],
   ['links',[
    ['Arquivo de pesquisa versionado e manuscrito (DOI Zenodo)','https://doi.org/10.5281/zenodo.25575724'],
    ['Código e dados no GitHub (v1.1.0)','https://github.com/birnayt/mc38-scrna-io-audit/tree/v1.1.0'],
    ['Versão v1.1.0 e checksums de verificação','https://github.com/birnayt/mc38-scrna-io-audit/releases/tag/v1.1.0'],
    ['Discussão upstream na issue #1 do mc38id','https://github.com/gustavolac/mc38id/issues/1'],
    ['mc38id de Gustavo Costa','https://github.com/gustavolac/mc38id'],
    ['Claude Conjectures (questão #290)','https://conjectures.claude.com/']
   ]]
  ]
 }
},
{
 slug:'numerical-edge-cases', date:'2026-12-23', category:'engineering', tags:['numerics','rust','python','open-source'],
 en:{
  title:'Four numerical bugs hiding in fast math and scientific code',
  summary:'Real overflow, underflow, and NaN bugs fixed upstream in wide, glam, and cupella. Exact trigger inputs, minimal patches, and a short checklist for catching them early.',
  body:[
   ['p','Fast math routines and scientific pipelines usually pass unit tests built around friendly inputs like `0.5`, `1.0`, or Gaussian draws around zero. The bugs live near the edges of IEEE 754: values where the final mathematical answer is finite, yet an intermediate expression overflows to `inf`, underflows to `0.0`, or turns `0.0 * inf` into `NaN`.'],
   ['p','Here are four concrete bugs I isolated and fixed upstream in Rust and Python libraries, along with the exact inputs that broke them.'],
   ['table',
    ['Project','Function','Trigger input','Before','After','PR'],
    [
     ['wide','sinh / cosh (SIMD)','|x| in (88.72, 89.42] f32','+-inf','finite (181,706 f32 inputs)','[wide #415](https://github.com/Lokathor/wide/pull/415)'],
     ['glam','acos_approx_f32','|v| >= 829,199.75 or +-inf','NaN','0.0 or pi (NaN preserved)','[glam #926](https://github.com/bitshifter/glam-rs/pull/926)'],
     ['glam','angle_between / angle_to','|a|, |b| ~ 1e-20 or 1e+20','NaN or 0','exact angle','[glam #928](https://github.com/bitshifter/glam-rs/pull/928)'],
     ['cupella','maxlfq_rollup','log2 > 1023 or < -40','inf or clamped','exact log2sumexp','[cupella #3](https://github.com/openevidence/cupella/pull/3)']
    ]
   ],
   ['svg','Visualizing the two most common IEEE 754 traps: intermediate overflow in exp(|x|) and squared-norm collapse in vector angles.',SVG_F32_BANDS],
   ['h','1. Premature overflow in SIMD sinh and cosh (wide #415)'],
   ['p','In the Rust SIMD crate `wide`, `sinh` and `cosh` computed `0.5 * (exp(|x|) +- exp(-|x|))` across `f32x4`, `f32x8`, `f32x16`, `f64x2`, `f64x4`, and `f64x8`. That formula breaks as soon as `exp(|x|)` crosses `MAX`, even though `0.5 * exp(|x|)` is still representable.'],
   ['p','In `f32`, `exp(|x|)` overflows above `88.722839`, while `sinh(|x|)` and `cosh(|x|)` remain finite up to `89.415985`. That leaves **181,706 finite `f32` values** returning `+-inf` prematurely (and the analogous band `(709.7827, 710.4759]` in `f64`).'],
   ['code','rust',`// Before: exp(|x|) overflows before multiplying by 0.5
let e = a.exp();
let exp_based = (e - Self::ONE / e) * Self::HALF;

// After (wide #415): only pay for the overflow-safe path when any lane is large
let mut exp_based = {
    let e = a.exp();
    (e - Self::ONE / e) * Self::HALF
};
let large = a.simd_gt(f32x8::from(88.0));
if large.any() {
    let h = (a * Self::HALF).exp();
    exp_based = large.select(h * (h * Self::HALF), exp_based);
}`],
   ['p','Splitting the exponent as `exp(|x| / 2) * (0.5 * exp(|x| / 2))` keeps every intermediate value below `sqrt(MAX)`. Putting it behind `if large.any()` means the common path executes zero extra `exp()` calls.'],
   ['h','2. Half-clamped minimax polynomials (glam #926)'],
   ['p','`glam` documents `acos_approx` as approximating `self.clamp(-1.0, 1.0).acos()`. In the `f32` path, the code clamped `omx = 1.0 - x` to `0.0` when `x > 1.0`, so `sqrt(omx)` became `0.0`. However, it left `x = v.abs()` unclamped when feeding the degree-7 minimax polynomial.'],
   ['p','For `|v| >= 829_199.75` (and `+-inf`), the polynomial overflowed to `-inf`, and multiplying `sqrt(0.0) * (-inf)` turned the result into `NaN` instead of `0.0` or `PI`.'],
   ['code','rust',`// Before: x stayed unclamped in the degree-7 polynomial
let x = v.abs();
let mut omx = 1.0 - x;
if omx < 0.0 {
    omx = 0.0;
}

// After (glam #926): clamp x explicitly while preserving NaN propagation
let mut x = v.abs();
if x > 1.0 {
    x = 1.0;
}
let omx = 1.0 - x;`],
   ['callout','Why not f32::min(1.0)?','In Rust, `f32::NaN.min(1.0)` returns `1.0`, silently swallowing `NaN`. Using `if x > 1.0 { x = 1.0; }` clamps finite values and `+inf`, while keeping `NaN > 1.0` false so `NaN` propagates untouched.'],
   ['h','3. Squaring norms before taking the square root (glam #928)'],
   ['p','A classic vector-math shortcut is computing `cos(theta)` with one `sqrt` instead of two: `dot(a, b) / sqrt(a.length_squared() * b.length_squared())`. Multiplying two squared lengths raises the exponent by 4x. In `f32`, vectors with components around `1e-20` have perfectly normal lengths (`1e-20`), yet `length_squared() * length_squared()` hits `1e-80`, which flushes to `0.0` and yields `0.0 / 0.0 = NaN`. At `1e+20`, it overflows to `inf`.'],
   ['code','rust',`// Before: |a|^2 * |b|^2 underflows below ~1e-10 or overflows above ~1e+10 in f32
math::acos_approx(
    self.dot(rhs) / math::sqrt(self.length_squared() * rhs.length_squared())
)

// After (glam #928): stays valid across the full sqrt(MIN_POSITIVE)..sqrt(MAX) range
math::acos_approx(self.dot(rhs) / (self.length() * rhs.length()))`],
   ['h','4. Exponentiating log-scale proteomics intensities (cupella #3)'],
   ['p','The same pattern appears in Python scientific code. In `cupella`, MaxLFQ intensity pinning normalized each connected component by exponentiating `log2` intensities directly with `np.power(2.0, M)` and clamping the sum with `max(1e-12, total_raw)`. Above `log2 = 1023`, `2**M` overflowed to `inf`; below `-40`, the `1e-12` floor silently distorted the scale.'],
   ['code','python',`def _log2sumexp(vals: np.ndarray) -> float:
    m = float(np.max(vals))
    with np.errstate(under="ignore"):
        return m + float(np.log2(np.sum(np.power(2.0, vals - m))))

# Identical to log2(sum(2**comp_vals)) - log2(sum(2**x)) on normal scales,
# without overflow above 1023 or floor distortion below -40.
shift = _log2sumexp(comp_vals) - _log2sumexp(x)`],
   ['h','A compact checklist for catching these bugs'],
   ['p','Whenever I audit a numerical function, SIMD routine, or inference kernel, I run the same small probe set against an `f64` or arbitrary-precision reference before trusting randomized tests:'],
   ['ul',[
    'Domain boundaries plus and minus 1 ULP (`-1.0 - eps`, `1.0 + eps`, `0.0`, `-0.0`).',
    'Intermediate overflow thresholds: `ln(MAX)`, `sqrt(MAX)`, `MAX^(1/4)`, and `MAX`.',
    'Underflow and subnormal scales: `MIN_POSITIVE`, `sqrt(MIN_POSITIVE)`, and `1e-20` in `f32`.',
    'Special IEEE 754 values: `+-inf`, `NaN`, and mixed-lane SIMD vectors (normal + overflow + `NaN` in the same register).',
    'Scale invariance checks: scaling both vectors by `1e-12` or `1e+12` should not change an angle or correlation.'
   ]],
   ['p','None of these fixes required rewriting an algorithm from scratch. They took a few lines each, kept the hot path fast, and closed silent failure modes that random unit tests never hit.'],
   ['links',[
    ['wide #415 (merged)','https://github.com/Lokathor/wide/pull/415'],
    ['glam #926 (merged)','https://github.com/bitshifter/glam-rs/pull/926'],
    ['glam #928 (merged)','https://github.com/bitshifter/glam-rs/pull/928'],
    ['cupella #3 (merged)','https://github.com/openevidence/cupella/pull/3']
   ]]
  ]
 },
 pt:{
  title:'Quatro bugs numéricos escondidos em matemática rápida e código científico',
  summary:'Bugs reais de overflow, underflow e NaN corrigidos em upstream no wide, glam e cupella. Entradas exatas que disparam cada falha, patches mínimos e um checklist prático.',
  body:[
   ['p','Funções matemáticas otimizadas e pipelines científicos quase sempre passam nos testes unitários com entradas bem-comportadas como `0.5`, `1.0` ou amostras gaussianas perto de zero. Os bugs moram nas bordas do IEEE 754: casos em que o resultado final deveria ser finito, mas um cálculo intermediário estoura para `inf`, zera por underflow ou vira `NaN` em `0.0 * inf`.'],
   ['p','Abaixo estão quatro bugs reais que isolei e corrigi em bibliotecas Rust e Python, com as entradas exatas que disparavam cada erro.'],
   ['table',
    ['Projeto','Função','Entrada gatilho','Antes','Depois','PR'],
    [
     ['wide','sinh / cosh (SIMD)','|x| em (88.72, 89.42] f32','+-inf','finito (181.706 valores f32)','[wide #415](https://github.com/Lokathor/wide/pull/415)'],
     ['glam','acos_approx_f32','|v| >= 829.199,75 ou +-inf','NaN','0.0 ou pi (preserva NaN)','[glam #926](https://github.com/bitshifter/glam-rs/pull/926)'],
     ['glam','angle_between / angle_to','|a|, |b| ~ 1e-20 ou 1e+20','NaN ou 0','ângulo exato','[glam #928](https://github.com/bitshifter/glam-rs/pull/928)'],
     ['cupella','maxlfq_rollup','log2 > 1023 ou < -40','inf ou distorcido','log2sumexp exato','[cupella #3](https://github.com/openevidence/cupella/pull/3)']
    ]
   ],
   ['svg','As duas armadilhas mais comuns em float32: overflow prematuro em exp(|x|) e colapso de norma ao quadrado em ângulos vetoriais.',SVG_F32_BANDS],
   ['h','1. Overflow prematuro em sinh e cosh SIMD (wide #415)'],
   ['p','No crate Rust `wide`, `sinh` e `cosh` calculavam `0.5 * (exp(|x|) +- exp(-|x|))` nos seis tipos SIMD (`f32x4`, `f32x8`, `f32x16`, `f64x2`, `f64x4` e `f64x8`). A fórmula quebra assim que `exp(|x|)` ultrapassa `MAX`, mesmo quando `0.5 * exp(|x|)` ainda cabe tranquilamente no tipo.'],
   ['p','Em `f32`, `exp(|x|)` estoura acima de `88.722839`, enquanto `sinh(|x|)` e `cosh(|x|)` continuam finitos até `89.415985`. São **181.706 valores finitos de `f32`** retornando `+-inf` antes da hora (além da faixa análoga `(709.7827, 710.4759]` em `f64`).'],
   ['code','rust',`// Antes: exp(|x|) estoura antes de multiplicar por 0.5
let e = a.exp();
let exp_based = (e - Self::ONE / e) * Self::HALF;

// Depois (wide #415): caminho seguro só roda quando alguma lane é grande
let mut exp_based = {
    let e = a.exp();
    (e - Self::ONE / e) * Self::HALF
};
let large = a.simd_gt(f32x8::from(88.0));
if large.any() {
    let h = (a * Self::HALF).exp();
    exp_based = large.select(h * (h * Self::HALF), exp_based);
}`],
   ['p','Quebrar a exponencial em `exp(|x| / 2) * (0.5 * exp(|x| / 2))` mantém todo intermediário abaixo de `sqrt(MAX)`. Com o guarda `if large.any()`, o caminho normal continua com zero chamadas extras de `exp()`.'],
   ['h','2. Polinômio minimax com clamp só pela metade (glam #926)'],
   ['p','O `glam` documenta `acos_approx` como aproximação de `self.clamp(-1.0, 1.0).acos()`. No caminho `f32`, o código fazia clamp apenas em `omx = 1.0 - x` para `0.0`, zerando `sqrt(omx)`, mas deixava `x = v.abs()` solto ao avaliar o polinômio minimax de grau 7.'],
   ['p','Para `|v| >= 829_199.75` (e `+-inf`), o polinômio estourava para `-inf`, e multiplicar `sqrt(0.0) * (-inf)` devolvia `NaN` no lugar de `0.0` ou `PI`.'],
   ['code','rust',`// Antes: x seguia sem clamp para o polinômio de grau 7
let x = v.abs();
let mut omx = 1.0 - x;
if omx < 0.0 {
    omx = 0.0;
}

// Depois (glam #926): clamp explícito em x preservando propagação de NaN
let mut x = v.abs();
if x > 1.0 {
    x = 1.0;
}
let omx = 1.0 - x;`],
   ['callout','Por que não usar f32::min(1.0)?','Em Rust, `f32::NaN.min(1.0)` retorna `1.0`, engolindo o `NaN` silenciosamente. Com `if x > 1.0 { x = 1.0; }`, valores finitos e `+inf` são limitados a `1.0`, enquanto `NaN > 1.0` é falso e o `NaN` continua se propagando.'],
   ['h','3. Elevar normas ao quadrado antes da raiz (glam #928)'],
   ['p','Um atalho clássico em álgebra vetorial é economizar uma raiz fazendo `dot(a, b) / sqrt(a.length_squared() * b.length_squared())`. Multiplicar duas normas ao quadrado eleva o expoente à quarta potência. Em `f32`, vetores com escala `1e-20` têm normas normais, mas `length_squared() * length_squared()` vai para `1e-80`, vira `0.0` e produz `0.0 / 0.0 = NaN`. Perto de `1e+20`, estoura para `inf`.'],
   ['code','rust',`// Antes: |a|^2 * |b|^2 sofre underflow abaixo de ~1e-10 ou overflow acima de ~1e+10
math::acos_approx(
    self.dot(rhs) / math::sqrt(self.length_squared() * rhs.length_squared())
)

// Depois (glam #928): funciona em toda a faixa útil de sqrt(MIN_POSITIVE) até sqrt(MAX)
math::acos_approx(self.dot(rhs) / (self.length() * rhs.length()))`],
   ['h','4. Exponenciar intensidades em log2 diretamente (cupella #3)'],
   ['p','O mesmo padrão aparece em Python científico. No `cupella`, o ajuste de escala do MaxLFQ fazia `np.power(2.0, M)` direto e aplicava piso `max(1e-12, total_raw)`. Acima de `log2 = 1023`, `2**M` estourava para `inf`; abaixo de `-40`, o piso `1e-12` distorcia a escala.'],
   ['code','python',`def _log2sumexp(vals: np.ndarray) -> float:
    m = float(np.max(vals))
    with np.errstate(under="ignore"):
        return m + float(np.log2(np.sum(np.power(2.0, vals - m))))

# Equivalente a log2(sum(2**comp_vals)) - log2(sum(2**x)) na faixa normal,
# sem overflow acima de 1023 nem distorção abaixo de -40.
shift = _log2sumexp(comp_vals) - _log2sumexp(x)`],
   ['h','Checklist curto para pegar esse tipo de bug'],
   ['p','Antes de confiar em testes aleatórios em qualquer função matemática, rotina SIMD ou kernel de inferência, vale disparar esse conjunto fixo contra uma referência em `f64` ou precisão arbitrária:'],
   ['ul',[
    'Bordas do domínio mais ou menos 1 ULP (`-1.0 - eps`, `1.0 + eps`, `0.0`, `-0.0`).',
    'Limiares de overflow intermediário: `ln(MAX)`, `sqrt(MAX)`, `MAX^(1/4)` e `MAX`.',
    'Escalas de underflow e subnormais: `MIN_POSITIVE`, `sqrt(MIN_POSITIVE)` e `1e-20` em `f32`.',
    'Especiais do IEEE 754: `+-inf`, `NaN` e vetores SIMD misturando lane normal, overflow e `NaN`.',
    'Invariância de escala: multiplicar vetores por `1e-12` ou `1e+12` não deve alterar ângulos nem correlações.'
   ]],
   ['p','Nenhuma dessas correções exigiu reescrever o algoritmo inteiro. Foram poucas linhas em cada caso, preservando a performance no caminho normal e fechando falhas silenciosas que testes comuns não enxergam.'],
   ['links',[
    ['wide #415 (incorporado)','https://github.com/Lokathor/wide/pull/415'],
    ['glam #926 (incorporado)','https://github.com/bitshifter/glam-rs/pull/926'],
    ['glam #928 (incorporado)','https://github.com/bitshifter/glam-rs/pull/928'],
    ['cupella #3 (incorporado)','https://github.com/openevidence/cupella/pull/3']
   ]]
  ]
 }
},
{
 slug:'single-cell-immunotherapy-benchmark', date:'2026-12-23', category:'research', tags:['bioinformatics','statistics','reproducibility'],
 en:{
  title:'What a single-gene baseline reveals across 1.5M single cells',
  summary:'A donor-level, leave-one-cohort-out benchmark across ten open single-cell immunotherapy cohorts (1,496,295 cells). Comparing published multi-gene signatures against CXCL13 and measuring pseudoreplication.',
  body:[
   ['p','Complex immune signatures are often reported as stronger predictors of checkpoint-immunotherapy response than simple markers. A straightforward engineering check is to evaluate them under two strict rules: score every model **at the donor level** and evaluate **outside the cohorts used for fitting** (leave-one-cohort-out, LOCO).'],
   ['p','The public archive harmonizes **10 open-access pre-treatment 10x single-cell cohorts** (`187` treated donors: `104 R / 83 NR`, `1,091,107` cells across 6 cancer types), `25` non-randomized comparator donors (`148,053` cells), and `4` separate sensitivity cohorts (`257,135` cells), totaling **1,496,295 harmonized cells**.'],
   ['h','Pooled results vs single-gene CXCL13'],
   ['p','Across the 9 cohorts in the exploratory multi-endpoint pool (`177` donors, `AllCells raw`, sample-size weighted `w = n`), single-gene `CXCL13` reached **AUROC 0.706** (`95% CI 0.623` to `0.789`; DerSimonian-Laird `0.730`, `I^2 = 0.0%`). None of the tested published multi-gene signatures, cross-cohort LOCO linear/top-K models, or `36` `CXCL13` anchor-stacking variants achieved a statistically significant paired gain over `CXCL13`.'],
   ['table',
    ['Signature','w = n AUROC (95% CI)','LCO range','Delta vs CXCL13','p (Holm16)','DL AUROC'],
    [
     ['A::CXCL13','0.706 (0.623 to 0.789)','0.689 to 0.721','ref','ref','0.730'],
     ['A::Simple3 (IFNG/CXCL13/CD274)','0.695 (0.613 to 0.776)','0.673 to 0.713','-0.011','0.612 (0.742)','0.717'],
     ['B::IRAT_CXCL13_T','0.670 (0.589 to 0.752)','0.645 to 0.696','-0.035','0.371 (0.742)','0.662'],
     ['B::TLS_12gene_Bcell','0.644 (0.559 to 0.728)','0.616 to 0.662','-0.062','0.133 (0.622)','0.656'],
     ['B::Ayers_2017_GEP18','0.642 (0.558 to 0.726)','0.605 to 0.662','-0.064','0.077 (0.622)','0.639'],
     ['C::LOCO_L2_all_raw','0.556 (0.464 to 0.649)','0.540 to 0.577','-0.150','0.0067 (0.087)','0.571']
    ]
   ],
   ['p','Splitting by clinical endpoint matters because RECIST and pathologic response are not interchangeable. Under `w = n`, `CXCL13` reached **0.741** (`95% CI 0.589` to `0.893`) on the `RECIST` pool (`k = 4`, `43` donors) and **0.670** (`95% CI 0.574` to `0.766`) on the post hoc pathologic pool (`k = 5`, `133` donors). In calibrated meta-DE across `12,921` shared genes, `CXCL13` was the only gene reaching `FDR < 0.05` inside `ImmuneOnly` (`z = +4.802`, `FDR = 0.0203`) and `T/NK-Only` (`z = +4.781`, `FDR = 0.0226`).'],
   ['h','Why donor-level testing is non-negotiable'],
   ['p','Cells drawn from the same patient share biological and technical correlation. Treating every cell as an independent observation inflates statistical significance dramatically. To measure that directly, we ran `25` donor-label permutations across `2,000` genes per cohort, where the true signal is zero by construction.'],
   ['svg','Cell-level Welch tests flag 36.2% to 79.2% of genes as significant under random donor labels, while donor-level tests stay at or below 0.18%.',SVG_PERM_CHART],
   ['p','Even in a 34-donor cohort (`GSE246613`), naive cell-level Welch tests called **69.2%** of genes significant on shuffled labels (compared to 77.2% on real labels). Aggregating to the donor level dropped null false-positive calls to **<= 0.18%** for both Welch and Mann-Whitney tests.'],
   ['callout','Limits and what this does not prove','Adding the Smart-seq2 pre-treatment melanoma cohort (`GSE120575_Pre`, `n = 19`) inverted `CXCL13` (`AUROC = 0.156`) and lowered the 10-cohort `w = n` average to `0.652`. Minimum detectable `|Delta|` at 80% power (`MDD80`) ranged from `0.061` to `0.181`, so non-significance does not prove equivalence. The non-randomized chemotherapy comparator did not establish immunotherapy specificity, and this archive is not clinical validation.'],
   ['h','Reproducing the numbers'],
   ['p','All donor-level bundles, scripts, checksums, and verification checks are archived on Zenodo and mirrored on GitHub. You can re-run the figure generation and number checks locally:'],
   ['code','bash',`git clone https://github.com/birnayt/io-sc-loco-benchmark.git
cd io-sc-loco-benchmark
python3 scripts/verify_numbers.py
python3 scripts/run_calibrated_checks.py
python3 scripts/make_figures.py`],
   ['links',[
    ['Archived dataset and preprint (Zenodo DOI)',LINKS.zenodo],
    ['Code, scripts, and checksums (GitHub)',LINKS.benchmark]
   ]]
  ]
 },
 pt:{
  title:'O que um baseline de gene único revela em 1,5 milhão de células',
  summary:'Um benchmark aberto no nível do doador (leave-one-cohort-out) com dez coortes públicas de imunoterapia single-cell (1.496.295 células). Comparação com assinaturas multigênicas e medição direta de pseudorreplicação.',
  body:[
   ['p','Assinaturas imunológicas complexas costumam ser apresentadas como preditores mais fortes de resposta à imunoterapia do que marcadores simples. Uma verificação direta de engenharia é avaliá-las sob duas regras rígidas: pontuar **no nível do doador** e testar **fora das coortes usadas no ajuste** (leave-one-cohort-out, LOCO).'],
   ['p','O arquivo público harmoniza **10 coortes abertas 10x single-cell pré-tratamento** (`187` doadores tratados: `104 R / 83 NR`, `1.091.107` células em 6 tipos de câncer), `25` doadores comparadores não randomizados (`148.053` células) e `4` coortes separadas de sensibilidade (`257.135` células), somando **1.496.295 células harmonizadas**.'],
   ['h','Resultados conjuntos vs gene único CXCL13'],
   ['p','Nas 9 coortes da análise exploratória conjunta (`177` doadores, `AllCells raw`, ponderação por tamanho amostral `w = n`), o gene único `CXCL13` atingiu **AUROC 0,706** (`IC 95% 0,623` a `0,789`; DerSimonian-Laird `0,730`, `I^2 = 0,0%`). Nenhuma das assinaturas multigênicas publicadas, modelos lineares/top-K LOCO nem as `36` variantes de empilhamento ancoradas em `CXCL13` apresentou ganho pareado estatisticamente significativo sobre `CXCL13`.'],
   ['table',
    ['Assinatura','AUROC w = n (IC 95%)','Faixa LCO','Delta vs CXCL13','p (Holm16)','AUROC DL'],
    [
     ['A::CXCL13','0.706 (0.623 a 0.789)','0.689 a 0.721','ref','ref','0.730'],
     ['A::Simple3 (IFNG/CXCL13/CD274)','0.695 (0.613 a 0.776)','0.673 a 0.713','-0.011','0.612 (0.742)','0.717'],
     ['B::IRAT_CXCL13_T','0.670 (0.589 a 0.752)','0.645 a 0.696','-0.035','0.371 (0.742)','0.662'],
     ['B::TLS_12gene_Bcell','0.644 (0.559 a 0.728)','0.616 a 0.662','-0.062','0.133 (0.622)','0.656'],
     ['B::Ayers_2017_GEP18','0.642 (0.558 a 0.726)','0.605 a 0.662','-0.064','0.077 (0.622)','0.639'],
     ['C::LOCO_L2_all_raw','0.556 (0.464 a 0.649)','0.540 a 0.577','-0.150','0.0067 (0.087)','0.571']
    ]
   ],
   ['p','Separar por desfecho clínico importa porque RECIST e resposta patológica não são equivalentes. Em `w = n`, `CXCL13` obteve **0,741** (`IC 95% 0,589` a `0,893`) no conjunto `RECIST` (`k = 4`, `43` doadores) e **0,670** (`IC 95% 0,574` a `0,766`) no conjunto patológico post hoc (`k = 5`, `133` doadores). Na meta-DE calibrada sobre `12.921` genes compartilhados, `CXCL13` foi o único gene com `FDR < 0,05` em `ImmuneOnly` (`z = +4,802`, `FDR = 0,0203`) e `T/NK-Only` (`z = +4,781`, `FDR = 0,0226`).'],
   ['h','Por que testar no nível do doador não é opcional'],
   ['p','Células do mesmo paciente compartilham correlação biológica e técnica. Tratar cada célula como réplica independente infla artificialmente a significância estatística. Para medir isso direto nos dados, rodamos `25` permutações dos rótulos dos doadores em `2.000` genes por coorte, cenário em que o sinal real é zero por construção.'],
   ['svg','Testes de Welch por célula marcam de 36,2% a 79,2% dos genes como significativos sob rótulos aleatórios, enquanto testes por doador ficam em até 0,18%.',SVG_PERM_CHART],
   ['p','Mesmo em uma coorte de 34 doadores (`GSE246613`), o teste de Welch ingênuo por célula marcou **69,2%** dos genes sob rótulos embaralhados (contra 77,2% nos rótulos reais). Agregar no nível do doador derrubou os falsos positivos nulos para **<= 0,18%** tanto em Welch quanto em Mann-Whitney.'],
   ['callout','Limites e o que o resultado não prova','Incluir a coorte de melanoma Smart-seq2 (`GSE120575_Pre`, `n = 19`) inverteu `CXCL13` (`AUROC = 0,156`) e reduziu a média de 10 coortes em `w = n` para `0,652`. O `|Delta|` mínimo detectável com 80% de poder (`MDD80`) ficou entre `0,061` e `0,181`, então ausência de diferença significativa não prova equivalência. A comparação não randomizada com quimioterapia não estabelece especificidade para imunoterapia, e este arquivo não constitui validação clínica.'],
   ['h','Como reproduzir os números'],
   ['p','Os pacotes no nível do doador, scripts, checksums e verificações estão arquivados no Zenodo e espelhados no GitHub. Dá para rodar a conferência localmente:'],
   ['code','bash',`git clone https://github.com/birnayt/io-sc-loco-benchmark.git
cd io-sc-loco-benchmark
python3 scripts/verify_numbers.py
python3 scripts/run_calibrated_checks.py
python3 scripts/make_figures.py`],
   ['links',[
    ['Dataset arquivado e preprint (Zenodo DOI)',LINKS.zenodo],
    ['Código, scripts e checksums (GitHub)',LINKS.benchmark]
   ]]
  ]
 }
}
];

const CFG={
 en:{home:'Writing',tags:'Tags',search:'Search',projects:'Projects',about:'About',lang:'PT',description:'Software engineering notes, open-source work, and projects by Lucas Rodrigues.',intro:'Software engineer in Dublin. Building apps, tools, and contributing to open source.',archive:'Archive',posts:'Posts',words:'Words',reading:'Reading',updated:'Updated',min:'min',elsewhere:'Elsewhere',contact:'Contact',support:'Support',research:'Research',engineering:'Engineering',openSource:'Open source',details:'Selected work',noResults:'Nothing found. Try another term.',searchLabel:'Search titles, summaries, tags and article text',searchPlaceholder:'Try CXCL13, Rust or wide',searchButton:'Search',all:'All posts',back:'All writing',copy:'Copy',copied:'Copied',supportDesc:'If any of my open-source work or notes are useful to you, feel free to share them, open an issue, or contribute upstream.',source:'Source code',notFound:'Page not found',language:'Read in Portuguese',note:'Engineering notes and benchmarks.',researchLabel:'Research archive',feed:'RSS',citation:'Public records',read:'Read article',projectsIntro:'Apps, tools, open-source contributions, and published benchmarks.',searchPrompt:'Enter a term to search the entire archive.',footer:'Built for the open web.',status:'In development'},
 pt:{home:'Blog',tags:'Tags',search:'Busca',projects:'Projetos',about:'Sobre',lang:'EN',description:'Notas de engenharia de software, open source e projetos de Lucas Rodrigues.',intro:'Engenheiro de software em Dublin. Construindo apps, ferramentas e contribuindo em open source.',archive:'Arquivo',posts:'Artigos',words:'Palavras',reading:'Leitura',updated:'Atualizado',min:'min',elsewhere:'Redes',contact:'Contato',support:'Apoio',research:'Pesquisa',engineering:'Engenharia',openSource:'Código aberto',details:'Trabalhos selecionados',noResults:'Nenhum resultado. Tente outro termo.',searchLabel:'Buscar títulos, resumos, tags e texto dos artigos',searchPlaceholder:'Tente CXCL13, Rust ou wide',searchButton:'Buscar',all:'Todos os artigos',back:'Todos os artigos',copy:'Copiar',copied:'Copiado',supportDesc:'Se algum projeto open source ou artigo ajudar você, compartilhe, abra uma issue ou contribua nos repositórios.',source:'Código-fonte',notFound:'Página não encontrada',language:'Ler em inglês',note:'Notas técnicas e benchmarks.',researchLabel:'Arquivo de pesquisa',feed:'RSS',citation:'Registros públicos',read:'Ler artigo',projectsIntro:'Apps, ferramentas, contribuições open source e benchmarks publicados.',searchPrompt:'Digite um termo para pesquisar todo o arquivo.',footer:'Feito para a web aberta.',status:'Em desenvolvimento'}
};

const css = `
:root{color-scheme:light;--bg:#f5f9ff;--paper:#fbfdff;--ink:#13283d;--body:#2b4056;--muted:#4e647b;--line:#cbd9e7;--faint:#526d8a;--blue:#245a98;--wash:#e6eff9;--focus:#245a98;--shade:#b9d1ea;--mono:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace;--serif:Georgia,Cambria,"Times New Roman",serif;--sans:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#0c1826;--paper:#101f30;--ink:#eef5ff;--body:#c9d9e8;--muted:#a1b6cb;--line:#32465b;--faint:#9ab0c7;--blue:#82bbfa;--wash:#1b344e;--focus:#82bbfa;--shade:#31577b}}
:root[data-theme=dark]{color-scheme:dark;--bg:#0c1826;--paper:#101f30;--ink:#eef5ff;--body:#c9d9e8;--muted:#a1b6cb;--line:#32465b;--faint:#9ab0c7;--blue:#82bbfa;--wash:#1b344e;--focus:#82bbfa;--shade:#31577b}
*{box-sizing:border-box}html{background:var(--bg);color:var(--ink)}body{margin:0;font:500 16px/1.75 var(--sans);background:var(--bg)}a{color:inherit;text-decoration:none}a:hover{color:var(--blue)}a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--focus);outline-offset:4px}::selection{background:var(--wash);color:var(--ink)}.skip{position:fixed;left:1rem;top:-5rem;background:var(--paper);padding:10px;z-index:5}.skip:focus{top:1rem}.shell{max-width:1080px;width:calc(100% - 64px);margin:38px auto;min-height:calc(100vh - 76px);border:1px solid var(--line);display:flex;flex-direction:column;background:var(--paper)}.site-header{padding:21px 42px;display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--line)}.brand{font:600 19px/1.5 var(--serif);display:flex;gap:10px;align-items:center;letter-spacing:-.4px}.site-header nav{display:flex;align-items:center;gap:20px;font:600 12px/1.5 var(--mono);color:var(--muted);flex-wrap:wrap}.site-header nav a[aria-current]{color:var(--ink);text-decoration:underline;text-decoration-color:var(--blue);text-decoration-thickness:2px;text-underline-offset:6px}.theme{border:0;background:transparent;color:var(--blue);width:30px;height:30px;font:600 20px/1 var(--sans);cursor:pointer}main{flex:1;min-width:0}.hero{padding:47px 42px 38px;border-bottom:1px solid var(--line);position:relative}.hero h1{font:600 clamp(33px,4.2vw,49px)/1.14 var(--serif);letter-spacing:-1.4px;margin:9px 0 11px}.eyebrow{font:650 11px/1.8 var(--mono);letter-spacing:.13em;color:var(--blue);text-transform:uppercase;display:flex;gap:9px;align-items:center}.eyebrow:before{content:"";width:6px;height:6px;background:var(--blue);display:inline-block}.dek{color:var(--muted);font-size:16px;line-height:1.75;max-width:680px;margin:0}.hero.about{display:flex;gap:22px;align-items:flex-start}.avatar{width:70px;height:70px;object-fit:cover;border-radius:4px;box-shadow:0 0 0 1px var(--line)}.ledger,.post-row,.section{display:grid;grid-template-columns:162px minmax(0,1fr);gap:30px;padding:31px 42px;border-bottom:1px solid var(--line)}.sidebar{font:500 12px/1.8 var(--mono);color:var(--muted);display:flex;flex-direction:column;gap:5px}.side-title{font:650 11px/1.8 var(--mono);letter-spacing:.10em;color:var(--blue);text-transform:uppercase}.ledger-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin:0 0 20px}.ledger-kpis dt{font-size:13px;color:var(--muted)}.ledger-kpis dd{font:600 27px/1.4 var(--mono);margin:5px 0 0}.catbar{height:5px;width:100%;display:flex;gap:2px;background:var(--line)}.catbar i:first-child{background:var(--blue)}.catbar i:last-child{background:var(--shade)}.cats{display:flex;gap:20px;margin-top:8px;font:600 12px/1.8 var(--mono);color:var(--muted);flex-wrap:wrap}.cats b{color:var(--blue);font-weight:600}.post-title{font:600 25px/1.3 var(--serif);letter-spacing:-.55px;margin:0 0 9px}.post-title a{display:flex;justify-content:space-between;align-items:baseline;gap:18px}.arrow{font-family:var(--sans);font-size:18px;color:var(--faint)}.summary{font-size:15px;color:var(--body);line-height:1.8;margin:0 0 15px;max-width:650px}.tag-list{display:flex;flex-wrap:wrap;gap:6px 8px;list-style:none;padding:0;margin:0}.tag-list a{display:block;font:600 11px/1.5 var(--mono);padding:4px 8px;border:1px solid var(--line);color:var(--muted)}.tag-list a:hover{color:var(--blue);border-color:var(--blue)}.section h2{font:600 22px/1.35 var(--serif);letter-spacing:-.5px;margin:0}.section-dl{display:grid;grid-template-columns:126px minmax(0,1fr);gap:9px 20px;margin:0;font-size:15px}.section-dl dt{color:var(--muted);display:flex;align-items:baseline;gap:9px;font-weight:600}.section-dl dd{margin:0;min-width:0;overflow-wrap:anywhere}.section-dl dd a,.prose a,.plain-link{color:var(--blue);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}.section-dl dd a:hover,.prose a:hover{color:var(--ink)}.copy{font:600 11px/1.6 var(--mono);color:var(--blue);background:transparent;border:0;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-left:10px}.small{display:block;color:var(--muted);font-size:13px;line-height:1.7;margin-top:3px}.search-form{display:grid;gap:8px;max-width:650px;margin-top:22px}.search-form label{font-size:14px;color:var(--muted)}.input-group{display:flex;gap:8px}.search-form input{width:100%;min-width:0;padding:13px;background:var(--bg);color:var(--ink);border:1px solid var(--line);font:500 15px/1.5 var(--mono);border-radius:0}.search-form button{padding:0 17px;border:1px solid var(--blue);background:var(--wash);color:var(--blue);font:650 12px/1.5 var(--mono);cursor:pointer}.status-line{padding:18px 42px;color:var(--muted);font:500 13px/1.7 var(--mono);border-bottom:1px solid var(--line)}.terms{padding:25px 42px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:35px}.term{padding:13px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:12px}.term span{color:var(--blue);font:600 12px/2 var(--mono)}.article{max-width:790px;padding:45px 32px 65px;margin:auto}.article-top{border-bottom:1px solid var(--line);padding-bottom:29px;margin-bottom:29px}.article-top h1{font:600 clamp(30px,5vw,47px)/1.17 var(--serif);letter-spacing:-1px;margin:20px 0 12px}.article-top .dek{margin-bottom:20px}.article-meta{font:600 12px/1.6 var(--mono);color:var(--muted);display:flex;gap:12px;flex-wrap:wrap}.prose{font-size:17px;line-height:1.9;color:var(--body);overflow-wrap:anywhere}.prose p{margin:0 0 1.2em}.prose h2{font:600 25px/1.35 var(--serif);color:var(--ink);margin:1.9em 0 .6em}.prose ul{padding-left:22px;margin:0 0 1.3em}.prose li{margin-bottom:.45em}.prose code{font:500 .87em/1.5 var(--mono);background:var(--wash);color:var(--ink);padding:2px 6px;border-radius:3px}.prose strong{color:var(--ink);font-weight:600}.code-block{margin:1.4em 0 1.6em;border:1px solid var(--line);background:var(--bg);overflow:hidden}.code-head{display:flex;align-items:center;justify-content:space-between;padding:7px 14px;border-bottom:1px solid var(--line-soft);font:500 11px/1.4 var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.code-head .copy{margin-left:0}.code-block pre{margin:0;padding:16px 18px;overflow-x:auto;font:400 13.5px/1.65 var(--mono);color:var(--ink)}.code-block pre code{background:none;padding:0;font-size:inherit;border-radius:0}.table-wrap{margin:1.4em 0 1.6em;overflow-x:auto;border:1px solid var(--line)}.data-table{width:100%;border-collapse:collapse;font:400 13.5px/1.55 var(--sans);font-variant-numeric:tabular-nums}.data-table th{text-align:left;padding:10px 13px;border-bottom:1px solid var(--line);font:500 11.5px/1.5 var(--mono);color:var(--muted);background:var(--wash);white-space:nowrap}.data-table td{padding:9px 13px;border-bottom:1px solid var(--line-soft);color:var(--body);vertical-align:top}.data-table tr:last-child td{border-bottom:0}.callout{margin:1.5em 0;padding:15px 18px;border-left:3px solid var(--blue);background:var(--wash);font-size:15px;line-height:1.75;color:var(--body)}.callout strong{display:block;font:600 12px/1.6 var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--blue);margin-bottom:4px}.figure-svg{margin:1.6em 0;padding:16px 16px 12px;border:1px solid var(--line);background:var(--bg)}.figure-svg svg{display:block;width:100%;height:auto}.figure-svg figcaption{margin-top:10px;padding-top:10px;border-top:1px solid var(--line-soft);font:400 12.5px/1.6 var(--mono);color:var(--muted)}.about-mono{display:block;font:400 13px/1.8 var(--mono);color:var(--ink)}.pgp-details{margin-top:8px}.pgp-details summary{display:inline-flex;align-items:center;gap:6px;cursor:pointer;font:600 11px/1.6 var(--mono);color:var(--blue);text-decoration:underline;text-underline-offset:3px;list-style:none}.pgp-details summary::-webkit-details-marker{display:none}.pgp-details[open] .pgp-show,.pgp-details:not([open]) .pgp-hide{display:none}.pgp-actions{display:inline-flex;align-items:center;gap:12px;margin-top:6px;flex-wrap:wrap}.pgp-actions .copy{margin-left:0}.pgp-key{margin:10px 0 0;padding:12px 14px;border:1px solid var(--line);background:var(--bg);font:400 11.5px/1.55 var(--mono);color:var(--ink);overflow-x:auto;white-space:pre}.back{display:inline-block;margin-top:32px;color:var(--blue);font:600 13px/1.7 var(--mono)}.site-footer{padding:22px 42px;display:flex;justify-content:space-between;gap:15px;border-top:1px solid var(--line);font:500 12px/1.7 var(--mono);color:var(--muted);flex-wrap:wrap}.site-footer nav{display:flex;flex-wrap:wrap;gap:16px}.site-footer a:hover{text-decoration:underline}.support-note{margin-top:0;color:var(--body)}.counts{display:flex;gap:20px;align-items:baseline;padding:12px 0}.counts strong{font:650 30px/1 var(--mono);color:var(--blue)}.counts small{color:var(--muted);font-size:12px}.project-title{font:600 23px/1.35 var(--serif);margin:0 0 8px}.project-type{color:var(--blue);font:650 11px/1.7 var(--mono);text-transform:uppercase;letter-spacing:.07em}
@media(max-width:850px){.shell{width:calc(100% - 30px);margin:15px auto;min-height:calc(100vh - 30px)}.site-header{padding:18px 25px;align-items:start;gap:14px}.site-header nav{gap:12px}.hero{padding:34px 25px 29px}.ledger,.post-row,.section{grid-template-columns:126px minmax(0,1fr);gap:22px;padding:24px 25px}.site-footer,.status-line{padding:18px 25px}.terms{padding:18px 25px}.section-dl{grid-template-columns:100px minmax(0,1fr)}}@media(max-width:580px){.shell{width:100%;margin:0;border-left:0;border-right:0;min-height:100vh}.site-header{display:flex;flex-direction:column;padding:17px 19px;gap:13px}.site-header nav{gap:15px;flex-wrap:wrap}.hero{padding:32px 19px 25px}.hero.about{gap:13px;align-items:flex-start}.hero h1{letter-spacing:-.7px}.ledger,.post-row,.section{display:block;padding:24px 19px}.sidebar{flex-direction:row;gap:10px;flex-wrap:wrap;margin-bottom:12px}.ledger-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 25px}.post-title{font-size:23px}.section h2{margin-bottom:16px}.section-dl{grid-template-columns:87px minmax(0,1fr);font-size:14px;gap:12px}.article{padding:32px 19px 45px}.article .prose{font-size:16px;line-height:1.8}.site-footer{padding:18px 19px}.terms{display:block;padding:10px 19px 30px}.status-line{padding:16px 19px}.counts{flex-wrap:wrap}}@media(prefers-reduced-motion:no-preference){a,button{transition:color .15s,border-color .15s,background-color .15s}}

/* Editorial refinement: a quiet continuous drafting grid, airy two-column ledger, and compact identity. */
:root{--paper:var(--bg);--line-soft:color-mix(in srgb,var(--line) 64%,transparent)}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--paper:var(--bg);--line:#35475a;--line-soft:#223347}}
:root[data-theme=dark]{--paper:var(--bg);--line:#35475a;--line-soft:#223347}
body{font-weight:400;overflow-x:clip}
.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.shell{max-width:1120px;width:calc(100% - 96px);margin:48px auto;min-height:calc(100vh - 96px);border:0;border-inline:1px solid var(--line);background:transparent;position:relative}
.shell:before,.shell:after{content:"";position:absolute;top:0;bottom:0;width:1px;background:var(--line-soft);pointer-events:none}
.shell:before{left:-25px}.shell:after{right:-25px}
.site-header,.hero,.ledger,.post-row,.section,.site-footer,.status-line{position:relative;border:0}
.site-header:after,.hero:after,.ledger:after,.post-row:after,.section:after,.status-line:after,.site-footer:after,.site-header:before{content:"";position:absolute;left:50%;width:100vw;height:1px;background:var(--line-soft);transform:translateX(-50%);pointer-events:none}
.site-header:before{top:0}.site-header:after,.hero:after,.ledger:after,.post-row:after,.section:after,.status-line:after,.site-footer:after{bottom:0}
.site-header{padding:22px 48px 20px;align-items:center;font-size:13px;gap:24px;min-height:69px}
.brand{font:400 18px/1.5 var(--serif);letter-spacing:-.25px;gap:10px}
.brand-avatar{width:24px;height:24px;object-fit:cover;border-radius:50%;box-shadow:0 0 0 1px var(--line);flex:none}
.site-header nav{font:500 12px/1.5 var(--mono);gap:24px}.site-header nav a[aria-current]{text-decoration-thickness:1px;text-underline-offset:5px}
.theme{width:20px;height:20px;font-size:17px}
.hero{padding:56px 48px 48px}.hero h1{font:400 34px/1.35 var(--serif);letter-spacing:-.75px;margin:0 0 12px}.hero .eyebrow{margin-bottom:20px}
.hero.about{display:grid;grid-template-columns:160px minmax(0,1fr);gap:32px;align-items:center}
.about-avatar{width:56px;height:56px;display:block;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px var(--line)}
.hero.about h1{font-size:32px;line-height:1.4;margin:0 0 8px;font-weight:400}
.dek{font-size:16px;line-height:1.9;margin:0;color:var(--muted)}
.side-title{font-weight:500;letter-spacing:.07em}
.ledger,.post-row,.section{grid-template-columns:160px minmax(0,1fr);gap:32px;padding:36px 48px}
.ledger{padding:38px 48px 34px}.sidebar{font-size:12px;font-weight:400;line-height:1.65;gap:6px;align-content:flex-start}.sidebar time{margin-bottom:5px;flex-basis:auto}.post-meta-line{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:11px}.post-meta-line .side-title{font-size:11px;text-transform:none;letter-spacing:0}.post-meta-line>span:before{content:'·';margin-right:8px;color:var(--faint)}
.ledger-kpis{gap:16px 28px;margin:0 0 24px}.ledger-kpis dt{font-size:13px}.ledger-kpis dd{font:500 24px/1.25 var(--mono);margin:2px 0 0}
.ledger-kpis small{font-size:12px;font-weight:400;color:var(--muted)}.catbar{height:5px;margin-top:12px}.cats{font:400 13px/1.6 var(--sans);gap:20px;margin-top:12px}.cats a:before{content:"";display:inline-block;width:7px;height:7px;background:var(--blue);margin:0 7px 1px 0}.cats a:last-child:before{background:var(--shade)}.cats b{font:400 11px/1.5 var(--mono);color:var(--muted)}
.post-title,.project-title{font:400 24px/1.35 var(--serif);letter-spacing:-.55px;margin:0 0 12px}
.summary{font-size:15px;line-height:1.9;font-weight:400;color:var(--muted);max-width:610px;margin-bottom:14px}
.tag-list a{font-size:11px;font-weight:400;border-color:var(--line-soft);padding:2px 7px}
.section h2{font:500 12px/1.8 var(--mono);letter-spacing:0;color:var(--muted);margin:0;padding-top:2px}
.section>div{max-width:640px}.section-dl{grid-template-columns:116px minmax(0,1fr);gap:11px 20px;max-width:640px;font-size:15px;line-height:1.6}
.section-dl dt{font-weight:400;align-items:center;gap:9px;color:var(--muted)}.row-icon{width:15px;height:15px;color:var(--faint);flex:none}
.section-dl dd a{color:var(--ink);text-decoration-color:var(--line);text-underline-offset:4px}.section-dl dd a:hover{color:var(--blue);text-decoration-color:var(--blue)}.section-dl .arrow{font-size:12px;color:var(--faint)}
.support-note{font-size:15px;line-height:1.75;color:var(--muted);margin:0 0 14px}
.site-footer{font:400 12px/1.75 var(--mono);padding:28px 48px 32px}
.article-top h1{font-weight:400}.article-meta{font-weight:400}.prose h2{font-weight:500}
@media(max-width:850px){.shell{width:calc(100% - 26px);margin:16px auto;min-height:calc(100vh - 32px)}.shell:before,.shell:after{display:none}.site-header{padding:16px 20px;gap:12px;min-height:54px}.site-header nav{gap:14px}.hero{padding:34px 20px}.ledger,.post-row,.section{padding:28px 20px;grid-template-columns:126px minmax(0,1fr);gap:22px}.hero.about{grid-template-columns:126px minmax(0,1fr);gap:22px}.site-footer{padding:24px 20px}}
@media(max-width:580px){.site-header{flex-direction:row;align-items:center;gap:8px;padding:14px 16px}.brand{font-size:17px;gap:6px}.brand-avatar{width:22px;height:22px}.site-header nav{font-size:10px;gap:10px;justify-content:flex-end;flex-wrap:wrap}.theme{width:14px;height:18px;font-size:15px;padding:0}.hero{padding:32px 20px 29px}.hero.about{display:flex;align-items:flex-start;gap:15px}.hero.about h1{font-size:26px;line-height:1.24;letter-spacing:-.55px;margin-bottom:9px}.about-avatar{width:48px;height:48px;flex:none}.hero.about .dek{font-size:16px;line-height:1.65}.ledger,.post-row,.section{display:block;padding:28px 20px}.sidebar{flex-direction:row;gap:10px;margin-bottom:16px;font-size:11px}.sidebar time{margin-bottom:0;flex-basis:auto}.ledger-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:15px 25px;margin-bottom:18px}.ledger-kpis dd{font-size:24px}.section h2{margin-bottom:14px}.section-dl{display:block;font-size:15px;line-height:1.6}.section-dl dt{margin:0 0 3px;font-size:13px}.section-dl dd{margin-bottom:14px}.section-dl dd:last-child{margin-bottom:0}.post-title{font-size:23px}.summary{font-size:15px;line-height:1.95}.cats{font-size:13px;gap:10px 18px}.site-footer{padding:22px 20px}.site-footer nav{gap:12px}.section .support-note{margin-top:0}}
@media(max-width:350px){.site-header{flex-wrap:wrap}.site-header nav{justify-content:flex-start}}


.figure-image img{display:block;width:100%;height:auto;max-width:100%;background:#fff;border:1px solid var(--line);border-radius:0}
.figure-image>a{display:block;text-decoration:none}.figure-image figcaption a{text-underline-offset:2px}.project-links{font:400 12px/1.7 var(--mono);color:var(--blue);margin:0}.project-links a{text-decoration:underline;text-underline-offset:3px}
`;

const client = `(()=>{const root=document.documentElement;const toggle=document.querySelector('[data-theme-toggle]');const dark=()=>root.dataset.theme==='dark'||(!root.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);toggle?.addEventListener('click',()=>{root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('birnayt-theme',root.dataset.theme)}catch{}toggle.setAttribute('aria-pressed',String(dark()))});toggle?.setAttribute('aria-pressed',String(dark()));document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const old=btn.textContent;try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent=btn.dataset.done;setTimeout(()=>btn.textContent=old,1800)}catch{btn.textContent=old}}))})();`;
const init = `try{const theme=localStorage.getItem('birnayt-theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}`;
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const inline=v=>esc(v).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2">$1 <span class="arrow" aria-hidden="true">↗</span></a>');
const langPath=(l,path='')=>'/'+l+'/'+path;
const postPath=(l,p)=>langPath(l,'posts/'+p.slug+'/');
const tagPath=(l,t)=>langPath(l,'tags/'+encodeURIComponent(t)+'/');
const catPath=(l,t)=>langPath(l,'categories/'+t+'/');
const blockText=b=>b[0]==='p'||b[0]==='h'?b[1]:b[0]==='callout'?b[1]+' '+b[2]:b[0]==='ul'?b[1].join(' '):b[0]==='table'?b[1].join(' ')+' '+b[2].flat().join(' '):(b[0]==='svg'||b[0]==='image')?b[1]:'';
const words=(p,l)=>[p[l].title,p[l].summary,...p[l].body.map(blockText)].join(' ').trim().split(/\s+/).filter(Boolean).length;
const min=(p,l)=>Math.max(1,Math.ceil(words(p,l)/220));
const tags=[...new Set(POSTS.flatMap(p=>p.tags))].sort();
const external=(url,label)=>'<a href="'+esc(url)+'">'+esc(label)+' <span class="arrow" aria-hidden="true">↗</span></a>';
const tagList=(p,l)=>'<ul class="tag-list">'+p.tags.map(t=>'<li><a href="'+tagPath(l,t)+'">#'+esc(t)+'</a></li>').join('')+'</ul>';
function header(l,path){const t=CFG[l],alt=l==='en'?'pt':'en';const items=[['tags/',t.tags],['search/',t.search],['projects/',t.projects],['about/',t.about]];return '<header class="site-header"><a class="brand" href="'+langPath(l)+'"><img class="brand-avatar" src="/avatar.jpg" width="24" height="24" alt="">birnayt</a><nav aria-label="Site">'+items.map(([route,label])=>'<a href="'+langPath(l,route)+'"'+(path===route?' aria-current="page"':'')+'>'+label+'</a>').join('')+'<a href="'+langPath(alt,path)+'" hreflang="'+(alt==='pt'?'pt-BR':'en')+'" aria-label="'+t.language+'">'+t.lang+'</a><button type="button" class="theme" data-theme-toggle aria-label="'+(l==='en'?'Toggle color theme':'Alternar tema')+'">◐</button></nav></header>'}
function layout(l,path,title,desc,body,opts={}){const t=CFG[l],canonical=ORIGIN+langPath(l,path);return '<!doctype html><html lang="'+(l==='pt'?'pt-BR':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#0c1826"><title>'+esc(title)+' | birnayt</title><meta name="description" content="'+esc(desc)+'"><meta name="author" content="Lucas Rodrigues"><meta property="og:type" content="'+(opts.article?'article':'website')+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="https://birnayt.com/avatar.jpg"><link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="en" href="'+ORIGIN+langPath('en',path)+'"><link rel="alternate" hreflang="pt-BR" href="'+ORIGIN+langPath('pt',path)+'"><link rel="alternate" type="application/rss+xml" title="birnayt RSS" href="'+langPath(l,'feed.xml')+'"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script>'+init+'</script><link rel="stylesheet" href="/style.css?v=mc38-1"></head><body><a class="skip" href="#main">'+(l==='en'?'Skip to content':'Pular para o conteúdo')+'</a><div class="shell">'+header(l,path)+'<main id="main">'+body+'</main><footer class="site-footer"><span>© 2026 Lucas Rodrigues · birnayt</span><nav aria-label="'+t.elsewhere+'"><a href="'+LINKS.github+'">GitHub</a><a href="'+LINKS.linkedin+'">LinkedIn</a><a href="'+LINKS.orcid+'">ORCID</a><a href="mailto:apps@birnayt.com">Email</a><a href="'+langPath(l,'feed.xml')+'">RSS</a></nav></footer></div><script src="/site.js?v=2" defer></script></body></html>'}
function hero(l,title,desc,label){return '<header class="hero"><span class="eyebrow">'+esc(label)+'</span><h1>'+esc(title)+'</h1><p class="dek">'+esc(desc)+'</p></header>'}
function row(l,p){const t=CFG[l],a=p[l];return '<article class="post-row"><div class="sidebar"><time datetime="'+p.date+'">'+p.date+'</time><span class="post-meta-line"><a class="side-title" href="'+catPath(l,p.category)+'">'+t[p.category]+'</a><span>'+min(p,l)+' '+t.min+'</span></span></div><div><h2 class="post-title"><a href="'+postPath(l,p)+'">'+esc(a.title)+'<span class="arrow" aria-hidden="true">↗</span></a></h2><p class="summary">'+esc(a.summary)+'</p>'+tagList(p,l)+'</div></article>'}
function home(l){const t=CFG[l],total=POSTS.reduce((a,p)=>a+words(p,l),0),minutes=POSTS.reduce((a,p)=>a+min(p,l),0),count=c=>POSTS.filter(p=>p.category===c).length;return layout(l,'',t.home,t.description,'<h1 class="sr-only">birnayt · '+esc(t.home)+'</h1><section class="ledger" aria-label="'+t.archive+'"><div class="sidebar"><span class="side-title">'+t.archive+'</span><span>2026.12</span><span>'+t.updated+' 2026-12-23</span></div><div><dl class="ledger-kpis"><div><dt>'+t.posts+'</dt><dd>'+POSTS.length+'</dd></div><div><dt>'+t.words+'</dt><dd>'+new Intl.NumberFormat(l==='pt'?'pt-BR':'en').format(total)+'</dd></div><div><dt>'+t.reading+'</dt><dd>'+minutes+'<small> '+t.min+'</small></dd></div><div><dt>'+t.tags+'</dt><dd><a href="'+langPath(l,'tags/')+'">'+tags.length+'</a></dd></div></dl><div class="catbar" aria-hidden="true"><i style="flex:'+count('engineering')+'"></i><i style="flex:'+count('research')+'"></i></div><div class="cats">'+['engineering','research'].map(c=>'<a href="'+catPath(l,c)+'">'+t[c]+' <b>'+count(c)+'</b></a>').join('')+'</div></div></section>'+POSTS.map(p=>row(l,p)).join(''))}
function lineIcon(k){const paths={GitHub:'<path d="M5 7l4 4-4 4m8 2h7"/>',LinkedIn:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 10v6m4 0v-6m0 2c0-3 5-3 5 0v4"/><circle cx="8" cy="7" r=".7"/>',ORCID:'<circle cx="12" cy="12" r="8"/><path d="M8 10v6m4-6v6h2a3 3 0 0 0 0-6h-2"/><circle cx="8" cy="7" r=".7"/>',RSS:'<path d="M5 5a14 14 0 0 1 14 14M5 11a8 8 0 0 1 8 8"/><circle cx="5" cy="19" r="1"/>',Email:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',PGP:'<circle cx="8" cy="15" r="4"/><path d="m10.85 12.15 8.15-8.15M16 7l3 3"/>',Zenodo:'<path d="M5 4h14v16H5zM8 9h8l-8 6h8"/>',Coffee:'<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/>',Café:'<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/>',EVM:'<path d="M12 2 5.5 12.2 12 16l6.5-3.8L12 2Z"/><path d="M5.5 14.5 12 22l6.5-7.5-6.5 3.8-6.5-3.8Z"/>'};return '<svg class="row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||'<path d="M4 12h16M12 4v16"/>')+'</svg>'}
function dl(rows){return '<dl class="section-dl">'+rows.map(([k,v])=>'<dt>'+lineIcon(k)+esc(k)+'</dt><dd>'+v+'</dd>').join('')+'</dl>'}
function section(title,contents){return '<section class="section"><h2>'+esc(title)+'</h2><div>'+contents+'</div></section>'}
function about(l){const t=CFG[l];return layout(l,'about/',t.about,t.intro,'<header class="hero about"><img class="about-avatar" src="/avatar.jpg" width="56" height="56" alt=""><div><h1>Lucas Rodrigues</h1><p class="dek">'+esc(t.intro)+'</p></div></header>'+
section(t.elsewhere,dl([['GitHub',external(LINKS.github,'github.com/birnayt')],['LinkedIn',external(LINKS.linkedin,'lucasfrodriguesb')],['ORCID',external(LINKS.orcid,'0009-0006-5816-4771')],['RSS','<a href="'+langPath(l,'feed.xml')+'">birnayt.com'+langPath(l,'feed.xml')+'</a>']]))+
section(t.contact,dl([['Email','<a href="mailto:apps@birnayt.com">apps@birnayt.com</a><button class="copy" data-copy="apps@birnayt.com" data-done="'+t.copied+'">'+t.copy+'</button><span class="small"><a href="mailto:research@birnayt.com">research@birnayt.com</a><button class="copy" data-copy="research@birnayt.com" data-done="'+t.copied+'">'+t.copy+'</button></span>'],['PGP','<span class="about-mono">'+PGP_FPR+'</span><span class="small">'+(l==='en'?'Encrypt your message with my public key.':'Criptografe sua mensagem com minha chave pública.')+'</span><div class="pgp-actions"><button type="button" class="copy" data-copy="'+esc(PGP_KEY)+'" data-done="'+t.copied+'">'+(l==='en'?'Copy key':'Copiar chave')+'</button><a class="plain-link" href="/pgp.asc" style="font:600 11px/1.6 var(--mono)">pgp.asc</a></div><details class="pgp-details"><summary><span class="pgp-show">'+(l==='en'?'Show key':'Mostrar chave')+'</span><span class="pgp-hide">'+(l==='en'?'Hide key':'Ocultar chave')+'</span></summary><pre class="pgp-key">'+esc(PGP_KEY)+'</pre></details>']]))+
section(t.citation,dl(RESEARCH_RECORDS.map(r=>[r.label,external(researchDoi(r),r.doi)+'<span class="small">'+external(researchRepo(r),r.repo)+(r.label==='ERFAD'?' · '+(l==='en'?'Hypothesis-generating':'Geradora de hipóteses'):'')+'</span>'])))+
section(t.support,'<p class="support-note">'+t.supportDesc+'</p>'+dl([[l==='en'?'Coffee':'Café',external(LINKS.coffee,'Buy me a coffee')],['EVM','<span class="about-mono">'+EVM_ADDR+'</span><span class="small">'+(l==='en'?'ETH · BSC · ARB · POL · BASE and other EVM chains':'ETH · BSC · ARB · POL · BASE e outras redes EVM')+'</span><div class="pgp-actions"><button type="button" class="copy" data-copy="'+EVM_ADDR+'" data-done="'+t.copied+'">'+(l==='en'?'Copy address':'Copiar endereço')+'</button></div>'],['GitHub',external(LINKS.contributions,l==='en'?'View merged contributions':'Ver contribuições incorporadas')]]))+
section(t.details,'<p class="support-note">'+(l==='en'?'Apps, tools, and open-source software.':'Apps, ferramentas e software open source.')+'</p><a class="plain-link" href="'+langPath(l,'projects/')+'">'+t.projects+' →</a>'))}
async function loadContribs(){
 if(typeof caches==='undefined')return FALLBACK_CONTRIBS;
 try{
  const res=await fetch(CONTRIBS_URL,{cf:{cacheTtl:3600,cacheEverything:true},headers:{'User-Agent':'birnayt-site'},signal:AbortSignal.timeout(1500)});
  if(!res.ok)return FALLBACK_CONTRIBS;
  const data=await res.json();
  if(typeof data?.merged_pr_count==='number'&&typeof data?.repo_count==='number'&&Array.isArray(data?.featured_prs)&&data.featured_prs.length)return data;
 }catch{}
 return FALLBACK_CONTRIBS;
}
function truncate(s,n){const clean=String(s||'').replace(/\s+/g,' ').trim();return clean.length<=n?clean:clean.slice(0,n-1).trimEnd()+'…'}
function projects(l,contribs=FALLBACK_CONTRIBS){const t=CFG[l],items=[
 ['fpcert','software',LINKS.fpcert,l==='en'?'Find floating-point counterexamples and compare fixes in PTX, Triton MLIR and LLVM IR on CPU.':'Encontre contraexemplos de ponto flutuante e compare correções em PTX, Triton MLIR e LLVM IR na CPU.',null,langPath(l,'posts/fpcert-gpu-ir-verifier/')],
 ['Pipa Desk','software',LINKS.pipa,l==='en'?'Native remote access to a Mac from iPhone and iPad.':'Acesso remoto nativo a um Mac pelo iPhone e iPad.'],
 ...RESEARCH_RECORDS.map(r=>[r.name,'research',researchDoi(r),r[l],researchRepo(r)])
 ];const prRows=CURATED_PRS.map(pr=>[pr.short_repo||pr.repo.split('/')[1]||pr.repo,external(pr.url,'#'+pr.number+' · '+truncate(pr.title,72))]);prRows.push(['GitHub',external(LINKS.contributions,l==='en'?'See all merged contributions':'Ver todas as contribuições incorporadas')]);return layout(l,'projects/',t.projects,t.projectsIntro,hero(l,t.projects,t.projectsIntro,'Selected work')+items.map(([name,type,url,desc,repo,note])=>'<section class="post-row"><div class="sidebar"><span class="project-type">'+esc(type==='research'?t.research:type)+'</span></div><div><h2 class="project-title">'+external(url,name)+'</h2><p class="summary">'+esc(desc)+'</p>'+(repo?'<p class="project-links">'+external(url,l==='en'?'Research archive (DOI)':'Arquivo de pesquisa (DOI)')+' · '+external(repo,l==='en'?'Code on GitHub':'Código no GitHub')+'</p>':(note?'<p class="project-links">'+external(url,l==='en'?'Code on GitHub':'Código no GitHub')+' · <a href="'+note+'">'+(l==='en'?'Engineering write-up':'Nota técnica')+'</a></p>':''))+'</div></section>').join('')+section(t.openSource,'<p class="support-note">'+(l==='en'?'Selected merged fixes in numerical reliability and scientific computing.':'Correções incorporadas selecionadas de confiabilidade numérica e computação científica.')+'</p><div class="counts"><strong>'+esc(contribs.merged_pr_count)+'</strong><small>'+(l==='en'?'merged public pull requests':'pull requests públicos incorporados')+'<br>'+esc(contribs.updated_at)+' · '+esc(contribs.repo_count)+' '+(l==='en'?'external repositories':'repositórios externos')+'</small></div>'+dl(prRows))+section(l==='en'?'Open for review':'Em revisão','<p class="support-note">'+(l==='en'?'These numerical fixes were open pull requests as of 2026-12-23. They are proposals, not merged changes.':'Essas correções numéricas estavam abertas como pull requests em 2026-12-23. São propostas, não mudanças incorporadas.')+'</p>'+dl(OPEN_NUMERICAL_PRS.map(pr=>[pr.repo,external(pr.url,'#'+pr.number+' · '+pr.title)]))))}
function tagIndex(l){const t=CFG[l];return layout(l,'tags/',t.tags,t.description,hero(l,t.tags,l==='en'?'Browse the archive by subject.':'Navegue pelo arquivo por assunto.','Index')+'<div class="terms">'+tags.map(tag=>'<a class="term" href="'+tagPath(l,tag)+'">#'+esc(tag)+'<span>'+POSTS.filter(p=>p.tags.includes(tag)).length+'</span></a>').join('')+'</div>')}
function listPage(l,path,title,ps){const t=CFG[l];return layout(l,path,title,t.description,hero(l,title,ps.length+' '+(ps.length===1?(l==='en'?'post':'artigo'):t.posts.toLowerCase()),t.archive)+ps.map(p=>row(l,p)).join('')+'<div class="status-line"><a class="plain-link" href="'+langPath(l)+'">← '+t.back+'</a></div>')}
function search(l,q){const t=CFG[l],normalize=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),terms=normalize(q).trim().split(/\s+/).filter(Boolean);const matches=terms.length?POSTS.filter(p=>{const blob=normalize([p[l].title,p[l].summary,...p.tags,...p[l].body.map(blockText)].join(' '));return terms.every(q=>blob.includes(q))}):[];const form='<form class="search-form" action="'+langPath(l,'search/')+'" method="get"><label for="q">'+t.searchLabel+'</label><div class="input-group"><input name="q" type="search" id="q" value="'+esc(q)+'" placeholder="'+t.searchPlaceholder+'" maxlength="120"><button type="submit">'+t.searchButton+'</button></div></form>';return layout(l,'search/',t.search,t.description,'<header class="hero"><span class="eyebrow">'+t.archive+'</span><h1>'+t.search+'</h1>'+form+'</header><div class="status-line" role="status">'+(terms.length?(matches.length?matches.length+' '+(matches.length===1?(l==='en'?'post':'artigo'):t.posts.toLowerCase()):t.noResults):t.searchPrompt)+'</div>'+matches.map(p=>row(l,p)).join(''))}
function renderBlock(t,b){
 const [kind]=b;
 if(kind==='h')return '<h2>'+esc(b[1])+'</h2>';
 if(kind==='p')return '<p>'+inline(b[1])+'</p>';
 if(kind==='ul')return '<ul>'+b[1].map(item=>'<li>'+inline(item)+'</li>').join('')+'</ul>';
 if(kind==='callout')return '<aside class="callout"><strong>'+esc(b[1])+'</strong>'+inline(b[2])+'</aside>';
 if(kind==='code')return '<figure class="code-block"><div class="code-head"><span>'+esc(b[1])+'</span><button type="button" class="copy" data-copy="'+esc(b[2])+'" data-done="'+t.copied+'">'+t.copy+'</button></div><pre><code>'+esc(b[2])+'</code></pre></figure>';
 if(kind==='table')return '<div class="table-wrap"><table class="data-table"><thead><tr>'+b[1].map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+b[2].map(r=>'<tr>'+r.map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(kind==='svg')return '<figure class="figure-svg">'+b[2]+'<figcaption>'+esc(b[1])+'</figcaption></figure>';
 if(kind==='image'){const fig=MC38_FIGURES[b[2]];if(!fig)return '';const path='/media/mc38/'+b[2]+'.png';return '<figure class="figure-svg figure-image"><a href="'+path+'"><img decoding="async" loading="lazy" src="'+path+'" width="'+fig.width+'" height="'+fig.height+'" alt="'+esc(b[3])+'"></a><figcaption>'+esc(b[1])+' · <a href="https://github.com/birnayt/mc38-scrna-io-audit/releases/tag/v1.1.0">v1.1.0</a> · CC BY 4.0</figcaption></figure>'}
 if(kind==='links')return '<ul>'+b[1].map(([label,href])=>'<li>'+external(href,label)+'</li>').join('')+'</ul>';
 return '';
}
function article(l,p){const t=CFG[l],a=p[l],path='posts/'+p.slug+'/';const body=a.body.map(b=>renderBlock(t,b)).join('');return layout(l,path,a.title,a.summary,'<article class="article"><header class="article-top"><div class="article-meta"><time datetime="'+p.date+'">'+p.date+'</time><a href="'+catPath(l,p.category)+'">'+t[p.category]+'</a><span>'+min(p,l)+' '+t.min+'</span><span>Lucas Rodrigues</span></div><h1>'+esc(a.title)+'</h1><p class="dek">'+esc(a.summary)+'</p>'+tagList(p,l)+'</header><div class="prose">'+body+'</div><a class="back" href="'+langPath(l)+'">← '+t.back+'</a></article>',{article:true})}
function rss(l){return '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>birnayt</title><link>'+ORIGIN+langPath(l)+'</link><description>'+esc(CFG[l].description)+'</description><language>'+(l==='pt'?'pt-BR':'en')+'</language>'+POSTS.map(p=>'<item><title>'+esc(p[l].title)+'</title><link>'+ORIGIN+postPath(l,p)+'</link><guid isPermaLink="true">'+ORIGIN+postPath(l,p)+'</guid><pubDate>'+new Date(p.date+'T00:00:00Z').toUTCString()+'</pubDate><description>'+esc(p[l].summary)+'</description></item>').join('')+'</channel></rss>'}
function sitemap(){const paths=['','tags/','search/','about/','projects/',...POSTS.map(p=>'posts/'+p.slug+'/'),...tags.map(t=>'tags/'+t+'/'),'categories/research/','categories/engineering/'];return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['en','pt'].flatMap(l=>paths.map(p=>'<url><loc>'+ORIGIN+langPath(l,p)+'</loc></url>')).join('')+'</urlset>'}
const favicon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#0c1826"/><path d="M17 15h18q13 0 13 10 0 6-6 8 8 2 8 9 0 11-14 11H17zm8 7v9h10q5 0 5-4.5T35 22zm0 16v8h11q6 0 6-4t-6-4z" fill="#82bbfa"/></svg>';
const HEADERS={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Content-Security-Policy':"default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"};
const response=(body,type='text/html; charset=utf-8',status=200,head=false,overrides={})=>new Response(head?null:body,{status,headers:{...HEADERS,'Content-Type':type,'Cache-Control':'public, max-age=300',...overrides}});
export default {async fetch(req){
 const url=new URL(req.url),head=req.method==='HEAD';if(req.method!=='GET'&&!head)return response('Method not allowed','text/plain; charset=utf-8',405,false,{Allow:'GET, HEAD'});
 if(url.hostname==='www.birnayt.com')return Response.redirect(ORIGIN+url.pathname+url.search,308);
 if(url.pathname==='/')return Response.redirect(ORIGIN+'/en/',302);
 if(url.pathname==='/style.css')return response(css,'text/css; charset=utf-8',200,head);
 if(url.pathname==='/site.js')return response(client,'text/javascript; charset=utf-8',200,head);
 const figureMatch=url.pathname.match(/^\/media\/mc38\/(fig2|fig4)\.png$/);
 if(figureMatch){
  try{
   const figure=MC38_FIGURES[figureMatch[1]];
   const upstream=await fetch(MC38_RELEASE_RAW+figure.file,{cf:{cacheTtl:86400,cacheEverything:true},signal:AbortSignal.timeout(6000)});
   if(!upstream.ok||!upstream.headers.get('content-type')?.startsWith('image/png'))return response('Figure temporarily unavailable','text/plain; charset=utf-8',502,head,{'Cache-Control':'no-store'});
   return response(upstream.body,'image/png',200,head,{'Cache-Control':'public, max-age=86400, immutable'});
  }catch{return response('Figure temporarily unavailable','text/plain; charset=utf-8',502,head,{'Cache-Control':'no-store'})}
 }
 if(url.pathname==='/avatar.jpg')return response(Uint8Array.from(atob(AVATAR_JPEG),c=>c.charCodeAt(0)),'image/jpeg',200,head,{'Cache-Control':'public, max-age=86400'});
 if(url.pathname==='/favicon.svg')return response(favicon,'image/svg+xml',200,head);
 if(url.pathname==='/robots.txt')return response('User-agent: *\nAllow: /\nSitemap: '+ORIGIN+'/sitemap.xml\n','text/plain; charset=utf-8',200,head);
 if(url.pathname==='/pgp.asc')return response(PGP_KEY+'\n','application/pgp-keys; charset=utf-8',200,head);
 if(url.pathname==='/sitemap.xml')return response(sitemap(),'application/xml; charset=utf-8',200,head);
 if(url.pathname==='/feed.xml')return Response.redirect(ORIGIN+'/en/feed.xml',302);
 if(url.pathname==='/about'||url.pathname==='/about/')return Response.redirect(ORIGIN+'/en/about/',302);
 if(!url.pathname.endsWith('/')&&!url.pathname.endsWith('.xml')&&!url.pathname.endsWith('.asc'))return Response.redirect(ORIGIN+url.pathname+'/'+url.search,308);
 const m=url.pathname.match(/^\/(en|pt)\/(.*)$/),l=m?.[1]||'en',p=m?.[2],t=CFG[l],out=(body,status=200)=>response(body,'text/html; charset=utf-8',status,head,p==='search/'?{'Cache-Control':'no-store'}:{});
 if(p==='')return out(home(l));if(p==='about/')return out(about(l));if(p==='projects/')return out(projects(l,await loadContribs()));if(p==='tags/')return out(tagIndex(l));if(p==='search/')return out(search(l,(url.searchParams.get('q')||'').slice(0,120)));if(p==='feed.xml')return response(rss(l),'application/rss+xml; charset=utf-8',200,head);
 let match=p?.match(/^posts\/([a-z0-9-]+)\/$/);if(match){const post=POSTS.find(x=>x.slug===match[1]);if(post)return out(article(l,post))}
 match=p?.match(/^tags\/([a-z0-9-]+)\/$/);if(match&&tags.includes(match[1]))return out(listPage(l,p,'#'+match[1],POSTS.filter(x=>x.tags.includes(match[1]))));
 match=p?.match(/^categories\/(research|engineering)\/$/);if(match)return out(listPage(l,p,t[match[1]],POSTS.filter(x=>x.category===match[1])));
 return out(layout(l,'',t.notFound,t.description,hero(l,t.notFound,l==='en'?'This address does not exist.':'Este endereço não existe.','404')+'<div class="status-line"><a class="plain-link" href="'+langPath(l)+'">← '+t.back+'</a></div>'),404)
}};
