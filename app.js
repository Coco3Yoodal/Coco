"use strict";
const face=(x1,x2,y,my)=>`<circle cx="${x1}" cy="${y}" r="9" fill="#33261a"/><circle cx="${x2}" cy="${y}" r="9" fill="#33261a"/><ellipse cx="${x1-24}" cy="${y+20}" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="${x2+24}" cy="${y+20}" rx="16" ry="9" fill="#ffb3a0"/><path d="M${(x1+x2)/2-18} ${my} Q${(x1+x2)/2} ${my+16} ${(x1+x2)/2+18} ${my}" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`;
const CHARS={
 dumpling:{name:"Dumpling",unlock:0,sx:1.28,sy:.55,rise:.45,ease:"cubic-bezier(.2,2.2,.4,1)",label:"Original cartoon dumpling squishy character",svg:`<ellipse cx="150" cy="248" rx="105" ry="16" fill="#e8b07d"/><path d="M45 235 Q45 130 150 118 Q255 130 255 235 Q255 252 235 252 L65 252 Q45 252 45 235Z" fill="#fff3d6" stroke="#d99a55" stroke-width="5"/><path d="M70 150 Q90 112 112 146 Q128 104 150 142 Q172 104 188 146 Q210 112 230 150" fill="none" stroke="#d99a55" stroke-width="9" stroke-linecap="round"/>${face(112,188,198,216)}`},
 butter:{name:"Butter",unlock:0,sx:1.22,sy:.6,rise:1.4,ease:"cubic-bezier(.25,.8,.35,1)",label:"Original cartoon butter squishy character, slow-rising",svg:`<ellipse cx="150" cy="250" rx="105" ry="15" fill="#e8d28a"/><rect x="55" y="120" width="190" height="125" rx="28" fill="#ffe066" stroke="#e0aa2e" stroke-width="5"/><path d="M55 150 Q110 128 160 148 Q215 168 245 142 L245 120 L55 120Z" fill="#fff0a6"/>${face(112,188,190,208)}`},
 cheese:{name:"Cheese",unlock:0,sx:1.18,sy:.62,rise:.9,ease:"cubic-bezier(.3,1.4,.4,1)",label:"Original cartoon cheese squishy character",svg:`<ellipse cx="150" cy="250" rx="110" ry="15" fill="#e8b07d"/><path d="M38 245 L150 105 L262 245 Q262 258 245 258 L55 258 Q38 258 38 245Z" fill="#ffc93c" stroke="#e08a1e" stroke-width="5" stroke-linejoin="round"/><circle cx="105" cy="218" r="17" fill="#f2a71b"/><circle cx="205" cy="228" r="13" fill="#f2a71b"/><circle cx="168" cy="168" r="11" fill="#f2a71b"/>${face(128,176,200,222)}`},
 noodle:{name:"Noodle",unlock:25,sx:.78,sy:1.32,rise:.7,ease:"cubic-bezier(.2,2.6,.3,1)",label:"Original cartoon noodle squishy character, stretchy",svg:`<ellipse cx="150" cy="256" rx="95" ry="14" fill="#d9c7a7"/><path d="M62 238 Q62 200 92 200 L208 200 Q238 200 238 238 Q238 254 220 254 L80 254 Q62 254 62 238Z" fill="#7fb3d5" stroke="#4a7ca5" stroke-width="5"/><path d="M78 202 Q70 150 105 138 Q88 108 128 104 Q150 76 176 102 Q214 100 202 134 Q238 148 222 202" fill="none" stroke="#f7dc6f" stroke-width="17" stroke-linecap="round"/><path d="M105 200 Q100 160 140 152 Q180 160 196 200" fill="none" stroke="#f2c94c" stroke-width="13" stroke-linecap="round"/>${face(126,176,226,240)}`},
 frog:{name:"Frog",unlock:75,sx:1.34,sy:.5,rise:.32,ease:"cubic-bezier(.2,3,.3,1)",label:"Original cartoon frog squishy character, bouncy",svg:`<ellipse cx="150" cy="252" rx="105" ry="15" fill="#a9cfa0"/><circle cx="96" cy="118" r="30" fill="#7ed37e" stroke="#3e9b4f" stroke-width="5"/><circle cx="204" cy="118" r="30" fill="#7ed37e" stroke="#3e9b4f" stroke-width="5"/><circle cx="96" cy="118" r="13" fill="#fff"/><circle cx="204" cy="118" r="13" fill="#fff"/><circle cx="96" cy="120" r="7" fill="#33261a"/><circle cx="204" cy="120" r="7" fill="#33261a"/><ellipse cx="150" cy="198" rx="108" ry="62" fill="#8fe388" stroke="#3e9b4f" stroke-width="5"/><ellipse cx="150" cy="222" rx="62" ry="34" fill="#eaffd6"/>${face(118,182,188,206)}`},
 cupcake:{name:"Cupcake",unlock:150,sx:1.24,sy:.58,rise:.65,ease:"cubic-bezier(.2,2,.4,1)",label:"Original cartoon cupcake squishy character",svg:`<ellipse cx="150" cy="256" rx="95" ry="14" fill="#e8b7c8"/><path d="M78 190 L222 190 L202 254 L98 254Z" fill="#f28bb4" stroke="#c75b8a" stroke-width="5" stroke-linejoin="round"/><path d="M104 196 L112 248 M150 196 L150 248 M196 196 L188 248" stroke="#c75b8a" stroke-width="5"/><path d="M66 192 Q52 148 96 140 Q86 104 128 104 Q140 72 168 94 Q208 84 204 122 Q244 132 234 192Z" fill="#fff0f6" stroke="#e8a2c0" stroke-width="5"/><circle cx="150" cy="82" r="17" fill="#e5484d" stroke="#b02a30" stroke-width="4"/><circle cx="104" cy="142" r="6" fill="#7fb3d5"/><circle cx="196" cy="146" r="6" fill="#f2c94c"/><circle cx="150" cy="128" r="6" fill="#8fe388"/>${face(124,178,218,232)}`},
 spider:{name:"Spider",unlock:300,sx:1.3,sy:.52,rise:.38,ease:"cubic-bezier(.2,2.8,.3,1)",label:"Original cartoon glitter spider squishy character, bouncy",svg:`<ellipse cx="150" cy="254" rx="100" ry="14" fill="#c9b8e8"/><g stroke="#5b4a8a" stroke-width="11" stroke-linecap="round" fill="none"><path d="M78 180 Q34 160 30 118"/><path d="M74 208 Q28 204 18 168"/><path d="M82 232 Q40 244 34 268"/><path d="M222 180 Q266 160 270 118"/><path d="M226 208 Q272 204 282 168"/><path d="M218 232 Q260 244 266 268"/></g><circle cx="150" cy="196" r="72" fill="#8e7cc3" stroke="#5b4a8a" stroke-width="5"/><circle cx="116" cy="158" r="7" fill="#ffe066"/><circle cx="188" cy="146" r="6" fill="#ffb3e2"/><circle cx="206" cy="196" r="7" fill="#a0e7ff"/><circle cx="96" cy="216" r="6" fill="#ffe066"/>${face(122,178,192,212)}`},
 peach:{name:"Peach",unlock:450,sx:1.26,sy:.57,rise:.8,ease:"cubic-bezier(.25,1.6,.35,1)",label:"Original cartoon peach squishy character, soft and velvety",svg:`<ellipse cx="150" cy="254" rx="95" ry="14" fill="#f3c6b3"/><path d="M150 108 Q186 78 224 112 Q262 148 244 204 Q228 254 178 258 Q162 259 150 250 Q138 259 122 258 Q72 254 56 204 Q38 148 76 112 Q114 78 150 108Z" fill="#ffb59e" stroke="#e07856" stroke-width="5"/><path d="M150 112 Q132 160 140 210 Q144 236 150 248" fill="none" stroke="#e07856" stroke-width="5" stroke-linecap="round"/><path d="M152 100 Q176 62 220 66 Q214 104 172 110 Q158 110 152 100Z" fill="#7ed37e" stroke="#3e9b4f" stroke-width="4"/><ellipse cx="104" cy="156" rx="26" ry="38" fill="#ffd3c2" opacity=".8"/>${face(118,184,196,214)}`},
 panda:{name:"Panda",unlock:650,sx:1.32,sy:.52,rise:.5,ease:"cubic-bezier(.2,2.4,.3,1)",label:"Original cartoon panda squishy character, plush and round",svg:`<ellipse cx="150" cy="254" rx="100" ry="14" fill="#d8d2c8"/><circle cx="78" cy="112" r="34" fill="#33261a"/><circle cx="222" cy="112" r="34" fill="#33261a"/><circle cx="78" cy="112" r="15" fill="#5a4a3a"/><circle cx="222" cy="112" r="15" fill="#5a4a3a"/><ellipse cx="150" cy="190" rx="104" ry="74" fill="#fffaf2" stroke="#33261a" stroke-width="5"/><ellipse cx="108" cy="182" rx="24" ry="30" fill="#33261a" transform="rotate(-18 108 182)"/><ellipse cx="192" cy="182" rx="24" ry="30" fill="#33261a" transform="rotate(18 192 182)"/><circle cx="110" cy="180" r="9" fill="#fff"/><circle cx="190" cy="180" r="9" fill="#fff"/><circle cx="110" cy="182" r="5" fill="#33261a"/><circle cx="190" cy="182" r="5" fill="#33261a"/><ellipse cx="88" cy="222" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="212" cy="222" rx="16" ry="9" fill="#ffb3a0"/><ellipse cx="150" cy="214" rx="11" ry="8" fill="#33261a"/><path d="M132 234 Q150 248 168 234" fill="none" stroke="#33261a" stroke-width="6" stroke-linecap="round"/>`},
 star:{name:"Star",unlock:900,sx:1.2,sy:.6,rise:.42,ease:"cubic-bezier(.2,2.9,.3,1)",label:"Original cartoon star squishy character, sparkly and bouncy",svg:`<ellipse cx="150" cy="258" rx="90" ry="13" fill="#e8d28a"/><path d="M150 58 L178 132 L256 136 L194 184 L216 260 L150 216 L84 260 L106 184 L44 136 L122 132Z" fill="#ffd93c" stroke="#e0a81e" stroke-width="5" stroke-linejoin="round"/><circle cx="118" cy="120" r="6" fill="#fff3a6"/><circle cx="196" cy="158" r="5" fill="#fff3a6"/><circle cx="150" cy="96" r="5" fill="#fff3a6"/>${face(126,176,168,186)}`}
,
 bunny:{name:"Bunny",unlock:2000,sx:1.3,sy:.52,rise:.36,ease:"cubic-bezier(.2,3,.3,1)",label:"Original cartoon bunny squishy character, springy",svg:`<ellipse cx="150" cy="254" rx="95" ry="14" fill="#f3d9e8"/><ellipse cx="112" cy="82" rx="24" ry="62" fill="#fff" stroke="#e8a2c0" stroke-width="5" transform="rotate(-10 112 82)"/><ellipse cx="188" cy="82" rx="24" ry="62" fill="#fff" stroke="#e8a2c0" stroke-width="5" transform="rotate(10 188 82)"/><ellipse cx="112" cy="88" rx="11" ry="42" fill="#ffb3d9" transform="rotate(-10 112 88)"/><ellipse cx="188" cy="88" rx="11" ry="42" fill="#ffb3d9" transform="rotate(10 188 88)"/><ellipse cx="150" cy="198" rx="102" ry="64" fill="#fff" stroke="#e8a2c0" stroke-width="5"/>${face(118,182,192,212)}<path d="M140 228 h20 v16 h-20z" fill="#fff" stroke="#e8a2c0" stroke-width="3"/>`},
 cat:{name:"Cat",unlock:3000,sx:1.32,sy:.5,rise:.4,ease:"cubic-bezier(.2,2.8,.3,1)",label:"Original cartoon cat squishy character",svg:`<ellipse cx="150" cy="254" rx="98" ry="14" fill="#f3d9b8"/><path d="M74 142 L64 78 L122 108Z" fill="#ffb26b" stroke="#d97c2c" stroke-width="5" stroke-linejoin="round"/><path d="M226 142 L236 78 L178 108Z" fill="#ffb26b" stroke="#d97c2c" stroke-width="5" stroke-linejoin="round"/><path d="M82 128 L76 96 L108 112Z" fill="#ffb3d9"/><path d="M218 128 L224 96 L192 112Z" fill="#ffb3d9"/><ellipse cx="150" cy="192" rx="106" ry="68" fill="#ffc98a" stroke="#d97c2c" stroke-width="5"/><path d="M126 132 v22 M150 128 v24 M174 132 v22" stroke="#d97c2c" stroke-width="7" stroke-linecap="round"/>${face(116,184,190,210)}<path d="M56 204 h44 M60 224 l40-6 M244 204 h-44 M240 224 l-40-6" stroke="#d97c2c" stroke-width="4" stroke-linecap="round"/>`},
 avocado:{name:"Avocado",unlock:4500,sx:1.24,sy:.58,rise:.95,ease:"cubic-bezier(.25,1.2,.35,1)",label:"Original cartoon avocado squishy character, slow and creamy",svg:`<ellipse cx="150" cy="256" rx="90" ry="13" fill="#cfe8b8"/><path d="M150 62 Q206 62 222 138 Q238 216 196 248 Q150 272 104 248 Q62 216 78 138 Q94 62 150 62Z" fill="#4e9b47" stroke="#2e7d32" stroke-width="5"/><path d="M150 84 Q192 84 204 142 Q216 206 184 232 Q150 250 116 232 Q84 206 96 142 Q108 84 150 84Z" fill="#cdeea6"/><circle cx="150" cy="212" r="30" fill="#a06a35" stroke="#7a4a1e" stroke-width="4"/>${face(120,180,156,172)}`},
 donut:{name:"Donut",unlock:6500,sx:1.28,sy:.54,rise:.6,ease:"cubic-bezier(.2,2.1,.4,1)",label:"Original cartoon donut squishy character",svg:`<ellipse cx="150" cy="254" rx="102" ry="14" fill="#f3d9b8"/><circle cx="150" cy="182" r="92" fill="#f2c184" stroke="#d99a55" stroke-width="5"/><path d="M66 160 Q60 96 128 88 Q150 70 184 88 Q244 96 236 164 Q246 202 214 216 Q196 240 168 224 Q140 244 112 222 Q72 228 72 192 Q56 178 66 160Z" fill="#ff8fc7"/><circle cx="150" cy="182" r="34" fill="#fff7e8" stroke="#d99a55" stroke-width="5"/><g stroke-width="7" stroke-linecap="round"><path d="M96 130 l14 8" stroke="#7fb3d5"/><path d="M196 118 l14 8" stroke="#ffd93c"/><path d="M210 196 l14-6" stroke="#8fe388"/><path d="M88 206 l14-6" stroke="#e5484d"/></g>${face(124,176,150,166)}`},
 penguin:{name:"Penguin",unlock:9000,sx:1.26,sy:.56,rise:.48,ease:"cubic-bezier(.2,2.5,.3,1)",label:"Original cartoon penguin squishy character",svg:`<ellipse cx="150" cy="256" rx="95" ry="13" fill="#cfe4f3"/><ellipse cx="58" cy="196" rx="24" ry="52" fill="#33415c" transform="rotate(18 58 196)"/><ellipse cx="242" cy="196" rx="24" ry="52" fill="#33415c" transform="rotate(-18 242 196)"/><ellipse cx="150" cy="182" rx="92" ry="88" fill="#3d4e6e" stroke="#26334d" stroke-width="5"/><ellipse cx="150" cy="204" rx="58" ry="58" fill="#fff"/><circle cx="120" cy="150" r="9" fill="#fff"/><circle cx="180" cy="150" r="9" fill="#fff"/><circle cx="120" cy="152" r="5" fill="#26334d"/><circle cx="180" cy="152" r="5" fill="#26334d"/><path d="M134 170 Q150 162 166 170 Q158 188 150 188 Q142 188 134 170Z" fill="#f5a623"/><ellipse cx="96" cy="182" rx="15" ry="9" fill="#ffb3a0"/><ellipse cx="204" cy="182" rx="15" ry="9" fill="#ffb3a0"/><ellipse cx="116" cy="262" rx="24" ry="10" fill="#f5a623"/><ellipse cx="184" cy="262" rx="24" ry="10" fill="#f5a623"/>`},
 octopus:{name:"Octopus",unlock:12000,sx:1.34,sy:.5,rise:.55,ease:"cubic-bezier(.2,2.6,.3,1)",label:"Original cartoon octopus squishy character, wobbly",svg:`<ellipse cx="150" cy="260" rx="105" ry="13" fill="#d9c8f3"/><path d="M62 236 q-6 26 16 24 q20-2 14-24 M104 244 q-4 24 16 22 q18-2 14-22 M146 246 q-2 22 16 20 q16-2 14-20 M188 244 q0 22 18 18 q16-4 10-24" fill="#b388e8" stroke="#7a4fb5" stroke-width="5"/><path d="M56 226 Q48 116 150 104 Q252 116 244 226 Q244 246 220 246 L80 246 Q56 246 56 226Z" fill="#c49bf0" stroke="#7a4fb5" stroke-width="5"/><circle cx="98" cy="148" r="12" fill="#e2ccff"/><circle cx="206" cy="138" r="9" fill="#e2ccff"/><circle cx="150" cy="126" r="8" fill="#e2ccff"/>${face(116,184,192,212)}`},
 unicorn:{name:"Unicorn",unlock:16000,sx:1.28,sy:.54,rise:.44,ease:"cubic-bezier(.2,2.7,.3,1)",label:"Original cartoon unicorn squishy character, sparkly",svg:`<ellipse cx="150" cy="254" rx="98" ry="14" fill="#f3d9f3"/><path d="M76 150 Q40 190 62 244 Q84 214 92 176Z" fill="#ff8fc7"/><path d="M224 150 Q260 190 238 244 Q216 214 208 176Z" fill="#8fd0ff"/><path d="M150 40 L168 104 L132 104Z" fill="#ffd93c" stroke="#e0a81e" stroke-width="4" stroke-linejoin="round"/><path d="M138 74 h24 M134 90 h32" stroke="#e0a81e" stroke-width="4"/><path d="M92 128 L84 84 L128 108Z" fill="#fff" stroke="#e8a2c0" stroke-width="4" stroke-linejoin="round"/><path d="M208 128 L216 84 L172 108Z" fill="#fff" stroke="#e8a2c0" stroke-width="4" stroke-linejoin="round"/><ellipse cx="150" cy="190" rx="104" ry="70" fill="#fff" stroke="#e8a2c0" stroke-width="5"/><path d="M104 128 Q150 104 196 128 Q188 104 150 100 Q112 104 104 128Z" fill="#ffb3e2"/>${face(116,184,192,212)}<circle cx="150" cy="150" r="6" fill="#ffd93c"/>`},
 dragon:{name:"Dragon",unlock:22000,sx:1.3,sy:.52,rise:.5,ease:"cubic-bezier(.2,2.9,.3,1)",label:"Original cartoon dragon squishy character, legendary",svg:`<ellipse cx="150" cy="256" rx="102" ry="14" fill="#c8e8d9"/><path d="M70 168 Q18 138 26 84 Q66 96 88 132Z" fill="#7fd8c9" stroke="#2e8b7a" stroke-width="5" stroke-linejoin="round"/><path d="M230 168 Q282 138 274 84 Q234 96 212 132Z" fill="#7fd8c9" stroke="#2e8b7a" stroke-width="5" stroke-linejoin="round"/><path d="M104 116 L92 72 L132 98Z" fill="#ffd93c" stroke="#e0a81e" stroke-width="4" stroke-linejoin="round"/><path d="M196 116 L208 72 L168 98Z" fill="#ffd93c" stroke="#e0a81e" stroke-width="4" stroke-linejoin="round"/><ellipse cx="150" cy="192" rx="104" ry="68" fill="#8fe3b0" stroke="#2e8b7a" stroke-width="5"/><ellipse cx="150" cy="226" rx="52" ry="32" fill="#eaffd6"/><path d="M118 226 q32 14 64 0 M122 242 q28 12 56 0" fill="none" stroke="#7fc98f" stroke-width="4"/>${face(116,184,186,204)}<circle cx="138" cy="168" r="4" fill="#2e8b7a"/><circle cx="162" cy="168" r="4" fill="#2e8b7a"/>`},
 axolotl:{name:"Axolotl",unlock:2600,sx:1.3,sy:.52,rise:.55,ease:"cubic-bezier(.2,2.4,.3,1)",label:"Original cartoon axolotl squishy character",svg:`<ellipse cx="150" cy="254" rx="98" ry="14" fill="#f3d9e8"/><g stroke="#e5487d" stroke-width="11" stroke-linecap="round" fill="none"><path d="M72 150 Q36 138 30 108"/><path d="M66 182 Q30 182 20 156"/><path d="M228 150 Q264 138 270 108"/><path d="M234 182 Q270 182 280 156"/></g><ellipse cx="150" cy="194" rx="104" ry="66" fill="#ffb3d9" stroke="#e5487d" stroke-width="5"/><ellipse cx="150" cy="222" rx="56" ry="32" fill="#ffe3f1"/>${face(116,184,188,206)}`},
 mushroom:{name:"Mushroom",unlock:3900,sx:1.26,sy:.56,rise:.7,ease:"cubic-bezier(.25,1.8,.35,1)",label:"Original cartoon mushroom squishy character",svg:`<ellipse cx="150" cy="256" rx="92" ry="13" fill="#e8d9c8"/><path d="M96 196 L204 196 L192 252 Q150 264 108 252Z" fill="#fff3d6" stroke="#d9b98a" stroke-width="5" stroke-linejoin="round"/><path d="M44 198 Q40 104 150 96 Q260 104 256 198 Q200 176 150 190 Q100 176 44 198Z" fill="#e5484d" stroke="#b02a30" stroke-width="5" stroke-linejoin="round"/><circle cx="102" cy="138" r="17" fill="#fff"/><circle cx="196" cy="126" r="13" fill="#fff"/><circle cx="152" cy="158" r="10" fill="#fff"/>${face(122,178,222,236)}`},
 whale:{name:"Whale",unlock:5900,sx:1.34,sy:.5,rise:.85,ease:"cubic-bezier(.25,1.4,.35,1)",label:"Original cartoon whale squishy character",svg:`<ellipse cx="150" cy="256" rx="104" ry="13" fill="#cfe4f3"/><path d="M222 150 Q268 118 272 84 Q238 92 224 118 Q210 92 188 86 Q196 128 222 150Z" fill="#4a90d9" stroke="#2e6da8" stroke-width="5" stroke-linejoin="round"/><ellipse cx="142" cy="196" rx="112" ry="62" fill="#6bb3e8" stroke="#2e6da8" stroke-width="5"/><path d="M52 222 Q142 262 232 218 Q220 252 142 254 Q64 252 52 222Z" fill="#eaf6ff"/><path d="M118 132 q-8-22 6-34 M142 130 q0-24 14-34 M166 132 q8-22 22-28" fill="none" stroke="#a0e7ff" stroke-width="8" stroke-linecap="round"/>${face(96,162,192,210)}`},
 fox:{name:"Fox",unlock:8500,sx:1.3,sy:.52,rise:.42,ease:"cubic-bezier(.2,2.8,.3,1)",label:"Original cartoon fox squishy character",svg:`<ellipse cx="150" cy="254" rx="98" ry="14" fill="#f3d9b8"/><path d="M78 140 L62 66 L128 102Z" fill="#f08c2e" stroke="#c75b12" stroke-width="5" stroke-linejoin="round"/><path d="M222 140 L238 66 L172 102Z" fill="#f08c2e" stroke="#c75b12" stroke-width="5" stroke-linejoin="round"/><path d="M84 122 L76 88 L110 106Z" fill="#5a3a22"/><path d="M216 122 L224 88 L190 106Z" fill="#5a3a22"/><ellipse cx="150" cy="194" rx="106" ry="66" fill="#ffa04d" stroke="#c75b12" stroke-width="5"/><path d="M84 216 Q150 268 216 216 Q204 254 150 256 Q96 254 84 216Z" fill="#fff7e8"/>${face(116,184,188,206)}<ellipse cx="150" cy="222" rx="11" ry="8" fill="#33261a"/>`},
 jellyfish:{name:"Jellyfish",unlock:11700,sx:1.24,sy:.58,rise:.65,ease:"cubic-bezier(.2,2,.4,1)",label:"Original cartoon jellyfish squishy character",svg:`<ellipse cx="150" cy="262" rx="92" ry="12" fill="#d9e8f3"/><g fill="none" stroke="#ff8fc7" stroke-width="11" stroke-linecap="round"><path d="M84 210 q-10 26 4 44"/><path d="M122 218 q-8 24 4 40"/><path d="M160 218 q8 24-2 40"/><path d="M198 210 q12 24 2 44"/></g><path d="M52 212 Q44 104 150 98 Q256 104 248 212 Q214 192 182 208 Q150 192 118 208 Q86 192 52 212Z" fill="#ffb3e2" stroke="#e548a8" stroke-width="5" stroke-linejoin="round"/><circle cx="104" cy="146" r="12" fill="#ffd9f1"/><circle cx="198" cy="134" r="9" fill="#ffd9f1"/>${face(118,182,176,194)}`},
 robot:{name:"Robot",unlock:15600,sx:1.2,sy:.6,rise:.38,ease:"cubic-bezier(.2,2.6,.3,1)",label:"Original cartoon robot squishy character",svg:`<ellipse cx="150" cy="256" rx="94" ry="13" fill="#d8e2ea"/><path d="M150 96 V62" stroke="#7a8a99" stroke-width="8" stroke-linecap="round"/><circle cx="150" cy="52" r="14" fill="#e5484d" stroke="#b02a30" stroke-width="4"/><rect x="34" y="158" width="24" height="52" rx="12" fill="#a0b8c8" stroke="#5a7182" stroke-width="4"/><rect x="242" y="158" width="24" height="52" rx="12" fill="#a0b8c8" stroke="#5a7182" stroke-width="4"/><rect x="58" y="96" width="184" height="156" rx="42" fill="#cfe0ea" stroke="#5a7182" stroke-width="5"/><rect x="86" y="140" width="128" height="66" rx="30" fill="#26334d"/><circle cx="122" cy="168" r="13" fill="#7fe8ff"/><circle cx="178" cy="168" r="13" fill="#7fe8ff"/><path d="M128 192 h44" stroke="#7fe8ff" stroke-width="7" stroke-linecap="round"/><circle cx="102" cy="228" r="8" fill="#e5484d"/><circle cx="150" cy="228" r="8" fill="#ffd93c"/><circle cx="198" cy="228" r="8" fill="#8fe388"/>`},
 moonmoth:{name:"Moon Moth",unlock:28600,sx:1.28,sy:.54,rise:.5,ease:"cubic-bezier(.2,2.7,.3,1)",label:"Original cartoon moon moth squishy character",svg:`<ellipse cx="150" cy="256" rx="98" ry="13" fill="#e2d9f3"/><ellipse cx="76" cy="166" rx="52" ry="76" fill="#c9b8f3" stroke="#7a5fb5" stroke-width="5" transform="rotate(24 76 166)"/><ellipse cx="224" cy="166" rx="52" ry="76" fill="#c9b8f3" stroke="#7a5fb5" stroke-width="5" transform="rotate(-24 224 166)"/><circle cx="72" cy="150" r="15" fill="#ffe9a8"/><circle cx="228" cy="150" r="15" fill="#ffe9a8"/><ellipse cx="150" cy="196" rx="62" ry="66" fill="#f3ead9" stroke="#b59a6e" stroke-width="5"/><path d="M126 140 q-16-30-40-38 M174 140 q16-30 40-38" fill="none" stroke="#7a5fb5" stroke-width="7" stroke-linecap="round"/><path d="M168 108 a26 26 0 1 0 14 40 a32 32 0 1 1-14-40Z" fill="#ffd93c"/>${face(126,174,198,216)}`}

};
const RANKS=[[0,"Squish Rookie"],[50,"Squish Squeezer"],[120,"Squish Fan"],[250,"Squish Pro"],[400,"Squish Star"],[600,"Squish Champion"],[900,"Squish Hero"],[1300,"Squish Legend"],[1900,"Squish Master"],[2800,"Squish Grand Master"],[3600,"Squish Titan"],[4600,"Squish Wizard"],[5800,"Squish Royalty"],[7200,"Squish Monarch"],[9000,"Squish Mythic"],[11500,"Squish Celestial"],[15000,"Squish Cosmic"],[20000,"Squish Eternal"],[28000,"Squish Astral"],[42000,"Squish Infinite"]];
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem("squishlab2-"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("squishlab2-"+k,JSON.stringify(v));if(typeof markSaved==="function")markSaved()}catch(e){}}};

