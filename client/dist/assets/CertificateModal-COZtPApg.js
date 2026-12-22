import{c as a,j as e,o as p,B as f}from"./index-DPzwqLBY.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],w=a("Award",g);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],j=a("Download",v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],u=a("ShieldCheck",C);function k({open:m,onClose:l,recipientName:n,courseTitle:o,language:r,completedLessons:d,totalLessons:t,eligible:s}){const c=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),h=()=>{const y=`
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="650" viewBox="0 0 1000 650">
  <rect width="1000" height="650" fill="#101114"/>
  <rect x="28" y="28" width="944" height="594" rx="16" fill="#17191E" stroke="#30333A" stroke-width="2"/>
  <text x="500" y="105" text-anchor="middle" fill="#6488FF" font-family="Arial, sans-serif" font-size="18" font-weight="bold" letter-spacing="4">CODEMASTER ACADEMY</text>
  <text x="500" y="165" text-anchor="middle" fill="#F4F4F5" font-family="Arial, sans-serif" font-size="40" font-weight="bold">Certificate of Mastery</text>
  <text x="500" y="235" text-anchor="middle" fill="#A1A1AA" font-family="Arial, sans-serif" font-size="18">This certifies that</text>
  <text x="500" y="300" text-anchor="middle" fill="#F4F4F5" font-family="Arial, sans-serif" font-size="42" font-weight="bold">${n}</text>
  <line x1="250" y1="322" x2="750" y2="322" stroke="#30333A" stroke-width="1.5"/>
  <text x="500" y="375" text-anchor="middle" fill="#A1A1AA" font-family="Arial, sans-serif" font-size="18">has successfully completed all ${t} interactive lessons and debugging labs in</text>
  <text x="500" y="425" text-anchor="middle" fill="#70D6B0" font-family="Arial, sans-serif" font-size="28" font-weight="bold">${o} (${r.toUpperCase()})</text>
  <text x="200" y="545" text-anchor="middle" fill="#71717A" font-family="Arial, sans-serif" font-size="15">Issued: ${c}</text>
  <text x="800" y="545" text-anchor="middle" fill="#70D6B0" font-family="Arial, sans-serif" font-size="15">CodeMaster Verified</text>
</svg>`.trim(),A=new Blob([y],{type:"image/svg+xml"}),x=URL.createObjectURL(A),i=document.createElement("a");i.href=x,i.download=`CodeMaster-${r}-Certificate.svg`,i.click(),URL.revokeObjectURL(x)};return e.jsxs(p,{open:m,onClose:l,title:"Course Completion Certificate",maxWidth:"max-w-3xl",children:[e.jsxs("div",{className:"rounded-xl p-8 bg-[#101114] border border-[#30333A] text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D2026] border border-[#30333A] text-[#6488FF] text-[11px] font-mono uppercase tracking-widest",children:[e.jsx(w,{className:"w-3.5 h-3.5"})," CodeMaster Credential"]}),e.jsx("h2",{className:"font-display text-3xl font-bold text-[#F4F4F5]",children:"Certificate of Mastery"}),e.jsx("p",{className:"text-sm text-[#A1A1AA]",children:"Awarded to"}),e.jsx("p",{className:"font-display text-3xl font-bold text-[#70D6B0]",children:n}),e.jsxs("p",{className:"text-sm text-[#A1A1AA] max-w-lg mx-auto",children:["For completing all interactive lessons, coding drills, and test-verified debugging labs in"," ",e.jsx("strong",{className:"text-[#F4F4F5]",children:o})," (",d,"/",t," lessons)."]}),e.jsxs("div",{className:"pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#71717A] border-t border-[#30333A]",children:[e.jsxs("span",{children:["Issued: ",c]}),e.jsxs("span",{className:"inline-flex items-center gap-1 text-[#70D6B0]",children:[e.jsx(u,{className:"w-4 h-4"}),s?"Verified Credential":`Preview (${d}/${t})`]})]})]}),e.jsxs("div",{className:"mt-5 flex justify-end gap-2",children:[e.jsx(f,{variant:"outline",size:"sm",onClick:l,children:"Close"}),e.jsxs(f,{size:"sm",onClick:h,disabled:!s,children:[e.jsx(j,{className:"w-3.5 h-3.5"}),s?"Download Certificate (SVG)":"Complete 100% to Unlock"]})]})]})}export{w as A,k as C};
