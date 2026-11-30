## 1. Идея MCMC и детальный баланс

[билет 6.2](../ticket-cards/#q-6-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#1-идея-mcmc-и-детальный-баланс) **MCMC**

строим цепь, у которой стационарная плотность — заданная $\pi$, гоняем её и усредняем $g$ по траектории

по предельной теореме значения со временем распределены по $\pi$; по свойству среднего по времени среднее по траектории сходится к $E_\pi g$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#1-идея-mcmc-и-детальный-баланс) **Плотность ядра и стационарность**

$T(y\mid x)=p(x,y)$ — условная плотность перехода из $x$ в $y$; $\displaystyle f(y)=\int_ST(y\mid x)\,h(x)\,dx,\quad\int_ST(y\mid x)\,dy=1\ \ \forall x$

плотность $h$ после шага переходит в $f$; стационарная: $\pi(y)=\int_ST(y\mid x)\,\pi(x)\,dx$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 1](notes/#1-идея-mcmc-и-детальный-баланс) **Детальный баланс**

$T(y\mid x)\,\pi(x)=T(x\mid y)\,\pi(y)\quad\forall x,y\in S\ \Rightarrow\ \pi$ — стационарная плотность цепи

$T$ — плотность ядра; условие проверяется поточечно; доказательство: подставить баланс в $\int T(y\mid x)\pi(x)dx$ и вынести $\pi(y)$, $\int T(x\mid y)\,dx=1$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#1-идея-mcmc-и-детальный-баланс) **Обратимая цепь**

цепь с детальным балансом; у стационарной цепи $(X_i,X_{i+1})\overset d=(X_{i+1},X_i)$

AR(1) обратима: $\pi(x)T(y\mid x)\propto\exp\Big(-\dfrac{x^2-1{,}6\,xy+y^2}{2\cdot0{,}36}\Big)$ симметрично по $x,y$ — двумерная нормальная с корреляцией $0{,}8$
</div>

<div class="cl-c rem" markdown>
[зам. · разд. 1](notes/#1-идея-mcmc-и-детальный-баланс) **Баланс достаточен, но не необходим**

цепь $1\to2\to3\to1$ со встречными потоками $0$ и равномерным $\pi$ стационарна

MCMC пользуется балансом, потому что его легко обеспечить конструкцией
</div>

</div>

## 2. Алгоритм Метрополиса–Гастингса

[билет 6.2](../ticket-cards/#q-6-2), [билет 12.2](../ticket-cards/#q-12-2), [билет 16.2](../ticket-cards/#q-16-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[алг. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Метрополис–Гастингс**

1) любое $x_0\in S$ с $\Pi(x_0)>0$; 2) $y\sim q(\cdot\mid x_i)$; 3) принять ($x_{i+1}=y$) с вероятностью $A(y\mid x_i)=\min\Big\{1,\dfrac{q(x_i\mid y)\,\Pi(y)}{q(y\mid x_i)\,\Pi(x_i)}\Big\}$, иначе $x_{i+1}=x_i$

дано: $\pi=c\,\Pi$, $\Pi$ вычисляется в любой точке, $c$ неизвестно; $q(y\mid x)$ — предложение, зависящее от текущей точки; практически $u\sim U(0,1)$, принять при $u<A$; $c$ сокращается в отношении $\Pi(y)/\Pi(x)$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#2-алгоритм-метрополисагастингса) **При отказе цепь повторяет $x_i$**

$x_{i+1}=x_i$, и повтор входит в выборку

это атом ядра; без него стационарность нарушается; у Метрополиса отказ возможен, только если $\Pi(y)<\Pi(x_i)$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Стационарность Метрополиса–Гастингса**

$\Pi(x)\,q(y\mid x)\,A(y\mid x)=\min\big\{\Pi(x)q(y\mid x),\ \Pi(y)q(x\mid y)\big\}$ — симметрично по $x\leftrightarrow y$; при $y\ne x$ $T(y\mid x)=A(y\mid x)q(y\mid x)$, значит $\Pi(x)T(y\mid x)=\Pi(y)T(x\mid y)$

у ядра атом: $P(x,B)=\int_BA\,q\,dy+r(x)\mathbb 1\{x\in B\}$, $r(x)=1-\int_SA(y\mid x)q(y\mid x)dy$; поэтому стационарность проверена для множеств: $\int_S\pi(x)P(x,B)\,dx=\pi(B)$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Метрополис (1953)**