/* ===== v13.3: save persistence (Coco playtest 2026-12-13) =====
   Root cause of the "reset": progress lives in localStorage, which is
   PER-ORIGIN. squish-lab-pearl.vercel.app and the new shorter
   squishlab.vercel.app are different origins, so the new address
   started with empty storage even though no key ever changed
   (squishlab2- since v11). Fixes: (1) a backup snapshot that can
   only ever raise progress, restored automatically if the main save
   is ever lower; (2) export/import save codes so progress moves
   between addresses/devices; (3) visible auto-save indicator. */
const SAVE_PREFIX="squishlab2-";
function snapshotSave(){
 const out={};
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);
  if(k&&k.startsWith(SAVE_PREFIX)&&k!==SAVE_PREFIX+"backup")out[k.slice(SAVE_PREFIX.length)]=localStorage.getItem(k)}}catch(e){}
 return out;
}
function saveChecksum(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function exportSaveCode(){
 const payload=JSON.stringify({v:1,at:new Date().toISOString(),data:snapshotSave()});
 const b64=btoa(unescape(encodeURIComponent(payload))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 return "SQUISH1."+b64+"."+saveChecksum(payload);
}
function parseSaveCode(code){
 const m=String(code||"").trim().match(/^SQUISH1\.([A-Za-z0-9_-]+)\.([a-z0-9]+)$/);
 if(!m)throw new Error("That doesn't look like a Squish Lab save code (it should start with SQUISH1.).");
 const payload=decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/"))));
 if(saveChecksum(payload)!==m[2])throw new Error("Save code looks damaged or incomplete — copy the whole code and try again.");
 const obj=JSON.parse(payload);
 if(!obj||obj.v!==1||!obj.data||typeof obj.data!=="object")throw new Error("Save code is not a Squish Lab save.");
 return obj.data;
}
/* Merge, never lower: numbers take the max, unlock lists union. */
function mergeSaveData(incoming){
 const numKeys=["total","score","best","bestscore","coins","gems","submittedbest"];
 const cur=snapshotSave(),out={...cur};
 for(const [k,v] of Object.entries(incoming)){
  if(typeof v!=="string")continue;
  if(numKeys.includes(k)){
   const a=Number(JSON.parse(cur[k]??"0"))||0,b=Number(JSON.parse(v))||0;
   out[k]=JSON.stringify(Math.max(a,b));
  }else if(k==="enemy"){
   try{const a=JSON.parse(cur[k]||"{}"),b=JSON.parse(v);
    const defeated=[...new Set([...(a.defeated||[]),...(b.defeated||[])])];
    const damageByIdx={...(a.damageByIdx||{})};
    for(const [i,d] of Object.entries(b.damageByIdx||{}))damageByIdx[i]=Math.max(damageByIdx[i]||0,d||0);
    defeated.forEach(i=>delete damageByIdx[i]);
    out[k]=JSON.stringify({...b,...a,defeated,damageByIdx,bg:a.bg||b.bg||"cream"});
   }catch(e){out[k]=v}
  }else if(k==="shop"){
   try{const a=JSON.parse(cur[k]||"{}"),b=JSON.parse(v);
    const union=(x,y)=>[...new Set([...(x||[]),...(y||[])])];
    const redeemed=[...(a.redeemed||[])];
    (b.redeemed||[]).forEach(r=>{if(!redeemed.some(x=>x.product===r.product&&x.key===r.key))redeemed.push(r)});
    out[k]=JSON.stringify({...b,...a,owned:union(a.owned,b.owned),
     entitlements:union(a.entitlements,b.entitlements),redeemed,
     equippedSkin:a.equippedSkin||b.equippedSkin||null});
   }catch(e){out[k]=v}
  }else if(k==="charcounts"){
   try{const a=JSON.parse(cur[k]||"{}"),b=JSON.parse(v),o={...a};
    for(const [c,n] of Object.entries(b))o[c]=Math.max(o[c]||0,n||0);
    out[k]=JSON.stringify(o);
   }catch(e){out[k]=v}
  }else if(!(k in out)||k==="username"||k==="loadoutchar"||k==="act"){
   out[k]=v;
  }
 }
 return out;
}
function writeSaveData(data){
 try{for(const [k,v] of Object.entries(data))localStorage.setItem(SAVE_PREFIX+k,v)}catch(e){}
}
function importSaveCode(code){
 const data=parseSaveCode(code);
 writeSaveData(mergeSaveData(data));
 writeBackup();
 return true;
}
function writeBackup(){
 try{
  const snap=snapshotSave(),totalNow=Number(JSON.parse(snap.total??"0"))||0;
  const prev=JSON.parse(localStorage.getItem(SAVE_PREFIX+"backup")||"null");
  const prevTotal=prev?Number(JSON.parse(prev.data?.total??"0"))||0:0;
  if(totalNow>=prevTotal)
   localStorage.setItem(SAVE_PREFIX+"backup",JSON.stringify({at:new Date().toISOString(),data:snap}));
 }catch(e){}
}
/* If the main save is ever LOWER than the backup (cleared storage,
   bad migration), restore the higher one before anything reads it. */
(function restoreBackupIfHigher(){
 try{
  const backup=JSON.parse(localStorage.getItem(SAVE_PREFIX+"backup")||"null");
  if(!backup||!backup.data)return;
  const mainTotal=Number(JSON.parse(localStorage.getItem(SAVE_PREFIX+"total")??"0"))||0;
  const backupTotal=Number(JSON.parse(backup.data.total??"0"))||0;
  if(backupTotal>mainTotal)writeSaveData(mergeSaveData(backup.data));
 }catch(e){}
})();
let saveIndicatorTimer=null,lastMarkSaved=0;
function markSaved(){
 const now=Date.now();if(now-lastMarkSaved<1000)return;lastMarkSaved=now;
 const els=document.querySelectorAll(".savestatus");
 if(!els.length)return;
 const t=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
 els.forEach(el=>el.textContent=`💾 Progress auto-saved on this device · ${t}`);
 clearTimeout(saveIndicatorTimer);
}
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let current="dumpling",golden=false,activePointer=null,keyHeld=false,lastHaptic=0,lastPickerPaint=0;
let total=store.get("total",0),score=store.get("score",0),best=store.get("best",0),bestScore=store.get("bestscore",0);
let streak=0,last=0,meter=0,goldenTimer=0,lastAnnounce=0;
let charCounts=store.get("charcounts",{});
const localDay=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=localDay();
let daily=store.get("daily",{date:today,n:0,goalMet:false});
if(daily.date!==today)daily={date:today,n:0,goalMet:false};
let dayStreak=store.get("daystreak",{last:"",n:0});
/* ===== v12: enemies, backgrounds, live scoreboard =====
   Every squish deals its points as damage to the current enemy.
   Defeat an enemy -> unlock its character AND its background.
   New characters also unlock at their total-squish threshold, so
   returning players keep everything (squishlab2- keys unchanged). */
const ENEMIES=[
 {act:1,name:"Grumblet",hp:750,char:"bunny",bg:"meadow",color:"#8a9a5b",dark:"#5c6b3c",horn:"#e8d28a"},
 {act:1,name:"Sourpuss",hp:1800,char:"cat",bg:"sunset",color:"#c97b4a",dark:"#8a4a24",horn:"#ffe0b8"},
 {act:1,name:"Bitter Bean",hp:3500,char:"avocado",bg:"candy",color:"#7a5c3e",dark:"#4e3822",horn:"#cdeea6"},
 {act:1,name:"Crumb King",hp:6500,char:"donut",bg:"ocean",color:"#b08a5a",dark:"#7a5a34",horn:"#ff8fc7"},
 {act:1,name:"Frostbite",hp:11000,char:"penguin",bg:"snow",color:"#6b8cae",dark:"#3d5a78",horn:"#dff2ff"},
 {act:1,name:"Inkblot",hp:18000,char:"octopus",bg:"night",color:"#5b4a8a",dark:"#382a5c",horn:"#b388e8"},
 {act:1,name:"Gloomhorn",hp:30000,char:"unicorn",bg:"rainbow",color:"#8a5a7a",dark:"#5c3850",horn:"#ffd93c"},
 {act:1,name:"Embermaw",hp:50000,char:"dragon",bg:"galaxy",color:"#a63d2e",dark:"#6e2418",horn:"#ffb26b"},
 {act:2,name:"Brambleback",hp:1000,char:"axolotl",bg:"forest",color:"#4e7d3a",dark:"#2e4d22",horn:"#ffb3d9"},
 {act:2,name:"Capcrusher",hp:2400,char:"mushroom",bg:null,color:"#a63d4e",dark:"#6e2434",horn:"#fff3d6"},
 {act:2,name:"Tide Tyrant",hp:4600,char:"whale",bg:"coral",color:"#2e6da8",dark:"#1a4266",horn:"#a0e7ff"},
 {act:2,name:"Vexfire",hp:8500,char:"fox",bg:null,color:"#c75b12",dark:"#7a3808",horn:"#ffd9a8"},
 {act:2,name:"Stingstorm",hp:14500,char:"jellyfish",bg:null,color:"#8a4fb5",dark:"#552e73",horn:"#ffb3e2"},
 {act:2,name:"Rustjaw",hp:23500,char:"robot",bg:null,color:"#7a6a5a",dark:"#4a3e32",horn:"#cfe0ea"},
 {act:2,name:"Gloomspire",hp:39000,char:null,bg:"aurora",color:"#3a4a7d",dark:"#222e4d",horn:"#8fe8c9"},
 {act:2,name:"Voidmaw",hp:65000,char:"moonmoth",bg:"crystal",color:"#2a1a4d",dark:"#150a2e",horn:"#c9b8f3"}
];
const BACKGROUNDS=[
 {id:"cream",name:"Cream Dream",unlock:null},
 {id:"meadow",name:"Meadow",unlock:"Grumblet"},
 {id:"sunset",name:"Sunset",unlock:"Sourpuss"},
 {id:"candy",name:"Candy Shop",unlock:"Bitter Bean"},
 {id:"ocean",name:"Ocean",unlock:"Crumb King"},
 {id:"snow",name:"Snow Day",unlock:"Frostbite"},
 {id:"night",name:"Starry Night",unlock:"Inkblot"},
 {id:"rainbow",name:"Rainbow",unlock:"Gloomhorn"},
 {id:"galaxy",name:"Galaxy",unlock:"Embermaw"},
 {id:"forest",name:"Enchanted Forest",unlock:"Brambleback"},
 {id:"coral",name:"Coral Reef",unlock:"Tide Tyrant"},
 {id:"aurora",name:"Aurora Sky",unlock:"Gloomspire"},
 {id:"crystal",name:"Crystal Cave",unlock:"Voidmaw"},
 {id:"bubblegum",name:"Bubblegum Pop",unlock:"Shop"},
 {id:"mintchip",name:"Mint Chip",unlock:"Shop"},
 {id:"lava",name:"Lava Lamp",unlock:"Shop"},
 {id:"royal",name:"Royal Velvet",unlock:"Shop"}
];
let enemyState=store.get("enemy",{defeated:[],damage:0,bg:"cream"});
if(!Array.isArray(enemyState.defeated))enemyState={defeated:[],damage:0,bg:"cream"};
enemyState.defeated=[...new Set(enemyState.defeated.filter(i=>Number.isInteger(i)&&i>=0&&i<ENEMIES.length))];
if(typeof enemyState.bg!=="string")enemyState.bg="cream";
if(!enemyState.damageByIdx||typeof enemyState.damageByIdx!=="object"||Array.isArray(enemyState.damageByIdx)){
 /* v12 -> v13 migration: the old single damage number belonged to the
    first undefeated enemy. Nothing is reset. */
 enemyState.damageByIdx={};
 const cur=ENEMIES.findIndex((e,j)=>!enemyState.defeated.includes(j));
 if(cur>=0&&enemyState.damage>0)enemyState.damageByIdx[cur]=enemyState.damage;
}
function saveEnemy(){
 const cur=ENEMIES.findIndex((e,j)=>!enemyState.defeated.includes(j));
 enemyState.damage=cur>=0?(enemyState.damageByIdx[cur]||0):0; /* v12 rollback compat */
 store.set("enemy",enemyState);
}
/* v13.3 Act 2 rescale: damage already dealt past the new lower HP
   counts as a defeat (unlock kept, nothing lost). */
ENEMIES.forEach((e,i)=>{
 if((enemyState.damageByIdx[i]||0)>=e.hp&&!enemyState.defeated.includes(i)){
  enemyState.defeated.push(i);delete enemyState.damageByIdx[i];
 }
});
const enemyUnlocked=new Set(ENEMIES.filter((e,i)=>enemyState.defeated.includes(i)&&e.char).map(e=>e.char));

/* ===== v13: Act 2, Squish Coins, Star Gems, shop, license redeem =====
   COMPAT: every v12 squishlab2- key keeps its meaning. New state uses
   NEW keys only (coins, gems, shop, act). enemyState.defeated keeps
   v12 indices 0-7 for Act 1; Act 2 appends 8-15. Old single-number
   enemyState.damage migrates into damageByIdx for the enemy the
   returning player was fighting, and `damage` stays synced to the
   first undefeated enemy so a rollback to v12 loses nothing.
   Money rules (research-ingame-currency.md + parent directive):
   Coins are EARN-ONLY, never sold. Star Gems are parent-gated,
   plain-dollar packs, cosmetics only, never pay-to-win, no loot
   boxes / random rewards. Every gem item is a named item. */
const SHOP_PRODUCTS={
 /* v13.1: packs published on Gumroad 2026-12-13 with license keys
    enabled; buy buttons live behind the grown-ups gate. */
 allUnlock:{label:"All-Unlock Pack",priceUsd:5,gems:0,allUnlock:true,
  blurb:"Every character and background, unlocked forever on this device.",
  gumroadUrl:"https://dsquared2.gumroad.com/l/fbhryx",productId:"IZ5OkSuDjuSQenQ7iyDSXg=="},
 familyBundle:{label:"Family Bundle",priceUsd:9,gems:300,allUnlock:true,
  blurb:"All-Unlock Pack + 300 Star Gems for skins and premium looks.",
  gumroadUrl:"https://dsquared2.gumroad.com/l/sydnvu",productId:"t8V8Z5-jm21LXkGe1ozG5g=="},
 gems100:{label:"100 Star Gems",priceUsd:2.99,gems:100,
  blurb:"100 Star Gems for premium characters, skins and backgrounds.",
  gumroadUrl:"https://dsquared2.gumroad.com/l/bzfzzy",productId:"njbTchHysmDyEjbNa-dUIQ=="},
 gems300:{label:"300 Star Gems",priceUsd:6.99,gems:300,
  blurb:"300 Star Gems — enough for a premium character plus skins.",
  gumroadUrl:"https://dsquared2.gumroad.com/l/ovxubo",productId:"dRnStBFDqhJrTJy4q-0X3Q=="},
 gems800:{label:"800 Star Gems",priceUsd:14.99,gems:800,
  blurb:"800 Star Gems — the whole premium shelf, with gems to spare.",
  gumroadUrl:"https://dsquared2.gumroad.com/l/idrmdi",productId:"BdvML9Lo9siiB4pyZY8eUw=="}
};
/* Premium characters: same squish physics, special looks. Cosmetic
   only — same points, same damage as every other character. */
CHARS.crystal={...CHARS.dumpling,name:"Crystal Dumpling",unlock:Infinity,premium:50,
 filter:"hue-rotate(150deg) saturate(1.8) brightness(1.12)",accessory:"💎",
 label:"Original crystal dumpling squishy character, premium look"};
CHARS.nebula={...CHARS.octopus,name:"Nebula Octopus",unlock:Infinity,premium:100,
 filter:"hue-rotate(40deg) saturate(2) brightness(.92)",accessory:"🌌",
 label:"Original nebula octopus squishy character, premium look"};
CHARS.goldendragon={...CHARS.dragon,name:"Golden Dragon",unlock:Infinity,premium:150,
 filter:"sepia(.9) saturate(2.4) hue-rotate(-12deg) brightness(1.08)",accessory:"👑",
 label:"Original golden dragon squishy character, premium look"};
const SKINS=[
 {id:"skin-golden-dumpling",name:"Golden Dumpling skin",char:"dumpling",currency:"coins",price:12,filter:"sepia(.85) saturate(2.2) hue-rotate(-10deg)",accessory:"✨"},
 {id:"skin-berry-butter",name:"Berry Butter skin",char:"butter",currency:"coins",price:8,filter:"hue-rotate(300deg) saturate(1.5)",accessory:"🍓"},
 {id:"skin-lava-cheese",name:"Lava Cheese skin",char:"cheese",currency:"coins",price:10,filter:"hue-rotate(-28deg) saturate(2)",accessory:"🌋"},
 {id:"skin-mint-frog",name:"Mint Frog skin",char:"frog",currency:"coins",price:9,filter:"hue-rotate(70deg) saturate(1.4)",accessory:"🍃"},
 {id:"skin-sunset-peach",name:"Sunset Peach skin",char:"peach",currency:"coins",price:14,filter:"hue-rotate(-32deg) saturate(1.9)",accessory:"🌅"},
 {id:"skin-midnight-panda",name:"Midnight Panda skin",char:"panda",currency:"coins",price:16,filter:"invert(.82) hue-rotate(190deg)",accessory:"🌙"},
 {id:"skin-bubblegum-cat",name:"Bubblegum Cat skin",char:"cat",currency:"coins",price:18,filter:"hue-rotate(310deg) saturate(1.8)",accessory:"🫧"},
 {id:"skin-frost-penguin",name:"Frost Penguin skin",char:"penguin",currency:"coins",price:20,filter:"hue-rotate(150deg) saturate(1.7) brightness(1.1)",accessory:"❄️"},
 {id:"skin-rainbow-unicorn",name:"Rainbow Unicorn skin",char:"unicorn",currency:"gems",price:40,filter:"hue-rotate(120deg) saturate(2.2)",accessory:"🌈"},
 {id:"skin-galaxy-dragon",name:"Galaxy Dragon skin",char:"dragon",currency:"gems",price:60,filter:"hue-rotate(210deg) saturate(2) brightness(.95)",accessory:"🪐"},
 {id:"skin-party-hat",name:"Party Hat (any squishy)",char:null,currency:"coins",price:6,filter:"",accessory:"🥳"},
 {id:"skin-cool-shades",name:"Cool Shades (any squishy)",char:null,currency:"coins",price:7,filter:"saturate(1.25)",accessory:"🕶️"},
 {id:"skin-flower-crown",name:"Flower Crown (any squishy)",char:null,currency:"gems",price:25,filter:"saturate(1.35) brightness(1.05)",accessory:"🌸"},
 {id:"skin-rocket-boost",name:"Rocket Boost (any squishy)",char:null,currency:"gems",price:35,filter:"hue-rotate(18deg) saturate(1.6)",accessory:"🚀"}
];
const SHOP_BACKGROUNDS=[
 {id:"bubblegum",name:"Bubblegum Pop background",currency:"coins",price:16},
 {id:"mintchip",name:"Mint Chip background",currency:"coins",price:20},
 {id:"lava",name:"Lava Lamp background",currency:"gems",price:45},
 {id:"royal",name:"Royal Velvet background",currency:"gems",price:70}
];
const SHOP_ITEMS=[
 ...Object.entries(CHARS).filter(([,c])=>c.premium).map(([key,c])=>(
  {id:"char:"+key,kind:"characters",name:c.name+" character",char:key,currency:"gems",price:c.premium})),
 ...SKINS.map(s=>({id:s.id,kind:"skins",name:s.name,char:s.char,currency:s.currency,price:s.price})),
 ...SHOP_BACKGROUNDS.map(b=>({id:"bg:"+b.id,kind:"backgrounds",name:b.name,bg:b.id,currency:b.currency,price:b.price}))
];
/* --- wallet + shop state (new keys; absent = fresh, never resets old) --- */
let coins=store.get("coins",null);
if(coins===null){ /* returning-player welcome grant, once */
 coins=total>0?Math.min(50,Math.max(1,Math.floor(total/200))):0;
 store.set("coins",coins);
 if(total>0)setTimeout(()=>celebrate(`Welcome back! ${coins} Squish Coins added — spend them in the shop 🪙`),600);
}
let gems=store.get("gems",0);
let shopState=store.get("shop",{owned:[],equippedSkin:null,entitlements:[],redeemed:[]});
if(!Array.isArray(shopState.owned))shopState={owned:[],equippedSkin:null,entitlements:[],redeemed:[]};
/* v13.3 coin economy rescale (Coco: 1 coin per 200 squishes, was
   1 per squish). Convert existing balances at the same 200:1 rate,
   once, so prices (now 6-20 coins) stay meaningful. */
if(!store.get("coinrescale",false)){
 if(coins>0)coins=Math.ceil(coins/200);
 store.set("coinrescale",true);saveWallet();
}
let selectedAct=store.get("act",1)===2?2:1;
if(selectedAct===2&&!act2Unlocked())selectedAct=1;
function saveWallet(){store.set("coins",coins);store.set("gems",gems);store.set("shop",shopState)}
function hasAllUnlock(){return shopState.entitlements.includes("allUnlock")||shopState.entitlements.includes("familyBundle")}
function ownsItem(id){
 if(shopState.owned.includes(id))return true;
 if(hasAllUnlock()&&(id.startsWith("char:")||id.startsWith("bg:")))return true;
 return false;
}
/* --- aggregate-only funnel analytics (no names, no keys, no ids) --- */
function track(event,data){
 try{
  if(typeof window!=="undefined"&&typeof window.va==="function")
   window.va("event",{name:event,data:data||{}});
  if(typeof window!=="undefined"&&Array.isArray(window.dataLayer))
   window.dataLayer.push({event:"squishlab_"+event,...(data||{})});
 }catch(e){}
}
function earnCoins(n,why){
 if(!(n>0))return;coins+=n;saveWallet();
 if(why&&why!=="squish")track("coin_earn",{why,amount:n});
 ["coins","setupcoins","shopcoins"].forEach(id=>{if($(id))$(id).textContent=coins.toLocaleString()});
}
function spend(currency,amount){
 if(currency==="coins"){if(coins<amount)return false;coins-=amount}
 else{if(gems<amount)return false;gems-=amount}
 saveWallet();return true;
}
/* --- deterministic rotation: same featured shelf for everyone --- */
function seedHash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function seededShuffle(arr,seedStr){
 const a=[...arr];let s=seedHash(seedStr);
 const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
/* Season 1 catalog: 18 items. Exactly 3 rotate onto the daily
   shelf (Coco 2026-12-13); the rest of the season stays in the
   full catalog below, so nothing is ever pressure-locked. */
const SEASON1_IDS=["char:crystal","char:nebula","char:goldendragon",
 "skin-golden-dumpling","skin-berry-butter","skin-lava-cheese","skin-mint-frog",
 "skin-sunset-peach","skin-midnight-panda","skin-bubblegum-cat","skin-frost-penguin",
 "skin-rainbow-unicorn","skin-galaxy-dragon","skin-party-hat","skin-cool-shades",
 "bg:bubblegum","bg:mintchip","bg:lava"];
const SEASON_ITEMS=SHOP_ITEMS.filter(i=>SEASON1_IDS.includes(i.id));
function rotationFor(date){
 const d=date||new Date();
 const day=localDay(d);
 const daily=seededShuffle(SEASON_ITEMS,"season1-daily-"+day).slice(0,3);
 const featured=daily.map(i=>({...i,rotation:"daily",price:Math.max(1,Math.round(i.price*.8))}));
 const nextMidnight=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);
 return{day,season:1,seasonSize:SEASON_ITEMS.length,featured,nextMidnight:nextMidnight.toISOString()};
}
function featuredPrice(item){
 const f=rotationFor().featured.find(x=>x.id===item.id);
 return f?{price:f.price,rotation:f.rotation}:null;
}
/* --- buying / equipping (cosmetics only) --- */
function buyItem(id){
 const base=SHOP_ITEMS.find(i=>i.id===id);if(!base)return{ok:false,error:"Unknown item"};
 if(ownsItem(id))return{ok:false,error:"Already owned"};
 const deal=featuredPrice(base),price=deal?deal.price:base.price;
 if(!spend(base.currency,price))
  return{ok:false,error:base.currency==="coins"
   ?`Not enough Squish Coins yet — squish, beat enemies and finish the quiz to earn more.`
   :`Not enough Star Gems — a grown-up can get a gem pack in the Gems tab.`};
 shopState.owned.push(id);saveWallet();
 track(base.currency==="coins"?"coin_spend":"gem_spend",{item:id,kind:base.kind,price});
 if(base.kind==="skins")equipSkin(id);
 if(base.kind==="backgrounds"){enemyState.bg=base.bg;saveEnemy();applyBackground();renderBackgrounds()}
 if(base.kind==="characters"&&isUnlocked(base.char))setChar(base.char);
 render();renderShop();refreshPicker();renderSetupSkins();renderBackgrounds();
 celebrate(`Unlocked: ${base.name}! 🎉`);
 return{ok:true,price,currency:base.currency};
}
function equipSkin(id){
 shopState.equippedSkin=id;saveWallet();
 const skin=SKINS.find(s=>s.id===id);
 if(skin&&skin.char&&isUnlocked(skin.char))setChar(skin.char);else applySkin();
 renderShop();renderSetupSkins();
}
function applySkin(){
 const svg=$("squishy"),acc=$("skinaccessory");
 if(!svg){renderSetupPreview();return}
 const c=CHARS[current];
 const skin=SKINS.find(s=>s.id===shopState.equippedSkin&&(!s.char||s.char===current));
 const filter=(c&&c.filter)||(skin&&skin.filter)||"";
 svg.style.filter=filter;
 if(acc)acc.textContent=(c&&c.accessory)||(skin&&skin.accessory)||"";
 renderSetupPreview();
}
/* --- Act 2 gate: finish Act 1 (defeat Embermaw) to enter. Players who
   already progressed in Act 2 under the old gate keep access. --- */
function act2Unlocked(){return enemyState.defeated.includes(7)||enemyState.defeated.some(i=>i>=8)||Object.entries(enemyState.damage||{}).some(([i,d])=>Number(i)>=8&&d>0)}
function actEnemies(act){return ENEMIES.map((e,i)=>({...e,idx:i})).filter(e=>e.act===act)}
function renderActBar(){
 const bar=$("actbar");if(!bar)return;
 const a1=actEnemies(1).filter(e=>enemyState.defeated.includes(e.idx)).length;
 const a2=actEnemies(2).filter(e=>enemyState.defeated.includes(e.idx)).length;
 const unlocked=act2Unlocked();
 bar.innerHTML="";
 const mk=(act,label,sub)=>{
  const b=document.createElement("button");b.type="button";
  b.className="actbtn"+(selectedAct===act?" active":"")+((act===2&&!unlocked)?" locked":"");
  b.innerHTML=`<span class="acttitle">${label}</span><small>${sub}</small>`;
  b.setAttribute("aria-pressed",String(selectedAct===act));
  b.addEventListener("click",()=>selectAct(act));
  bar.append(b);
 };
 mk(1,"⚔️ Act 1",`${a1}/8 defeated`);
 mk(2,unlocked?"🌌 Act 2":"🔒 Act 2 preview",
    unlocked?`${a2}/8 defeated · HP 1k–65k`
            :`finish Act 1 — defeat Embermaw to enter (${a1}/8 defeated)`);
}
function selectAct(act){
 if(act===2&&!act2Unlocked()){
  track("act2_preview",{total});
  const names=actEnemies(2).map(e=>`${e.name} (${e.hp.toLocaleString()} HP)`).join(", ");
  const msg=`🔒 Act 2 is locked: ${names}. Finish Act 1 by defeating Embermaw (the final Act 1 enemy) to enter — new characters and backgrounds inside!`;
  if($("unlockmsg"))$("unlockmsg").textContent=msg;
  celebrate("🔒 Act 2 locked — finish Act 1 and defeat Embermaw to enter! 🌌");
  return false;
 }
 selectedAct=act;store.set("act",act);
 if(act===2)track("act2_enter",{total});
 renderActBar();renderEnemy();renderSetupPreview();
 return true;
}
/* --- parent gate: press-and-hold + grown-up math, 10-minute session --- */
let parentGateUntil=0;
try{parentGateUntil=Number(sessionStorage.getItem("squishlab2-parentgate")||0)}catch(e){}
const parentGateOpen=()=>Date.now()<parentGateUntil;
let gateAnswer=null,gateHoldTimer=null;
function openParentGate(onPass){
 track("parent_gate_open",{});
 const sheet=$("parentsheet");if(!sheet)return;
 const a=6+Math.floor(Math.random()*7),b=6+Math.floor(Math.random()*7);
 gateAnswer=a*b;
 $("gatequestion").textContent=`Grown-ups only: what is ${a} × ${b}?`;
 $("gateanswer").value="";$("gatemsg").textContent="";
 const hold=$("gatehold");if(hold){hold.disabled=false;hold.textContent="Press and hold (grown-ups)"}
 sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add("show"));
 sheet._onPass=onPass||null;
}
function closeParentGate(){
 const sheet=$("parentsheet");if(!sheet)return;
 sheet.classList.remove("show");sheet.hidden=true;
}
function passParentGate(){
 parentGateUntil=Date.now()+10*60*1000;
 try{sessionStorage.setItem("squishlab2-parentgate",String(parentGateUntil))}catch(e){}
 track("parent_gate_pass",{});
 const cb=$("parentsheet")&&$("parentsheet")._onPass;
 closeParentGate();renderShop();
 if(cb)cb();
}
/* --- Gumroad license verify / redeem / restore --- */
async function verifyLicense(productKey,licenseKey,fetchFn){
 const product=SHOP_PRODUCTS[productKey];
 if(!product||!product.productId||product.productId==="TODO_PRODUCT_ID")
  return{ok:false,error:"not-configured"};
 const doFetch=fetchFn||fetch;
 const body=new URLSearchParams({product_id:product.productId,
  license_key:String(licenseKey||"").trim(),increment_uses_count:"false"});
 let res,data;
 try{
  res=await doFetch("https://api.gumroad.com/v2/licenses/verify",
   {method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString()});
  data=await res.json().catch(()=>({}));
 }catch(e){return{ok:false,error:"network"}}
 if(!data||data.success!==true)return{ok:false,error:"invalid"};
 const purchase=data.purchase||{};
 if(purchase.refunded||purchase.disputed||purchase.chargebacked)
  return{ok:false,error:"refunded"};
 return{ok:true,uses:data.uses,purchase};
}
function grantProduct(productKey,licenseKey){
 const product=SHOP_PRODUCTS[productKey];if(!product)return{ok:false};
 const key=String(licenseKey||"").trim();
 const already=shopState.redeemed.some(r=>r.product===productKey&&r.key===key);
 if(!already){
  shopState.redeemed.push({product:productKey,key,at:new Date().toISOString()});
  if(product.gems)gems+=product.gems;
 }
 if(!shopState.entitlements.includes(productKey))shopState.entitlements.push(productKey);
 saveWallet();
 return{ok:true,already,gemsGranted:already?0:(product.gems||0)};
}
async function redeemLicense(licenseKey,fetchFn){
 const key=String(licenseKey||"").trim();
 if(key.length<8)return{ok:false,error:"Enter the license key from the Gumroad email."};
 const configured=Object.keys(SHOP_PRODUCTS)
  .filter(k=>SHOP_PRODUCTS[k].productId&&SHOP_PRODUCTS[k].productId!=="TODO_PRODUCT_ID");
 if(!configured.length)
  return{ok:false,error:"Packs are not live yet — redeem opens when the shop launches."};
 let sawRefunded=false;
 for(const productKey of configured){
  const v=await verifyLicense(productKey,key,fetchFn);
  if(v.ok){
   const g=grantProduct(productKey,key);
   track("redeem_success",{product:productKey,already:g.already});
   render();renderShop();refreshPicker();renderBackgrounds();
   return{ok:true,product:productKey,...g};
  }
  if(v.error==="refunded")sawRefunded=true;
 }
 track("redeem_fail",{refunded:sawRefunded});
 return{ok:false,error:sawRefunded
  ?"That purchase was refunded or disputed, so the key no longer unlocks. Grown-ups: contact us via Gumroad if that looks wrong."
  :"That key didn't match a Squish Lab pack. Check for extra spaces and try again."};
}
/* --- shop UI --- */
let shopTab="characters",shopTimer=null;
function itemPreview(item){
 if(item.kind==="backgrounds")return`<span class="shopswatch" data-bg="${item.bg}" aria-hidden="true"></span>`;
 const charKey=item.char||"dumpling",c=CHARS[charKey];
 const skin=SKINS.find(s=>s.id===item.id);
 const filter=(c&&c.filter)||(skin&&skin.filter)||"";
 const acc=(c&&c.accessory)||(skin&&skin.accessory)||"";
 return`<span class="shopart" aria-hidden="true"><svg viewBox="0 0 300 300" style="filter:${filter}">${c.svg}</svg>${acc?`<span class="shopacc">${acc}</span>`:""}</span>`;
}
function priceLabel(item,price){
 return item.currency==="coins"?`🪙 ${price.toLocaleString()} coins`:`💎 ${price.toLocaleString()} Star Gems`;
}
function shopCard(item){
 const deal=featuredPrice(item),price=deal?deal.price:item.price;
 const owned=ownsItem(item.id);
 const afford=item.currency==="coins"?coins>=price:gems>=price;
 const equipped=item.kind==="skins"&&shopState.equippedSkin===item.id;
 const card=document.createElement("div");card.className="shopcard";
 card.innerHTML=`${itemPreview(item)}
  <p class="shopname">${item.name}</p>
  <p class="shopdeal">${deal?`⭐ Season 1 daily deal · was ${priceLabel(item,item.price)}`:""}</p>
  <p class="shopprice">${owned?"Owned ✓":priceLabel(item,price)}</p>`;
 const btn=document.createElement("button");btn.type="button";btn.className="shopbuy";
 if(owned&&item.kind==="skins"){btn.textContent=equipped?"Equipped ✓":"Equip";btn.disabled=equipped;
  btn.addEventListener("click",()=>equipSkin(item.id))}
 else if(owned&&item.kind==="backgrounds"){btn.textContent=enemyState.bg===item.bg?"In use ✓":"Use background";
  btn.disabled=enemyState.bg===item.bg;
  btn.addEventListener("click",()=>{enemyState.bg=item.bg;saveEnemy();applyBackground();renderBackgrounds();renderShop()})}
 else if(owned){btn.textContent="Play as this";btn.addEventListener("click",()=>{if(isUnlocked(item.char)){setChar(item.char);closeShop()}})}
 else{btn.textContent=afford?`Buy for ${priceLabel(item,price)}`:`Need ${priceLabel(item,price)}`;
  btn.classList.toggle("cantafford",!afford);
  btn.addEventListener("click",()=>{
   const r=buyItem(item.id);
   if(!r.ok&&$("shopmsg"))$("shopmsg").textContent=r.error;
   else if($("shopmsg"))$("shopmsg").textContent=`${item.name} unlocked! 🎉`;
  })}
 card.append(btn);return card;
}
function renderShop(){
 const grid=$("shopgrid");if(!grid)return;
 if($("shopcoins"))$("shopcoins").textContent=coins.toLocaleString();
 if($("shopgems"))$("shopgems").textContent=gems.toLocaleString();
 document.querySelectorAll(".shoptab").forEach(t=>{
  t.classList.toggle("active",t.dataset.tab===shopTab);
  t.setAttribute("aria-selected",String(t.dataset.tab===shopTab));
 });
 grid.innerHTML="";
 if(shopTab==="gems"){renderGemsTab(grid);return}
 const rot=rotationFor();
 const head=document.createElement("div");head.className="shoprot";
 head.innerHTML=`<p>⭐ <strong>Season 1 daily shelf</strong> — 3 of 18 season items rotate in each day at 20% off, same for everyone. New shelf in <strong id="shopcountdown">…</strong>. Everything else stays in the shop below — no pressure, no disappearing items.</p>`;
 grid.append(head);
 const feat=document.createElement("div");feat.className="shoprow";
 rot.featured.filter(i=>i.kind===shopTab).forEach(i=>{
  const base=SHOP_ITEMS.find(x=>x.id===i.id);if(base)feat.append(shopCard(base))});
 if(feat.children.length)grid.append(feat);
 else{const p=document.createElement("p");p.className="shopnone";
  p.textContent="No rotating deal in this tab today — the full shelf is below.";grid.append(p)}
 const all=document.createElement("div");all.className="shoprow";
 SHOP_ITEMS.filter(i=>i.kind===shopTab&&!rot.featured.some(f=>f.id===i.id)).forEach(i=>all.append(shopCard(i)));
 grid.append(all);
 tickShopCountdown();
}
function tickShopCountdown(){
 const el=$("shopcountdown");if(!el)return;
 const ms=new Date(rotationFor().nextMidnight)-Date.now();
 const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
 el.textContent=`${h}h ${String(m).padStart(2,"0")}m ${String(s).padStart(2,"0")}s`;
}
function renderGemsTab(grid){
 const intro=document.createElement("div");intro.className="shoprot";
 intro.innerHTML=`<p>💎 <strong>Star Gems are for grown-ups to buy.</strong> Plain dollars, one-time packs, no subscription, no loot boxes, no random rewards — gems only buy named cosmetic looks. They never make you stronger or change leaderboard scores. Squish Coins are always free to earn by playing.</p>`;
 grid.append(intro);
 const row=document.createElement("div");row.className="shoprow";
 Object.entries(SHOP_PRODUCTS).forEach(([key,p])=>{
  const card=document.createElement("div");card.className="shopcard packcard";
  const live=p.gumroadUrl&&p.gumroadUrl!=="TODO_URL";
  card.innerHTML=`<span class="shopart packart" aria-hidden="true">${p.allUnlock?"🏆":"💎"}</span>
   <p class="shopname">${p.label}</p><p class="shopblurb">${p.blurb}</p>
   <p class="shopprice">$${p.priceUsd.toFixed(2)}${p.gems?` · ${p.gems} Star Gems`:""} · one-time</p>`;
  const btn=document.createElement("button");btn.type="button";btn.className="shopbuy";
  if(!live){btn.textContent="Coming soon";btn.disabled=true}
  else if(!parentGateOpen()){btn.textContent="🔒 For grown-ups — unlock buying";
   btn.addEventListener("click",()=>openParentGate(()=>renderShop()))}
  else{btn.textContent=`Buy on Gumroad — $${p.priceUsd.toFixed(2)}`;
   btn.addEventListener("click",()=>{
    track("pack_click",{product:key,priceUsd:p.priceUsd});
    window.open(p.gumroadUrl,"_blank","noopener");
   })}
  card.append(btn);row.append(card);
 });
 grid.append(row);
 const redeem=document.createElement("div");redeem.className="redeembox";
 redeem.innerHTML=`<h3>Redeem / restore a purchase</h3>
  <p>Grown-ups: paste the license key from the Gumroad email. Re-entering the same key restores your unlocks on a new device — no account needed. The key stays in this browser.</p>`;
 const form=document.createElement("form");form.className="redeemform";
 form.innerHTML=`<label class="sr-only" for="licensekey">License key</label>
  <input id="licensekey" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="License key from Gumroad email">
  <button type="submit">Redeem / restore</button>`;
 const msg=document.createElement("p");msg.className="shopmsg";msg.setAttribute("aria-live","polite");
 form.addEventListener("submit",async ev=>{
  ev.preventDefault();msg.textContent="Checking your key…";
  const r=await redeemLicense(form.querySelector("#licensekey").value);
  msg.textContent=r.ok
   ?(r.already?`Restored ✓ ${SHOP_PRODUCTS[r.product].label} is active on this device.`
              :`Unlocked ✓ ${SHOP_PRODUCTS[r.product].label}${r.gemsGranted?` — +${r.gemsGranted} Star Gems`:""}!`)
   :r.error;
 });
 redeem.append(form,msg);grid.append(redeem);
}
function openShop(tab){
 if(tab)shopTab=tab;
 const sheet=$("shopsheet");if(!sheet)return;
 track("shop_open",{tab:shopTab});
 renderShop();
 sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add("show"));
 clearInterval(shopTimer);shopTimer=setInterval(tickShopCountdown,1000);
}
function closeShop(){
 const sheet=$("shopsheet");if(!sheet)return;
 sheet.classList.remove("show");sheet.hidden=true;
 clearInterval(shopTimer);
}
function initShop(){
 const sheet=$("shopsheet");if(!sheet)return;
 ["pointerdown","pointerup","touchstart","mousedown","click"].forEach(ev=>
  sheet.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 document.querySelectorAll(".shoptab").forEach(t=>t.addEventListener("click",()=>{
  shopTab=t.dataset.tab;track("shop_tab",{tab:shopTab});renderShop()}));
 if($("shopclose"))$("shopclose").addEventListener("click",closeShop);
 if($("hudshop"))$("hudshop").addEventListener("click",()=>openShop());
 document.querySelectorAll("[data-openshop]").forEach(b=>
  b.addEventListener("click",()=>openShop(b.dataset.openshop||undefined)));
 addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)closeShop()});
 const gate=$("parentsheet");
 if(gate){
  ["pointerdown","pointerup","touchstart","mousedown","click"].forEach(ev=>
   gate.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  const hold=$("gatehold");
  if(hold){
   const start=e=>{e.preventDefault();hold.classList.add("holding");
    gateHoldTimer=setTimeout(()=>{hold.classList.remove("holding");
     hold.textContent="✓ Held — now the math";hold.disabled=true;
     $("gateanswer").focus()},1500)};
   const cancel=()=>{clearTimeout(gateHoldTimer);hold.classList.remove("holding")};
   hold.addEventListener("pointerdown",start);
   ["pointerup","pointerleave","pointercancel"].forEach(ev=>hold.addEventListener(ev,cancel));
   hold.addEventListener("keydown",e=>{if((e.code==="Space"||e.code==="Enter")&&!e.repeat)start(e)});
   hold.addEventListener("keyup",cancel);
  }
  const form=$("gateform");
  if(form)form.addEventListener("submit",ev=>{
   ev.preventDefault();
   if($("gatehold")&&!$("gatehold").disabled){
    $("gatemsg").textContent="Press and hold the button first, grown-up style.";return}
   if(Number($("gateanswer").value)===gateAnswer)passParentGate();
   else $("gatemsg").textContent="Not quite — try the math again.";
  });
  if($("gateclose"))$("gateclose").addEventListener("click",closeParentGate);
 }
 renderActBar();applySkin();
}
if(typeof window!=="undefined")window.SquishLabV13={
 SHOP_PRODUCTS,SHOP_ITEMS,SKINS,rotationFor,buyItem,equipSkin,earnCoins,
 verifyLicense,redeemLicense,grantProduct,act2Unlocked,selectAct,openShop,exportSaveCode,importSaveCode,SEASON_ITEMS,
 getState:()=>({total,score,bestScore,coins,gems,selectedAct,
  defeated:[...enemyState.defeated],damageByIdx:{...enemyState.damageByIdx},
  owned:[...shopState.owned],entitlements:[...shopState.entitlements],
  equippedSkin:shopState.equippedSkin,current})
};

