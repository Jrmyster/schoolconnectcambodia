// Philosophy of mind · SCC Chinese Room
const syncRoom=(()=>{
 const id=roomRow[0],parent='#learn/philosophy/philosophy-of-mind'
 const sheet=document.createElement('style')
 sheet.textContent='main.roomOpen>.courses,main.roomOpen>#lab353Entry{display:none!important}#crPage{display:block;margin:12px 0 24px;width:100%;min-width:0}main a#crEntry{display:flex;align-items:center;gap:14px;padding:16px 18px;background:linear-gradient(108deg,#0b343c,#14494d);border:1px solid #79dbbc;border-radius:17px;color:white;font-weight:750;text-decoration:none;margin:12px 0;line-height:1.45}#crEntry small{display:block;color:#bcf4df;font-size:14px;font-weight:500;margin-top:4px}#crEntry svg{width:48px;flex:none}#crEntry:hover{border-color:#ffe19a}'
 document.head.append(sheet)
 function mount(host,initial){
  const L=t,root=host.attachShadow({mode:'open'}),Q=s=>root.querySelector(s)
  const scroll=s=>Q(s)?.scrollIntoView({block:'start',behavior:'instant'})
  const levels=[L('Lower secondary','មធ្យមសិក្សាបឋមភូមិ'),L('Upper secondary','មធ្យមសិក្សាទុតិយភូមិ'),L('Undergraduate','បរិញ្ញាបត្រ'),L('Research','ស្រាវជ្រាវ')]
  const prompts=[
   [L('What did you have to know?','តើអ្នកត្រូវដឹងអ្វីខ្លះ?'),L('Try one turn without a translation. If a friend sees only your reply, what might they think you know? Tell them how you chose it.','សាកល្បងម្តងដោយមិនមើលការបកប្រែ។ បើមិត្តឃើញតែចម្លើយ តើគេអាចគិតថាអ្នកចេះអ្វី? ប្រាប់គេថាអ្នកជ្រើសវាដោយរបៀបណា។')],
   [L('Two explanations for one reply','ការពន្យល់ពីរចំពោះចម្លើយតែមួយ'),L('Imagine a fluent speaker and a person copying cards give the same reply. Suggest a follow-up question that would expose the limits of this small rulebook. Would it settle the case of an unlimited one?','អ្នកចេះភាសាចិន និងអ្នកចម្លងបណ្ណឆ្លើយដូចគ្នា។ សូមរកសំណួរបន្ទាប់មួយដែលបង្ហាញដែនកំណត់នៃសៀវភៅនេះ។ ចុះបើសៀវភៅគ្មានដែនកំណត់វិញ?')],
   [L('Who is the subject of understanding?','តើអ្នកណាជាអ្នកយល់?'),L('Write the argument twice. First use “the operator” as the subject of the conclusion. Then substitute “the entire system”. Which extra premise would justify that change? Defend or reject it.','សរសេរអំណះអំណាងពីរដង។ ដំបូងប្រើ «អ្នកអនុវត្តច្បាប់» ក្នុងសេចក្ដីសន្និដ្ឋាន រួចប្ដូរទៅជា «ប្រព័ន្ធទាំងមូល»។ តើត្រូវការបុព្វបទអ្វីបន្ថែម? ចូរការពារ ឬជំទាស់នឹងវា។')],
   [L('Design a test of grounding','រចនាការធ្វើតេស្តអត្ថន័យតាមបទពិសោធន៍'),L('Give two agents identical word pairs. Let only one handle the objects. Test both on a new object under changed lighting. Define a transfer measure, control for extra training time and predict what would count against your hypothesis. What would remain unknown about experience?','ឱ្យប្រព័ន្ធពីររៀនគូពាក្យដូចគ្នា។ ឱ្យតែមួយប៉ុណ្ណោះប៉ះវត្ថុ។ សាកល្បងទាំងពីរលើវត្ថុថ្មីក្រោមពន្លឺផ្សេង។ កំណត់រង្វាស់នៃការផ្ទេរចំណេះដឹង គ្រប់គ្រងពេលហ្វឹកហាត់ និងព្យាករលទ្ធផលដែលអាចបដិសេធសម្មតិកម្ម។ តើអ្វីនៅតែមិនអាចដឹងអំពីបទពិសោធន៍?')]
  ]
  const replies=[
   [L('Systems reply','ការតបតរតាមទស្សនៈប្រព័ន្ធ'),L('A single violinist cannot play a whole symphony alone. Perhaps the person, the instructions, the memory and the room together understand Chinese. Why look for understanding in just one part?','អ្នកលេងវីយូឡុងម្នាក់មិនអាចលេងគ្រប់ផ្នែកនៃបទភ្លេងវង់ធំតែម្នាក់ឯងបានទេ។ ប្រហែលជាមនុស្ស សេចក្ដីណែនាំ អង្គចងចាំ និងបន្ទប់រួមគ្នាទើបយល់ភាសាចិន។ ហេតុអ្វីត្រូវរកការយល់ក្នុងផ្នែកតែមួយ?'),L('Imagine memorizing every rule and card, then doing all the work in your head outdoors. Searle says you could still lack any grasp of Chinese. Critics ask whether the process in your head could itself understand.','ស្រមៃថាអ្នកចងចាំគ្រប់ច្បាប់ និងបណ្ណ ហើយអនុវត្តវាក្នុងចិត្តនៅខាងក្រៅ។ សឺលថា អ្នកនៅតែអាចមិនយល់ភាសាចិន។ អ្នករិះគន់សួរថា តើដំណើរការនៅក្នុងចិត្តនោះអាចយល់ដែរឬទេ?')],
   [L('Robot reply','ការតបតរតាមទស្សនៈរ៉ូបូត'),L('Give the room eyes and hands. A robot hears the word for water, sees a cup, pours water and learns what spills. Could connecting words to objects and actions give the symbols meaning?','ផ្ដល់ភ្នែក និងដៃឱ្យបន្ទប់។ រ៉ូបូតឮពាក្យ «ទឹក» ឃើញពែង ចាក់ទឹក ហើយរៀនថាអ្វីកំពប់។ តើការភ្ជាប់ពាក្យទៅនឹងវត្ថុ និងសកម្មភាពអាចផ្ដល់អត្ថន័យដល់និមិត្តសញ្ញាឬទេ?'),L('From inside, camera readings might just arrive as more symbols to sort. The dispute is whether the robot’s connection to the world changes what the whole machine can understand.','នៅខាងក្នុង ទិន្នន័យកាមេរ៉ាអាចគ្រាន់តែជានិមិត្តសញ្ញាបន្ថែមសម្រាប់តម្រៀប។ សំណួរគឺថា តើការទាក់ទងនឹងពិភពខាងក្រៅផ្លាស់ប្ដូរការយល់របស់រ៉ូបូតទាំងមូលឬទេ?')],
   [L('Brain simulator reply','ការតបតរតាមការក្លែងដំណើរការខួរក្បាល'),L('Suppose a machine reproduces the pattern of nerve activity in a fluent speaker’s brain, step by step. If those interactions produce understanding, might the machine understand too?','សន្មតថាម៉ាស៊ីនមួយបង្កើតឡើងវិញនូវលំនាំសកម្មភាពកោសិកាប្រសាទក្នុងខួរក្បាលអ្នកចេះភាសាចិន។ បើអន្តរកម្មទាំងនោះបង្កើតការយល់ តើម៉ាស៊ីនក៏អាចយល់ដែរឬទេ?'),L('Searle imagines pipes and valves copying the pattern. He doubts that copying it recreates the brain’s power to cause understanding. Which physical properties matter is still disputed.','សឺលស្រមៃពីបំពង់ និងសន្ទះដែលធ្វើតាមលំនាំនោះ។ គាត់សង្ស័យថាការចម្លងលំនាំអាចបង្កើតសមត្ថភាពរបស់ខួរក្បាលក្នុងការធ្វើឱ្យយល់។ លក្ខណៈរូបវន្តណាខ្លះសំខាន់នៅតែជាបញ្ហាជជែកគ្នា។')]
  ]
  root.innerHTML=`<style>/* Noto Sans CJK subset. Copyright 2010-2012 Google Corporation. 
 SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
 -----------------------------------------------------------

 PREAMBLE

 The goals of the Open Font License (OFL) are to stimulate worldwide
 development of collaborative font projects, to support the font
 creation efforts of academic and linguistic communities, and to provide
 a free and open framework in which fonts may be shared and improved in
 partnership with others.

 The OFL allows the licensed fonts to be used, studied, modified and
 redistributed freely as long as they are not sold by themselves. The
 fonts, including any derivative works, can be bundled, embedded,
 redistributed and/or sold with any software provided that any reserved
 names are not used by derivative works. The fonts and derivatives,
 however, cannot be released under any other type of license. The
 requirement for fonts to remain under this license does not apply to
 any document created using the fonts or their derivatives.

 DEFINITIONS

 "Font Software" refers to the set of files released by the Copyright
 Holder(s) under this license and clearly marked as such. This may
 include source files, build scripts and documentation.

 "Reserved Font Name" refers to any names specified as such after the
 copyright statement(s).

 "Original Version" refers to the collection of Font Software components
 as distributed by the Copyright Holder(s).

 "Modified Version" refers to any derivative made by adding to,
 deleting, or substituting -- in part or in whole -- any of the
 components of the Original Version, by changing formats or by porting
 the Font Software to a new environment.

 "Author" refers to any designer, engineer, programmer, technical writer
 or other person who contributed to the Font Software.

 PERMISSION & CONDITIONS

 Permission is hereby granted, free of charge, to any person obtaining a
 copy of the Font Software, to use, study, copy, merge, embed, modify,
 redistribute, and sell modified and unmodified copies of the Font
 Software, subject to the following conditions:

 1) Neither the Font Software nor any of its individual components, in
 Original or Modified Versions, may be sold by itself.

 2) Original or Modified Versions of the Font Software may be bundled,
 redistributed and/or sold with any software, provided that each copy
 contains the above copyright notice and this license. These can be
 included either as stand-alone text files, human-readable headers or
 in the appropriate machine-readable metadata fields within text or
 binary files as long as those fields can be easily viewed by the user.

 3) No Modified Version of the Font Software may use the Reserved Font
 Name(s) unless explicit written permission is granted by the
 corresponding Copyright Holder. This restriction only applies to the
 primary font name as presented to the users.

 4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
 Software shall not be used to promote, endorse or advertise any
 Modified Version, except to acknowledge the contribution(s) of the
 Copyright Holder(s) and the Author(s) or with their explicit written
 permission.

 5) The Font Software, modified or unmodified, in part or in whole, must
 be distributed entirely under this license, and must not be distributed
 under any other license. The requirement for fonts to remain under this
 license does not apply to any document created using the Font Software.

 TERMINATION

 This license becomes null and void if any of the above conditions are
 not met.

 DISCLAIMER

 THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
 MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
 OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
 COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
 DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
 OTHER DEALINGS IN THE FONT SOFTWARE.

License: GPL-3+
 This program is free software: you can redistribute it and/or modify
 it under the terms of the GNU General Public License as published by
 the Free Software Foundation, either version 3 of the License, or
 (at your option) any later version.

 This program is distributed in the hope that it will be useful,
 but WITHOUT ANY WARRANTY; without even the implied warranty of
 MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 GNU General Public License for more details.

 On Debian systems, the complete text of the GNU General
 Public License version 3 can be found in "/usr/share/common-licenses/GPL-3".
 */
@font-face{font-family:"SCC Han";font-display:swap;src:url("data:font/woff;base64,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") format("woff");unicode-range:U+4E00-9FFF,U+3002,U+FF1F}
:host{display:block;color:#f9f8ee;font:500 17px/1.6 "SCC Han",system-ui,"Noto Sans Khmer",sans-serif;--ink:#082433;--mint:#88f3d2;--gold:#ffd98d;--line:#365365;--quiet:#c2d6db;min-width:0;container-type:inline-size}
*{box-sizing:border-box} article{position:relative;background:#0a2331;border:1px solid var(--line);border-radius:24px;overflow:hidden;box-shadow:0 16px 58px #0013223d}
h1,h2,h3,p,ol{margin:0} h1,h2,h3{line-height:1.17;letter-spacing:-.035em;text-wrap:balance}
:host([lang=km]) :is(h1,h2,h3){letter-spacing:0;line-height:1.55}
h1{font-size:clamp(37px,5.4cqw,78px);max-width:13ch;margin:12px 0 18px}h2{font-size:clamp(25px,3cqw,40px);margin:7px 0 16px}h3{font-size:1.17em;margin-bottom:9px}p{max-width:69ch}
a{color:var(--mint);text-decoration-thickness:1px;text-underline-offset:4px}button,select{font:inherit;font-size:.94em;font-weight:700;color:inherit;border:1px solid #587587;background:#153949;min-height:46px;cursor:pointer;border-radius:12px;padding:9px 15px;transition:background .16s;line-height:1.45}
button:hover:not(:disabled){background:#245566}button.primary,button[aria-pressed=true],button.good{background:var(--mint);color:#093a36;border-color:transparent}button.primary:hover:not(:disabled),button[aria-pressed=true]:hover{background:#c1ffe9}button.bad{color:#ffd8c4;border-color:#ff9d78;background:#632f34}
button:disabled{cursor:default}button:focus-visible,summary:focus-visible,a:focus-visible,select:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
header,section,footer{padding:clamp(20px,3.6cqw,52px);scroll-margin-top:85px}
header{display:grid;grid-template-columns:1.04fr 1fr;align-items:center;gap:18px;background:radial-gradient(ellipse at 80% 52%,#1c686b 0,transparent 54%),linear-gradient(116deg,#101d32,#0b383e);border-bottom:1px solid #477778}
header p{font-size:1.12em;color:#e3f4f3}header svg{display:block;width:100%;height:auto}
.eyebrow{font-size:.79em;letter-spacing:.1em;font-weight:800;text-transform:uppercase;color:var(--gold)}:host([lang=km]) .eyebrow{letter-spacing:0}
.jump,.tabs,.buttons,.choices{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px;align-items:center}
section+section,footer{border-top:1px solid var(--line)}
section:nth-of-type(odd){background:#0c293a}
ol{padding-left:1.5em}li+li{margin-top:10px}li::marker{color:var(--gold);font-weight:800}
.split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(18px,3.2cqw,46px)}.panel{background:#112f40;border:1px solid #3a5969;padding:clamp(16px,2.3cqw,28px);border-radius:18px;min-width:0}
.panel h3,b{color:var(--mint)}.panel p+p,.spaced{margin-top:14px}
.grid{margin-top:22px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.manual{background:#fff3da;color:#30241c;border:0}.manual h3{color:#803323}
table{border-collapse:collapse;width:100%;margin:13px 0 3px}td,th{text-align:left;border-top:1px solid #b97b5d63;padding:8px 0}td:last-child,th:last-child{text-align:right}
th{font-size:.86em}td:last-child{font-weight:700;color:#87371e}
.han{font-family:"SCC Han","Noto Sans CJK SC","PingFang SC","Microsoft Yahei",sans-serif}
td.han,.choices button.han,.reply{font-size:clamp(20px,2.25cqw,27px)}.question{font-size:clamp(26px,4cqw,44px);color:var(--gold);display:block;line-height:1.6}
.choices{align-items:stretch}.choices button{flex:1 1 auto;min-width:80px;min-height:54px}
.muted,footer{font-size:.94em;color:var(--quiet)}.notice{margin-top:16px;padding:14px 17px;border-radius:0 12px 12px 0;background:#143b43;border-left:4px solid var(--mint)}.notice:empty{display:none}
details{margin-top:12px;padding:15px 19px;border:1px solid #446274;border-radius:16px;background:#102e40}
summary{font-weight:760;color:var(--gold);cursor:pointer;min-height:30px}
details p{margin-top:12px}details[open] summary{padding-bottom:10px;border-bottom:1px solid var(--line)}
.quiz button.option{display:block;margin-top:9px;text-align:left;width:100%;font-weight:550}.quiz h3{margin-top:12px;line-height:1.5}
.quiz{max-width:850px;margin:0 auto}progress{width:100%;height:9px;accent-color:var(--mint)}
footer a{display:block;padding:7px 0}footer h3{color:white}footer p{margin:12px 0}
@container(max-width:760px){header,.grid,.split{grid-template-columns:1fr}header svg{max-width:430px;margin:auto}h1{max-width:100%}.tabs button{flex:1 1 43%}.tabs{gap:7px}.tabs button{padding:9px 5px;font-size:14px}.choices button{padding:8px}.grid{gap:13px}}
@container(max-width:400px){header,section,footer{padding:16px}.panel{padding:13px}article{font-size:16px}td.han{font-size:19px}details{padding:12px}}
@media(prefers-reduced-motion:no-preference){.incoming{animation:arrive .55s both}.sent{animation:send .55s both}@keyframes arrive{from{transform:translate(-22px,6px);opacity:.3}}@keyframes send{from{transform:translate(-35px,-8px);opacity:.2}}}
.grid{scroll-margin-top:55px}.choices button,#test button,#follow button{scroll-margin-block:96px}
</style>
  <article><header><div><div class="eyebrow">${L('Philosophy of mind · 1980','ទស្សនវិជ្ជានៃចិត្ត · ១៩៨០')}</div>
  <h1>${L('The Chinese Room','បន្ទប់ភាសាចិន')}</h1>
  <p>${L('If you could answer every question in Chinese, would that mean you understood a single word?','បើអ្នកអាចឆ្លើយគ្រប់សំណួរជាភាសាចិន តើមានន័យថាអ្នកយល់ពាក្យណាមួយដែរឬទេ?')}</p>
  <div class="jump"><button class="primary" data-go="#try">${L('Try the experiment','សាកល្បង')} ↓</button><button data-go="#discussion">${L('Explore the debate','ស្វែងយល់ពីការជជែក')}</button><button data-go="#quiz">${L('Quiz · 10','សំណួរ · ១០')}</button></div></div>
  <svg viewBox="0 0 560 386" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L('Inside the room, a person at a desk matches cards using a book.','ក្នុងបន្ទប់ មនុស្សម្នាក់នៅតុផ្គូផ្គងបណ្ណតាមសៀវភៅ។')}">
<defs>
 <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#378181"/><stop offset="1" stop-color="#12515c"/></linearGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#da8756"/><stop offset="1" stop-color="#ffcd85"/></linearGradient>
 <linearGradient id="light" x2="0" y2="1"><stop stop-color="#ffe58b" stop-opacity=".5"/><stop offset="1" stop-color="#ffe58b" stop-opacity=".02"/></linearGradient>
 <pattern id="grain" width="42" height="21" patternUnits="userSpaceOnUse" patternTransform="rotate(26.565)"><path d="M0 1H42" stroke="#8a463a" stroke-opacity=".27"/></pattern>
 <g id="box"><path fill="#d79759" d="M0 0h42v31H0z"/><path fill="#f5c988" d="M-2 0h46v7H-2z"/><path d="M11 13h20v10H11z" fill="#fff1cd"/><path stroke="#976442" stroke-width="2" d="M16 18h10"/></g>
 <g id="leaf"><path fill="#64cb8d" d="M0 0Q-29 -34 -7 -38Q5 -32 0 0Z"/><path fill="#319574" d="M1 1Q-6 -22 21 -33Q28 -5 1 1Z"/><path fill="#a0de77" d="M0 0Q-31 -2 -28 -21Q-8 -23 0 0Z"/></g>
 <g id="shelf"><path fill="#102e3e" d="M0 0h161v96H0z"/><path fill="#79434a" d="M0 0h7v96H0zm154 0h7v96h-7z"/><path d="M0 3h161M0 49h161M0 94h161" stroke="#ec9966" stroke-width="7"/>
 <use href="#box" x="16" y="14"/><use href="#box" x="65" y="14"/><use href="#box" x="108" y="60"/><use href="#box" x="58" y="60"/>
 <path d="M120 12v33m-104 15v31" stroke="#f48160" stroke-width="10"/><path d="M131 16v29M28 55v36" stroke="#9cdfcb" stroke-width="10"/><path d="M141 10l5 34M37 61l11 28" stroke="#ffcb62" stroke-width="8"/></g>
</defs>
<ellipse cx="279" cy="318" rx="204" ry="43" fill="#000e22" opacity=".38"/>
<path fill="#8e4941" d="M60 256l211 104 225-112v15L271 375 60 271Z"/>
<path fill="#692e37" d="M272 360l224-112v15L272 375Z"/>
<path fill="url(#floor)" d="M60 256l221-110 215 102-225 112Z"/><path fill="url(#grain)" d="M60 256l221-110 215 102-225 112Z"/>
<path fill="url(#wall)" d="M60 256V122L281 12v134Z"/>
<path fill="#155063" d="M281 12l215 103v133L281 146Z"/>
<path d="M63 256V124L281 16l212 101v131" stroke="#81cbbb" stroke-width="7" fill="none"/>
<path d="M66 249l215-108 208 101" stroke="#12394b" stroke-width="8" fill="none"/>
<g transform="matrix(.83 .40 0 1 317 60)"><use href="#shelf"/></g>
<g transform="matrix(1 -.5 0 1 96 139)"><rect width="112" height="53" rx="4" fill="#ebaf6a"/><rect x="5" y="6" width="102" height="39" rx="3" fill="#102436"/><path d="M-6 47h123" stroke="#ffdc8d" stroke-width="8"/></g>
<g transform="translate(164 236)"><ellipse rx="22" ry="9" fill="#8a483a" opacity=".58"/><path d="M-17 -28h34L12 0q-12 7-24 0Z" fill="#fa714e"/><use href="#leaf" y="-26"/></g>
<path d="M264 37v28" stroke="#0d2535" stroke-width="4"/><path d="M241 79h48l-12-16h-25Z" fill="#ffaf43"/><ellipse cx="265" cy="79" rx="24" ry="5" fill="#fff8ba"/><path d="M241 79l-72 169h190L289 79Z" fill="url(#light)"/>
<ellipse cx="293" cy="270" rx="96" ry="27" fill="#963d3b" opacity=".32"/>
<path d="M306 189v68m38-56v58" stroke="#653740" stroke-width="8"/>
<path d="M285 172q44-29 68 4v42l-61 17Z" fill="#813948"/>
<path d="M252 201q-3-48 24-53l23-4q28 3 28 63l-49 20Z" fill="#ffc05b"/>
<path fill="#c47648" d="M273 136v21q9 12 21-2v-22Z"/>
<path d="M257 104q-8 15 1 37q12 16 29 1l12-14-1-24Z" fill="#f8af79"/>
<path fill="#172339" d="M252 115q-13-12 4-23q21-13 41 0q22 11 6 41l-10 8-7-18-8-14q-14 9-26 6Z"/>
<circle cx="290" cy="128" r="6" fill="#efa56c"/><path d="M254 124l8 1m15-2 10 2" stroke="#172339" stroke-width="2"/><circle cx="268" cy="125" r="8" fill="none" stroke="#172339" stroke-width="2"/><circle cx="266" cy="125" r="2"/>
<path d="M193 214v54m109-7v55m87-103v53" stroke="#713942" stroke-width="11"/>
<path fill="#8e4940" d="M180 206l91-42 130 47v14l-99 52-122-57Z"/>
<path fill="#ffdc96" d="M180 206l91-42 130 47-99 52Z"/>
<path d="M247 165l-13 19 14 9m62-23 5 21-21 13" fill="none" stroke="#ea9363" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M239 216l42-22 50 23-42 24Z" fill="#b54639"/><path d="M239 211l41-22 25 12 25 12-43 23Z" fill="#fffbea"/><path d="M263 223l42-22" stroke="#d9af85" stroke-width="3"/>
<path d="M252 211l24-13m-16 17 21-11m-2 17 25-13m-18 17 26-14" stroke="#788a9a" stroke-width="2"/>
<g class="incoming"><rect x="10" y="117" width="143" height="61" rx="10" fill="#fff3d2" stroke="#ffa45f" stroke-width="3"/><text x="81" y="156" text-anchor="middle" class="han" font-size="22" fill="#452b2a" data-question></text></g>
<path d="M379 208l44 20" stroke="#fff2a4" stroke-dasharray="5 4" stroke-width="3"/>
<g class="outgoing"><rect x="397" y="212" width="151" height="61" rx="10" fill="#bbffe4" stroke="#4ce0bd" stroke-width="3"/><text x="472" y="251" text-anchor="middle" class="han" font-size="22" fill="#062e3d" data-answer>?</text></g>
</svg>
</header>
  <section><div class="split"><div><div class="eyebrow">01 / ${L('The setup','ស្ថានការណ៍')}</div><h2>${L('Imagine you’re inside','ស្រមៃថាអ្នកនៅខាងក្នុង')}</h2>
  <p>${L('In 1980, philosopher John Searle proposed a thought experiment. You know no Chinese. You have a room full of Chinese symbols and a rulebook in English, a language you understand.','នៅឆ្នាំ ១៩៨០ ទស្សនវិទូ John Searle បានស្នើការពិសោធន៍ក្នុងគំនិតមួយ។ អ្នកមិនចេះភាសាចិនទេ។ ក្នុងបន្ទប់មាននិមិត្តសញ្ញាចិន និងសៀវភៅច្បាប់ជាភាសាអង់គ្លេសដែលអ្នកយល់។')}</p></div>
  <ol><li>${L('A Chinese speaker slips a written question through a slot.','អ្នកចេះភាសាចិនស៊កសំណួរជាលាយលក្ខណ៍អក្សរតាមប្រហោងតូចមួយ។')}</li>
  <li>${L('You check the shapes, follow instructions and copy symbols from boxes onto a reply card.','អ្នកពិនិត្យរូបរាង ធ្វើតាមសេចក្ដីណែនាំ ហើយចម្លងនិមិត្តសញ្ញាពីប្រអប់ដាក់លើបណ្ណឆ្លើយ។')}</li>
  <li>${L('You slide the card back. Imagine the rules are so good that the person outside cannot distinguish your replies from those of a fluent speaker.','អ្នកស៊កបណ្ណត្រឡប់ទៅវិញ។ ស្រមៃថាច្បាប់ល្អរហូតដល់អ្នកនៅខាងក្រៅមិនអាចបែងចែកចម្លើយរបស់អ្នកពីចម្លើយអ្នកចេះភាសាចិនបាន។')}</li></ol></div>
  <p class="notice">${L('That imagined conversation is a language version of a Turing test. It tests what an observer can tell from the replies. The question is what happens inside.','ការសន្ទនាក្នុងគំនិតនេះស្រដៀងនឹងតេស្ត Turing ផ្នែកភាសា។ វាវាស់អ្វីដែលអ្នកសង្កេតអាចដឹងពីចម្លើយ។ សំណួរគឺ តើមានអ្វីកើតឡើងនៅខាងក្នុង?')}</p></section>
  <section id="try"><div class="eyebrow">02 / ${L('Your turn','វេនអ្នក')}</div>
  <h2>${L('Send a reply by shape alone','ឆ្លើយតាមរូបរាងតែប៉ុណ្ណោះ')}</h2>
  <p>${L('Find the incoming message in the rulebook. Choose the reply on that row. Already read Chinese? Switch to invented symbols.','រកសារដែលទទួលបានក្នុងសៀវភៅច្បាប់។ ជ្រើសចម្លើយនៅជួរដូចគ្នា។ បើអ្នកចេះភាសាចិនរួចហើយ សូមប្ដូរទៅនិមិត្តសញ្ញាប្រឌិត។')}</p>
  <div class="buttons"><button id="cipher" aria-pressed="false">${L('Invented symbols','និមិត្តសញ្ញាប្រឌិត')}</button><span id="progress" class="muted"></span></div>
  <div class="grid"><div class="panel manual"><h3>${L('Rulebook','សៀវភៅច្បាប់')}</h3>
  <table><thead><tr><th>${L('If you see','បើឃើញ')}</th><th>${L('Send back','ផ្ញើត្រឡប់')}</th></tr></thead><tbody></tbody></table></div>
  <div class="panel"><div class="eyebrow">${L('Incoming message','សារចូល')}</div><span class="question han"></span>
  <div class="choices"></div><div class="notice" id="feedback" role="status"></div><div id="follow"></div></div></div>
  <p class="muted spaced">${L('This three-rule game is a miniature illustration. A real conversation could take an unexpected turn. Searle asks us to imagine rules that could handle even that.','ល្បែងដែលមានច្បាប់បីនេះគ្រាន់តែជាឧទាហរណ៍ខ្លី។ ការសន្ទនាពិតអាចប្ដូរទិសដោយនឹកស្មានមិនដល់។ សឺលឱ្យយើងស្រមៃថាច្បាប់អាចដោះស្រាយសូម្បីតែស្ថានភាពបែបនោះ។')}</p></section>
  <section id="idea"><div class="eyebrow">03 / ${L('The argument','អំណះអំណាង')}</div>
  <h2>${L('Where does meaning enter?','តើអត្ថន័យកើតឡើងនៅពេលណា?')}</h2>
  <div class="split"><div class="panel"><h3>${L('Syntax · Form','វាក្យសម្ពន្ធ · ទម្រង់')}</h3><p>${L('You can check whether two cards carry the same marks in the same order. Syntax concerns how symbols are arranged and combined according to rules.','អ្នកអាចពិនិត្យថាបណ្ណពីរមានសញ្ញាដូចគ្នាតាមលំដាប់ដូចគ្នាឬទេ។ វាក្យសម្ពន្ធពាក់ព័ន្ធនឹងការរៀបចំ និងផ្សំនិមិត្តសញ្ញាតាមច្បាប់។')}</p></div>
  <div class="panel"><h3>${L('Semantics · Meaning','អត្ថន័យវិទ្យា · អត្ថន័យ')}</h3><p>${L('A reader sees 水 and thinks of water. They might bring a glass to a thirsty friend. Semantics concerns what a symbol refers to and what a sentence means in context.','អ្នកអានឃើញ 水 ហើយគិតដល់ទឹក។ គេអាចយកទឹកមួយកែវឱ្យមិត្តដែលស្រេក។ អត្ថន័យវិទ្យាពាក់ព័ន្ធនឹងអ្វីដែលសញ្ញាសំដៅដល់ និងន័យរបស់ប្រយោគតាមបរិបទ។')}</p></div></div>
  <p class="spaced">${L('Searle challenged a claim he called “strong AI”. On that view, running the right program is enough for a computer literally to understand. He argued that formal rules alone cannot supply meaning, even if the conversation sounds perfect.','សឺលបានជំទាស់នឹងទស្សនៈដែលគាត់ហៅថា «AI ខ្លាំង» ដែលថាការដំណើរការកម្មវិធីត្រឹមត្រូវគ្រប់គ្រាន់ឱ្យកុំព្យូទ័រយល់ពិតប្រាកដ។ គាត់អះអាងថាច្បាប់ទម្រង់តែមួយមុខមិនអាចផ្ដល់អត្ថន័យបានទេ ទោះការសន្ទនាល្អឥតខ្ចោះក៏ដោយ។')}</p>
  <p class="notice">${L('Simulated rain leaves your desk dry. But a simulated calculator really can add. Which case is understanding more like? The analogy raises the question and leaves room for disagreement.','ភ្លៀងក្នុងការក្លែងលើកុំព្យូទ័រមិនធ្វើឱ្យតុសើមទេ។ ប៉ុន្តែម៉ាស៊ីនគិតលេខនិម្មិតអាចបូកលេខបានពិត។ តើការយល់ស្រដៀងនឹងករណីមួយណា? ការប្រៀបធៀបនេះបើកផ្លូវឱ្យជជែក។')}</p></section>
  <section id="discussion"><div class="eyebrow">04 / ${L('The debate','ការជជែក')}</div><h2>${L('Who, if anyone, understands?','តើមានអ្នកណាយល់ដែរឬទេ?')}</h2>
  ${replies.map(([title,claim,response],i)=>`<details ${i?'':'open'}><summary>${title}</summary><p>${claim}</p><p><b>${L('Searle’s response','ការឆ្លើយតបរបស់សឺល')}</b> · ${response}</p></details>`).join('')}
  <p class="spaced">${L('Modern language models learn patterns during training. This card game does not describe how they work. The philosophical question still applies. What evidence would justify saying a system understands? Whether it has conscious experiences is a further question.','គំរូភាសាទំនើបរៀនលំនាំក្នុងពេលហ្វឹកហាត់។ ល្បែងបណ្ណនេះមិនពិពណ៌នាពីរបៀបដំណើរការរបស់វាទេ។ សំណួរទស្សនវិជ្ជានៅតែមាន។ តើភស្តុតាងអ្វីអាចបញ្ជាក់ថាប្រព័ន្ធយល់? ថាតើវាមានបទពិសោធន៍ដឹងខ្លួនឬទេ គឺជាសំណួរមួយទៀត។')}</p>
  <div class="tabs" role="group" aria-label="${L('Discussion level','កម្រិតពិភាក្សា')}">${levels.map(n=>'<button>'+n+'</button>').join('')}</div><div class="notice" id="prompt" aria-live="polite"></div></section>
  <section id="quiz"><div class="quiz"><div class="eyebrow">05 / ${L('Check your understanding','ពិនិត្យការយល់ដឹង')}</div><h2>${L('What did the room show?','តើបន្ទប់នេះបង្ហាញអ្វី?')}</h2><div id="test"></div></div></section>
  <footer><h3>${L('Read and watch','អាន និងមើល')}</h3>
  <a href="https://doi.org/10.1017/S0140525X00005756">John R. Searle · Minds, brains, and programs (1980) ↗</a>
  <a href="https://plato.stanford.edu/entries/chinese-room/">Stanford Encyclopedia of Philosophy · The Chinese Room Argument ↗</a>
  <a href="https://iep.utm.edu/chinese-room-argument/">Internet Encyclopedia of Philosophy · The Chinese Room Argument ↗</a>
  <a href="https://www.youtube.com/watch?v=INBf8gDyO40">School Connect Cambodia · Can Machines Think? Turing, the Chinese Room and AI ↗</a>
  <a href="${parent}">← ${L('Philosophy of mind','ទស្សនវិជ្ជានៃចិត្ត')}</a></footer></article>`
  const turns=[
   ['你好吗？','我很好。','Nǐ hǎo ma?','Wǒ hěn hǎo.',L('How are you?','តើអ្នកសុខសប្បាយទេ?'),L('I’m very well.','ខ្ញុំសុខសប្បាយណាស់។'),'◇○△','○□◇'],
   ['你喝什么？','我喝水。','Nǐ hē shénme?','Wǒ hē shuǐ.',L('What do you drink?','តើអ្នកផឹកអ្វី?'),L('I drink water.','ខ្ញុំផឹកទឹក។'),'◇○□','△○◇'],
   ['你饿吗？','我不饿。','Nǐ è ma?','Wǒ bú è.',L('Are you hungry?','តើអ្នកឃ្លានទេ?'),L('I’m not hungry.','ខ្ញុំមិនឃ្លានទេ។'),'◇△○','○◇□']
  ]
  let invented=false,n=0
  function turn(){
   const current=[1,2,0][n],row=turns[current],offset=invented?6:0
   const lang=invented?'':'lang="zh-Hans"'
   Q('tbody').innerHTML=turns.map(r=>`<tr><td class="han" ${lang}>${r[offset]}</td><td class="han" ${lang}>${r[offset+1]}</td></tr>`).join('')
   Q('.question').textContent=Q('[data-question]').textContent=row[offset]
   Q('.question').lang=invented?'':'zh-Hans'
   Q('[data-answer]').textContent='?'
   Q('.outgoing').classList.remove('sent')
   Q('#progress').textContent=L('Message','សារ')+' '+(n+1)+' / 3'
   const feedback=Q('#feedback'),follow=Q('#follow'),choices=Q('.choices')
   feedback.textContent=follow.textContent=choices.textContent=''
   function step(title,handler){
    follow.innerHTML='<button class="primary spaced">'+title+'</button>'
    const button=follow.firstChild
    button.onclick=handler;button.focus({preventScroll:true})
   }
   for(const index of [[0,2,1],[2,1,0],[1,0,2]][n]){
    const b=document.createElement('button');b.textContent=turns[index][offset+1];b.className='han';if(!invented)b.lang='zh-Hans'
    choices.append(b)
    b.onclick=()=>{
     if(index!==current){b.classList.add('bad');feedback.textContent=L('Look at the entire left column entry, including the last mark. Try again.','មើលសញ្ញាទាំងអស់នៅជួរឈរខាងឆ្វេង រួមទាំងសញ្ញាចុងក្រោយ។ សូមព្យាយាមម្ដងទៀត។');return}
     b.classList.add('good')
     Array.from(choices.children).forEach(x=>x.disabled=true)
     Q('[data-answer]').textContent=b.textContent
     Q('.outgoing').classList.add('sent')
     feedback.textContent=L('Reply sent. Before you look, can you say what the stranger asked?','បានផ្ញើចម្លើយ។ មុននឹងមើល តើអ្នកអាចប្រាប់បានទេថាគេសួរអ្វី?')
     step(L('Reveal meaning','បង្ហាញអត្ថន័យ'),()=>{
      feedback.innerHTML=[0,1].map(i=>`<p><b class="han" lang="zh-Hans">${row[i]}</b> · ${row[2+i]}<br>${row[4+i]}</p>`).join('')+'<p>'+L('The rule gave you the reply. Which part gave you its meaning?','ច្បាប់ផ្ដល់ចម្លើយ។ តើផ្នែកណាផ្ដល់អត្ថន័យដល់អ្នក?')+'</p>'
      step(n===2?L('Start again','ចាប់ផ្ដើមម្ដងទៀត'):L('Next message','សារបន្ទាប់'),()=>{n=(n+1)%3;turn();scroll('.grid');Q('.choices button').focus({preventScroll:true})})
     })
    }
   }
  }
  Q('#cipher').onclick=e=>{invented=!invented;e.currentTarget.setAttribute('aria-pressed',String(invented));turn()}
  turn()
  function level(i){
   root.querySelectorAll('.tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
   Q('#prompt').innerHTML='<h3>'+prompts[i][0]+'</h3><p>'+prompts[i][1]+'</p>'
  }
  root.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>{level(i);save('nav.level',i)})
  level(initial)
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>scroll(b.dataset.go))
  host.simplify=()=>{level(0);scroll('#try')}
  host.quiz=()=>scroll('#quiz')
  const items=[
   [L('What must the person inside already know?','តើអ្នកនៅខាងក្នុងត្រូវចេះអ្វីជាមុន?'),L('How to read the instructions','របៀបអានសេចក្ដីណែនាំ'),L('How to speak Chinese','របៀបនិយាយភាសាចិន'),L('What every card means','អត្ថន័យនៃបណ្ណទាំងអស់'),L('The operator can follow a manual written in a familiar language.','អ្នកអនុវត្តអាចធ្វើតាមសៀវភៅដែលសរសេរជាភាសាដែលខ្លួនចេះ។')],
   [L('What can the observer check directly?','តើអ្នកសង្កេតអាចពិនិត្យអ្វីដោយផ្ទាល់?'),L('Whether the reply fits the question','ថាចម្លើយសមនឹងសំណួរឬអត់'),L('What the operator feels','អារម្មណ៍អ្នកនៅក្នុងបន្ទប់'),L('Whether the room has a mind','ថាបន្ទប់មានចិត្តឬទេ'),L('The observer sees the exchange and has to infer what produced it.','អ្នកសង្កេតឃើញការឆ្លើយឆ្លង ហើយត្រូវសន្និដ្ឋានពីមូលហេតុ។')],
   [L('Which task uses syntax alone?','តើការងារណាប្រើតែទម្រង់និមិត្តសញ្ញា?'),L('Matching the order of marks','ផ្គូផ្គងលំដាប់សញ្ញា'),L('Explaining a joke','ពន្យល់រឿងកំប្លែង'),L('Identifying a promise','ស្គាល់ន័យនៃការសន្យា'),L('You can compare shapes and order without translating them.','អ្នកអាចប្រៀបធៀបរូបរាង និងលំដាប់ដោយមិនបកប្រែ។')],
   [L('Which question is about semantics?','សំណួរណានិយាយអំពីអត្ថន័យ?'),L('What does 水 refer to?','តើ 水 សំដៅលើអ្វី?'),L('How many strokes are there?','តើមានប៉ុន្មានគំនូស?'),L('Which card is first?','តើបណ្ណណានៅមុខគេ?'),L('Reference connects an expression to what it is about.','ការយោងភ្ជាប់ពាក្យទៅនឹងអ្វីដែលវាសំដៅដល់។')],
   [L('Which claim does Searle challenge?','តើសឺលជំទាស់នឹងទស្សនៈណា?'),L('The right program alone guarantees understanding','កម្មវិធីត្រឹមត្រូវតែមួយមុខធានាការយល់'),L('A machine can sort symbols','ម៉ាស៊ីនអាចតម្រៀបសញ្ញា'),L('Software can help people learn','កម្មវិធីអាចជួយមនុស្សរៀន'),L('His target is the sufficiency of running a program.','គាត់សួរថាការដំណើរការកម្មវិធីតែមួយមុខគ្រប់គ្រាន់ឬទេ។')],
   [L('A classmate says the whole room understands. Which reply is this?','មិត្តរួមថ្នាក់ថាបន្ទប់ទាំងមូលយល់។ នេះជាការតបតរមួយណា?'),L('Systems','ប្រព័ន្ធ'),L('Robot','រ៉ូបូត'),L('Brain simulator','ការក្លែងខួរក្បាល'),L('This shifts attention from a component to the organized whole.','វាប្ដូរការយកចិត្តទុកដាក់ពីផ្នែកមួយទៅកាន់ប្រព័ន្ធទាំងមូល។')],
   [L('Why imagine memorizing every rule?','ហេតុអ្វីស្រមៃថាចងចាំច្បាប់ទាំងអស់?'),L('To bring the system inside one person','ដើម្បីដាក់ប្រព័ន្ធទាំងមូលក្នុងមនុស្សម្នាក់'),L('To measure reading speed','ដើម្បីវាស់ល្បឿនអាន'),L('To learn the translations','ដើម្បីរៀនការបកប្រែ'),L('Searle asks if doing every step internally adds meaning.','សឺលសួរថាការធ្វើគ្រប់ជំហានក្នុងចិត្តបន្ថែមអត្ថន័យឬទេ។')],
   [L('Which change tests the robot reply?','តើការផ្លាស់ប្ដូរណាសាកល្បងទស្សនៈរ៉ូបូត?'),L('Let the agent see and use a cup','ឱ្យប្រព័ន្ធមើល និងប្រើពែង'),L('Add more printed cards','បន្ថែមបណ្ណបោះពុម្ព'),L('Use a faster printer','ប្រើម៉ាស៊ីនបោះពុម្ពលឿនជាងមុន'),L('The robot reply appeals to perception and action.','ទស្សនៈនេះផ្អែកលើការទទួលដឹង និងសកម្មភាព។')],
   [L('What do the pipes and valves represent?','តើបំពង់ និងសន្ទះតំណាងឱ្យអ្វី?'),L('A pattern of neural activity','លំនាំសកម្មភាពប្រសាទ'),L('The strokes of Chinese characters','គំនូសអក្សរចិន'),L('The observer’s questions','សំណួរអ្នកសង្កេត'),L('Searle asks whether copying a pattern copies its causal powers.','សឺលសួរថាការចម្លងលំនាំអាចចម្លងសមត្ថភាពបង្កើតផលរបស់វាដែរឬទេ។')],
   [L('What does completing this game establish?','តើការបញ្ចប់ល្បែងនេះបង្ហាញអ្វី?'),L('A limited task can be solved by matching forms','កិច្ចការមានកំណត់អាចធ្វើបានដោយផ្គូផ្គងទម្រង់'),L('No machine could ever think','គ្មានម៉ាស៊ីនណាអាចគិតបានជាដាច់ខាត'),L('A fluent reply proves consciousness','ចម្លើយស្ទាត់ជំនាញបញ្ជាក់ស្មារតី'),L('Three examples cannot settle what makes any system conscious.','ឧទាហរណ៍បីមិនអាចសម្រេចថាអ្វីធ្វើឱ្យប្រព័ន្ធមានស្មារតីទេ។')]
  ]
  let ix=0,score=0
  const test=Q('#test')
  function quiz(){
   if(ix===items.length){
    test.innerHTML='<h3>'+L('Your score','ពិន្ទុរបស់អ្នក')+' · '+score+' / 10</h3><p>'+L('Choose the reply you find strongest. What would change your mind?','ជ្រើសការតបតរដែលអ្នកយល់ថារឹងមាំបំផុត។ តើអ្វីនឹងធ្វើឱ្យអ្នកប្ដូរគំនិត?')+'</p><button class="spaced">'+L('Try again','សាកល្បងម្ដងទៀត')+'</button>'
    Q('#test button').onclick=()=>{ix=score=0;quiz()};return
   }
   const data=items[ix],order=[1,2,3]
   for(let k=2;k>0;k--){const r=Math.floor(Math.random()*(k+1));[order[k],order[r]]=[order[r],order[k]]}
   test.innerHTML=`<span>${ix+1} / 10</span><progress value="${ix}" max="10" aria-label="${L('Quiz progress','វឌ្ឍនភាព')}"></progress><h3>${data[0]}</h3>${order.map(i=>'<button class="option">'+data[i]+'</button>').join('')}<div role="status" class="notice"></div>`
   const buttons=root.querySelectorAll('.option')
   buttons.forEach((b,k)=>b.onclick=()=>{
    const ok=order[k]===1
    if(ok)score++;else b.classList.add('bad')
    buttons.forEach((a,i)=>{a.disabled=true;if(order[i]===1)a.classList.add('good')})
    Q('#test .notice').textContent=(ok?L('Correct. ','ត្រឹមត្រូវ។ '):L('Answer · ','ចម្លើយ · ')+data[1]+'. ')+data[4]
    const next=document.createElement('button')
    next.className='primary spaced';next.textContent=ix===9?L('Show score','មើលពិន្ទុ'):L('Next','បន្ទាប់')+' →'
    next.onclick=()=>{ix++;quiz();scroll('#quiz');Q('#test button').focus({preventScroll:true})}
    test.append(next);next.focus({preventScroll:true})
   })
  }
  quiz()
 }
 return (route,main)=>{
  const lang=km?'km':'en',here=route===id
  main.classList.toggle('roomOpen',here)
  const old=$('#crEntry'),panel=$('#crPage')
  const subject=route==='#learn/philosophy'
  const anchor=subject?$('.courses .cxTopics'):route===parent?$('.courses .cxHint'):null
  const query=subject&&normalized($('.courses .cxFind input')?.value||'')
  const show=anchor&&(!query||query.split(' ').every(w=>normalized(roomRow.join(' ')).includes(w)))
  if(!show||old?.lang!==lang||old?.dataset.route!==route)old?.remove()
  if(show&&!$('#crEntry')){
   const entry=make('a','');entry.id='crEntry';entry.lang=lang;entry.dataset.route=route;entry.href=id
   entry.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M2 14L24 4l22 10v21L24 46 2 35Z" fill="#fdd897"/><path d="M2 14l22 11v21L2 35Z" fill="#eb975f"/><path d="M46 14L24 25v21l22-11Z" fill="#49bfa6"/><path d="M7 24l12 6m10 1 12-6" stroke="#193346" stroke-width="4"/></svg><span>'+name(roomRow)+' →<small>'+t('Can a perfect reply hide a lack of understanding?','តើចម្លើយល្អឥតខ្ចោះអាចលាក់ការមិនយល់ដែរឬទេ?')+'</small></span>'
   if(subject)anchor.before(entry);else anchor.after(entry)
  }
  if(!here){panel?.remove();return}
  if(panel?.lang===lang)return
  panel?.remove()
  const page=make('section',''),host=make('div','')
  page.id='crPage';page.lang=host.lang=lang
  page.innerHTML='<div class="sc" style="margin:10px 0">'+savedBtn(id)+' '+shareBtn()+'</div><div class="sc scLesson">'+actions(id,subjectIndex(id))+'</div>'
  page.lastElementChild.before(host);$('#scBar').after(page)
  mount(host,Math.max(0,Math.min(3,Math.trunc(+get('nav.level',0))||0)))
  page.simplify=host.simplify;page.quiz=host.quiz
  if(!panel)scrollTo(0,0)
 }
})()