симметричное $q$, например $y=x+s\,\xi$: $A=\min\{1,\Pi(y)/\Pi(x)\}$

шаг вверх по $\pi$ принимается всегда, вниз — с вероятностью отношения высот; Гастингс (1970) добавил множитель $q(x\mid y)/q(y\mid x)$ для предложений, которые чаще ведут в одну сторону, чем обратно
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Независимое предложение**

$q(y\mid x)=q(y)$: $A=\min\Big\{1,\dfrac{w(y)}{w(x)}\Big\},\quad w=\dfrac\Pi q$

$w$ — вес выбора по важности ([глава 14](../monte-carlo-methods/#4-выбор-по-важности-для-ожидания))
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Три состояния, симметричное предложение**

$\Pi=(2,3,5),\ \ q(y\mid x)=\tfrac12,\qquad P=\begin{pmatrix}0&\tfrac12&\tfrac12\\ \tfrac13&\tfrac16&\tfrac12\\ \tfrac15&\tfrac3{10}&\tfrac12\end{pmatrix}$

$\pi=(0{,}2;\,0{,}3;\,0{,}5)$; $T(y\mid x)=\tfrac12A(y\mid x)$ при $y\ne x$, остаток — отказ; баланс: $\pi_1P_{12}=0{,}1=\pi_2P_{21}$, $\pi_2P_{23}=0{,}15=\pi_3P_{32}$, $\pi_1P_{13}=0{,}1=\pi_3P_{31}$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Три состояния, поправка Гастингса**

$A(2\mid1)=\min\Big\{1,\dfrac{\frac12\cdot3}{1\cdot2}\Big\}=\tfrac34,\ A(1\mid2)=1,\ A(3\mid2)=1,\ A(2\mid3)=\tfrac3{10};\quad P=\begin{pmatrix}\tfrac14&\tfrac34&0\\ \tfrac12&0&\tfrac12\\ 0&\tfrac3{10}&\tfrac7{10}\end{pmatrix}$

из 1 и из 3 всегда предлагают 2, из 2 — 1 или 3 с вероятностью $\tfrac12$; без множителя $q(x\mid y)/q(y\mid x)$ баланс на ребре $1\leftrightarrow2$ нарушился бы ($0{,}2$ против $0{,}1$); стационарное снова $(0{,}2;\,0{,}3;\,0{,}5)$
</div>

<div class="cl-c rem" markdown>
[зам. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Выбор с отказами и Метрополис–Гастингс**

выбор с отказами: $q(y)$ не зависит от прошлого; нужна огибающая $Mq\ge\Pi$; принятие $\Pi(y)/(Mq(y))$; при отказе значение не записываем; выборка независимая, точно из $\pi$

Метрополис–Гастингс: $q(y\mid x_i)$ — локальный шаг; условия нет; принятие $\min\{1,\frac{q(x\mid y)\Pi(y)}{q(y\mid x)\Pi(x)}\}$; при отказе повторяем $x_i$; выборка зависимая, из $\pi$ в пределе
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#conv-conditions) **Когда цепь Метрополиса–Гастингса сходится**

$q(y\mid x)>0$ при всех $x,y$ $\Rightarrow$ цепь $\pi$-неразложима; $r(x)>0$ на множестве ненулевой $\pi$-меры $\Rightarrow$ ациклична

$\pi$-неразложимая цепь MH возвратна по Харрису (Tierney, 1994, следствие 2); при неразложимости и ацикличности — по п. 3 предельной теоремы сходимость из любого старта; баланс даёт только стационарность; первые значения, пока цепь «забывает» старт, смещены
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 2](notes/#2-алгоритм-метрополисагастингса) **Вытянутое двумерное нормальное**

$q(y\mid x)=\mathcal N_2(x,\,0{,}04\,I_2)$, шаг $\rho=0{,}2$ при $\sigma_{\min}=0{,}25$, $\sigma_{\max}=1$: пройти $\sigma_{\max}$ вдоль эллипса нужно $\sim(\sigma_{\max}/\sigma_{\min})^2=16$ шагов

при большем $\rho$ почти все шаги поперёк отклоняются; вдоль эллипса за $k$ шагов цепь уходит на $\sim\rho\sqrt k$ (Bishop, §11.2.2); больше шаг — больше отказов, меньше — медленнее блуждание
</div>

</div>

## 3. Дисперсия среднего: независимая выборка и цепь

[билет 6.2](../ticket-cards/#q-6-2), [билет 12.2](../ticket-cards/#q-12-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-iid-var) **Обыкновенный МК: оценка и дисперсия**

$\hat\mu_n=\dfrac1n\sum_{i=1}^ng(X_i),\quad\mathrm{Var}(\hat\mu_n)=\dfrac{\sigma^2}n,\quad\hat\mu_n\approx\mathcal N\Big(\mu,\dfrac{\sigma^2}n\Big)$

$X_i$ независимы, $X_i\sim\pi$; $\mu=E_\pi g$, $\sigma^2=\mathrm{Var}_\pi g$; последнее — по ЦПТ при больших $n$; $\hat\sigma_n^2=\frac1n\sum_i\big(g(X_i)-\hat\mu_n\big)^2$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-autocov) **Автоковариация**

$\gamma_k=\mathrm{Cov}\big(g(X_i),g(X_{i+k})\big),\qquad\gamma_0=\sigma^2_{\text{iid}}=\mathrm{Var}_\pi(g(X))$

у стационарной цепи зависит только от $k$, не от $i$; $\gamma_{-k}=\gamma_k$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#chain-var-matrix) **Дисперсия среднего по цепи**

$\mathrm{Var}(\hat\mu_n)=\dfrac1n\Big(\gamma_0+2\sum_{k=1}^{n-1}\Big(1-\dfrac kn\Big)\gamma_k\Big)$

цепь стационарна: $X_1\sim\pi$; $\mathrm{Var}\big(\sum g(X_i)\big)=\sum_{i,j}\gamma_{|i-j|}$; на $k$-й диагонали $n-k$ элементов $\gamma_k$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#chain-var-limit) **Предел дисперсии среднего по цепи**

$\mathrm{Var}(\hat\mu_n)\approx\dfrac{\sigma^2}n,\qquad\sigma^2=\mathrm{Var}\big(g(X_i)\big)+2\sum_{k=1}^\infty\mathrm{Cov}\big(g(X_i),g(X_{i+k})\big)$

если $\sum_k|\gamma_k|<\infty$; это $\sigma^2$ из ЦПТ для цепи: $\hat\mu_n\approx\mathcal N(\mu,\sigma^2/n)$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 3](notes/#ex-ar1-var) **AR(1), $g(x)=x$**

$\gamma_k=0{,}8^k,\qquad\sigma^2=1+2\sum_{k\ge1}0{,}8^k=\dfrac{1+0{,}8}{1-0{,}8}=9$

$X_{n+1}=0{,}8X_n+\varepsilon_n$, $\varepsilon_n\sim\mathcal N(0;0{,}36)$, стационарное $\mathcal N(0,1)$; дисперсия среднего в 9 раз больше, чем у независимой выборки той же длины
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#chain-var-sign) **Дисперсия цепи не всегда больше**

больше, чем у независимой выборки, только если $\sum_k\gamma_k>0$

AR(1) с коэффициентом $-0{,}5$ даёт $\sigma^2=\frac{1-0{,}5}{1+0{,}5}=\tfrac13<1$; $\sum\gamma_k>0$ — типичный случай MCMC, но не правило
</div>

</div>

## 4. Метод непересекающихся групп

[билет 12.2](../ticket-cards/#q-12-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[алг. · разд. 4](notes/#def-batch) **Метод непересекающихся групп (batch means)**

$\hat\mu_{b,k}=\dfrac1b\sum_{i=b(k-1)+1}^{bk}g(X_i),\ k=1..m;\qquad\dfrac{\hat\sigma^2}b=\dfrac1m\sum_{k=1}^m\big(\hat\mu_{b,k}-\hat\mu_n\big)^2,\quad\mathrm{Var}(\hat\mu_n)\approx\dfrac{\hat\sigma^2}n$

1) разбить длину $n=mb$ на $m$ групп по $b$ подряд идущих значений; 2) среднее каждой группы; 3) дисперсия по разбросу средних групп
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#batch-estimate) **Что оценивает разброс групп**

оценка $\sigma^2/b$ (дисперсии среднего группы); дисперсия общего среднего — $\hat\sigma^2/n$

делитель $m-1$ вместо $m$ даёт почти несмещённую оценку (при $m=20$ разница 5%); оценка по $m=20$ числам шумная: относительное ст. отклонение $\approx\sqrt{2/(m-1)}\approx0{,}32$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#why-batch) **Почему метод групп работает**

$\mathrm{Var}(\hat\mu_n)\approx\dfrac{\sigma^2/b}m=\dfrac{\sigma^2}n$

среднее группы — среднее по цепи длины $b$, его дисперсия $\approx\sigma^2/b$; если группы длиннее, чем держится зависимость, их средние почти независимы; $\hat\mu_n$ — среднее $m$ средних групп
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#batch-corr) **Корреляция соседних групп**

$\mathrm{corr}\approx\dfrac{\sum_kk\gamma_k}{b\,\sigma^2}$ — падает как $1/b$

при большом $b$; AR(1): $\sum_kk\,0{,}8^k=\frac{0{,}8}{0{,}2^2}=20$, при $b=100$ корреляция $\approx\frac{20}{900}=0{,}022$ (точно $0{,}023$)
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#check-batch) **Проверка независимости групп**

$\hat\gamma_k=\dfrac1m\sum_{i=1}^{m-k}\big[\hat\mu(\boldsymbol Y_i)-\hat\mu_n\big]\big[\hat\mu(\boldsymbol Y_{i+k})-\hat\mu_n\big],\quad\hat\gamma_k/\hat\gamma_0\in\Big[-\dfrac{1{,}96}{\sqrt m},\dfrac{1{,}96}{\sqrt m}\Big]$

группа $\boldsymbol Y_k=(X_{b(k-1)+1},\dots,X_{bk})$ — вектор, и $\boldsymbol Y_1,\boldsymbol Y_2,\dots$ — тоже цепь Маркова; у $m$ независимых значений автокорреляция на ненулевом сдвиге $\approx\mathcal N(0,1/m)$, поэтому с вероятностью 95%; значимые автокорреляции — группы коротки, увеличить $b$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#check-batch) **Одиночный выход за полосу**

при 13 сдвигах и уровне 95% случайно выходит $\sim0{,}65$ сдвига

одиночный выход на границе ещё не значит, что группы коротки; систематические выходы на малых сдвигах — значат
</div>

</div>

## 5. Эффективный размер выборки

[билет 12.2](../ticket-cards/#q-12-2), [билет 16.2](../ticket-cards/#q-16-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 5](notes/#def-ess) **Эффективный размер выборки (ESS)**

$\dfrac{\gamma_0}{n_{\text{eff}}}=\dfrac{\sigma^2}n,\qquad ESS=n_{\text{eff}}=\dfrac n{\sum_{k=-\infty}^{\infty}\rho_k}=\dfrac n{1+2\sum_{k=1}^\infty\rho_k},\quad\rho_k=\dfrac{\gamma_k}{\gamma_0}$

$n_{\text{eff}}$ — число независимых значений с той же дисперсией среднего; $\rho_0=1$, $\rho_{-k}=\rho_k$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 5](notes/#ex-ess-ar1) **AR(1): ESS зависит от $g$**

$g(x)=x$: знаменатель $\sigma^2/\gamma_0=9$, $2000/9\approx222$; $\ g(x)=x^2$: $\rho_k=0{,}64^k$, знаменатель $\dfrac{1+0{,}64}{1-0{,}64}\approx4{,}56$

для $x^2$: пара $(X_i,X_{i+k})$ двумерно нормальна с корреляцией $0{,}8^k$, $\mathrm{Cov}(X_i^2,X_{i+k}^2)=2\cdot0{,}8^{2k}$ при $\mathrm{Var}(X^2)=2$; для квадрата цепь вдвое эффективнее
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#ess-practice) **ESS на практике**

$ESS\approx n\,\hat\gamma_0/\hat\sigma^2$

$\hat\sigma^2$ — из метода групп; так ESS выбирает шаг предложения
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-ess-steps) **Высокая доля принятых сама по себе ничего не говорит**

говорит ESS

в главе (Метрополис для кнопки, ESS на 1000 шагов): $s=0{,}02$ — принято 95%, $\rho_1=0{,}988$, ESS 7; $s=3$ — 5%, $\rho_1=0{,}933$, ESS 30; $s=0{,}3$ — 44%, ESS 244
</div>

</div>

## 6. Алгоритм Гиббса

[билет 12.2](../ticket-cards/#q-12-2), [билет 16.2](../ticket-cards/#q-16-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[алг. · разд. 6](notes/#def-gibbs) **Алгоритм Гиббса**

для $i$ от 1 до $n$: для $k$ от 1 до $p$: $(x^k)'\sim\pi(\cdot\mid\boldsymbol x_i^{-k}),\ \ x_i^k\leftarrow(x^k)'$

состояние $\boldsymbol x_i=(x_i^1,\dots,x_i^p)\in S^p$, верхний индекс — номер компоненты, нижний — номер шага; $\boldsymbol x_i^{-k}$ — все компоненты, кроме $k$-й; полное условное — $\pi$ при закреплённых остальных; один проход — один шаг цепи; нужен, когда совместное $\pi$ сложно, а одномерные условные стандартные
</div>

<div class="cl-c def" markdown>
[опр. · разд. 6](notes/#gibbs-indices) **Гиббс в индексах шага**

$X_{i+1}^1\sim\pi(\cdot\mid x_i^2,\dots,x_i^p),\quad X_{i+1}^k\sim\pi(\cdot\mid x_{i+1}^1,\dots,x_{i+1}^{k-1},x_i^{k+1},\dots,x_i^p),\quad X_{i+1}^p\sim\pi(\cdot\mid x_{i+1}^1,\dots,x_{i+1}^{p-1})$

обновление на месте: при выборе $k$-й компоненты первые $k-1$ уже новые
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 6](notes/#thm-gibbs-mh) **Гиббс — частный случай Метрополиса–Гастингса**

$q\big((x^k)',\boldsymbol x^{-k}\mid x^k,\boldsymbol x^{-k}\big)=\pi\big((x^k)'\mid\boldsymbol x^{-k}\big)\ \Rightarrow\ A=1$

предложение меняет только $x^k$ и берёт её из полного условного; все множители в $A$ сокращаются (разложение $\pi(x^k,\boldsymbol x^{-k})=\pi(x^k\mid\boldsymbol x^{-k})\pi(\boldsymbol x^{-k})$), принимается всегда
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 6](notes/#gibbs-preserves) **Гиббс сохраняет $\pi$**

каждое обновление $T_k$ сохраняет $\pi$; проход — композиция $T_1,\dots,T_p$ — тоже

сам проход в общем случае не обратим (детального баланса нет), но $\pi$ стационарно — как у вращающейся цепи
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 6](notes/#ex-gibbs-normal) **Двумерное нормальное: условные**

$x^1\mid x^2\sim\mathcal N(rx^2,\ 1-r^2),\qquad x^2\mid x^1\sim\mathcal N(rx^1,\ 1-r^2)$

средние 0, дисперсии 1, корреляция $r$; $(x^1)^2-2rx^1x^2=(x^1-rx^2)^2-r^2(x^2)^2$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 6](notes/#ex-gibbs-ar1) **Гиббс для нормального как AR(1)**

$x_{i+1}^1=r^2x_i^1+\text{шум},\qquad\mathrm{Var}(\text{шум})=1-r^4$

первые компоненты — AR(1) с коэффициентом $r^2$; при $r^2=0{,}8$: $\sigma^2=9$, 1000 проходов стоят около 111 независимых значений; чем сильнее корреляция компонент, тем медленнее цепь
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 6](notes/#ex-gibbs-hemoglobin) **Гемоглобин: два условных**

$\theta\mid\sigma^2,\boldsymbol y\sim\mathcal N\big(\bar y,\sigma^2/n\big),\qquad\sigma^2\mid\theta,\boldsymbol y\sim\text{Inv-}\chi^2(n,v_\theta),\quad v_\theta=\tfrac1n\textstyle\sum_i(y_i-\theta)^2$

$\boldsymbol y=(120,127,116,125)$, $n=4$, $\bar y=122$, $(n-1)s^2=74$, априорное $p(\theta,\sigma^2)\propto1/\sigma^2$; совместное $p(\theta,\sigma^2\mid\boldsymbol y)\propto(\sigma^2)^{-(\frac n2+1)}\exp\big(-\frac{\sum(y_i-\theta)^2}{2\sigma^2}\big)$; краевое $\theta\mid\boldsymbol y$ — Стьюдент $t_3(122;\ s^2/n\approx6{,}17)$
</div>

</div>