function isUnlocked(key){const c=CHARS[key];if(!c)return false;if(c.premium)return ownsItem("char:"+key);return total>=c.unlock||enemyUnlocked.has(key)||hasAllUnlock()}
function unlockHint(key){
 const c=CHARS[key],e=ENEMIES.find(x=>x.char===key);
 if(c.premium)return `💎 ${c.premium} Star Gems in Shop`;
 return e?`beat ${e.name} (Act ${e.act}) or ${c.unlock.toLocaleString()} squishes · ${total.toLocaleString()}/${c.unlock.toLocaleString()}`:`unlock at ${c.unlock.toLocaleString()} · ${total.toLocaleString()}/${c.unlock.toLocaleString()}`;
}
function currentEnemy(){
 const i=ENEMIES.findIndex((e,j)=>e.act===selectedAct&&!enemyState.defeated.includes(j));
 return i<0?null:{...ENEMIES[i],idx:i};
}
function enemyRewardText(e){
 const parts=[];
 if(e.char)parts.push(`<strong>${CHARS[e.char].name}</strong> squishy`);
 if(e.bg)parts.push(`<strong>${BACKGROUNDS.find(b=>b.id===e.bg).name}</strong> background`);
 parts.push(`<strong>${enemyCoinBurst(e).toLocaleString()} Squish Coins</strong>`);
 return parts.join(" + ");
}
function enemyCoinBurst(e){return Math.min(60,Math.max(2,Math.round(e.hp/1250)))} /* v13.3 coin rescale: 1 coin / 200 squishes */
function enemySvg(e,hurt){
 return `<svg viewBox="0 0 200 200" role="img" aria-label="${e.name}, the current enemy">
 <path d="M52 62 L38 18 L84 44Z" fill="${e.horn}" stroke="${e.dark}" stroke-width="5" stroke-linejoin="round"/>
 <path d="M148 62 L162 18 L116 44Z" fill="${e.horn}" stroke="${e.dark}" stroke-width="5" stroke-linejoin="round"/>
 <ellipse cx="100" cy="118" rx="76" ry="64" fill="${e.color}" stroke="${e.dark}" stroke-width="5"/>
 <circle cx="72" cy="104" r="17" fill="#fff"/><circle cx="128" cy="104" r="17" fill="#fff"/>
 <circle cx="${hurt?68:76}" cy="108" r="8" fill="#26334d"/><circle cx="${hurt?132:124}" cy="108" r="8" fill="#26334d"/>
 <path d="M48 78 L88 92 M152 78 L112 92" stroke="${e.dark}" stroke-width="8" stroke-linecap="round"/>
 <path d="M66 152 Q100 ${hurt?138:166} 134 152" fill="none" stroke="${e.dark}" stroke-width="7" stroke-linecap="round"/>
 <path d="M78 156 l8 16 8-14 M106 158 l8 14 8-16" fill="#fff" stroke="${e.dark}" stroke-width="3" stroke-linejoin="round"/>
 </svg>`;
}
function renderEnemy(hurt){
 const box=$("enemybox");if(!box)return;const e=currentEnemy();
 if(!e){
  const allDone=ENEMIES.every((x,j)=>enemyState.defeated.includes(j));
  if(allDone){box.innerHTML=`<p class="enemywin">🏆 All 16 enemies defeated — Act 1 and Act 2 complete! Every earnable character and background is yours.</p>`;return}
  const other=selectedAct===1?2:1;
  box.innerHTML=`<p class="enemywin">🏆 Act ${selectedAct} complete! <button type="button" class="actswitch" id="actswitch">Go to Act ${other} →</button></p>`;
  const b=$("actswitch");if(b)b.addEventListener("click",()=>selectAct(other));
  return;
 }
 const dmg=enemyState.damageByIdx[e.idx]||0;
 const left=Math.max(0,e.hp-dmg),pct=Math.round(left/e.hp*100);
 box.innerHTML=`<div class="enemyart" id="enemyart">${enemySvg(e,hurt)}</div>
  <div class="enemyinfo"><p class="enemyname">⚔️ ${e.name} <span>Act ${e.act} · Enemy ${(e.idx%8)+1} of 8</span></p>
  <div class="hpbar" role="progressbar" aria-label="${e.name} health" aria-valuemin="0" aria-valuemax="${e.hp}" aria-valuenow="${left}"><span style="width:${pct}%"></span></div>
  <p class="enemyhp">${left.toLocaleString()} / ${e.hp.toLocaleString()} HP · beat ${e.name} to unlock ${enemyRewardText(e)}</p></div>`;
}
function hitEnemy(dmg,goldenHit){
 const e=currentEnemy();if(!e)return false;
 enemyState.damageByIdx[e.idx]=(enemyState.damageByIdx[e.idx]||0)+dmg;
 const art=$("enemyart");
 if(art&&!reduced)art.animate([{transform:"translateX(0) rotate(0)"},{transform:"translateX(7px) rotate(3deg)"},{transform:"translateX(-5px) rotate(-2deg)"},{transform:"translateX(0)"}],{duration:220,easing:"ease-out"});
 popup(82,16,`-${dmg} HP`,goldenHit);
 if(enemyState.damageByIdx[e.idx]>=e.hp){
  enemyState.defeated.push(e.idx);delete enemyState.damageByIdx[e.idx];
  if(e.char)enemyUnlocked.add(e.char);
  if(e.bg){enemyState.bg=e.bg;applyBackground()}
  const burst=enemyCoinBurst(e);earnCoins(burst,"enemy");
  track("enemy_defeat",{act:e.act,enemy:e.idx});
  saveEnemy();renderBackgrounds();renderActBar();renderEnemy();
  let msg=`⚔️ ${e.name} defeated! Unlocked ${enemyRewardText(e).replace(/<[^>]+>/g,"")}! 🎉`;
  if(e.idx===7)msg+=" 🌌 Act 2 is open — tap Act 2 above!";
  if($("unlockmsg"))$("unlockmsg").textContent=msg;
  celebrate(msg);haptic("unlock");
  /* Act finished and the other act is open? Move the player along. */
  if(!currentEnemy()){
   const other=selectedAct===1?2:1;
   const otherLeft=ENEMIES.some((x,j)=>x.act===other&&!enemyState.defeated.includes(j));
   if(otherLeft&&(other===1||act2Unlocked()))selectAct(other);
  }
  return true;
 }
 saveEnemy();renderEnemy(true);
 return false;
}
function applyBackground(){const st=$("stage");if(st)st.dataset.bg=enemyState.bg||"cream";renderSetupPreview()}
function renderBackgrounds(){
 const box=$("bgpicker");if(!box)return;box.innerHTML="";
 BACKGROUNDS.forEach(b=>{
  const enemy=ENEMIES.find(e=>e.bg===b.id);
  const unlocked=b.id==="cream"||(enemy&&enemyState.defeated.includes(ENEMIES.indexOf(enemy)))||ownsItem("bg:"+b.id);
  const btn=document.createElement("button");btn.type="button";
  btn.className="bgpick"+(enemyState.bg===b.id?" active":"")+(unlocked?"":" locked");
  btn.disabled=!unlocked;
  btn.setAttribute("aria-pressed",String(enemyState.bg===b.id));
  btn.innerHTML=`<span class="tileart bgstrip" data-bg="${b.id}" aria-hidden="true"></span><span class="tilename">${unlocked?"":"🔒 "}${b.name}</span><small>${enemyState.bg===b.id?"in use ✓":unlocked?"ready to use":b.unlock==="Shop"?"in the Shop":`beat ${b.unlock}`}</small>`;
  btn.setAttribute("aria-label",unlocked?`Use ${b.name} background`:`${b.name} background locked, ${b.unlock==="Shop"?"available in the shop":`beat ${b.unlock} to unlock`}`);
  btn.addEventListener("click",()=>{enemyState.bg=b.id;saveEnemy();applyBackground();renderBackgrounds()});
  box.append(btn);
 });
}
/* ===== v12.2 leaderboard funnel (2026-12-13) =====
   Diagnosis: the only join form sat below the game (invisible in
   fullscreen), nothing ever prompted, and scores never auto-saved.
   Fix: peak-moment bottom sheet + HUD claim chip + open spots on the
   scoreboard + auto-save after first submit (API limit: 1 update/min
   per username, so we send at most once per 65s and only on a new best). */
