// 自考考研 · 学习教练 PWA — 内容数据（截至 2026-12-21 已学内容）
// 结构：NOTES 笔记；QUESTIONS 题库；每个 note 对应一个章节
const NOTES = [
// ================= 00023 高等数学 =================
{id:'m1', sub:'math', title:'第一章 极限与连续', tag:'00023 · 已学', body:`
<h3>1. 两个重要极限</h3>
<p>$\\lim_{x\\to0}\\dfrac{\\sin x}{x}=1$　　$\\lim_{x\\to\\infty}\\left(1+\\dfrac1x\\right)^x=e$　　$\\lim_{x\\to0}(1+x)^{1/x}=e$</p>
<h3>2. 等价无穷小（x→0）</h3>
<p>$\\sin x\\sim x,\\ \\tan x\\sim x,\\ 1-\\cos x\\sim\\dfrac{x^2}{2},\\ \\ln(1+x)\\sim x,\\ e^x-1\\sim x$</p>
<h3>3. 洛必达</h3>
<p>只适用于 $\\frac00$ 或 $\\frac{\\infty}{\\infty}$ 型；可连续用多次（如 $\\lim\\frac{e^x-1-x}{x^2}=\\frac12$ 要两次）。</p>
<h3>4. 连续与间断</h3>
<p>连续三条件：有定义、极限存在、极限＝函数值。</p>
<table class="tb"><tr><th>间断点</th><th>特征</th></tr>
<tr><td>可去</td><td>左右极限相等且有限</td></tr>
<tr><td>跳跃</td><td>左右极限不等</td></tr>
<tr><td>无穷</td><td>极限为 ∞</td></tr>
<tr><td>振荡</td><td>如 $\\sin\\frac1x$</td></tr></table>
<p class="red">⚠ 常见错：洛必达只做一次就停；$(x-1)/(x^2-1)$ 在 x=1 是可去，不是连续。</p>`},

{id:'m2', sub:'math', title:'第二章 导数与微分', tag:'00023 · 已学', body:`
<h3>1. 导数定义</h3>
<p>$f'(x_0)=\\lim_{h\\to0}\\dfrac{f(x_0+h)-f(x_0)}{h}$</p>
<h3>2. 基本求导公式</h3>
<p>$(x^n)'=nx^{n-1}$；$(e^x)'=e^x$；$(a^x)'=a^x\\ln a$；$(\\ln x)'=1/x$</p>
<p>$(\\sin x)'=\\cos x$；$(\\cos x)'=-\\sin x$；$(\\tan x)'=\\sec^2x$</p>
<h3>3. 运算法则</h3>
<p>$(uv)'=u'v+uv'$；$\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}$；复合：$y=f(g(x))\\Rightarrow y'=f'(g(x))g'(x)$</p>
<p>微分：$dy=f'(x)\\,dx$</p>
<h3>4. 常考</h3>
<p>$y=x^2e^x\\Rightarrow y'=e^x(x^2+2x)$；$y=x^2\\ln x\\Rightarrow y'=2x\\ln x+x$</p>
<p class="red">⚠ 可导必连续；连续不一定可导。</p>`},

{id:'m3', sub:'math', title:'第三章 导数应用：单调性与极值', tag:'00023 · 已学', body:`
<h3>1. 单调性</h3>
<p>$f'(x)>0$ → 递增；$f'(x)<0$ → 递减。</p>
<h3>2. 极值</h3>
<p>① 求 $f'(x)$；② 令 $f'(x)=0$ 求驻点；③ 判符号：左正右负＝极大，左负右正＝极小；④ 代回 $f$ 求极值。</p>
<h3>3. 闭区间最值</h3>
<p>比较 <b>驻点 + 两端点</b> 的函数值。</p>
<h3>4. 例</h3>
<p>$f(x)=x^3-3x$：增 $(-\\infty,-1)$、$(1,+\\infty)$；减 $(-1,1)$；极大 $f(-1)=2$，极小 $f(1)=-2$。</p>
<p class="red">⚠ 别漏端点；极值点写 x，极值写 f(x)。</p>`},

{id:'m4', sub:'math', title:'第四章 不定积分', tag:'00023 · 已学', body:`
<h3>1. 原函数与不定积分</h3>
<p>$\\int f(x)\\,dx=F(x)+C$，$F'(x)=f(x)$。</p>
<h3>2. 基本公式</h3>
<p>$\\int x^\\alpha dx=\\dfrac{x^{\\alpha+1}}{\\alpha+1}+C$（$\\alpha\\ne-1$）；$\\int\\frac1x dx=\\ln|x|+C$</p>
<p>$\\int e^xdx=e^x+C$；$\\int a^xdx=\\dfrac{a^x}{\\ln a}+C$；$\\int\\cos x\\,dx=\\sin x+C$；$\\int\\sin x\\,dx=-\\cos x+C$；$\\int\\sec^2x\\,dx=\\tan x+C$</p>
<h3>3. 三种方法</h3>
<ul><li><b>第一类换元（凑微分）</b>：$\\int f(\\varphi(x))\\varphi'(x)dx=\\int f(u)du$</li>
<li><b>第二类换元</b>：三角代换（$\\sqrt{a^2-x^2}$ 令 $x=a\\sin t$ 等）</li>
<li><b>分部积分</b>：$\\int u\\,dv=uv-\\int v\\,du$（u 按“反对幂指三”选）</li></ul>
<h3>4. 例</h3>
<p>$\\int(2x+1)^5dx=\\dfrac{(2x+1)^6}{12}+C$；$\\int xe^{-x^2}dx=-\\dfrac12e^{-x^2}+C$；$\\int x\\sin x\\,dx=-x\\cos x+\\sin x+C$</p>
<p class="red">⚠ 换元后别忘了除系数（(2x+1)^6 要除以 2，再除以 6）。</p>`},

{id:'m5', sub:'math', title:'第五章 定积分及其应用', tag:'00023 · 已学', body:`
<h3>1. 牛顿—莱布尼茨公式</h3>
<p>$\\int_a^b f(x)dx=F(b)-F(a)$</p>
<h3>2. 变上限积分求导</h3>
<p>$\\dfrac{d}{dx}\\int_a^x f(t)dt=f(x)$</p>
<h3>3. 换元与分部</h3>
<p>换元要<b>换限</b>；$\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$。</p>
<h3>4. 反常积分</h3>
<p>$\\int_1^{+\\infty}\\dfrac{dx}{x^2}=1$（收敛）</p>
<h3>5. 应用</h3>
<p>面积：$\\int_a^b(上-下)dx$；旋转体体积：$\\pi\\int_a^b y^2dx$</p>
<p>例：$\\int_0^2x\\,dx=2$；$\\int_0^{\\pi/2}\\sin x\\,dx=1$；$y=x^2$ 与 $y=x$ 围成面积 $=\\frac16$</p>
<p class="red">⚠ 积分上下限是自变量的范围，不是函数值的范围。</p>`},

{id:'m6', sub:'math', title:'第六章 行列式', tag:'00023 · 已学', body:`
<h3>1. 二阶、三阶</h3>
<p>二阶：$\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=ad-bc$</p>
<p>三阶对角线法则：主方向 3 项正 − 副方向 3 项负（共 6 项）。</p>
<h3>2. 性质</h3>
<p>转置不变；两行互换变号；某行乘 k 值乘 k；两行成比例＝0；某行加另一行 k 倍值不变。</p>
<h3>3. 展开</h3>
<p>余子式 $M_{ij}$；代数余子式 $A_{ij}=(-1)^{i+j}M_{ij}$</p>
<p>按第 i 行展开：$D=\\sum_j a_{ij}A_{ij}$</p>
<h3>4. 例</h3>
<p>$\\begin{vmatrix}2&1&3\\\\0&4&2\\\\1&0&5\\end{vmatrix}=2\\cdot20-1\\cdot(0-2)+3\\cdot(-4)=40+2-12=30$</p>
<p class="red">⚠ 二阶项前面是负号：$-a_{12}M_{12}$，$M_{12}=-2$ 则 $A_{12}=+2$。</p>`},

{id:'m7', sub:'math', title:'第七章 空间解析几何与向量代数', tag:'00023 · 已学', body:`
<h3>1. 两点距离</h3>
<p>$|AB|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$</p>
<h3>2. 向量</h3>
<p>$\\vec a\\pm\\vec b$：对应坐标加减；$|\\vec a|=\\sqrt{a_1^2+a_2^2+a_3^2}$</p>
<p>$\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3$；$\\cos\\theta=\\dfrac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$；$\\vec a\\perp\\vec b\\iff \\vec a\\cdot\\vec b=0$</p>
<p>$\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$（j 项前是负号）</p>
<h3>3. 平面与直线</h3>
<p>平面点法式：$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$；一般式 $Ax+By+Cz+D=0$，法向量 $(A,B,C)$</p>
<p>直线对称式：$\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$，方向向量 $(m,n,p)$</p>
<p>线面关系：$\\vec s\\cdot\\vec n=0$ → 平行（或在内）；$\\vec s\\parallel\\vec n$ → 垂直；否则斜交。</p>
<h3>4. 二次曲面</h3>
<p>球面 $x^2+y^2+z^2=R^2$；椭球面 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$；抛物面 $z=x^2+y^2$；圆锥面 $z^2=x^2+y^2$；柱面（缺一个变量）。</p>
<p class="red">⚠ 向量加减用坐标，不是模相加；$z$ 一次是抛物面，$z$ 二次是锥面。</p>`},

// ================= 13015 计算机系统原理 =================
{id:'p1', sub:'pro', title:'第1章 计算机系统概述', tag:'13015 · 已学', body:`
<h3>1. 冯·诺依曼结构</h3>
<p><b>五大部件</b>：运算器、控制器、存储器、输入设备、输出设备。</p>
<p><b>存储程序</b>：程序和数据存入主存，启动后自动逐条取指执行，无需人工干预。</p>
<p>$\\text{指令}=\\text{操作码}+\\text{地址码}$，二进制表示。</p>
<p>执行 6 步：按 PC 取指 → 译码 → 取操作数 → 执行 → 回写 → 修改 PC。</p>
<h3>2. 层次结构（下→上）</h3>
<p>计算机硬件 → <b>ISA</b> → 操作系统 → 语言处理系统 → 应用程序</p>
<p><b>ISA（指令集体系结构）</b>：一种规约，规定指令集合/格式、操作数类型、寄存器组、编址、大小端、寻址方式、控制方式。<br>它是软件与硬件的接口，是对硬件的抽象。</p>
<p>同一 ISA 可有不同微结构（乘法用 ALU 或乘法器）；不同 ISA：IA-32 / ARM / MIPS。</p>
<h3>3. 语言与翻译</h3>
<p>1GL 机器 → 2GL 汇编 → 3GL 过程式 → 4GL 非过程式</p>
<p><b>汇编指令 ↔ 机器指令 一一对应</b>；<b>编译</b>生成目标程序；<b>解释</b>逐条翻译立即执行、不生成目标文件。</p>
<p>四步：预处理(cpp)→.i；编译(cc1)→.s；汇编(as)→.o；链接(ld)→可执行。</p>
<p>系统软件 = 操作系统 + 语言处理系统。</p>
<h3>4. 性能</h3>
<p>时钟周期、主频、CPI、MIPS $=\\frac{\\text{主频}}{\\text{CPI}\\times10^6}$；执行时间 = 指令条数 × CPI × 时钟周期。</p>
<p>第一台存储程序计算机：1949 年 EDSAC；ENIAC 1946。</p>`},

{id:'p2', sub:'pro', title:'第2章 数据的表示和运算', tag:'13015 · 已学', body:`
<h3>1. 数制与编码</h3>
<p>二/八/十六进制互转：1 位十六进制 = 4 位二进制。</p>
<p><b>原码、反码、补码、移码</b>；正数三码相同；负数：反码 = 原码符号位不变其余取反，补码 = 反码 + 1。</p>
<p>8 位补码范围 <b>−128 ~ 127</b>；补码 0 的表示唯一；<code>1000 0000</code> = −128。</p>
<h3>2. 补码加减与溢出</h3>
<p>符号位参与运算；溢出：同号相加结果异号；双符号位 01/10 表示溢出。</p>
<p>补码加减器：全加器 + 取反 + 1。</p>
<h3>3. 浮点数</h3>
<p>形式：阶码 + 尾数。IEEE 754：单精度 1+8+23 位，阶码偏置 127；双精度 1+11+52，偏置 1023。</p>
<p>规格化：$1.xxxx\\times2^e$；阶码全 0/全 1 是特殊值（0、±∞、NaN）。</p>
<p>浮点加减五步：<b>对阶 → 尾数运算 → 规格化 → 舍入 → 溢出判断</b>。</p>
<p>例：−18 = −1.0010×2⁴ → 阶码 131 = 1000 0011 → 0xC1900000。</p>
<p>例：192 的二进制 = 1100 0000。</p>
<p class="red">⚠ 补码 1000 0000 真值是 −128（不是 128），符号位 1 是负数。</p>`},

{id:'p3', sub:'pro', title:'第5章 存储系统（Cache 与虚存）', tag:'13015 · 已学', body:`
<h3>1. 存储层次</h3>
<p>寄存器 → Cache → 主存 → 辅存</p>
<h3>2. Cache 基础</h3>
<p>Cache 与主存交换单位：<b>块（行）</b>。</p>
<p>行数 = Cache 容量 ÷ 块大小；块内地址位数 = $\\log_2$(块大小)</p>
<h3>3. 三种映射</h3>
<p>直接：$\\text{行号}=\\text{块号}\\bmod\\text{行数}$；全相联；组相联：组号 = 块号 mod 组数</p>
<p>地址划分：<b>标记 | 行号（组号）| 块内偏移</b></p>
<p>标记位数 = 主存地址位数 − 行号位数 − 块内位数</p>
<p>例：主存 8MB（23 位）、Cache 32KB、块 128B → 行数 256（8 位）、块内 7 位、标记 8 位。</p>
<h3>4. 替换与写策略</h3>
<p>替换：<b>LRU</b>（最近最少使用）、随机、FIFO。</p>
<p>写策略：<b>写回</b>（只改 Cache，设脏位）；写直达（同时写主存）。</p>
<h3>5. 性能</h3>
<p>命中率 $h=\\frac{\\text{命中次数}}{\\text{总访问次数}}$；平均访问时间 $=h\\,t_c+(1-h)\\,t_m$。</p>
<p class="red">⚠ 2 的幂：8KB/32B = 256 行（不是 8）；行号位数 log₂256 = 8。</p>`},

{id:'p4', sub:'pro', title:'第4章 指令系统与过程调用', tag:'13015 · 已学', body:`
<h3>1. 指令格式与寻址</h3>
<p>指令 = 操作码 + 地址码（个数可变）。</p>
<p>寻址方式：立即、直接、间接、寄存器、寄存器间接、相对（$EA=(PC)+A$）、基址、变址、堆栈。</p>
<h3>2. 栈与函数调用</h3>
<p><code>call</code>：跳转并**把返回地址压栈**（call 下一条指令的地址）；<code>ret</code>：弹出返回地址并跳回。</p>
<p>函数序言：<code>push ebp; mov ebp,esp; sub esp,N</code>；结尾：<code>leave</code>（＝mov esp,ebp + pop ebp）然后 <code>ret</code>。</p>
<p>ebp 是栈帧基准，esp 是栈顶；局部变量从 [ebp−4] 开始。</p>
<h3>3. 参数与返回值</h3>
<p>32 位 cdecl：参数压栈，第一个在 [ebp+8]，第二个 [ebp+12]。</p>
<p>64 位：前 6 个参数用寄存器（rdi,rsi,rdx,rcx,r8,r9）；返回值放 <b>eax</b>。</p>
<h3>4. CISC / RISC</h3>
<p>CISC：指令多、变长、寻址多（x86）；RISC：指令少、定长、LOAD/STORE 架构（ARM、RISC-V）。</p>
<p><code>movl %eax, %ebx</code>（AT&T）：把 eax 的值给 ebx。</p>
<p class="red">⚠ 顺序别记反：call → push ebp → mov ebp,esp → sub esp,N → … → leave → ret。</p>`},

{id:'p5', sub:'pro', title:'第4章 可执行文件的生成与链接', tag:'13015 · 已学', body:`
<h3>1. 四步转换</h3>
<p>hello.c →<b>预处理</b>(cpp)→ hello.i →<b>编译</b>(cc1)→ hello.s →<b>汇编</b>(as)→ hello.o →<b>链接</b>(ld)→ hello</p>
<p>.i、.s 是文本；.o 可重定位目标文件、可执行文件是二进制。</p>
<h3>2. 预处理</h3>
<p>处理 # 指令：宏展开、条件编译、#include 插入头文件、删注释、加行号；输出仍是文本。</p>
<h3>3. ELF 常见节</h3>
<p><code>.text</code> 代码｜<code>.data</code> 已初始化全局/静态｜<code>.bss</code> 未初始化｜<code>.rodata</code> 只读｜<code>.symtab</code> 符号表｜<code>.rel.text/.rel.data</code> 重定位表｜<code>.debug</code> 调试</p>
<h3>4. 链接</h3>
<p>符号：<b>定义</b> = 起始地址；<b>引用</b> = 使用这个名字的地方。</p>
<p>链接本质 = <b>合并相同的节</b> + <b>把符号引用处的占位地址填成定义处的地址</b>。</p>
<p>符号解析：强符号不能重复；弱符号可多个（强+弱选强）。</p>
<p>静态链接 vs 动态链接：静态在链接时复制进可执行文件；动态在加载/运行时才链接，可共享库。</p>
<p class="red">⚠ 真题 17 分：选择 5/6、简答 26、分析 30。</p>`}
];

