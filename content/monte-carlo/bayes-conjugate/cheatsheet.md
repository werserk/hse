## 1. Общий параметр: испытания становятся зависимыми

[билет 4.2](../ticket-cards/#q-4-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 1.1](notes/#def-shared) **Общий параметр, условная независимость**

$P(X_i=1\mid p=u)=u$, при каждом $p=u$ величины $X_1,\dots,X_n$ независимы

$X_i\in\{0,1\}$; $p$ разыгрывается один раз; такие испытания условно независимы при известном $p$
</div>

<div class="cl-c thm" markdown>
[утв. 1.2](notes/#thm-beta-mom) **Смешанные моменты бета-распределения**

$E\big(p^m(1-p)^r\big)=\dfrac{B(\alpha+m,\ \beta+r)}{B(\alpha,\beta)}=\dfrac{\alpha(\alpha+1)\cdots(\alpha+m-1)\,\beta(\beta+1)\cdots(\beta+r-1)}{(\alpha+\beta)(\alpha+\beta+1)\cdots(\alpha+\beta+m+r-1)}$

$p\sim\text{Beta}(\alpha,\beta)$, целые $m,r\ge0$; для $\text{Beta}(2,8)$: $E(p^2)=\tfrac6{110}$, $E\big(p(1-p)\big)=\tfrac{16}{110}$
</div>

<div class="cl-c thm" markdown>
[утв. 1.3](notes/#thm-series) **Вероятность серии с общим параметром**

$P(X_1=x_1,\dots,X_n=x_n)=E\big(p^s(1-p)^{n-s}\big)=\dfrac{B(\alpha+s,\ \beta+n-s)}{B(\alpha,\beta)}$

испытания с общим $p\sim\text{Beta}(\alpha,\beta)$, серия из нулей и единиц с $s$ единицами; вероятность зависит от $s$, а не от порядка — испытания перестановочны (exchangeable)
</div>

<div class="cl-c thm" markdown>
[след. 1.4](notes/#cor-dep) **Общий параметр делает испытания зависимыми**

$P(X_j=1\mid X_i=1)=\dfrac{\alpha+1}{\alpha+\beta+1}>\dfrac{\alpha}{\alpha+\beta}=P(X_j=1)$

$\mathrm{Cov}(X_i,X_j)=\mathrm{Var}(p),\quad \mathrm{Cor}(X_i,X_j)=\dfrac1{\alpha+\beta+1}$; в условиях утверждения 1.3, $i\ne j$
</div>

<div class="cl-c ex" markdown>
[пр. 1.5](notes/#ex-dep) **Два контакта одного заболевшего, $p\sim\text{Beta}(2,8)$**

$P(X_2=1\mid X_1=1)=\tfrac3{11}\approx0{,}27,\quad P(X_2=1\mid X_1=0)=\tfrac2{11}\approx0{,}18$

$P(X_1=1)=0{,}2$; оба заражены $\tfrac6{110}=\tfrac3{55}\approx0{,}055$ против $0{,}04$ при известном $p=0{,}2$; $\mathrm{Cov}\approx0{,}0145$, $\mathrm{Cor}=\tfrac1{11}\approx0{,}09$; после $j$ заражённых подряд — $\tfrac{2+j}{10+j}$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-dep) **«Независимы при известном $p$» — не «независимы»**

$P(X_1=1,X_2=1)=E(p^2)$, а не $E^2(p)$

перемножать вероятности отдельных испытаний можно только при известном $p$; по $p$ усредняют уже произведение
</div>

</div>

## 2. Прогноз после данных: три шага

[билет 4.2](../ticket-cards/#q-4-2)

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[раздел 2](notes/#2-прогноз-после-данных-три-шага) **Три шага прогноза**

1) при известном $p$ найти $g(p)=P(A\mid p)$; 2) апостериорное $\text{Beta}(\alpha+s,\ \beta+n-s)$; 3) $P(A\mid D)=E\big(g(p)\mid D\big)$

$s$ успехов в $n$ испытаниях; при известном $p$ событие $A$ не зависит от данных $D$; для многочлена $g$ — по моментам утверждения 1.2 с параметрами $\alpha+s$, $\beta+n-s$
</div>

<div class="cl-c ex" markdown>
[пр. 2.1](notes/#ex-two-of-three) **Хотя бы двое из трёх следующих контактов**

$g(p)=3p^2-2p^3,\qquad P(A\mid D)=3\cdot\tfrac1{14}-2\cdot\tfrac1{44}=\tfrac{13}{77}\approx0{,}169$

$\text{Beta}(2,8)$, $n=10$, $s=3$ $\to$ $\text{Beta}(5,15)$, $E(p\mid D)=0{,}25$; $E(p^2\mid D)=\tfrac1{14}$, $E(p^3\mid D)=\tfrac1{44}$; подстановка $g(0{,}25)=\tfrac5{32}\approx0{,}156$, примерно на 7% меньше; до данных $E(g(p))=\tfrac7{55}\approx0{,}127$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-two-of-three) **Подстановка среднего параметра**

$g(E(p\mid D))$ верна при любом апостериорном, только если $g$ линейна по $p$

вопрос об одном следующем испытании; уже для «оба следующих контакта заражены» $E(p^2\mid D)\ne E^2(p\mid D)$
</div>

</div>

## 3. Гамма-распределение для интенсивности: прибавить случаи и дни

[билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[раздел 3](notes/#3-гамма-распределение-для-интенсивности-прибавить-случаи-и-дни) **Гамма с обратным масштабом: $\text{Gamma}(a,\,1/b)$**

плотность $\propto\lambda^{a-1}e^{-b\lambda}$, среднее $\dfrac ab$, дисперсия $\dfrac a{b^2}$

$b=1/\theta$ — обратный масштаб (rate); правдоподобие $H$ дней с $k$ случаями $\propto\lambda^ke^{-\lambda H}$, важны только $k$ и $H$; $\text{Gamma}(2,\,2)$: $a=2$, $b=\tfrac12$
</div>

<div class="cl-c thm" markdown>
[теор. 3.1](notes/#thm-gamma-post) **Апостериорное для пуассоновского потока**

$\lambda\mid D\sim\text{Gamma}\Big(a+k,\ \dfrac1{b+H}\Big)$

$\lambda\sim\text{Gamma}(a,\,1/b)$, за $H$ единиц времени наблюдено $k$ событий потока с интенсивностью $\lambda$; $a$ копит события, $b$ — время наблюдения; гамма-распределения — сопряжённое семейство для пуассоновского правдоподобия
</div>

<div class="cl-c ex" markdown>
[пр. 3.2](notes/#ex-district) **Район за три дня**

$\text{Gamma}(2,2)\to\text{Gamma}(9,\tfrac23)\to\text{Gamma}(14,\tfrac25)\to\text{Gamma}(23,\tfrac27)$

дни 7, 5, 9 случаев; средние $4;\ 6;\ 5{,}6;\ \tfrac{46}7\approx6{,}57$; стандартное отклонение $\tfrac{\sqrt a}b$ упало с $2{,}83$ до $1{,}37$; по дням и всеми данными сразу ($k=21$, $H=3$) — одно и то же
</div>

<div class="cl-c thm" markdown>
[след. 3.3](notes/#cor-gaps) **Апостериорное по промежуткам**

$\lambda\mid D\sim\text{Gamma}\Big(a+n,\ \dfrac1{b+S}\Big),\qquad S=t_1+\dots+t_n$

$\lambda\sim\text{Gamma}(a,\,1/b)$, наблюдение длилось до $n$-го события, $t_1$ — время до первого, $t_2,\dots,t_n$ — промежутки между событиями; $n=5$, $S=0{,}8$, при $\text{Gamma}(2,\,2)$: $\text{Gamma}\big(7,\tfrac1{1{,}3}\big)$, среднее $\approx5{,}38$
</div>

<div class="cl-c thm" markdown>
[утв. 3.4](notes/#thm-gamma-weighted) **Апостериорное среднее интенсивности**

$E(\lambda\mid D)=\dfrac{a+k}{b+H}=\dfrac{b}{b+H}\cdot\dfrac ab+\dfrac{H}{b+H}\cdot\dfrac kH$

в условиях теоремы 3.1 (и следствия 3.3 с $n$ и $S$ вместо $k$ и $H$); веса — априорного среднего и среднего по данным; в примере 3.2 $\tfrac17\cdot4+\tfrac67\cdot7=\tfrac{46}7$; $\text{Gamma}(a,\,1/b)$ равноценно $a$ событиям за $b$ единиц времени; когда $H$ много больше $b$, данные вытесняют априорное
</div>

<div class="cl-c thm" markdown>
[утв. 3.5](notes/#thm-gamma-hyper) **Параметры по среднему и дисперсии**

$a=\dfrac{\mu^2}{\sigma^2},\qquad b=\dfrac{\mu}{\sigma^2}$

гамма со средним $\mu>0$ и дисперсией $\sigma^2>0$ — это $\text{Gamma}(a,\,1/b)$; для района $\mu=4$, $\sigma^2=8$ дают $a=2$, $b=\tfrac12$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-gamma-weighted) **Мало данных — влияет априорное**

априорное заметно влияет на ответ, если $H$ сравнимо с $b$, а $n$ — с $\alpha+\beta$

данные вытесняют априорное, когда $H$ много больше $b$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-gamma-hyper) **Две параметризации гаммы**

обновление «$+k$, $+H$» — для обратного масштаба $b$: масштаб становится $\dfrac1{b+H}$, а не $\theta+H$

масштаб $\theta=1/b$ (глава 2, `scipy.stats.gamma(a, scale=θ)`; второй позиционный аргумент — сдвиг `loc`) или обратный масштаб $b$ (многие учебники по байесовской статистике пишут $\text{Gamma}(a,b)$ именно так)
</div>

</div>

## 4. Прогноз числа случаев: отрицательное биномиальное

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. 4.1](notes/#thm-gamma-pred) **Прогноз числа событий потока**

$X\mid D\sim\text{NB}\Big(a',\ \dfrac{b'}{b'+t}\Big),\quad E(X\mid D)=\dfrac{a't}{b'},\quad \mathrm{Var}(X\mid D)=\dfrac{a't}{b'}+\dfrac{a't^2}{b'^2}$

$\lambda\mid D\sim\text{Gamma}(a',\,1/b')$, $a'=a+k$, $b'=b+H$; при известной $\lambda$ число событий за следующие $t$ единиц времени $\sim\text{Pois}(\lambda t)$ и не зависит от $D$; дисперсия: пуассоновский разброс $t\,E(\lambda\mid D)$ плюс разброс интенсивности $t^2\,\mathrm{Var}(\lambda\mid D)$
</div>

<div class="cl-c ex" markdown>
[пр. 4.2](notes/#ex-tomorrow) **Случаи завтра**

$a'=23$, $b'=3{,}5$, $t=1$: $X\mid D\sim\text{NB}\big(23,\ \tfrac79\big)$

среднее $6{,}57$; дисперсия $6{,}57+1{,}88=8{,}45$ против $6{,}57$ у $\text{Pois}(6{,}57)$; день без случаев $\big(\tfrac79\big)^{23}\approx0{,}0031$ против $0{,}0014$; 10 случаев и больше $0{,}155$ против $0{,}129$
</div>

<div class="cl-c thm" markdown>
[след. 4.3](notes/#cor-no-events) **Ни одного события за время $t$**

$P(X=0\mid D)=P(T>t\mid D)=E\big(e^{-\lambda t}\mid D\big)=\Big(\dfrac{b'}{b'+t}\Big)^{a'}$

в условиях теоремы 4.1, $T$ — время от конца наблюдений до следующего события; $t=\tfrac14$ (6 часов): $\big(\tfrac{14}{15}\big)^{23}\approx0{,}205$, подстановка даёт $e^{-6{,}57/4}\approx0{,}193$
</div>

<div class="cl-c ex" markdown>
[пр. 4.4](notes/#ex-two-days) **Два дня без случаев, до данных**

одна интенсивность на район: 0 в день 1 — $\tfrac19\approx0{,}111$; 0 в оба дня — $\big(\tfrac{0{,}5}{2{,}5}\big)^2=0{,}04$; 0 в день 2 при 0 в день 1 — $0{,}36$

$a'=a=2$, $b'=b=\tfrac12$; $\lambda=4$ известна: $0{,}018$; $0{,}0003$; $0{,}018$; новая каждый день: $\tfrac19$; $\tfrac1{81}\approx0{,}012$; $0{,}111$; для одного дня распределения совпадают, $\text{NB}\big(2,\tfrac13\big)$; вероятность второго дня без случаев вырастает с $0{,}11$ до $0{,}36$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-two-days) **Одна интенсивность на район или новая каждый день**

для одного дня распределения совпадают, для нескольких дней — разные

одна на район: вероятность второго дня без случаев вырастает с $0{,}11$ до $0{,}36$; новая каждый день: остаётся $0{,}111$
</div>

</div>

## 5. Параметр цепи Маркова: считать переходы

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. 5.1](notes/#thm-chain-post) **Правдоподобие траектории и апостериорное**

$P(X_2=x_2,\dots,X_n=x_n\mid X_1=x_1)=\displaystyle\prod_{i,j}P_{ij}^{\,n_{ij}},\qquad p\mid D\sim\text{Beta}(\alpha+n_{01},\ \beta+n_{00})$

$n_{ij}$ — число переходов $i\to j$ в траектории, начальное состояние $x_1$ известно; вторая формула — для двух состояний, $D$ — траектория, неизвестна только $P_{01}=p\sim\text{Beta}(\alpha,\beta)$; при неизвестных всех $P_{ij}$ — независимые априорные для каждого $i$ и счётчики переходов из $i$ (Beta или Дирихле)
</div>

<div class="cl-c ex" markdown>
[пр. 5.2](notes/#ex-chain) **Шесть дней района**

траектория $0,0,1,0,0,0$: $n_{00}=3$, $n_{01}=1$, $n_{10}=1$; $p\sim\text{Beta}(2,2)\to\text{Beta}(3,5)$

$P_{10}=\tfrac12$; $P(X_7=1\mid D)=\tfrac38$; $g(p)=(1-p)^2+\tfrac p2$, $P(X_8=0\mid D)=\tfrac{5\cdot6}{8\cdot9}+\tfrac12\cdot\tfrac38=\tfrac{29}{48}\approx0{,}604$; подстановка $\tfrac38$ дала бы $\tfrac{37}{64}\approx0{,}578$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-chain) **Считать переходы, а не дни**

$n_{00}=3$, хотя спокойных дней 5

у $X_1$ нет предыдущего дня, $X_4$ идёт после вспышки; подсчёт дней дал бы $\text{Beta}(3,7)$ и прогноз $0{,}3$ вместо $\tfrac38$
</div>

</div>