let boardCache=null; /* {entries,total} from last GET */
let lbSessionShows=0,lbSubmitting=false,lbAutoBusy=false;
const lbName=()=>{try{return (localStorage.getItem("squishlab2-username")||"").trim()}catch(e){return ""}};
const lbPlaceFor=(sc)=>boardCache?boardCache.entries.filter(e=>Number(e.score)>sc).length+1:null;
function paintLbCtas(){
 const me=lbName(),hud=$("hudjoin"),claim=$("claimbtn");
 const mine=me&&boardCache?boardCache.entries.find(e=>e.name.toLowerCase()===me.toLowerCase()):null;
 if(hud)hud.textContent=me?(mine?`🏆 #${mine.place} ✓`:"🏆 Saved ✓"):(boardCache&&boardCache.total<5?`🏆 Spot #${boardCache.total+1} open`:"🏆 Claim spot");
 if(claim)claim.textContent=me?(mine?`You're #${mine.place} — keep climbing!`:"You're on the board — keep climbing!"):(boardCache&&boardCache.total<5?`Claim spot #${boardCache.total+1} — it's open!`:"Claim your spot — add my score");
}
async function loadScoreboard(){
 const list=$("scoreboardlist"),note=$("scoreboardnote");if(!list)return;
 try{
  const r=await fetch("/api/leaderboard",{headers:{"Accept":"application/json"}});
  if(!r.ok)throw new Error("bad");
  const d=await r.json();boardCache={entries:d.entries||[],total:d.total??(d.entries||[]).length};
  const entries=boardCache.entries.slice(0,5),me=lbName().toLowerCase();
  list.innerHTML="";
  entries.forEach(e=>{
   const li=document.createElement("li");if(me&&e.name.toLowerCase()===me)li.className="sbme";
   li.innerHTML=`<span class="sbplace">${["🥇","🥈","🥉","4.","5."][e.place-1]||e.place+"."}</span><span class="sbname"></span><span class="sbscore">${Number(e.score).toLocaleString()} pts</span><span class="sbrank">${e.rank||""}</span>`;
   li.querySelector(".sbname").textContent=e.name+(me&&e.name.toLowerCase()===me?" (you)":"");
   list.append(li);
  });
  for(let p=entries.length+1;p<=5;p++){ /* open spots are the invitation */
   const li=document.createElement("li");li.className="sbopen";
   const b=document.createElement("button");b.type="button";b.className="sbopenbtn";
   b.textContent=`${p}.  ✨ Open spot — this could be you. Claim #${p} →`;
   b.addEventListener("click",()=>{if(lbName()){const sb=$("scoreboard");if(sb)sb.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"})}else openLbSheet("",true)});
   li.append(b);list.append(li);
  }
  const mine=me?boardCache.entries.find(e=>e.name.toLowerCase()===me):null;
  if(mine&&mine.place>5){
   const li=document.createElement("li");li.className="sbme";
   li.innerHTML=`<span class="sbplace">${mine.place}.</span><span class="sbname"></span><span class="sbscore">${Number(mine.score).toLocaleString()} pts</span><span class="sbrank">${mine.rank||""}</span>`;
   li.querySelector(".sbname").textContent=mine.name+" (you)";list.append(li);
  }
  if(note)note.textContent=me?"Live from the leaderboard · your score saves itself as you climb."
   :boardCache.total<5?`Live from the leaderboard · spot #${boardCache.total+1} is open — any score claims it!`
   :"Live from the leaderboard · updates automatically.";
  paintLbCtas();
 }catch(err){
  if(note)note.textContent="Scoreboard is taking a breather — squish on, it will refresh itself.";
 }
}
if($("scoreboardlist")){loadScoreboard();setInterval(loadScoreboard,30000);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadScoreboard()});}

/* One submit path for sheet + inline form + auto-save. */
async function submitScore(name,website){
 const submitted=bestScore||score;
 const r=await fetch("/api/leaderboard",{method:"POST",headers:{"Content-Type":"application/json"},
  body:JSON.stringify({name,score:submitted,squishes:total,website:website||""})});
 const d=await r.json().catch(()=>({}));
 store.set("lbsubmitat",Date.now());
 if(!r.ok)throw Object.assign(new Error(d.error||"Couldn't add your score — try again."),{status:r.status});
 try{localStorage.setItem("squishlab2-username",name)}catch(e){}
 const prevBest=store.get("submittedbest",0),isPB=submitted>prevBest;
 if(isPB)store.set("submittedbest",submitted);
 if(d.entries)boardCache={entries:d.entries,total:d.total??d.entries.length};
 loadScoreboard();paintLbCtas();
 return{d,submitted,prevBest,isPB};
}
function showLbPeak(name,res){
 const peak=$("lbpeak"),msg=$("lbmsg");
 if(msg)msg.innerHTML=res.d.place
  ?`🏆 You're #${res.d.place} on the <a href="/leaderboard/">leaderboard</a>${res.d.improved?"":" — squish more to climb"}! Your score now saves itself.`
  :`Score saved! See the <a href="/leaderboard/">leaderboard</a>.`;
 if(!peak)return;
 peak.hidden=false;peak.dataset.place=res.d.place||"";peak.dataset.score=res.submitted;peak.dataset.name=name;
 const near=$("lbnearby");
 near.textContent=(res.isPB?"🎉 New personal best: ":"Personal best: ")+Math.max(res.submitted,res.prevBest).toLocaleString()+" points"+(res.d.place?` · #${res.d.place} on the board`:"")+". Checking who's near you…";
 fetch("/api/leaderboard").then(r=>r.json()).then(ld=>{
  boardCache={entries:ld.entries||[],total:ld.total??(ld.entries||[]).length};paintLbCtas();
  const i=boardCache.entries.findIndex(e=>e.name.toLowerCase()===name.toLowerCase());
  if(i<0)return;
  const me=boardCache.entries[i],above=boardCache.entries[i-1],below=boardCache.entries[i+1];
  near.textContent=(res.isPB?"🎉 New personal best: ":"Personal best: ")+Math.max(res.submitted,res.prevBest,me.score).toLocaleString()+" points · You're #"+me.place+" of "+boardCache.total
   +(above?` — ${(above.score-me.score+1).toLocaleString()} more points to pass ${above.name}!`:" — top of the board, defend it!")
   +(below?` ${below.name} is right behind you at ${below.score.toLocaleString()}.`:"");
 }).catch(()=>{});
}
/* Auto-save: only on a new best, at most once per 65s (API: 1/min). */
async function maybeAutoSave(force){
 const name=lbName();if(!name||lbAutoBusy||lbSubmitting)return;
 const submitted=bestScore||score;
 if(total<1||submitted<=store.get("submittedbest",0))return;
 if(!force&&Date.now()-store.get("lbsubmitat",0)<65000)return;
 lbAutoBusy=true;
 try{const res=await submitScore(name,"");showLbPeak(name,res)}
 catch(e){/* 429/offline: lbsubmitat already stamped, retry after 65s */}
 finally{lbAutoBusy=false}
}
setInterval(()=>maybeAutoSave(false),20000);
document.addEventListener("visibilitychange",()=>{if(document.hidden){save();writeBackup();maybeAutoSave(false)}});
addEventListener("pagehide",()=>{save();writeBackup()});
addEventListener("pagehide",()=>{ /* last chance, still rate-limited */
 const name=lbName(),submitted=bestScore||score;
 if(!name||total<1||submitted<=store.get("submittedbest",0))return;
 if(Date.now()-store.get("lbsubmitat",0)<65000)return;
 store.set("lbsubmitat",Date.now());
 try{fetch("/api/leaderboard",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},
  body:JSON.stringify({name,score:submitted,squishes:total,website:""})})}catch(e){}
});

