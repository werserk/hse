## 1. Интеграл как ожидание

[билет 1.2](../ticket-cards/#q-1-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#eq-integral-expectation) **Интеграл как ожидание**

$I=\int_\Omega f(x)\,dx=|\Omega|\,E_{U_\Omega}[f(X)]$

$\Omega$ — область конечного объёма $|\Omega|$; $U_\Omega$ — равномерное на $\Omega$ с плотностью $1/|\Omega|$

тут $E\,g(X)=\int g(x)\,p(x)\,dx$ при $p=1/|\Omega|$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-mc) **Метод Монте-Карло**

$I_n=\dfrac{|\Omega|}n\sum_{i=1}^nf(X_i),\qquad X_i\overset{iid}\sim U_\Omega$

оценка ожидания средним по независимым розыгрышам

$f$ — индикатор области (доля точек под кривой) или сама функция (среднее $\sin x_i$)
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#prop-unbiased) **Несмещённость и сходимость**

$E\,I_n=I$

$I_n\to I$ с вероятностью 1 по усиленному закону больших чисел
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 1](notes/#thm-var-mc) **Дисперсия оценки**

$\mathrm{Var}(I_n)=\dfrac{|\Omega|^2\,\mathrm{Var}_{U_\Omega}(f(X))}n$

слагаемые независимы; по ЦПТ при большом $n$: $I_n\approx\mathcal N\Big(I,\ \dfrac{|\Omega|^2\,\mathrm{Var}_{U_\Omega}(f(X))}n\Big)$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#prop-rate) **Скорость $1/\sqrt n$**

стандартная ошибка убывает как $1/\sqrt n$

чтобы уменьшить её вдвое, нужно вчетверо больше точек
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#prop-stderr) **Ошибка по той же выборке**

$\hat\sigma^2=\dfrac1n\sum_i\big(|\Omega|f(X_i)-I_n\big)^2,\qquad\text{ст. ошибка}\approx\hat\sigma/\sqrt n$

$\mathrm{Var}_{U_\Omega}(f)$ — тоже интеграл, обычно неизвестный; его заменяют выборочной дисперсией слагаемых
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 1](notes/#ex-two-functions) **Две функции для одной площади**

индикатор: $|\Omega|^2\mathrm{Var}_Uf=|\Omega|^2s(1-s)=\dfrac\pi2-1\approx0{,}571$; синус: $|\Omega|^2\mathrm{Var}_U\sin X=\dfrac{\pi^2}8-1\approx0{,}234$

$I=\int_0^{\pi/2}\sin x\,dx=1$, $|\Omega|=\pi/2$, $s=S/|\Omega|=2/\pi$; ст. ошибки при $n=100$: $0{,}076$ и $0{,}048$
</div>

</div>

## 2. От чего зависит точность

[билет 1.2](../ticket-cards/#q-1-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#prop-dimension-free) **Скорость не зависит от размерности**

в формуле дисперсии нет $d$: при любом $d$ ошибка убывает как $1/\sqrt n$

сетка из 10 узлов по оси при $d=10$ требует $10^{10}$ значений функции
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#prop-peaky) **Узкий пик против синуса**

дисперсия слагаемого $4{,}54$ против $0{,}234$ — в 19 раз больше

пик — нормальная плотность с центром 1 и ст. отклонением $0{,}08$, обрезанная на $[0,\pi/2]$ и перенормированная до площади 1; для той же точности нужно в 19 раз больше точек
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#ex-ball-cube) **Шар в кубе**

$\dfrac{\sqrt{\mathrm{Var}(I_n)}}I=\sqrt{\dfrac{1-s}{n\,s}},\qquad s=\dfrac{V_{\text{шар}}}{2^d}$

шар радиуса 1 в кубе $[-1,1]^d$; при $n=10^4$: $d=2$ — $0{,}5\,\%$; $d=5$ — $2{,}3\,\%$; $d=10$ — $20\,\%$; $d=20$ — $6400\,\%$
</div>

<div class="cl-c rem" markdown>
[зам. · разд. 2](notes/#ex-ball-cube) **Порядок и дисперсия**

порядок $1/\sqrt n$ от размерности не зависит

сама дисперсия зависит от $d$ через $|\Omega|$ и $\mathrm{Var}_{U_\Omega}(f)$
</div>

</div>

## 3. Выбор по важности для интеграла

[билет 1.2](../ticket-cards/#q-1-2), [билет 3.2](../ticket-cards/#q-3-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-is-integral) **Формула выбора по важности**

$I=E_q[f(X)w(X)],\ \ w(x)=\dfrac1{q(x)};\qquad I_n=\dfrac1n\sum_{i=1}^nf(X_i)w(X_i),\ X_i\overset{iid}\sim q$

$q$ — плотность, $q(x)>0$ везде, где $f(x)\ne0$

если $q=0$ на части области, где $f\ne0$, эта часть интеграла теряется, оценка сходится к неверному числу; при равномерной $q=1/|\Omega|$ вес $w=|\Omega|$; оценка несмещённая
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-is-variance) **Дисперсия оценки**

$\mathrm{Var}(I_n)=\dfrac{\mathrm{Var}_q(f(X)w(X))}n,\qquad\mathrm{Var}_q(fw)=\int_\Omega\dfrac{f^2(x)}{q(x)}\,dx-I^2$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-is-optimal) **Оптимальная $q$ при $f\ge0$**

$q=f/I\ \Rightarrow\ f(x)w(x)=I$ в каждой точке, дисперсия равна нулю

$f\ge0$; $q=f/I$ — плотность
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-is-optimal-sign) **Оптимальная $q$ при $f$ любого знака**

$\mathrm{Var}_q(fw)\ge\Big(\int_\Omega|f|\,dx\Big)^2-I^2$ при любой $q$; оптимум $q^*=\dfrac{|f|}{\int|f|}$

по неравенству Коши–Буняковского; построить $q^*$ нельзя: нужен $\int|f|$ (при $f\ge0$ — сам ответ); если $f$ меняет знак, $\int|f|>|I|$ и даже лучшая $q$ оставляет положительную дисперсию; $q$ должна повторять форму $|f|$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 3](notes/#ex-is-sin) **IS для $\sin x$ на $[0,\pi/2]$**

$q=\dfrac2\pi$: дисперсия $\dfrac{\pi^2}8-1\approx0{,}234$; $\ q=\dfrac{8x}{\pi^2}$: $\approx0{,}0167$ (в 14 раз меньше); $\ q=\sin x$: $0$

для $q=8x/\pi^2$ розыгрыш $x=\frac\pi2\sqrt u$ (обратная ФРВ $F=4x^2/\pi^2$); для $q=\sin x=f/I$ при $I=1$ розыгрыш $x=\arccos(1-u)$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#prop-bad-q) **Хвосты $q$ не легче хвостов $|f|$**

$f^2/q\le C|f|\ \Rightarrow\ \int f^2/q<\infty$

если $q$ мала там, где $f$ велика, интеграл $\int f^2/q$ может быть бесконечным; в главе: $f=e^{-x}$, $q=2e^{-2x}$ на $[0,\infty)$, $f^2/q\equiv\frac12$; оценка несмещённая, но дисперсия бесконечна, ЦПТ не работает
</div>

</div>

## 4. Выбор по важности для ожидания

[билет 3.2](../ticket-cards/#q-3-2), [билет 5.2](../ticket-cards/#q-5-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. · разд. 4](notes/#thm-is-expectation) **IS для ожидания $\mu_f=E_p f$**

$\mu_f=E_q[f(X)w(X)],\ w=\dfrac pq;\qquad\hat\mu_f=\dfrac1n\sum_if(x_i)w(x_i),\ x_i\sim q$

$\mathrm{Var}_q[\hat\mu_f]=\dfrac{E_q\big[(fw-\mu_f)^2\big]}n=\dfrac1n\Big(\int_\Omega\dfrac{f^2p^2}q\,dx-\mu_f^2\Big)$

$q>0$ везде, где $fp\ne0$; раздел 3 — частный случай, где вместо $fp$ стоит $f$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#prop-weights-only) **Только веса ($f\equiv1$)**

$\hat\mu=\dfrac1n\sum_iw(x_i),\qquad\mathrm{Var}_q[\hat\mu]=\dfrac{E_q[w^2(X)]-1}n$

$E_qw=1$; в дисперсии нет $f$; при $q=p$ имеем $w\equiv1$ и дисперсия равна нулю
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#prop-is-optimal-expectation) **Оптимальная $q$ для одной $f$**

$q^*\propto|f|\,p$

дисперсия $\hat\mu_f$ — дисперсия раздела 3 с $fp$ вместо $f$; критерий «$q$ как можно ближе к $p$» от $f$ не зависит и нужен, когда одной выборкой оценивают много $f$ или $f$ заранее неизвестна
</div>

<div class="cl-c def" markdown>
[опр. · разд. 4](notes/#def-snis) **Нормированный IS**

$\tilde\mu_f=\dfrac{\sum_if(x_i)w(x_i)}{\sum_iw(x_i)}=\sum_i\tilde w_if(x_i),\quad\tilde w_i=\dfrac{w(x_i)}{\sum_jw(x_j)},\ x_i\sim q$

$p=c^{-1}\Pi$, $c=\int\Pi$ неизвестно, $\Pi$ вычисляется; $w=\Pi/q$; $E_q[w]=c$; $\mu_f=\dfrac{E_q[fw]}{E_q[w]}$

$c$ сокращается: умножение $\Pi$ на константу не меняет $\tilde\mu_f$; $\sum_i\tilde w_i=1$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#prop-snis-props) **Свойства $\tilde\mu_f$**

$\tilde\mu_f\to\mu_f$ — оценка состоятельна

при конечном $n$ смещена (ожидание отношения не равно отношению ожиданий); смещение порядка $1/n$ и исчезает с ростом $n$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 4](notes/#thm-snis-variance) **Дисперсия $\tilde\mu_f$**

$\mathrm{Var}_q[\tilde\mu_f]\approx\dfrac{E_q\big[w^2(X)\big(f(X)-\mu_f\big)^2\big]}{n\,E_q^2[w(X)]}$

при большом $n$; $c$ сокращается; оценка по выборке: $\widehat{\mathrm{Var}}[\tilde\mu_f]=\sum_i\tilde w_i^2\,(f_i-\tilde\mu_f)^2$
</div>

<div class="cl-c thm" markdown>
[лемма · разд. 4](notes/#thm-snis-variance) **Лемма Слуцкого**

$U_n\xrightarrow{d}U,\ B_n\xrightarrow{P}b\ne0\ \Rightarrow\ U_n/B_n\xrightarrow{d}U/b$

применена к $\sqrt n(\tilde\mu_f-\mu_f)=\sqrt n\,A_n/B_n$: предел $\mathcal N(0,\sigma^2/c^2)$, $\sigma^2=E_q[w^2(f-\mu_f)^2]$; результат сверен дельта-методом
</div>

</div>

## 5. Адаптивный параметрический IS

[билет 5.2](../ticket-cards/#q-5-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 5](notes/#def-cv2) **Квадрат коэффициента вариации весов**

$cv^2=\dfrac{\mathrm{Var}_q[w]}{E_q^2[w]}=\dfrac{E_q[w^2]}{E_q^2[w]}-1;\qquad w=\dfrac pq:\ \ cv^2=\int_\Omega\dfrac{p^2}q\,dx-1\quad(1)$

умножение $w$ на константу не меняет $cv^2$, поэтому оно одинаково для $w=p/q$ и $w=\Pi/q$; $cv^2=0$ только при $w\equiv\text{const}$, то есть при $q=p$

при $f\equiv1$ дисперсия оценки равна $cv^2/n$; для кнопки с равномерной $q$ по (1) $cv^2\approx1{,}25$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#def-cv2) **Форма $E_q[w^2]-1$ — только при $E_qw=1$**

для $\Pi/q$: $cv^2=\dfrac{E_q[w^2]}{E_q^2[w]}-1$

при $w=p/q$ имеем $E_qw=1$, и это то же, что $E_q[w^2]-1$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 5](notes/#def-proposal-family) **Параметрическое семейство предложений**

$\lambda=\arg\min_\lambda\Big\{\int_\Omega\dfrac{p^2(x)}{q_\lambda(x)}\,dx-1\Big\},\qquad q_\lambda=t_\nu(x\mid\boldsymbol\mu,\Sigma),\ \lambda=(\boldsymbol\mu,\Sigma)$

многомерное Стьюдента: $\nu>2$; $X=\boldsymbol\mu+AZ/\sqrt{V/\nu}$, $AA^T=\Sigma$, $Z\sim\mathcal N(0,I_d)$ и $V\sim\chi^2_\nu$ независимы

плотность в размерности $d$: $\dfrac{\Gamma(\frac{\nu+d}2)}{\Gamma(\frac\nu2)(\nu\pi)^{d/2}|\Sigma|^{1/2}}\Big[1+\dfrac{(x-\boldsymbol\mu)^T\Sigma^{-1}(x-\boldsymbol\mu)}\nu\Big]^{-\frac{\nu+d}2}$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#prop-why-student) **Почему Стьюдент**

хвосты степенные, медленнее нормальных; хвосты апостериорного обычно не тяжелее нормальных, поэтому $w=p/q$ в хвостах ограничен и интеграл (1) конечен

$\nu>2$ нужно, чтобы существовала ковариация, она равна $\dfrac\nu{\nu-2}\Sigma$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#prop-why-student) **Нормальное предложение опасно**

для $p=\mathcal N(0,\sigma^2)$, $q=\mathcal N(0,s^2)$: $\int p^2/q$ конечен только при $s^2>\sigma^2/2$

показатель экспоненты под интегралом $x^2\big(\frac1{2s^2}-\frac1{\sigma^2}\big)$
</div>

<div class="cl-c thm" markdown>
[алг. · разд. 5](notes/#prop-adaptive-key) **Адаптивный параметрический IS**

1) $\lambda=\lambda'$, $q'=q_{\lambda'}$; 2) $x^{(1)},\dots,x^{(m)}\sim q'$; 3) $\widetilde{cv}^2(\lambda;\lambda')$ для любого $\lambda$; 4) $\lambda^*=\arg\min_\lambda\widetilde{cv}^2(\lambda;\lambda')$; 5) $x^{(i)}\sim q_{\lambda^*}$ и $\tilde\mu_f$ раздела 4

$\widetilde{cv}^2(\lambda;\lambda')=\dfrac{\frac1m\sum_{j=1}^m\frac{[\Pi(x^{(j)})/q'(x^{(j)})]^2}{q_\lambda(x^{(j)})/q'(x^{(j)})}}{\Big[\frac1m\sum_{j=1}^m\Pi(x^{(j)})/q'(x^{(j)})\Big]^2}-1$

одна выборка для всех $\lambda$: меняется только множитель $q'/q_\lambda$; знаменатель от $\lambda$ не зависит, минимизировать достаточно числитель; $\widetilde{cv}^2$ — гладкая функция $\lambda$, подойдёт любой численный оптимизатор; шаги 2–4 повторяют с $\lambda'\leftarrow\lambda^*$, пока $\lambda^*$ не перестанет меняться; чем хуже $q'$, тем шумнее $\widetilde{cv}^2$: веса стоят в квадрате
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#prop-adaptive-difficulty) **Трудность**

интеграл (1) не берётся аналитически и труден для численного счёта

$p$ известна только как $\Pi$, размерность может быть большой; алгоритм оценивает интеграл методом IS
</div>

</div>

## 6. Выбор с отказами

[билет 6.2](../ticket-cards/#q-6-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[алг. · разд. 6](notes/#alg-rejection) **Выбор с отказами (фон Нейман, 1951)**

1) $y\sim q$, $u\sim U(0,1)$ независимо; 2) если $u\le A(y)=\dfrac{\Pi(y)}{Mq(y)}$, принять $x=y$, иначе отбросить $y$ и на шаг 1

дано: $\pi=c\,\Pi$, $\Pi$ вычисляется, из $\pi$ разыгрывать не умеем; $q$ разыгрывается; $M>0$ с $Mq(x)\ge\Pi(x)$ при всех $x$ ($Mq$ — огибающая); $A(y)\le1$, потому что $Mq\ge\Pi$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 6](notes/#thm-rejection) **Корректность выбора с отказами**

принятые значения независимы и имеют плотность $\pi$; $P(\text{accept})=\dfrac1{cM}$

$Mq\ge\Pi$; $\int\Pi=1/c$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 6](notes/#prop-rejection-cost) **Цена выбора с отказами**

число попыток на одно значение геометрическое со средним $cM$; при $c=1$ ($\Pi=\pi$): $P(\text{accept})=1/M$

выгодно наименьшее допустимое $M=\max_x\Pi(x)/q(x)$ и $q$ по форме близкая к $\Pi$; без условия $Mq\ge\Pi$ там, где $\Pi>Mq$, принимается всё, и плотность выборки $\propto\min(\Pi,Mq)$, а не $\pi$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 6](notes/#ex-rejection-button) **Кнопка: выбор с отказами**

$M=\Pi(1/3)=\dfrac{2^8}{3^{12}}\approx4{,}82\cdot10^{-4},\qquad P(\text{accept})=\dfrac{\int\Pi}M\approx0{,}323$

$\Pi(\theta)=\theta^4(1-\theta)^8$, $q=U(0,1)$, $\int\Pi=1/6435$; максимум из $\Pi'(\theta)=\theta^3(1-\theta)^7(4-12\theta)=0$; в среднем $cM\approx3{,}1$ попытки на значение
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#alg-rejection) **При отказе ничего не записывается**

$q$ от предыдущего значения не зависит: каждый раз $y\sim q(\cdot)$ заново

если при отказе повторить $x_{i+1}=x_i$, как в алгоритме Метрополиса–Гастингса, значения перестанут быть независимой выборкой из $\pi$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#6-выбор-с-отказами) **Множитель $c$ в двух смыслах**

$p=c^{-1}\Pi,\ c=\int\Pi\quad$ или $\quad\pi=c\,\Pi,\ c=1/\int\Pi$

для кнопки в этом разделе $c=6435$
</div>

</div>

## 7. Почему этого мало

[билет 6.2](../ticket-cards/#q-6-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. · разд. 7](notes/#prop-curse-dimension) **Проклятие размерности**

цель — произведение $d$ одинаковых множителей $\Pi(\theta_k)$, $q$ — произведение равномерных: $M=M_1^d$, $P(\text{accept})=0{,}323^d$

$d=10$: $1{,}2\cdot10^{-5}$, около 82 000 попыток на значение; для IS: $1+cv^2=(1+1{,}252)^{10}\approx3360$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 7](notes/#prop-mcmc-bridge) **Идея MCMC и Метрополис–Гастингс**

шаг принимается с вероятностью $\min\Big\{1,\dfrac{q(x\mid y)\,\Pi(y)}{q(y\mid x)\,\Pi(x)}\Big\}$; стационарное распределение цепи равно $\pi$

предложение $q(y\mid x)$ зависит от текущей точки и делает локальные шаги; выборка зависима — нужны ЦПТ для цепи, непересекающиеся группы и ESS
</div>

</div>