// ---------------- 题库 ----------------
// type: choice（options + answer 索引） | fill（answer 数组，任一匹配即可） | judge（answer 布尔）
const QUESTIONS = [
// ----- m1 极限与连续 -----
{id:'m1-1', sub:'math', ch:'m1', type:'choice', stem:'$\\lim_{x\\to0}\\dfrac{\\sin 5x}{2x}=$', options:['$\\frac52$','5','$\\frac25$','0'], answer:0, expl:'等价无穷小：$\\sin5x\\sim5x$，原式 $=\\frac{5x}{2x}=\\frac52$。'},
{id:'m1-2', sub:'math', ch:'m1', type:'choice', stem:'$\\lim_{x\\to0}(1+3x)^{1/x}=$', options:['$e^3$','$e$','3','1'], answer:0, expl:'重要极限：$\\lim(1+u)^{1/u}=e$，这里 $u=3x$，得 $e^3$。'},
{id:'m1-3', sub:'math', ch:'m1', type:'fill', stem:'$\\lim_{x\\to0}\\dfrac{e^x-1-x}{x^2}=$  ?（填分数）', answer:['1/2','0.5'], expl:'洛必达两次：$\\frac{e^x-1}{2x}\\to\\frac{e^x}{2}\\to\\frac12$。'},
{id:'m1-4', sub:'math', ch:'m1', type:'choice', stem:'$f(x)=\\dfrac{x-1}{x^2-1}$ 在 $x=1$ 处是', options:['可去间断点','跳跃间断点','无穷间断点','连续'], answer:0, expl:'$\\frac{x-1}{(x-1)(x+1)}=\\frac1{x+1}\\to\\frac12$，极限存在≠0 → 可去。'},
{id:'m1-5', sub:'math', ch:'m1', type:'judge', stem:'洛必达法则适用于 $\\frac{\\infty}{\\infty}$ 型未定式。', answer:true, expl:'洛必达适用于 $\\frac00$ 或 $\\frac{\\infty}{\\infty}$。'},
{id:'m1-6', sub:'math', ch:'m1', type:'choice', stem:'$x\\to0$ 时，$1-\\cos x\\sim$', options:['$x$','$\\frac{x^2}{2}$','$x^2$','$\\frac{x}{2}$'], answer:1, expl:'常用等价无穷小。'},
{id:'m1-7', sub:'math', ch:'m1', type:'fill', stem:'$\\lim_{x\\to0}\\dfrac{\\sin 3x}{\\tan 5x}=$  ?（填分数）', answer:['3/5','0.6'], expl:'$\\sin3x\\sim3x,\\ \\tan5x\\sim5x$ → $\\frac35$。'},

// ----- m2 导数与微分 -----
{id:'m2-1', sub:'math', ch:'m2', type:'choice', stem:'$y=x^2e^x$ 的导数 $y\'=$', options:['$2xe^x$','$e^x(x^2+2x)$','$2xe^x+x^2$','$e^x(x^2-2x)$'], answer:1, expl:'乘法法则：$2xe^x+x^2e^x=e^x(x^2+2x)$。'},
{id:'m2-2', sub:'math', ch:'m2', type:'fill', stem:'$y=x^2\\ln x$ 的导数 $y\'=$ ?（用 x, lnx 表示）', answer:['2xlnx+x','x(2lnx+1)','2x*lnx+x'], expl:'$(x^2)\'\\ln x+x^2\\cdot\\frac1x=2x\\ln x+x$。'},
{id:'m2-3', sub:'math', ch:'m2', type:'choice', stem:'$(\\sin x)\'=$', options:['$\\cos x$','$-\\cos x$','$\\sin x$','$-\\sin x$'], answer:0, expl:'基本公式。'},
{id:'m2-4', sub:'math', ch:'m2', type:'choice', stem:'$y=e^{2x}$ 的导数 $y\'=$', options:['$e^{2x}$','$2e^{2x}$','$\\frac12e^{2x}$','$2xe^{2x}$'], answer:1, expl:'复合：$e^{2x}\\cdot2$。'},
{id:'m2-5', sub:'math', ch:'m2', type:'judge', stem:'可导必连续。', answer:true, expl:'可导 ⇒ 连续；连续不一定可导（如 |x|）。'},
{id:'m2-6', sub:'math', ch:'m2', type:'choice', stem:'$d(\\sin x)=$', options:['$\\cos x$','$\\cos x\\,dx$','$-\\cos x\\,dx$','$\\sin x\\,dx$'], answer:1, expl:'微分 $dy=f\'(x)dx$。'},

// ----- m3 导数应用 -----
{id:'m3-1', sub:'math', ch:'m3', type:'choice', stem:'$f(x)=x^3-3x$ 的极小值点是', options:['$x=1$','$x=-1$','$x=0$','$x=2$'], answer:0, expl:'$f\'=3x^2-3$，驻点 ±1；$x=1$ 左负右正 → 极小。'},
{id:'m3-2', sub:'math', ch:'m3', type:'fill', stem:'$f(x)=x^3-3x$ 的极大值 $=$ ?', answer:['2'], expl:'极大 $f(-1)=-1+3=2$。'},
{id:'m3-3', sub:'math', ch:'m3', type:'choice', stem:'$f(x)=x^2-2x+3$ 的单调递减区间是', options:['$(-\\infty,1]$','$[1,+\\infty)$','$(-\\infty,0]$','$[0,+\\infty)$'], answer:0, expl:'$f\'=2x-2$，$x<1$ 时为负。'},
{id:'m3-4', sub:'math', ch:'m3', type:'fill', stem:'$f(x)=x^3-3x^2$ 的极小值 $=$ ?', answer:['-4'], expl:'$f\'=3x(x-2)$，$x=2$ 极小，$f(2)=8-12=-4$。'},
{id:'m3-5', sub:'math', ch:'m3', type:'choice', stem:'$f(x)=x+\\frac1x\\ (x>0)$ 的极小值 $=$', options:['2','1','0','3'], answer:0, expl:'$f\'=1-\\frac1{x^2}=0\\Rightarrow x=1$，$f(1)=2$。'},

// ----- m4 不定积分 -----
{id:'m4-1', sub:'math', ch:'m4', type:'choice', stem:'$\\int(2x+1)^5dx=$', options:['$\\frac{(2x+1)^6}{6}+C$','$\\frac{(2x+1)^6}{12}+C$','$(2x+1)^6+C$','$\\frac{(2x+1)^4}{4}+C$'], answer:1, expl:'凑微分：$\\frac12\\int u^5du=\\frac{u^6}{12}+C$。'},
{id:'m4-2', sub:'math', ch:'m4', type:'choice', stem:'$\\int xe^{-x^2}dx=$', options:['$-\\frac12e^{-x^2}+C$','$\\frac12e^{-x^2}+C$','$-e^{-x^2}+C$','$e^{-x^2}+C$'], answer:0, expl:'令 $u=-x^2$，$du=-2x\\,dx$ → $-\\frac12e^{-x^2}+C$。'},
{id:'m4-3', sub:'math', ch:'m4', type:'choice', stem:'$\\int x\\sin x\\,dx=$', options:['$-x\\cos x+\\sin x+C$','$x\\cos x-\\sin x+C$','$-x\\cos x-\\sin x+C$','$x\\sin x+\\cos x+C$'], answer:0, expl:'分部：$u=x,dv=\\sin x\\,dx$ → $-x\\cos x+\\sin x+C$。'},
{id:'m4-4', sub:'math', ch:'m4', type:'choice', stem:'$\\int\\dfrac1x dx=$', options:['$\\ln x+C$','$\\ln|x|+C$','$-\\frac1{x^2}+C$','$\\frac{x^2}{2}+C$'], answer:1, expl:'带绝对值。'},
{id:'m4-5', sub:'math', ch:'m4', type:'judge', stem:'$\\int f\'(x)\\,dx=f(x)+C$。', answer:true, expl:'导数的原函数差一个常数。'},
{id:'m4-6', sub:'math', ch:'m4', type:'choice', stem:'$\\int e^{2x}dx=$', options:['$e^{2x}+C$','$\\frac12e^{2x}+C$','$2e^{2x}+C$','$\\frac12e^{x}+C$'], answer:1, expl:'$\\frac12e^{2x}+C$。'},
{id:'m4-7', sub:'math', ch:'m4', type:'fill', stem:'$\\int\\cos 3x\\,dx=$ ?（写 sin3x/3 + C 形式）', answer:['sin3x/3+c','sin3x/3','1/3sin3x+c'], expl:'$\\frac{\\sin3x}{3}+C$。'},

// ----- m5 定积分 -----
{id:'m5-1', sub:'math', ch:'m5', type:'fill', stem:'$\\int_0^2 x\\,dx=$ ?', answer:['2'], expl:'$[x^2/2]_0^2=2$。'},
{id:'m5-2', sub:'math', ch:'m5', type:'fill', stem:'$\\int_0^{\\pi/2}\\sin x\\,dx=$ ?', answer:['1'], expl:'$[-\\cos x]_0^{\\pi/2}=1$。'},
{id:'m5-3', sub:'math', ch:'m5', type:'fill', stem:'$\\int_1^{+\\infty}\\dfrac{dx}{x^2}=$ ?', answer:['1'], expl:'$[-1/x]_1^{+\\infty}=1$（收敛）。'},
{id:'m5-4', sub:'math', ch:'m5', type:'choice', stem:'$\\dfrac{d}{dx}\\int_0^x\\sin t\\,dt=$', options:['$\\sin x$','$-\\sin x$','$\\cos x$','$\\sin x-\\sin0$'], answer:0, expl:'变上限求导＝被积函数在 x 处的值。'},
{id:'m5-5', sub:'math', ch:'m5', type:'fill', stem:'$y=x^2$ 与 $y=x$ 围成的面积 $=$ ?（填分数）', answer:['1/6'], expl:'$\\int_0^1(x-x^2)dx=\\frac12-\\frac13=\\frac16$。'},
{id:'m5-6', sub:'math', ch:'m5', type:'fill', stem:'$\\int_0^{\\pi}\\sin x\\,dx=$ ?', answer:['2'], expl:'$[-\\cos x]_0^{\\pi}=1+1=2$。'},

// ----- m6 行列式 -----
{id:'m6-1', sub:'math', ch:'m6', type:'fill', stem:'$\\begin{vmatrix}2&1&3\\\\0&4&2\\\\1&0&5\\end{vmatrix}=$ ?', answer:['30'], expl:'按第一行：$2\\cdot20-1\\cdot(0-2)+3\\cdot(-4)=40+2-12=30$。'},
{id:'m6-2', sub:'math', ch:'m6', type:'choice', stem:'$\\begin{vmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{vmatrix}=$', options:['0','1','−1','9'], answer:0, expl:'第三行减第二行 = 第二行减第一行（成比例）→ 0。'},
{id:'m6-3', sub:'math', ch:'m6', type:'choice', stem:'行列式两行互换后', options:['值不变','变号','变 0','乘 k'], answer:1, expl:'性质：两行互换，行列式变号。'},
{id:'m6-4', sub:'math', ch:'m6', type:'fill', stem:'$\\begin{vmatrix}2&3\\\\1&4\\end{vmatrix}=$ ?', answer:['5'], expl:'$2\\times4-3\\times1=5$。'},
{id:'m6-5', sub:'math', ch:'m6', type:'judge', stem:'行列式某一行乘 k，行列式的值乘 k。', answer:true, expl:'性质。'},

// ----- m7 空间解析几何 -----
{id:'m7-1', sub:'math', ch:'m7', type:'fill', stem:'$A(1,2,3)$ 与 $B(2,4,6)$ 的距离 $=$ ?', answer:['√14','sqrt14','sqrt(14)','根号14'], expl:'$\\sqrt{1+4+9}=\\sqrt{14}$。'},
{id:'m7-2', sub:'math', ch:'m7', type:'fill', stem:'$\\vec a=(1,-1,2),\\ \\vec b=(2,1,-1)$，$\\vec a\\cdot\\vec b=$ ?', answer:['-1','−1'], expl:'$2-1-2=-1$。'},
{id:'m7-3', sub:'math', ch:'m7', type:'fill', stem:'同上，$|\\vec a|=\\sqrt6,|\\vec b|=\\sqrt6$，$\\cos\\langle\\vec a,\\vec b\\rangle=$ ?（填分数）', answer:['-1/6','−1/6'], expl:'$\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}=\\frac{-1}{6}$。'},
{id:'m7-4', sub:'math', ch:'m7', type:'choice', stem:'平面 $2x-y+3z-6=0$ 的法向量是', options:['$(2,-1,3)$','$(2,1,3)$','$(1,-1,3)$','$(-2,-1,3)$'], answer:0, expl:'一般式系数即法向量。'},
{id:'m7-5', sub:'math', ch:'m7', type:'choice', stem:'$z=x^2+y^2$ 表示的曲面是', options:['圆锥面','抛物面','球面','双曲面'], answer:1, expl:'$z$ 一次 → 抛物面；$z^2=x^2+y^2$ 才是圆锥面。'},
{id:'m7-6', sub:'math', ch:'m7', type:'choice', stem:'直线 $\\dfrac{x-1}{2}=\\dfrac{y}{1}=\\dfrac{z+2}{3}$ 的方向向量是', options:['$(1,0,-2)$','$(2,1,3)$','$(2,-1,3)$','$(1,2,3)$'], answer:1, expl:'分母即方向向量。'},
{id:'m7-7', sub:'math', ch:'m7', type:'choice', stem:'直线方向向量 $\\vec s=(1,2,-1)$，平面法向量 $\\vec n=(1,2,-1)$，则直线与平面', options:['平行','垂直','斜交','在平面内'], answer:1, expl:'$\\vec s\\parallel\\vec n$ → 直线垂直于平面。'},
{id:'m7-8', sub:'math', ch:'m7', type:'choice', stem:'过三点 $A(1,0,0),B(0,2,0),C(0,0,3)$ 的平面方程是', options:['$x+y+z=1$','$6x+3y+2z-6=0$','$x+2y+3z=1$','$2x+3y+6z=1$'], answer:1, expl:'截距式 $\\frac x1+\\frac y2+\\frac z3=1$，乘 6 得 $6x+3y+2z-6=0$。'},

// ----- 13015 p1 概述 -----
{id:'p1-1', sub:'pro', ch:'p1', type:'choice', stem:'下列不属于冯·诺依曼五大部件的是', options:['运算器','控制器','存储器','编译器'], answer:3, expl:'五大部件：运算器、控制器、存储器、输入设备、输出设备。'},
{id:'p1-2', sub:'pro', ch:'p1', type:'choice', stem:'指挥计算机如何操作的指令序列称为', options:['程序','数据','汇编','进程'], answer:0, expl:'程序 = 指令序列；指令操作的对象是数据。'},
{id:'p1-3', sub:'pro', ch:'p1', type:'choice', stem:'指令由哪两部分组成', options:['操作码和地址码','符号位和数值位','阶码和尾数','指令寄存器和程序计数器'], answer:0, expl:'操作码指出操作类型，地址码指出操作数地址。'},
{id:'p1-4', sub:'pro', ch:'p1', type:'choice', stem:'ISA（指令集体系结构）是', options:['一种编程语言','软件与硬件的接口','一种操作系统','一种编译器'], answer:1, expl:'ISA 是规约，是软件和硬件的交界面，是对硬件的抽象。'},
{id:'p1-5', sub:'pro', ch:'p1', type:'judge', stem:'同一种 ISA 可以有多种不同的计算机组成（微结构）。', answer:true, expl:'如乘法可用 ALU 或乘法器实现。'},
{id:'p1-6', sub:'pro', ch:'p1', type:'choice', stem:'把高级语言语句逐条翻译成机器指令并立即执行、不生成目标文件的是', options:['编译器','汇编器','解释程序','链接器'], answer:2, expl:'编译生成目标程序；解释逐条翻译立即执行。'},
{id:'p1-7', sub:'pro', ch:'p1', type:'fill', stem:'第一台存储程序计算机是 1949 年英国的 ______（填英文缩写）。', answer:['edsac'], expl:'EDSAC；ENIAC 是 1946 年的电子计算机。'},

// ----- 13015 p2 数据表示 -----
{id:'p2-1', sub:'pro', ch:'p2', type:'fill', stem:'8 位补码的表示范围是 ______ 到 ______（如 -128~127）', answer:['-128~127','-128-127','-128～127','-128到127','−128~127'], expl:'负数多一个：−128 ~ +127。'},
{id:'p2-2', sub:'pro', ch:'p2', type:'fill', stem:'补码 `1000 0000` 的真值是 ?', answer:['-128','−128'], expl:'最高位权为 −2⁷ = −128。'},
{id:'p2-3', sub:'pro', ch:'p2', type:'fill', stem:'−18 的 IEEE 754 单精度编码（8 位十六进制）', answer:['0xc1900000','c1900000'], expl:'−18=−1.0010×2⁴；阶码 131=1000 0011；符号 1 → C1900000。'},
{id:'p2-4', sub:'pro', ch:'p2', type:'choice', stem:'IEEE 754 单精度的字段位数是', options:['1+8+23','1+11+52','1+7+24','1+15+16'], answer:0, expl:'符号 1、阶码 8、尾数 23。'},
{id:'p2-5', sub:'pro', ch:'p2', type:'choice', stem:'−32 的 8 位补码是', options:['1110 0000','1010 0000','1101 1111','1000 0000'], answer:0, expl:'32=0010 0000 → 取反 1101 1111 → +1 = 1110 0000。'},
{id:'p2-6', sub:'pro', ch:'p2', type:'judge', stem:'补码中 0 的表示只有一种。', answer:true, expl:'原码有 +0/−0 两种；补码唯一。'},
{id:'p2-7', sub:'pro', ch:'p2', type:'fill', stem:'十进制 192 的二进制是 ?', answer:['11000000'], expl:'192 = 128+64。'},

// ----- 13015 p3 存储 -----
{id:'p3-1', sub:'pro', ch:'p3', type:'fill', stem:'Cache 8KB、块 32B，共 ______ 行。', answer:['256'], expl:'8KB/32B=256。'},
{id:'p3-2', sub:'pro', ch:'p3', type:'fill', stem:'上题 256 行，行号需要 ______ 位。', answer:['8'], expl:'log₂256=8。'},
{id:'p3-3', sub:'pro', ch:'p3', type:'fill', stem:'主存 8MB（23 位地址）、Cache 32KB、块 128B：标记字段 ______ 位。', answer:['8'], expl:'行数 256→8 位；块内 log₂128=7 位；标记 23−8−7=8 位。'},
{id:'p3-4', sub:'pro', ch:'p3', type:'choice', stem:'直接映射中，Cache 行号等于', options:['块号 ÷ 行数','块号 mod 行数','块号','标记'], answer:1, expl:'行号 = 块号 % 行数。'},
{id:'p3-5', sub:'pro', ch:'p3', type:'choice', stem:'上题配置下，主存地址 0x2C0 映射到第几行？', options:['第 2 行','第 5 行','第 11 行','第 64 行'], answer:1, expl:'704 ÷ 128 = 5 余 64 → 块号 5 → 行 5。'},
{id:'p3-6', sub:'pro', ch:'p3', type:'choice', stem:'写回法（write back）需要设置', options:['脏位','有效位','替换位','页表位'], answer:0, expl:'写回法给每行加脏位，标记是否被改过。'},
{id:'p3-7', sub:'pro', ch:'p3', type:'judge', stem:'平均访问时间 $=h\\,t_c+(1-h)\\,t_m$。', answer:true, expl:'h 为命中率。'},

// ----- 13015 p4 指令系统 -----
{id:'p4-1', sub:'pro', ch:'p4', type:'fill', stem:'执行 call 指令时，压入栈的是 ______。', answer:['返回地址','返回地址（下一条指令地址）'], expl:'call 压返回地址（下一条指令的地址）。'},
{id:'p4-2', sub:'pro', ch:'p4', type:'choice', stem:'函数返回值放在哪个寄存器', options:['esp','ebp','eax','eip'], answer:2, expl:'eax。'},
{id:'p4-3', sub:'pro', ch:'p4', type:'choice', stem:'push ebp; mov ebp,esp; sub esp,16 后，第一个局部变量在', options:['[ebp+4]','[ebp-4]','[ebp+8]','[esp+4]'], answer:1, expl:'局部变量从 [ebp−4] 开始向下排。'},
{id:'p4-4', sub:'pro', ch:'p4', type:'choice', stem:'32 位 cdecl 下，第二个参数在', options:['[ebp+8]','[ebp+12]','[ebp+4]','[ebp-8]'], answer:1, expl:'[ebp+4] 是返回地址，+8 第一个参数，+12 第二个。'},
{id:'p4-5', sub:'pro', ch:'p4', type:'choice', stem:'下列属于 CISC 的是', options:['ARM','RISC-V','x86','MIPS'], answer:2, expl:'x86 是 CISC；ARM/RISC-V/MIPS 是 RISC。'},
{id:'p4-6', sub:'pro', ch:'p4', type:'judge', stem:'leave 等价于 mov esp,ebp 后 pop ebp。', answer:true, expl:'leave 恢复栈帧。'},
{id:'p4-7', sub:'pro', ch:'p4', type:'choice', stem:'AT&T 格式 `movl %eax, %ebx` 执行后', options:['eax 变','ebx 变','都变','都不变'], answer:1, expl:'AT&T：源在前，目的在后 → ebx = eax。'},
{id:'p4-8', sub:'pro', ch:'p4', type:'fill', stem:'满递减栈执行 PUSH 后，SP 减少 ______ 字节（32 位）。', answer:['4'], expl:'满递减：先 SP−4 再存。'},

// ----- 13015 p5 链接 -----
{id:'p5-1', sub:'pro', ch:'p5', type:'choice', stem:'预处理后得到的文件是', options:['hello.c','hello.i','hello.s','hello.o'], answer:1, expl:'预处理(cpp) → .i。'},
{id:'p5-2', sub:'pro', ch:'p5', type:'choice', stem:'汇编后得到的是', options:['可重定位目标文件','可执行目标文件','汇编源程序','预处理文件'], answer:0, expl:'.o 可重定位目标文件。'},
{id:'p5-3', sub:'pro', ch:'p5', type:'choice', stem:'.bss 节存放的是', options:['已初始化的全局/静态变量','未初始化的全局/静态变量','只读数据','代码'], answer:1, expl:'.bss 未初始化；.data 已初始化。'},
{id:'p5-4', sub:'pro', ch:'p5', type:'choice', stem:'链接的本质是', options:['把源码翻译成机器码','合并相同的节并填符号地址','把汇编翻译成机器码','运行程序'], answer:1, expl:'合并相同的节 + 符号引用处填入定义处地址。'},
{id:'p5-5', sub:'pro', ch:'p5', type:'choice', stem:'链接器把符号引用处的占位地址改成', options:['该符号定义处的地址','下一条指令地址','栈顶地址','0'], answer:0, expl:'填成定义处的最终地址（重定位）。'},
{id:'p5-6', sub:'pro', ch:'p5', type:'choice', stem:'关于静态链接与动态链接，正确的是', options:['静态在加载时链接','动态在运行/加载时才链接，可共享库','两者都在编译时完成','动态链接生成目标文件更早'], answer:1, expl:'动态链接在加载/运行时才把库链接进来，可共享。'},
{id:'p5-7', sub:'pro', ch:'p5', type:'fill', stem:'.symtab 节叫 ______。', answer:['符号表'], expl:'符号表。'},
{id:'p5-8', sub:'pro', ch:'p5', type:'judge', stem:'.o 文件与可执行文件都是二进制文件。', answer:true, expl:'.i/.s 是文本；.o/可执行是二进制。'}
];