/* Peak-moment bottom sheet: non-blocking, dismissible, snoozed. */
function openLbSheet(reason,manual){
 const sheet=$("lbsheet");if(!sheet||lbName())return;
 const sc=bestScore||score,place=lbPlaceFor(sc);
 const open=boardCache&&boardCache.total<5?boardCache.total+1:null;
 $("lbsheettitle").textContent=place?`🏆 Claim your spot #${place}!`:"🏆 Claim your spot!";
 $("lbsheetsub").textContent=
  `${reason?reason+" ":""}You have ${sc.toLocaleString()} points${open?` and spot #${open} is wide open — any score claims it`:""}. Pick a nickname (3–16 characters) — no account, no password. After this your score saves itself as you climb.`;
 const input=$("lbsheetname");if(input&&!input.value)input.value=lbName();
 $("lbsheetmsg").textContent="";
 sheet.hidden=false;
 requestAnimationFrame(()=>sheet.classList.add("show"));
 if(manual&&input)setTimeout(()=>{try{input.focus({preventScroll:true})}catch(e){}},80);
}
function closeLbSheet(snooze){
 const sheet=$("lbsheet");if(!sheet)return;
 sheet.classList.remove("show");sheet.hidden=true;
 if(snooze){ /* don't nag: next auto-prompt after 200 more squishes */
  const st=store.get("lbprompt",{});
  store.set("lbprompt",{...st,dismissedAt:Date.now(),snoozeUntilTotal:total+200});
 }
}
function maybeLbPrompt(before,scoreBefore,unlockedNow,defeatedNow){
 if(lbName()||total<25)return; /* already joined -> auto-save instead */
 if(lbSessionShows>=1)return; /* at most one auto-prompt per session */
 const st=store.get("lbprompt",{});
 if(st.snoozeUntilTotal&&total<st.snoozeUntilTotal)return;
 const crossed=(arr,a,b)=>arr.some(m=>a<m&&b>=m);
 let reason=null;
 if(defeatedNow)reason="Enemy defeated — new character unlocked! 🎉";
 else if(unlockedNow)reason="New character unlocked! 🎉";
 else if(crossed([25,100,250,500,1000,2500,5000,10000],before,total))reason=`${total.toLocaleString()} squishes! 🎉`;
 else if(crossed([500,1000,2500,5000,10000,25000,50000],scoreBefore,score))reason=`${score.toLocaleString()} points! 🎉`;
 else{ /* first-enemy damage milestones: 25% / 50% / 75% of current enemy */
  const e=currentEnemy();
  if(e){const edmg=enemyState.damageByIdx[e.idx]||0,frac=edmg/e.hp,prev=(edmg-(score-scoreBefore))/e.hp;
   if([.25,.5,.75].some(m=>prev<m&&frac>=m))reason=`${e.name} is ${Math.round(frac*100)}% beaten! ⚔️`;}
 }
 if(!reason)return;
 lbSessionShows++;
 store.set("lbprompt",{...st,lastShownAt:Date.now(),lastShownTotal:total});
 setTimeout(()=>openLbSheet(reason,false),unlockedNow?1400:650); /* let celebration land first */
}


