## 1. Цепь на непрерывном множестве состояний

[билет 14.1](../ticket-cards/#q-14-1), [билет 15.1](../ticket-cards/#q-15-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-kernel) **Ядро переходов и его плотность**

$P(x,A)=\int_Ap(x,y)\,dy,\qquad P(x,S)=\int_Sp(x,y)\,dy=1$

$P(x,A)$ — вероятность из $x$ за один шаг попасть в $A\subset S$; $p(x,y)$ — плотность по $y$ при фиксированном $x$, аналог строки $P_{x,\cdot}$; вероятность попасть в точку равна нулю
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 1](notes/#thm-ck-cont) **Колмогорова–Чепмена**

$P^{(n+m)}(x,A)=\int_SP^{(n)}(x,dz)\,P^{(m)}(z,A)$

непрерывный аналог $P^{n+m}=P^nP^m$: цепь в момент $n$ проходит через какое-то $z$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#ck-densities) **Плотность за два шага**

$P^{(2)}(x,A)=\int_Ady\int_Sp(x,z)\,p(z,y)\,dz$, то есть $p^{(2)}(x,y)=\int_Sp(x,z)\,p(z,y)\,dz$

при $n=m=1$, $P(x,dz)=p(x,z)\,dz$, порядок интегрирования меняется; произведение матриц $\sum_zP_{x,z}P_{z,y}$ стало интегралом
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#ck-n-step) **Плотность за $n$ шагов**

$p^{(n)}(x,y)=\int_S\!\cdots\!\int_Sp(x,z_1)\,p(z_1,z_2)\cdots p(z_{n-1},y)\,dz_1\cdots dz_{n-1}$

интеграл по $n-1$ промежуточным состояниям $z_1,\dots,z_{n-1}$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 1](notes/#ex-ar1-n-step) **AR(1): плотность за $n$ шагов**

$p^{(n)}(x,\cdot)=\mathcal N\big(0{,}8^n x,\ 1-0{,}64^n\big)$

цепь $X_{n+1}=0{,}8\,X_n+\varepsilon_n$, $\varepsilon_n\sim\mathcal N(0;\,0{,}36)$ независимы; $p(x,y)=\mathcal N(y;\,0{,}8x,\ 0{,}36)$; $X_n=0{,}8^nx+\sum_{j=0}^{n-1}0{,}8^{n-1-j}\varepsilon_j$, дисперсия $0{,}36\cdot\frac{1-0{,}64^n}{1-0{,}64}$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#evolution) **Эволюция распределения**

$g_1(x)=\int_Sg_0(y)\,p(y,x)\,dy,\qquad g_n(x)=\int_Sg_0(y)\,p^{(n)}(y,x)\,dy$

$X_0$ имеет плотность $g_0$; аналог $\mu_n'=\mu_0'P^n$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-stationary-density) **Стационарная плотность**

$\pi(x)=\int_Sp(y,x)\,\pi(y)\,dy$

плотность, которая не меняется за шаг; для AR(1) это $\mathcal N(0,1)$: $0{,}8X+\varepsilon\sim\mathcal N(0;\,0{,}64+0{,}36)$ при $X\sim\mathcal N(0,1)$
</div>

</div>

## 2. Неразложимость, возвратность, период

[билет 14.1](../ticket-cards/#q-14-1)

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[зам. · разд. 2](notes/#why-sets) **Определения для множеств ненулевой меры**

на непрерывном $S$ в отдельную точку цепь не попадает никогда, поэтому определения главы 10 переписаны для множеств $A$ с $\varphi(A)>0$

мера $\varphi$ — обычно длина (мера Лебега) или само $\pi$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-phi-irreducible) **$\varphi$-неразложимая цепь**

$\forall x,\ \forall A:\ \varphi(A)>0\ \Rightarrow\ \exists n\ge1:\ P^{(n)}(x,A)>0$

$A$ измеримо; у AR(1) $p(x,y)>0$ при всех $x,y$, хватает $n=1$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-recurrent-cont) **Возвратная цепь**

$P\big(X_{j_1},X_{j_2},\ldots\in B\ \text{i.o.}\mid X_0\in B\big)>0\ \ \forall X_0$; $=1$ для $\varphi$-почти всех $X_0$

для любого измеримого $B$ с $\varphi(B)>0$ цепь попадает в $B$ бесконечно часто (i.o.); «$>0$» значит: при любом $k$ цепь с положительной вероятностью побывает в $B$ в $k$ моментах
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-recurrent-tierney) **Возвратная: вариант Tierney (1994)**

$P\big(X_j\in B\ \text{i.o.}\mid X_0=x\big)>0$ при всех $x$; $=1$ при $\varphi$-почти всех $x$

старт $X_0=x$ при любом $x$, без «$X_0\in B$»; дальше в главе используется этот вариант
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-harris) **Возвратная по Харрису**

