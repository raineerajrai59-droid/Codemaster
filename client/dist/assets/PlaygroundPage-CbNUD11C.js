import{c as R,k as L,j as e,l as P,M as F,B as p,g as O,T as I,a as B}from"./index-DPzwqLBY.js";import{u as z,r as a}from"./react-Bzlo3UZR.js";import{M as $}from"./MonacoRunner-rY7FWhYx.js";import{R as _,P as q}from"./rotate-ccw-CHirjlrY.js";import"./monaco-hN45R5su.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]],G=R("Eraser",D),b={python:{filename:"main.py",label:"Python 3.12"},java:{filename:"Main.java",label:"Java 23"},c:{filename:"main.c",label:"GCC C11"}},n={python:[{title:"List Comprehension",code:`nums = [1, 2, 3, 4, 5, 6]
evens = [n * n for n in nums if n % 2 == 0]
print("Squared evens:", evens)`,stdin:""},{title:"Fibonacci Generator (stdin)",code:`n = int(input() or 7)
a, b = 0, 1
out = []
for _ in range(n):
    out.append(str(a))
    a, b = b, a + b
print(" -> ".join(out))`,stdin:"7"}],java:[{title:"Stream API Average",code:`import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> scores = List.of(75, 92, 88, 60, 95);
        double avg = scores.stream().mapToInt(Integer::intValue).average().orElse(0);
        System.out.println("Average Score: " + avg);
    }
}`,stdin:""},{title:"Scanner Input",code:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.hasNextLine() ? sc.nextLine() : "Learner";
        System.out.println("Hello, " + name + "!");
    }
}`,stdin:"CodeMaster Dev"}],c:[{title:"Pointer Array Traversal",code:`#include <stdio.h>

int main(void) {
    int arr[] = {10, 20, 30, 40};
    int *p = arr, sum = 0;
    for (int i = 0; i < 4; i++) sum += *(p + i);
    printf("Pointer Sum = %d\\n", sum);
    return 0;
}`,stdin:""},{title:"Dynamic Memory (calloc)",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 4;
    if (scanf("%d", &n) != 1) n = 4;
    int *buf = calloc(n, sizeof(int));
    if (!buf) return 1;
    for (int i = 0; i < n; i++) buf[i] = (i + 1) * 10;
    printf("Last item: %d\\n", buf[n - 1]);
    free(buf);
    return 0;
}`,stdin:"5"}]};function Q(){const{theme:j}=L(),N=z(),[s,w]=a.useState("python"),[h,v]=a.useState(0),[d,m]=a.useState(n.python[0].code),[g,u]=a.useState(n.python[0].stdin),[f,S]=a.useState(j),[C,y]=a.useState(!1),[t,x]=a.useState(null),[E,i]=a.useState(null),[o,l]=a.useState("output"),T=r=>{w(r),v(0),m(n[r][0].code),u(n[r][0].stdin),x(null),i(null)},k=r=>{v(r),m(n[s][r].code),u(n[s][r].stdin),x(null),i(null)},M=async()=>{y(!0),i(null);try{const r=await B("/execute",{method:"POST",body:JSON.stringify({language:s,code:d,stdin:g})});x(r),r.compileOutput?l("compile"):r.stderr?l("stderr"):l("output")}catch(r){i(r instanceof Error?r.message:"Execution service unavailable"),l("stderr")}finally{y(!1)}},A=t?t.status==="Accepted"?"text-[#70D6B0]":t.status==="Compilation Error"?"text-[#F0A36B]":"text-[#F87171]":"text-[var(--text-muted)]";return e.jsxs("div",{className:"min-h-[calc(100vh-3.5rem)] lg:h-[calc(100vh-3.5rem)] flex flex-col bg-[var(--bg-canvas)]",children:[e.jsxs("div",{className:"px-4 py-2.5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 min-w-0 max-w-full",children:[["python","java","c"].map(r=>{const c=s===r;return e.jsx("button",{type:"button",onClick:()=>T(r),className:`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${c?"bg-[var(--bg-code)] text-[var(--text-primary)] border border-[var(--border-subtle)]":"text-[var(--text-muted)] hover:text-[var(--text-primary)]"}`,children:b[r].filename},r)}),e.jsx("span",{className:"h-4 w-px bg-[var(--border-subtle)] mx-1 hidden sm:inline-block"}),e.jsx("select",{"aria-label":"Select Sample Program",value:h,onChange:r=>k(Number(r.target.value)),className:"px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] max-w-full min-w-0",children:n[s].map((r,c)=>e.jsx("option",{value:c,children:r.title},r.title))})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("button",{type:"button",onClick:()=>S(r=>r==="dark"?"light":"dark"),className:"p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer",title:"Toggle Editor Theme",children:f==="dark"?e.jsx(P,{className:"w-3.5 h-3.5 text-[#F0A36B]"}):e.jsx(F,{className:"w-3.5 h-3.5"})}),e.jsxs(p,{size:"sm",variant:"ghost",onClick:()=>N("/tutor",{state:{language:s,code:d,errorOutput:(t==null?void 0:t.compileOutput)||(t==null?void 0:t.stderr)||"",prompt:t!=null&&t.compileOutput||t!=null&&t.stderr?"Why is my program showing this error?":"Explain this code line by line."}}),children:[e.jsx(O,{className:"w-3.5 h-3.5 text-[#A78BFA]"})," AI Tutor"]}),e.jsxs(p,{size:"sm",variant:"ghost",onClick:()=>{m(n[s][h].code),u(n[s][h].stdin)},children:[e.jsx(_,{className:"w-3.5 h-3.5"})," Reset"]}),e.jsxs(p,{size:"sm",variant:"ghost",onClick:()=>{x(null),i(null)},children:[e.jsx(G,{className:"w-3.5 h-3.5"})," Clear"]}),e.jsxs(p,{size:"sm",variant:"cyan",loading:C,onClick:M,children:[e.jsx(q,{className:"w-3.5 h-3.5 fill-current"})," Run Code"]})]})]}),e.jsxs("div",{className:"flex-1 grid lg:grid-cols-12 min-h-0",children:[e.jsxs("div",{className:"lg:col-span-7 min-w-0 flex flex-col p-3 sm:p-4 min-h-[400px] lg:min-h-0",children:[e.jsx("div",{className:"flex-1 min-h-[340px] lg:min-h-0 h-full",children:e.jsx($,{language:s,value:d,onChange:m,height:"100%",editorThemeOverride:f})}),e.jsxs("div",{className:"pt-2 px-1 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]",children:[e.jsxs("span",{children:[b[s].label," · ",b[s].filename]}),e.jsxs("span",{children:[d.split(`
`).length," lines"]})]})]}),e.jsxs("div",{className:"lg:col-span-5 min-w-0 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col min-h-[280px] lg:min-h-0",children:[e.jsxs("div",{className:"px-4 py-2 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2",children:[e.jsx("div",{className:"flex items-center gap-1",children:[["output","Output"],["compile",t!=null&&t.compileOutput?"Compile (!)":"Compile"],["stderr",t!=null&&t.stderr?"Errors (!)":"Errors"],["stdin","Stdin"]].map(([r,c])=>e.jsx("button",{type:"button",onClick:()=>l(r),className:`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${o===r?"bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]":"text-[var(--text-muted)] hover:text-[var(--text-secondary)]"}`,children:c},r))}),e.jsx("div",{className:`text-xs font-mono font-medium ${A}`,children:t?`${t.status} · ${t.executionTimeMs}ms`:"Ready"})]}),e.jsxs("div",{className:"flex-1 p-4 bg-[var(--bg-code)] overflow-y-auto font-mono text-xs sm:text-sm",children:[o==="output"&&e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]",children:[e.jsx(I,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:t?t.engine:"Sandboxed execution ready"})]}),t?e.jsx("pre",{className:"whitespace-pre-wrap text-[var(--text-primary)] leading-6",children:t.stdout||"(No standard output)"}):e.jsx("p",{className:"text-[var(--text-muted)] text-xs",children:"Click Run Code to execute your program."})]}),o==="compile"&&e.jsx("pre",{className:"whitespace-pre-wrap text-[#F0A36B] leading-6 text-xs",children:(t==null?void 0:t.compileOutput)||"No compilation errors or warnings."}),o==="stderr"&&e.jsx("pre",{className:"whitespace-pre-wrap text-[#F87171] leading-6 text-xs",children:E||(t==null?void 0:t.stderr)||"No runtime errors."}),o==="stdin"&&e.jsxs("div",{className:"space-y-2 h-full flex flex-col",children:[e.jsx("label",{className:"text-[11px] text-[var(--text-muted)]",children:"Standard Input Stream (passed to Scanner / input() / scanf):"}),e.jsx("textarea",{value:g,onChange:r=>u(r.target.value),rows:6,placeholder:"Enter stdin lines here...",className:"w-full p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#6488FF]/40"})]})]})]})]})]})}export{Q as PlaygroundPage};