const picker=$("picker");
if(picker)Object.entries(CHARS).forEach(([key,c])=>{
 const b=document.createElement("button");b.type="button";b.className="pick";b.dataset.char=key;
 b.addEventListener("click",()=>{if(isUnlocked(key))setChar(key)});
 picker.append(b);
});
function refreshPicker(){
 document.querySelectorAll(".pick").forEach(b=>{
  const key=b.dataset.char,c=CHARS[key],locked=!isUnlocked(key),n=charCounts[key]||0;
  b.disabled=locked;b.classList.toggle("active",key===current);b.classList.toggle("locked",locked);
  b.setAttribute("aria-pressed",String(key===current));
  b.innerHTML=`<span class="tileart" aria-hidden="true"><svg viewBox="0 0 300 300" style="filter:${c.filter||""}">${c.svg}</svg>${c.accessory?`<span class="tileacc">${c.accessory}</span>`:""}</span><span class="tilename">${locked?"🔒 ":""}${c.name}</span><small>${locked?unlockHint(key):`${n} squish${n===1?"":"es"}`}</small>`;
  b.setAttribute("aria-label",locked?`${c.name} locked. ${unlockHint(key)}`:`Play as ${c.name}, ${n} squishes so far`);
 });
 if(!$("nextunlock"))return;
 const next=Object.entries(CHARS).filter(([k,c])=>!isUnlocked(k)&&Number.isFinite(c.unlock)).map(([,c])=>c).sort((a,b)=>a.unlock-b.unlock)[0];
 const premiumLeft=Object.entries(CHARS).some(([k,c])=>c.premium&&!isUnlocked(k));
 $("nextunlock").textContent=next?`🔓 Next unlock: ${next.name} squishy in ${(next.unlock-total).toLocaleString()} squish${next.unlock-total===1?"":"es"} (${total.toLocaleString()}/${next.unlock.toLocaleString()})`
  :premiumLeft?"🏆 All earnable characters unlocked! Premium looks wait in the Shop 💎"
  :`🏆 All ${Object.keys(CHARS).length} characters unlocked!`;
 const prevUnlock=Math.max(0,...Object.entries(CHARS).filter(([k,c])=>isUnlocked(k)&&Number.isFinite(c.unlock)).map(([,c])=>c.unlock));
 $("unlockfill").style.width=(next?Math.round((total-prevUnlock)/(next.unlock-prevUnlock)*100):100)+"%";
}
function setChar(name){
 if(!CHARS[name])return;
 current=name;store.set("loadoutchar",name);const c=CHARS[name];
 if($("body")){
  $("body").innerHTML=c.svg;$("squishy").setAttribute("aria-label",c.label);
  const st=$("stage").style;st.setProperty("--sx",c.sx);st.setProperty("--sy",c.sy);
  st.setProperty("--rise",c.rise+"s");st.setProperty("--ease",c.ease);
 }
 applySkin();refreshPicker();renderSetupSkins();renderSetupPreview();
}
function rankInfo(){
 let i=0;RANKS.forEach((r,j)=>{if(total>=r[0])i=j});
 const next=RANKS[i+1];return{name:RANKS[i][1],next,pct:next?Math.round((total-RANKS[i][0])/(next[0]-RANKS[i][0])*100):100};
}
function render(){
 if(!$("score"))return;
 $("score").textContent=score;$("count").textContent=total;
 $("combo").textContent="x"+multiplier();$("best").textContent=best;$("bestscore").textContent=bestScore;
 if($("coins"))$("coins").textContent=coins.toLocaleString();
 if($("gems"))$("gems").textContent=gems.toLocaleString();
 if($("setupcoins"))$("setupcoins").textContent=coins.toLocaleString();
 if($("setupgems"))$("setupgems").textContent=gems.toLocaleString();
 $("combofill").style.width=meter+"%";
 const r=rankInfo();$("rank").textContent=r.name;if($("rankhud"))$("rankhud").textContent=r.name.replace(/^Squish /,"");$("rankfill").style.width=r.pct+"%";
 $("ranktrack").setAttribute("aria-valuenow",r.pct);
 $("ranknext").textContent=r.next?`${r.next[0]-total} squishes to ${r.next[1]}`:"Top rank!";
 $("daily").textContent=`${Math.min(daily.n,100)} / 100 squishes`+(daily.goalMet?" — goal smashed!":"");
 $("daystreak").textContent=dayStreak.n>0?`· ${dayStreak.n}-day goal streak`:"";
 $("daily").parentElement.classList.toggle("goal-done",daily.goalMet);
}
function announce(msg){if(!$("announcer"))return;const now=Date.now();if(now-lastAnnounce<4000)return;lastAnnounce=now;$("announcer").textContent=msg}
function celebrate(msg){
 const el=$("celebrate");if(!el)return;el.textContent=msg;el.hidden=false;announce(msg);
 clearTimeout(celebrate.t);celebrate.t=setTimeout(()=>{el.hidden=true},4500);
 confetti();
}
function capBox(box,max){while(box.children.length>=max)box.firstElementChild.remove()}
function confetti(){
 if(reduced||!$("particles"))return;const box=$("particles");capBox(box,70);const colors=["#e5484d","#f08c2e","#ffd166","#8fe388","#a0e7ff","#ffb3e2"];
 for(let i=0;i<40;i++){
  const p=document.createElement("span");p.className="particle confetti";
  p.style.background=colors[i%colors.length];p.style.left=(15+Math.random()*70)+"%";p.style.top="8%";box.append(p);
  p.animate([{transform:"translateY(0) rotate(0)",opacity:1},
   {transform:`translate(${(Math.random()-.5)*160}px,${180+Math.random()*140}px) rotate(${Math.random()*540-270}deg)`,opacity:0}],
   {duration:900+Math.random()*600,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>p.remove();
 }
}
function popup(x,y,text,gold){
 if(reduced||!$("popups"))return;capBox($("popups"),8);const el=document.createElement("span");
 el.className="popup"+(gold?" goldpop":"");el.textContent=text;
 el.style.left=x+"%";el.style.top=y+"%";$("popups").append(el);
 el.animate([{transform:"translate(-50%,-50%) scale(.8)",opacity:0},
  {transform:"translate(-50%,-90%) scale(1.15)",opacity:1,offset:.25},
  {transform:"translate(-50%,-190%) scale(1)",opacity:0}],
  {duration:gold?1200:800,easing:"ease-out"}).onfinish=()=>el.remove();
}
function multiplier(){return 1+Math.floor(meter/25)}
setInterval(()=>{if(meter>0){meter=Math.max(0,meter-4);render()}},200);
let lastBackupAt=0;function save(){if(Date.now()-lastBackupAt>5000){lastBackupAt=Date.now();writeBackup()}store.set("charcounts",charCounts);store.set("total",total);store.set("score",score);store.set("best",best);store.set("bestscore",bestScore);store.set("daily",daily);store.set("daystreak",dayStreak)}
function beep(gold){
 if(!$("sound")||!$("sound").checked)return;
 try{const ctx=beep.ctx||(beep.ctx=new(window.AudioContext||window.webkitAudioContext)());
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.setValueAtTime(gold?880:420,ctx.currentTime);
 o.frequency.exponentialRampToValueAtTime(gold?1320:140,ctx.currentTime+.16);
 g.gain.setValueAtTime(.12,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.2);
 o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.22)}catch(e){}
}
function particles(gold){
 if(reduced||!$("particles"))return;const box=$("particles");capBox(box,60);const colors=gold?["#ffd700","#fff3a6","#f2c94c"]:["#ffb3a0","#ffd166","#8fe388","#a0e7ff","#ffb3e2"];
 for(let i=0;i<(gold?26:12);i++){
  const p=document.createElement("span");p.className="particle";
  p.style.background=colors[i%colors.length];p.style.left="50%";p.style.top="55%";box.append(p);
  const a=Math.random()*Math.PI*2,d=70+Math.random()*110;
  p.animate([{transform:"translate(-50%,-50%) scale(1)",opacity:1},
   {transform:`translate(${Math.cos(a)*d-6}px,${Math.sin(a)*d-40}px) scale(.2)`,opacity:0}],
   {duration:550+Math.random()*350,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=()=>p.remove();
 }
}
/* v4 haptics: fired first in press(), same frame as the squish starts.
   Normal taps coalesce under 45ms so rapid tapping never queues a buzz
   backlog; golden/unlock/rank override instantly (cancel, then pulse). */
function haptic(kind){
 if(reduced||!navigator.vibrate)return;
 const now=performance.now();
 if(kind==="tap"&&now-lastHaptic<45)return;
 lastHaptic=now;
 try{navigator.vibrate(0);
  navigator.vibrate(kind==="unlock"?[25,40,25,40,60]:kind==="golden"?[20,30,35]:14);
 }catch(err){}
}
/* v4 animation: Web Animations API only — no CSS transition on #body, so
   nothing fights. Every press/release cancels in-flight animations and
   starts from the CURRENT computed transform, so 10 taps/sec restarts
   cleanly, never sticks squished, never snaps. */
function bodyTransform(){if(!$("body"))return"scale(1,1)";const t=getComputedStyle($("body")).transform;return t==="none"?"scale(1,1)":t}
function animateSquish(){
 if(reduced||!$("body"))return;const c=CHARS[current],el=$("body"),from=bodyTransform();
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{transform:from},{transform:`scale(${c.sx},${c.sy})`}],
  {duration:90,easing:"ease-out",fill:"forwards"});
}
function animateRelease(){
 const el=$("body");if(!el)return;if(reduced){el.getAnimations().forEach(a=>a.cancel());return}
 const c=CHARS[current],from=bodyTransform();
 el.getAnimations().forEach(a=>a.cancel());
 const anim=el.animate([{transform:from},{transform:"scale(1,1)"}],
  {duration:Math.round(c.rise*1000),easing:c.ease,fill:"forwards"});
 anim.onfinish=()=>anim.cancel(); /* clear fill: back to natural state */
}
function anySheetOpen(){return ["setupsheet","shopsheet","parentsheet","lbsheet"].some(id=>{const s=$(id);return s&&!s.hidden})}
function press(e){
 if(anySheetOpen())return; /* never squish behind a modal sheet */
 /* Exactly-once counting: one active pointer (second finger ignored)
    or one held key. Repeat keydowns and extra pointers return early. */
 if(e&&e.pointerId!==undefined){
  if(activePointer!==null||keyHeld)return;
  activePointer=e.pointerId;
  try{stage.setPointerCapture(e.pointerId)}catch(err){}
 }else{
  if(keyHeld||activePointer!==null)return;
  keyHeld=true;
 }
 if(e&&e.cancelable)e.preventDefault();
 const wasGolden=golden;
 haptic(wasGolden?"golden":"tap");   /* same frame, before DOM work */
 animateSquish();
 const now=Date.now();streak=(now-last<1200)?streak+1:1;last=now;best=Math.max(best,streak);
 const before=total,scoreBefore=score,rankBefore=rankInfo().name;total+=1;meter=Math.min(100,meter+18);
 charCounts[current]=(charCounts[current]||0)+1;
 const mult=multiplier(),gained=mult*(wasGolden?10:1);
 score+=gained;bestScore=Math.max(bestScore,score);
 if(total%200===0){earnCoins(1,"squish200");celebrate(`🪙 +1 Squish Coin — ${total.toLocaleString()} squishes! Coins: 1 per 200 squishes.`)}
 const rect=$("stage").getBoundingClientRect();
 const px=(e&&e.clientX)?Math.min(92,Math.max(8,(e.clientX-rect.left)/rect.width*100)):50;
 const py=(e&&e.clientY)?Math.min(85,Math.max(12,(e.clientY-rect.top)/rect.height*100)):42;
 popup(px,py,`+${gained}${mult>1?" x"+mult:""}${wasGolden?" GOLDEN!":""}`,wasGolden);
 if(wasGolden){$("goldmsg").textContent=`Golden squish caught! +${gained} points`;golden=false;clearTimeout(goldenTimer);$("stage").classList.remove("golden");announce(`Golden squish, plus ${gained} points, score ${score}`)}
 else if(total>20&&Math.random()<.04){golden=true;$("stage").classList.add("golden");
  $("goldmsg").textContent="✨ GOLDEN SQUISH! Squish now for 10x points — it fades in 6 seconds!";
  announce("A golden squish appeared. Squish now for ten times points.");
  clearTimeout(goldenTimer);goldenTimer=setTimeout(()=>{if(golden){golden=false;$("stage").classList.remove("golden");$("goldmsg").textContent="The golden squish faded away… keep squishing for another!"}},6000)}
 daily.n+=1;
 if(daily.n>=100&&!daily.goalMet){daily.goalMet=true;earnCoins(2,"daily");celebrate("Daily goal smashed — 100 squishes today! +2 Squish Coins 🪙🎉");
  const y=localDay(new Date(Date.now()-864e5));
  dayStreak={last:today,n:dayStreak.last===y?dayStreak.n+1:1};}
 const defeatedNow=hitEnemy(gained,wasGolden);let unlockedNow=defeatedNow;
 Object.entries(CHARS).forEach(([k,c])=>{
  if(Number.isFinite(c.unlock)&&before<c.unlock&&total>=c.unlock&&!enemyUnlocked.has(k)){unlockedNow=true;$("unlockmsg").textContent=`Unlocked: ${c.name} squishy! Tap its button above to play.`;celebrate(`New character unlocked: ${c.name} squishy! 🎉`)}
 });
 if(unlockedNow)haptic("unlock");
 if(rankInfo().name!==rankBefore){celebrate(`Rank up! You are now a ${rankInfo().name}! 🏆`);if(!unlockedNow)haptic("golden")}
 else if(total%50===0)announce(`${total} squishes, score ${score}`);
 particles(gained>=10);beep(gained>=10);save();render();
 /* Picker repaint is the heaviest DOM work per tap: throttle it during
    rapid tapping, but always repaint instantly on an unlock. */
 if(unlockedNow||now-lastPickerPaint>400){lastPickerPaint=now;refreshPicker()}
 maybeLbPrompt(before,scoreBefore,unlockedNow,defeatedNow);
 maybeAutoSave(false);
}
function release(e){
 if(e&&e.pointerId!==undefined){
  if(e.pointerId!==activePointer)return;   /* second finger lifting: ignore */
  activePointer=null;
 }else{
  if(!keyHeld)return;
  keyHeld=false;
 }
 animateRelease();
}
const stage=$("stage");
if(stage){stage.addEventListener("pointerdown",press);
stage.addEventListener("pointerup",release);
stage.addEventListener("pointercancel",release);
stage.addEventListener("lostpointercapture",release);
addEventListener("pointerup",release);addEventListener("pointercancel",release);
stage.addEventListener("contextmenu",e=>e.preventDefault());
stage.addEventListener("keydown",e=>{if(e.target!==stage)return;if((e.code==="Space"||e.code==="Enter")&&!e.repeat)press(e)});
stage.addEventListener("keyup",e=>{if(e.target!==stage)return;if(e.code==="Space"||e.code==="Enter")release(e)});
addEventListener("blur",()=>{activePointer=null;keyHeld=false;animateRelease()});}

if($("share"))$("share").addEventListener("click",async()=>{
 const text=`I'm a ${rankInfo().name} at Squish Lab: ${score} points, ${total} squishes, best streak ${best}. 28 characters, 16 enemies across Act 1 and Act 2 — which squishy wins? https://squishlab.vercel.app/`;
 try{await navigator.clipboard.writeText(text);$("shared").textContent="Copied! Paste it anywhere."}
 catch(e){$("shared").textContent=text}
});

/* Tier votes — local device only, honest labelling in page copy */
let votes=store.get("votes",{});
function renderVotes(){
 let top=null;
 document.querySelectorAll(".vote").forEach(b=>{
  const n=votes[b.dataset.vote]||0;b.querySelector("span").textContent=n;
  b.classList.toggle("voted",n>0);if(n>0&&(!top||n>votes[top]))top=b.dataset.vote;
 });
 if($("mypick"))$("mypick").textContent=top?`Your top pick on this device: ${CHARS[top].name} squishy (${votes[top]} vote${votes[top]>1?"s":""}).`:"";
}
document.querySelectorAll(".vote").forEach(b=>b.addEventListener("click",()=>{
 votes[b.dataset.vote]=(votes[b.dataset.vote]||0)+1;store.set("votes",votes);renderVotes();
}));

/* Quiz */
const QUIZ=[
 {q:"Pick a snack texture:",opts:[["Soft and pillowy","dumpling"],["Smooth and melty","butter"],["Firm with a poke","cheese"],["Bouncy and springy","frog"]]},
 {q:"Your ideal afternoon:",opts:[["Collecting cute things","dumpling"],["Slow, cosy, no rush","butter"],["Baking something sweet","cupcake"],["Outside by a pond","frog"]]},
 {q:"Pick a superpower:",opts:[["Stretch like noodles","noodle"],["Glow in the dark","spider"],["Always land on your feet","frog"],["Turn anything cosy","butter"]]},
 {q:"Your friends describe you as:",opts:[["The collectible favourite","dumpling"],["Sweet and cheerful","cupcake"],["A little bit spooky","spider"],["Full of holes in your plans, still great","cheese"]]},
 {q:"Pick a colour palette:",opts:[["Peachy pink and cream","peach"],["Black, white and cosy","panda"],["Golden yellow sparkle","star"],["Mint green and fresh","frog"]]},
 {q:"Your perfect weekend plan:",opts:[["Farmers market fruit hunt","peach"],["A long nap, no regrets","panda"],["Stargazing with snacks","star"],["Baking cupcakes for friends","cupcake"]]},
 {q:"Pick a texture:",opts:[["Velvety and soft","peach"],["Plush and huggable","panda"],["Sparkly and smooth","star"],["Stretchy and silly","noodle"]]},
 {q:"Your energy is mostly:",opts:[["Calm and unhurried","panda"],["Sunny and upbeat","star"],["Sweet and gentle","peach"],["Spooky-cute and mysterious","spider"]]}
];
const BLURB={dumpling:"the collectible icon — soft, classic, everyone's favourite",butter:"slow-rising and cosy — you take your time and it pays off",cheese:"firm, funny and full of character",noodle:"stretchy, silly and impossible to pin down",frog:"bouncy, cheerful and quick to spring back",cupcake:"sweet, soft and a little bit fancy",spider:"glittery, spooky-cute and one of a kind",peach:"soft, velvety and sweet — a slow, sunny squeeze",panda:"plush, calm and round — professional napper energy",star:"sparkly and sunny — you light up the shelf",bunny:"springy and sweet — always hopping to the next thing",cat:"cosy, curious and quietly in charge",avocado:"creamy, calm and good for you",donut:"sweet, sprinkly and impossible to resist",penguin:"cool, loyal and waddling with confidence",octopus:"wobbly, clever and great at multitasking",unicorn:"sparkly, rare and proudly magical",dragon:"legendary, brave and a little bit fiery",axolotl:"pink, gentle and secretly a superhero",mushroom:"cosy forest energy with a party cap",whale:"calm, deep and impossible to rush",fox:"quick, clever and a little bit cheeky",jellyfish:"glowy, floaty and unbothered",robot:"beep boop — powered by squishes",moonmoth:"dreamy, rare and drawn to moonlight",crystal:"sparkly and precious",nebula:"cosmic and mysterious",goldendragon:"legendary, but make it gold"};
let answers=new Array(QUIZ.length).fill(null),quizResult=null;
function renderQuiz(){
 if(!$("quizbox"))return;
 const done=answers.filter(a=>a!==null).length;
 $("quizprogress").textContent=done===QUIZ.length?`All ${QUIZ.length} answered — your match is below!`:`Question ${Math.min(done+1,QUIZ.length)} of ${QUIZ.length} · ${done} answered`;
 $("quizfill").style.width=Math.round(done/QUIZ.length*100)+"%";
 const box=$("quizbox");box.innerHTML="";
 QUIZ.forEach((item,qi)=>{
  const p=document.createElement("p");p.className="q";p.textContent=`${qi+1}. ${item.q}`;box.append(p);
  const row=document.createElement("div");row.className="opts";
  item.opts.forEach(([label,char])=>{
   const b=document.createElement("button");b.type="button";b.className="opt"+(answers[qi]===char?" sel":"");
   b.textContent=label;b.setAttribute("aria-pressed",answers[qi]===char);
   b.addEventListener("click",()=>{answers[qi]=char;renderQuiz();maybeResult()});
   row.append(b);
  });box.append(row);
 });
}
function maybeResult(){
 if(!$("quizresult")||answers.includes(null))return;
 const tally={};answers.forEach(a=>tally[a]=(tally[a]||0)+1);
 quizResult=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0];
 if(store.get("quizcoin","")!==today){store.set("quizcoin",today);earnCoins(1,"quiz");render()}
 $("quizresult").textContent=`You are the ${CHARS[quizResult].name} squishy — ${BLURB[quizResult]}.`;
 if($("quizpeak"))$("quizpeak").hidden=false;drawShareCard();
}
if($("quizshare"))$("quizshare").addEventListener("click",async()=>{
 if(!quizResult)return;
 const text=quizText();
 try{await navigator.clipboard.writeText(text);$("quizresult").textContent+=" Copied — paste it anywhere!"}
 catch(e){$("quizresult").textContent=text}
});