$P\big(X_{j_1},X_{j_2},\ldots\in B\ \text{i.o.}\mid X_0\in B\big)=1\ \ \forall X_0$

вероятность равна 1 при всех стартах, без исключения множества меры нуль
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-periodic-cont) **Периодическая цепь**

$P(x,A_{i+1})=1$ при $x\in A_i$, $i=1,\dots,n-1$; $P(y,A_1)=1$ при $y\in A_n$

есть $n\ge2$ непересекающихся множеств $A_1,\dots,A_n$ с $\varphi(A_i)>0$, которые цепь обходит по кругу
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#ex-two-segments) **Два отрезка: стационарное без предела**

$S=[-2,-1]\cup[1,2]$, $\pi=\tfrac12$ на $S$

из точки одного отрезка цепь прыгает в равномерную точку другого; из $x\in[1,2]$ вероятность $P^{(n)}(x,[1,2])$ равна 0 при нечётных $n$ и 1 при чётных — предела нет
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-aperiodic-cont) **Ациклическая цепь**

$\exists N:\ \forall n>N,\ \forall A\subset S,\ \varphi(A)>0:\quad P(X_n\in A\mid X_0\in A)>0$

цепь возвращается в любое заметное множество в любой достаточно большой момент; в примере с двумя отрезками при $A=[1,2]$ и нечётных $n$ вероятность равна 0; у AR(1) $p^{(n)}>0$ при всех $n$
</div>

</div>

## 3. Предельная теорема

[билет 14.1](../ticket-cards/#q-14-1), [билет 15.1](../ticket-cards/#q-15-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-tv) **Расстояние по полной вариации**

$\|\pi_1-\pi_2\|_{TV}=\sup_{A\subset S}\big|\pi_1(A)-\pi_2(A)\big|$

наибольшая разница вероятностей одного множества; лежит между 0 (распределения совпадают) и 1 (живут на непересекающихся множествах)
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#tv-half-l1) **TV через плотности**

$\|\pi_1-\pi_2\|_{TV}=\tfrac12\int_S|\pi_1(x)-\pi_2(x)|\,dx$

для плотностей — половина площади между кривыми; супремум достигается при $A^*=\{\pi_1>\pi_2\}$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-tierney) **Предельная (Tierney, 1994)**

$\lim_{n\to\infty}\|P^{(n)}(x,\cdot)-\pi\|_{TV}=0$

$\pi$ — стационарная плотность цепи; пункты накапливают условия: 1) $\pi$-неразложимая — $\pi$ единственная стационарная; 2) к тому же ациклическая — предел для $\pi$-почти всех $x$; 3) к тому же возвратная по Харрису — для всех $x$; без доказательства
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 3](notes/#ex-integer-points) **Целые точки: плохие старты меры нуль**

$\prod_{k\ge2}\big(1-\tfrac1{k^2}\big)=\tfrac12$, $\|P^{(n)}(1,\cdot)-\pi\|_{TV}\ge\tfrac12$ при всех $n$

AR(1), изменённый в целых $x=k$: с вероятностью $1-\frac1{(k+1)^2}$ прыжок в $k+1$, иначе обычный шаг; $\pi=\mathcal N(0,1)$ стационарна, цепь неразложима и ациклична; пункт 2 не нарушен (целые точки меры нуль), Харрис нарушен
</div>

<div class="cl-c rem" markdown>
[зам. · разд. 3](notes/#why-convergence) **Зачем нужна сходимость**

нужно $E_\pi[g(X)]$ для плотности $\pi$, из которой не умеем разыгрывать

цепь с нужным стационарным $\pi$ забывает старт, её значения — выборка из $\pi$; точность среднего даёт ЦПТ
</div>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-uniform-ergodic) **Равномерно эргодическая цепь**

$\sup_{x\in S}\|P^{(n)}(x,\cdot)-\pi\|_{TV}<Mr^n$

найдутся $M>0$ и $0<r<1$; сходимость геометрическая, скорость не зависит от старта
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-clt-uniform) **ЦПТ для равномерно эргодической цепи**

$\sqrt n\Big(\frac1n\sum_{i=1}^ng(X_i)-E_\pi[g(X)]\Big)\xrightarrow{d}\mathcal N(0,\sigma^2)$

цепь равномерно эргодическая, $E_\pi[g^2]<\infty$, $n\to\infty$; $\sigma^2$ учитывает зависимость значений
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 3](notes/#ex-ar1-not-uniform) **AR(1) не равномерно эргодична**

$\sup_x\|P^{(n)}(x,\cdot)-\pi\|_{TV}=1$ при любом $n$

из далёкой точки $x$ распределение $\mathcal N(0{,}8^nx,\ 1-0{,}64^n)$ почти не пересекается с $\mathcal N(0,1)$; равномерная эргодичность — достаточное условие, не необходимое: ЦПТ для AR(1) верна, а для $g(x)=x$ среднее нормально точно
</div>

</div>