/* v11: quiz share card — canvas PNG, URL burned in, Web Share + download */
function wrapText(ctx,text,x,y,maxW,lineH){const words=text.split(" ");let line="",yy=y;
 for(const w of words){const t=line?line+" "+w:w;if(ctx.measureText(t).width>maxW&&line){ctx.fillText(line,x,yy);line=w;yy+=lineH}else line=t}
 if(line)ctx.fillText(line,x,yy);return yy}
async function drawShareCard(){
 const cv=$("sharecard");if(!cv||!quizResult)return;const ctx=cv.getContext("2d");
 const W=cv.width,H=cv.height,c=CHARS[quizResult];
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffe9c9");g.addColorStop(1,"#fff7e8");
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="#f08c2e";ctx.lineWidth=18;ctx.strokeRect(24,24,W-48,H-48);
 ctx.textAlign="center";ctx.fillStyle="#d96c2c";
 ctx.font="900 54px system-ui,sans-serif";ctx.fillText("S Q U I S H   L A B",W/2,130);
 ctx.fillStyle="#33261a";ctx.font="800 58px system-ui,sans-serif";
 ctx.fillText("Which squishy are you?",W/2,215);
 try{
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${c.svg}</svg>`;
  const img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
  ctx.drawImage(img,W/2-300,250,600,600);
 }catch(e){}
 ctx.fillStyle="#33261a";ctx.font="900 92px system-ui,sans-serif";
 wrapText(ctx,"I'm the "+c.name+" squishy!",W/2,960,W-160,100);
 ctx.font="700 48px system-ui,sans-serif";ctx.fillStyle="#7a3c08";
 wrapText(ctx,BLURB[quizResult]+".",W/2,1065,W-180,58);
 ctx.fillStyle="#e5484d";ctx.font="900 50px system-ui,sans-serif";
 wrapText(ctx,"Send this to someone who'd get the opposite!",W/2,1195,W-160,58);
 ctx.fillStyle="#33261a";ctx.font="900 46px system-ui,sans-serif";
 ctx.fillText("squishlab.vercel.app",W/2,1300);
}
function cardBlob(){return new Promise(res=>{const cv=$("sharecard");cv?cv.toBlob(res,"image/png"):res(null)})}
function quizText(){return `I got ${CHARS[quizResult].name} squishy in the Squish Lab quiz — ${BLURB[quizResult]}. Which squishy are you? Send this to someone who'd get the opposite! https://squishlab.vercel.app/#quiz`}
if($("carddownload"))$("carddownload").addEventListener("click",async()=>{
 if(!quizResult)return;await drawShareCard();const blob=await cardBlob();if(!blob)return;
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="squish-lab-"+quizResult+"-quiz-card.png";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
 $("cardmsg").textContent="Saved! Post it anywhere — the link is on the card.";
});
if($("cardshare"))$("cardshare").addEventListener("click",async()=>{
 if(!quizResult)return;await drawShareCard();const blob=await cardBlob();
 const file=blob?new File([blob],"squish-lab-"+quizResult+"-quiz-card.png",{type:"image/png"}):null;
 try{
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({files:[file],title:"Squish Lab quiz",text:quizText()});
   $("cardmsg").textContent="Shared — challenge sent!";return;
  }
  if(navigator.share){await navigator.share({title:"Squish Lab quiz",text:quizText(),url:"https://squishlab.vercel.app/#quiz"});return;}
  throw new Error("no-share");
 }catch(e){
  if(e&&e.name==="AbortError")return;
  try{await navigator.clipboard.writeText(quizText());$("cardmsg").textContent="Sharing isn't available here — result copied, or tap Download PNG."}
  catch(_){$("cardmsg").textContent=quizText()}
 }
});
if($("quizreset"))$("quizreset").addEventListener("click",()=>{
 answers=new Array(QUIZ.length).fill(null);quizResult=null;
 $("quizresult").textContent="";if($("quizpeak"))$("quizpeak").hidden=true;renderQuiz();
});

/* Collection tracker */
const ITEMS=["Dumpling squishy (classic)","Dumpling squishy (glitter)","Butter squishy","Cheese squishy",
 "Noodle squishy","Frog squishy","Cupcake squishy","Glitter spider squishy","Mini squishy multipack",
 "Steamer basket set","Slow-rising squishy","Crunchy squishy","Scented squishy","Giant squishy",
 "Peach squishy","Panda squishy","Star squishy","Bunny squishy","Cat squishy","Avocado squishy","Donut squishy","Penguin squishy","Octopus squishy","Unicorn squishy","Dragon squishy","Axolotl squishy","Mushroom squishy","Whale squishy","Fox squishy","Jellyfish squishy","Robot squishy","Moon moth squishy"];
const list=$("checklist"),saved=store.get("collection",[]);
function progress(){
 if(!list)return;
 const n=list.querySelectorAll("input:checked").length;
 $("progress").textContent=`${n} of ${ITEMS.length} collected`+(n===ITEMS.length?" — full set!":"");
}
if(list)ITEMS.forEach((item,i)=>{
 const label=document.createElement("label"),box=document.createElement("input");
 box.type="checkbox";box.checked=saved.includes(i);
 box.addEventListener("change",()=>{
  store.set("collection",[...list.querySelectorAll("input")].map((b,j)=>b.checked?j:-1).filter(j=>j>=0));
  progress();
 });
 label.append(box," "+item);list.append(label);
});
progress();renderVotes();renderQuiz();initShop();initSetup();
if(location.hash==="#shop")setTimeout(()=>openShop(),60);
if(location.hash==="#setup")setTimeout(()=>openSetup(),60);
if(location.hash==="#play-ready")setTimeout(()=>{history.replaceState(null,"","#play");playFromSetup()},80);
{const savedChar=store.get("loadoutchar","dumpling");
 setChar(CHARS[savedChar]&&isUnlocked(savedChar)?savedChar:"dumpling");}
if($("stage")){render();applyBackground();renderEnemy();renderBackgrounds();renderActBar();}

/* Leaderboard wiring: sheet + inline form + HUD/scoreboard claim buttons.
   Username only, no account. Server keeps best score per name. */
(function(){
 const sheetForm=$("lbsheetform"),form=$("lbform");
 async function handle(name,website,msgEl,onOk){
  name=(name||"").trim();
  if(total<1){msgEl.textContent="Squish at least once first, then claim your spot! 🥟";return;}
  if(name.length<3||name.length>16){msgEl.textContent="Nickname must be 3–16 characters — letters, numbers, spaces, _ . or -.";return;}
  if(lbSubmitting)return;lbSubmitting=true;
  msgEl.textContent="Claiming your spot…";
  try{
   const res=await submitScore(name,website);
   msgEl.textContent=res.d.place?`🏆 You're #${res.d.place} on the leaderboard! Your score now saves itself as you climb.`:"🏆 Score saved! It now saves itself as you climb.";
   showLbPeak(name,res);celebrate(res.d.place?`🏆 You're #${res.d.place} on the leaderboard, ${name}!`:"🏆 You're on the leaderboard!");
   if(onOk)onOk(res);
  }catch(e){msgEl.textContent=e.message||"Leaderboard is taking a breather — try again in a minute.";}
  finally{lbSubmitting=false}
 }
 if(sheetForm)sheetForm.addEventListener("submit",ev=>{
  ev.preventDefault();
  handle($("lbsheetname").value,$("lbsheetwebsite").value,$("lbsheetmsg"),
   ()=>setTimeout(()=>closeLbSheet(false),1800));
 });
 if(form){
  const nameInput=$("lbname");
  try{const saved=lbName();if(saved)nameInput.value=saved;}catch(e){}
  form.addEventListener("submit",ev=>{
   ev.preventDefault();
   handle(nameInput.value,$("lbwebsite").value,$("lbmsg"),null);
  });
 }
 const manual=()=>{ if(lbName()){$("scoreboard").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});loadScoreboard();}
                   else openLbSheet(total<1?"Squish a few times, then claim your spot!":"",true); };
 if($("hudjoin"))$("hudjoin").addEventListener("click",manual);
 if($("claimbtn"))$("claimbtn").addEventListener("click",manual);
 if($("lbsheetclose"))$("lbsheetclose").addEventListener("click",()=>closeLbSheet(true));
 if($("lbsheetlater"))$("lbsheetlater").addEventListener("click",()=>closeLbSheet(true));
 /* Sheet taps must never squish the stage behind it. */
 const sheet=$("lbsheet");
 if(sheet)["pointerdown","pointerup","touchstart","mousedown","click"].forEach(ev=>
  sheet.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 addEventListener("keydown",e=>{if(e.key==="Escape"&&sheet&&!sheet.hidden)closeLbSheet(true)});
 paintLbCtas();
 /* Returning player with an unsaved best: save it now (rate-limited). */
 setTimeout(()=>maybeAutoSave(false),2500);
})();

if($("lbshare"))$("lbshare").addEventListener("click",async()=>{
 const peak=$("lbpeak"),place=peak?peak.dataset.place:"",sc=peak?peak.dataset.score:"";
 const text=`I'm #${place||"?"} on the Squish Lab leaderboard with ${Number(sc||0).toLocaleString()} points! Can you beat me? Squish the dumpling, catch golden squishes, claim your spot: https://squishlab.vercel.app/leaderboard/`;
 try{
  if(navigator.share){await navigator.share({title:"Squish Lab leaderboard",text,url:"https://squishlab.vercel.app/leaderboard/"});return;}
  throw new Error("no-share");
 }catch(e){
  if(e&&e.name==="AbortError")return;
  try{await navigator.clipboard.writeText(text);$("lbsharemsg").textContent="Challenge copied — paste it anywhere!"}
  catch(_){$("lbsharemsg").textContent=text}
 }
});


/* ===== v13.1: setup / loadout screen (Coco 2026-12-13) =====
   Customization lived in three strips around the game. Now one setup
   sheet (and a /setup/ page sharing these containers): big preview,
   character, skin, background, act, wallet, shop shortcut, PLAY.
   Selections save immediately (loadoutchar + existing bg/act/skin
   keys); scores, unlocks and leaderboard are untouched. */
function setupSkin(){return SKINS.find(s=>s.id===shopState.equippedSkin&&(!s.char||s.char===current))}
function renderSetupPreview(){
 const prev=$("setuppreview");if(!prev)return;
 const c=CHARS[current],skin=setupSkin();
 prev.dataset.bg=enemyState.bg||"cream";
 const svg=$("setupsvg");
 if(svg){svg.innerHTML=c.svg;svg.style.filter=(c.filter)||(skin&&skin.filter)||"";
  svg.setAttribute("aria-label",c.label)}
 const acc=$("setupaccessory");
 if(acc)acc.textContent=(c.accessory)||(skin&&skin.accessory)||"";
 if($("setupname"))$("setupname").textContent=c.name+" squishy";
 const bg=BACKGROUNDS.find(b=>b.id===(enemyState.bg||"cream"));
 if($("setupsummary"))$("setupsummary").textContent=
  `${c.name}${skin?" · "+skin.name.replace(/ skin$/,""):""} · ${bg?bg.name:""} background · Act ${selectedAct}`;
 if($("setupcoins"))$("setupcoins").textContent=coins.toLocaleString();
 if($("setupgems"))$("setupgems").textContent=gems.toLocaleString();
}
function renderSetupSkins(){
 const box=$("setupskins");if(!box)return;box.innerHTML="";
 const art=(charKey,filter,acc)=>{const c=CHARS[charKey]||CHARS.dumpling;
  return `<span class="tileart" aria-hidden="true"><svg viewBox="0 0 300 300" style="filter:${filter||""}">${c.svg}</svg>${acc?`<span class="tileacc">${acc}</span>`:""}</span>`};
 const mk=(label,sub,active,disabled,onClick,artHtml)=>{
  const b=document.createElement("button");b.type="button";
  b.className="setupskin"+(active?" active":"")+(disabled?" locked":"");
  b.setAttribute("aria-pressed",String(!!active));
  b.innerHTML=`${artHtml||""}<span class="tilename">${label}</span><small>${sub}</small>`;b.disabled=!!disabled;
  if(onClick)b.addEventListener("click",onClick);box.append(b);return b;
 };
 mk("No skin","classic look",!shopState.equippedSkin,false,
    ()=>{shopState.equippedSkin=null;saveWallet();applySkin();renderSetupSkins()},
    art(current,"",""));
 SKINS.forEach(s=>{
  const owned=ownsItem(s.id),active=shopState.equippedSkin===s.id;
  const price=s.currency==="coins"?`🪙 ${s.price.toLocaleString()}`:`💎 ${s.price}`;
  const skinBtn=mk(s.name.replace(/ skin$/,""),
     owned?(active?"equipped ✓":(s.char?`for ${CHARS[s.char].name}`:"any squishy")):`${price} in Shop`,
     active,false,()=>{
      if(owned)equipSkin(s.id);
      else if($("shopsheet")){closeSetup();openShop("skins")}
      else location.href="/#shop";
     },art(s.char||current,s.filter,s.accessory||"✨"));
  if(!owned)skinBtn.classList.add("locked"); /* not owned yet: same dashed/muted look as locked tiles, still taps through to Shop */
 });
}
function openSetup(){
 const sheet=$("setupsheet");if(!sheet){location.href="/setup/";return}
 track("setup_open",{});
 renderActBar();refreshPicker();renderBackgrounds();renderSetupSkins();renderSetupPreview();
 const wrap=$("gamewrap");if(wrap&&!wrap.classList.contains("fs-on")&&!wrap.classList.contains("immersive"))wrap.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
 document.body.classList.add("sheet-open");
 sheet.hidden=false;sheet.scrollTop=0;requestAnimationFrame(()=>sheet.classList.add("show"));
}
function closeSetup(){
 const sheet=$("setupsheet");if(!sheet)return;
 sheet.classList.remove("show");sheet.hidden=true;document.body.classList.remove("sheet-open");
}
function playFromSetup(){
 const sheet=$("setupsheet");
 track("setup_play",{char:current,act:selectedAct});
 if(sheet)sheet.classList.add("to-game");
 setTimeout(()=>{
  if(sheet)sheet.classList.remove("to-game");
  closeSetup();
  const wrap=$("gamewrap"),inFs=wrap&&(wrap.classList.contains("fs-on")||wrap.classList.contains("immersive"));
  const st=$("stage");
  if(st&&!inFs)st.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});
  if(st){st.classList.remove("ready-pulse");void st.offsetWidth;st.classList.add("ready-pulse");
   setTimeout(()=>{try{st.focus({preventScroll:true})}catch(e){}},reduced?0:420)}
  celebrate(`${CHARS[current].name} is ready — squish! 🥟`);
 },reduced?0:340);
}
function initSetup(){
 document.querySelectorAll("[data-opensetup]").forEach(b=>
  b.addEventListener("click",e=>{e.preventDefault();openSetup()}));
 const sheet=$("setupsheet");
 if(sheet){
  ["pointerdown","pointerup","touchstart","mousedown","click"].forEach(ev=>
   sheet.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  if($("setupclose"))$("setupclose").addEventListener("click",closeSetup);
  if($("setupplay"))$("setupplay").addEventListener("click",playFromSetup);
  if($("setupshop"))$("setupshop").addEventListener("click",()=>{closeSetup();openShop()});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!sheet.hidden)closeSetup()});
 }
 /* /setup/ page: same containers, no game stage. */
 if($("setuppreview")&&!$("stage")){
  renderActBar();refreshPicker();renderBackgrounds();renderSetupSkins();
  if($("setupshop"))$("setupshop").addEventListener("click",()=>{location.href="/#shop"});
 }
 renderSetupPreview();
}
if(typeof window!=="undefined"&&window.SquishLabV13){
 window.SquishLabV13.openSetup=openSetup;
 window.SquishLabV13.closeSetup=closeSetup;
}


/* ===== v13.3: save export/import UI ===== */
(function initSaveUI(){
 const out=$("savecodeout"),inp=$("savecodein"),msg=$("savemsg");
 markSaved();
 if($("saveexport"))$("saveexport").addEventListener("click",async()=>{
  save();writeBackup();
  const code=exportSaveCode();
  if(out){out.value=code;out.select()}
  try{await navigator.clipboard.writeText(code);
   if(msg)msg.textContent="Save code copied! Keep it somewhere safe — paste it on any device/address to restore your progress. 💾";
  }catch(e){if(msg)msg.textContent="Save code ready below — copy the whole thing and keep it safe. 💾"}
  track("save_export",{total});
 });
 if($("saveimport"))$("saveimport").addEventListener("click",()=>{
  try{
   importSaveCode(inp?inp.value:"");
   track("save_import",{});
   if(msg)msg.textContent="Progress restored! Reloading your squishies… 🎉";
   setTimeout(()=>location.reload(),700);
  }catch(e){if(msg)msg.textContent=e.message}
 });
})();

/* ===== v12.1: fullscreen play mode (Coco playtest 2026-12-13) =====
   Desktop/Android: real Fullscreen API on #gamewrap.
   iOS Safari has no element fullscreen, so fall back to an immersive
   100dvh fixed overlay with scroll locked. Same compact HUD either way:
   score/combo/rank/enemy HP in one slim top bar, squishy big + centred,
   pickers hidden behind a toggle so nothing blocks the squishy. */
(function(){
 const wrap=$("gamewrap"),btn=$("fsbtn"),toggle=$("pickertoggle");
 if(!wrap||!btn)return;
 const isNative=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 const isImmersive=()=>wrap.classList.contains("immersive");
 const isOn=()=>isNative()||isImmersive();
 let scrollY=0;
 function paint(){
  const on=isOn();
  wrap.classList.toggle("fs-on",on);
  btn.textContent=on?"✕ Exit":"⛶ Full screen";
  btn.setAttribute("aria-label",on?"Exit full screen play mode":"Enter full screen play mode");
  if(!on){wrap.classList.remove("showpickers");if(toggle)toggle.setAttribute("aria-expanded","false")}
 }
 function lockScroll(){
  scrollY=window.scrollY;
  document.documentElement.classList.add("fs-lock");
  document.body.classList.add("fs-lock");
 }
 function unlockScroll(){
  document.documentElement.classList.remove("fs-lock");
  document.body.classList.remove("fs-lock");
  window.scrollTo(0,scrollY);
 }
 async function enter(){
  const req=wrap.requestFullscreen||wrap.webkitRequestFullscreen;
  if(req){
   try{await req.call(wrap);paint();return}catch(e){/* fall through to immersive */}
  }
  lockScroll();wrap.classList.add("immersive");paint();
 }
 async function exit(){
  if(isNative()){
   try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}
  }
  if(isImmersive()){wrap.classList.remove("immersive");unlockScroll()}
  paint();
 }
 /* Button taps must never squish: stop the press before it reaches #stage. */
 ["pointerdown","pointerup","touchstart","mousedown"].forEach(ev=>
  btn.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 btn.addEventListener("click",e=>{e.stopPropagation();isOn()?exit():enter()});
 if(toggle){
  ["pointerdown","pointerup"].forEach(ev=>toggle.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
  toggle.addEventListener("click",e=>{
   e.stopPropagation();openSetup();
  });
 }
 document.addEventListener("fullscreenchange",paint);
 document.addEventListener("webkitfullscreenchange",paint);
 addEventListener("keydown",e=>{if(e.key==="Escape"&&isImmersive()&&!anySheetOpen())exit()});
 /* Immersive (iOS): block page scroll/zoom gestures while playing,
    but let the picker panel scroll when it is open. */
 document.addEventListener("touchmove",e=>{
  if(!isImmersive())return;
  if(e.target.closest&&e.target.closest(".setupsheet,.shopsheet,.parentsheet,.lbsheet,.picker,.bgwrap"))return;
  e.preventDefault();
 },{passive:false});
 paint();
})();
