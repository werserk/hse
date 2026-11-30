## 1. Сайт как марковский процесс в непрерывном времени

[билет 8.2](../ticket-cards/#q-8-2), [билет 14.2](../ticket-cards/#q-14-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · введение](notes/#1-сайт-как-марковский-процесс-в-непрерывном-времени) **Выравнивание, сайт, замена**

выравнивание — последовательности таксонов друг под другом так, что в столбце стоят буквы от одной позиции общего предка; сайт — столбец выравнивания; замена — смена буквы в сайте, закрепившаяся в линии потомков; дерево: листья — наблюдаемые последовательности, внутренние узлы — предки
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-ctmc) **Марковский процесс с непрерывным временем (CTMC)**

$\mu_i=\sum_{j\ne i}\mu_{i,j}$ — полная скорость ухода из $i$

будущее зависит от прошлого только через текущее состояние, закон перехода не меняется со временем (однородность); скорости $\mu_{i,j}$, $i\ne j$: за малое $\Delta t$ из $i$ в $j$ с вероятностью $\mu_{i,j}\Delta t+o(\Delta t)$; состояние сайта $X(t)\in\{A,C,G,T\}$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#holding-time) **Время пребывания и направление ухода**

$S(t)=e^{-\mu_it}$, время в $i$ — $\text{Exp}(\mu_i)$; уход в $j$ с вероятностью $\dfrac{\mu_{i,j}}{\mu_i}$

$S(t)$ — вероятность, что буква $i$ продержалась время $t$; $S'=-\mu_iS$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-rate-matrix) **Матрица скоростей и прямое уравнение Колмогорова**

$Q_{i,j}=\begin{cases}\mu_{i,j},&i\ne j,\\-\mu_i,&i=j,\end{cases}\qquad\dfrac d{dt}\mathbf p(t)=\mathbf p(t)\,Q$

сумма каждой строки $Q$ равна нулю; $\dfrac d{dt}p_i=-p_i\mu_i+\sum_{k\ne i}p_k\mu_{k,i}$; $\mathbf p(t)$ — строка вероятностей букв, порядок A, G, C, T
</div>

<div class="cl-c def" markdown>
[опр. · разд. 1](notes/#def-transition-matrix) **Матрица переходов**

$P_{i,j}(t)=P\big(X(s+t)=j\mid X(s)=i\big);\qquad P(t+\tau)=P(t)P(\tau),\ \ \mathbf p(t+\tau)=\mathbf p(t)P(\tau)$

строка — откуда, столбец — куда; непрерывный аналог $P^n$
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 1](notes/#thm-matrix-exp) **Матричная экспонента**

$P(t)=\exp(Qt)=I+\sum_{k=1}^\infty\dfrac{t^k}{k!}Q^k,\qquad\mathbf p(t)=\mathbf p(0)\exp(Qt)$

решение $\frac d{dt}P=PQ$, $P(0)=I$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 1](notes/#spectral) **Спектральное разложение**

$\exp(Qt)=U\exp(\Lambda t)\,U^{-1},\qquad\exp(\Lambda t)=\operatorname{diag}\big(e^{\lambda_1t},\dots,e^{\lambda_4t}\big)$

$Q=U\Lambda U^{-1}$; одно собственное число всегда равно 0 ($Q\mathbf 1=0$)
</div>

<div class="cl-c rem" markdown>
[зам. · разд. 1](notes/#discrete-link) **Связь с дискретной цепью**

$P(nh)=P(h)^n$

процесс через равные промежутки $h$ — обычная цепь Маркова с матрицей $P(h)$
</div>

</div>

## 2. Стационарное и предельное распределения

[билет 8.2](../ticket-cards/#q-8-2), [билет 14.2](../ticket-cards/#q-14-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-stationary) **Стационарное распределение**

$\boldsymbol\pi Q=\mathbf 0,\qquad\sum_i\pi_i=1$

если $\mathbf p(0)=\boldsymbol\pi$, то $\mathbf p(t)=\boldsymbol\pi$ при всех $t$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#stat-equiv) **Два вида стационарности**

$\boldsymbol\pi Q=\mathbf 0\iff\boldsymbol\pi P(t)=\boldsymbol\pi$ при всех $t$

в ряду $\boldsymbol\pi\exp(Qt)$ все слагаемые, кроме первого, нулевые; обратно — продифференцировать в нуле
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#flow-balance) **Баланс потоков**

$\pi_j\mu_j=\sum_{i\ne j}\pi_i\mu_{i,j}$

поток из $j$ равен потоку в $j$ из остальных букв, для каждой буквы
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-limiting) **Предельное распределение**

то, к которому $\mathbf p(t)$ сходится из любого старта
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 2](notes/#thm-limiting) **Предельная теорема для CTMC**

$\mathbf p(0)\exp(Qt)\to\boldsymbol\pi$ при любом $\mathbf p(0)$; $\boldsymbol\pi$ единственно

конечная цепь неразложима: любая пара состояний взаимно достижима; доказательство сводится к эргодической теореме для регулярной цепи: диагональ $P_{i,i}(h)\ge e^{-\mu_ih}>0$ (вероятность не уйти вовсе); вне диагонали $P_{i,j}(h)>0$ по неразложимости: по цепочке ненулевых скоростей $i\to k_1\to\dots\to j$ процесс делает ровно эти скачки за время $h$; значит $P(h)$ положительна при $h>0$ и регулярна
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#no-periodicity) **Периодичности в непрерывном времени не бывает**

$Q=\begin{pmatrix}-1&1\\1&-1\end{pmatrix}:\quad p_1(t)=\tfrac12+\big(p_1(0)-\tfrac12\big)e^{-2t}\to\tfrac12$

дискретная цепь $1\leftrightarrow2$ с $P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ предела не имеет; процесс может задержаться в состоянии на любое время, чётность числа скачков случайна
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 2](notes/#relaxation) **Как распределение меняется со временем**

$\mathbf p(t)=\mathbf p(0)\,U\exp(\Lambda t)U^{-1}$; слагаемое с $\lambda_1=0$ — это $\boldsymbol\pi$, остальные затухают с показателями $|\lambda_k|$

медленнее всех — наименьшее по модулю ненулевое $\lambda$; для матрицы GTR главы: $0,\,-0{,}685,\,-1{,}712,\,-1{,}712$, отклонение $\sim e^{-0{,}685t}$, $P(10)$ имеет все строки $\approx(0{,}300;0{,}200;0{,}200;0{,}300)$ с точностью $10^{-3}$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 2](notes/#def-mean-rate) **Средняя скорость**

$\bar\mu=-\sum_j\pi_jQ_{j,j}=\sum_j\pi_j\mu_j$

ожидаемое число замен в сайте за единицу времени; $Q$ нормируют так, чтобы $\bar\mu=1$, тогда время — в ожидаемых заменах на сайт
</div>

</div>

## 3. Обратимость и модель GTR

[билет 8.2](../ticket-cards/#q-8-2), [билет 14.2](../ticket-cards/#q-14-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-detailed-balance) **Детальный баланс**

$\pi_i\mu_{i,j}=\pi_j\mu_{j,i},\qquad i\ne j$

поток $i\to j$ равен встречному; из него следует стационарность $\boldsymbol\pi$ (сложить по $i\ne j$); обратное неверно: потоки могут идти по кругу
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 3](notes/#thm-reversible) **Обратимость по времени**

$\pi_iP_{i,j}(t)=\pi_jP_{j,i}(t)$ при всех $t$

$D=\operatorname{diag}(\boldsymbol\pi)$, $DQ=Q^{\mathsf T}D\Rightarrow DP(t)$ симметрична; запись процесса, прокрученная назад, статистически неотличима от прямой
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#why-reversible) **Зачем обратимость**

правдоподобие на дереве не зависит от положения корня; модель удобно параметризовать; $D^{1/2}QD^{-1/2}$ симметрична

собственные числа $Q$ вещественны и неположительны (теорема Гершгорина: круг с центром $-\mu_i$ и радиусом $\mu_i$); ноль при неразложимости — только один; $\exp(Qt)$ считается устойчиво, затухание без колебаний
</div>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-gtr-param) **Параметризация обратимой модели**

$Q_{i,j}=r_{i,j}\pi_j\ (i\ne j),\qquad Q_{i,i}=-\sum_{j\ne i}Q_{i,j}$

$R$ симметрична: $r_{i,j}=r_{j,i}$, $r_{i,i}=0$; обратимые модели — ровно пары $(\boldsymbol\pi,R)$: скорость $i\to j$ = «сродство» пары, умноженное на частоту буквы-цели $\pi_j$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#dof) **Число степеней свободы**

$(n-1)+\dfrac{n(n-1)}2-1$

$\boldsymbol\pi$ даёт $n-1$, $r_{i,j}$ при $i<j$ — $\frac{n(n-1)}2$, минус 1 на масштаб ($\bar\mu=1$); для ДНК, $n=4$: $3+6-1=8$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 3](notes/#def-gtr) **Модель GTR**

$\alpha=r(A\!\leftrightarrow\!G),\ \beta=r(A\!\leftrightarrow\!C),\ \gamma=r(A\!\leftrightarrow\!T),\ \delta=r(G\!\leftrightarrow\!C),\ \epsilon=r(G\!\leftrightarrow\!T),\ \eta=r(C\!\leftrightarrow\!T)$

$Q=\begin{pmatrix}\bullet&\alpha\pi_G&\beta\pi_C&\gamma\pi_T\\ \alpha\pi_A&\bullet&\delta\pi_C&\epsilon\pi_T\\ \beta\pi_A&\delta\pi_G&\bullet&\eta\pi_T\\ \gamma\pi_A&\epsilon\pi_G&\eta\pi_C&\bullet\end{pmatrix}$

порядок A, G, C, T; $\bullet$ — минус сумма остальных элементов строки, например $Q_{A,A}=-(\alpha\pi_G+\beta\pi_C+\gamma\pi_T)$; общая обратимая модель для четырёх букв
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 3](notes/#ex-gtr-numbers) **GTR с числами**

$\boldsymbol\pi=(0{,}3;\,0{,}2;\,0{,}2;\,0{,}3)$ для A, G, C, T; $\alpha$ и $\eta$ вчетверо больше остальных сродств

замены внутри пар A↔G и C↔T (транзиции) частее остальных (трансверсий); сродства поделены на одно число так, чтобы $\bar\mu=1$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 3](notes/#gtr-special) **Частный случай: Джукс–Кантор**

все $r_{i,j}=\alpha$ и все $\pi_i=\tfrac14$: $Q_{i,j}=\alpha/4$, модель Джукса–Кантора с $\mu=\alpha$

после нормировки у неё не остаётся свободных параметров
</div>

</div>

## 4. Модель Джукса–Кантора

[билет 14.2](../ticket-cards/#q-14-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. · разд. 4](notes/#def-jc) **Модель Джукса–Кантора (JC69)**

$\pi_A=\pi_G=\pi_C=\pi_T=\tfrac14,\qquad Q_{i,j}=\begin{cases}\tfrac14\mu,&i\ne j,\\-\tfrac34\mu,&i=j\end{cases}$

все буквы равночастотны, все замены равновероятны
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#jc-derive) **Вывод $P(t)$ для JC**

$\dfrac d{dt}p_i=-\mu\,p_i+\dfrac14\mu,\qquad p_i(t)=\dfrac14\big(1-e^{-\mu t}\big)+p_i(0)\,e^{-\mu t}$

$\sum_{j\ne i}p_j=1-p_i$; решение вариацией постоянной $p_i=ue^{-\mu t}$; $p_i(\infty)=\tfrac14$ — стационарное
</div>

<div class="cl-c thm" markdown>
[теор. · разд. 4](notes/#thm-jc-transition) **Вероятности перехода JC**

$P_{i,i}(t)=\dfrac14+\dfrac34e^{-\mu t},\qquad P_{i,j}(t)=\dfrac14-\dfrac14e^{-\mu t}$

проверка $P_{i,i}+3P_{i,j}=1$; $\mu t=1$: $0{,}526$ и $0{,}158$; $\mu t=2$: $0{,}352$ и $0{,}216$; $\mu t=5$: $0{,}255$ и $0{,}248$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#jc-meaning) **$\mu$ — не скорость замен**

настоящая скорость замен $\tfrac34\mu=-Q_{i,i}$, а не $\mu$

с интенсивностью $\mu$ происходят события, в каждом буква разыгрывается заново из четырёх равновероятных, включая ту же; вероятность, что событий не было, $e^{-\mu t}$ — буква сохранила «память» о старте; реальная замена — событие, давшее другую букву (вероятность $\frac34$)
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 4](notes/#jc-matrix-derive) **Второй вывод через матрицу $J$**

$Q=\dfrac\mu4J-\mu I,\qquad P(t)=e^{-\mu t}I+\big(1-e^{-\mu t}\big)\tfrac14J$

$J$ — матрица из одних единиц, $J^2=4J$, $I$ и $J$ перестановочны; собственные числа $Q$: $0$ и $-\mu$ (трижды), приближение к $(\frac14,\frac14,\frac14,\frac14)$ как $e^{-\mu t}$
</div>

</div>

## 5. Насыщение: наблюдаемое и истинное число замен

[билет 14.2](../ticket-cards/#q-14-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#why-2t) **Пара листьев — путь длины $2t$**

$P(x_1=i,x_2=j)=\sum_k\pi_kP_{k,i}(t)P_{k,j}(t)=\pi_iP_{i,j}(2t)$

буква предка $k$ из стационарного распределения; детальный баланс $\pi_kP_{k,i}=\pi_iP_{i,k}$, затем Колмогоров–Чепмен
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#exp-diff) **Ожидаемая доля различий (JC)**

$\mathbb E[h]=1-\sum_i\pi_iP_{i,i}(2t)=\tfrac34\big(1-e^{-2\mu t}\big)$

сайты одинаково распределены и независимы, поэтому $h$ оценивает вероятность различия в одном сайте
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#exp-substitutions) **Ожидаемое число замен**

$d=-\sum_iQ_{i,i}\pi_i\cdot2t=\dfrac34\mu\cdot2t,\qquad\mathbb E[h]=\dfrac34\Big(1-e^{-\frac43d}\Big)$

эволюционное расстояние в ожидаемых заменах на сайт; $2\mu t=\frac43d$
</div>

<div class="cl-c def" markdown>
[опр. · разд. 5](notes/#def-jc-distance) **Расстояние Джукса–Кантора**

$d=-\dfrac34\ln\Big(1-\dfrac43h\Big)$

наблюдаемое $h$ подставлено вместо $\mathbb E[h]$; из $h=\frac34(1-e^{-2\mu t})$: $2\mu t=-\ln(1-\frac43h)$, затем $d=\frac34\cdot2\mu t$
</div>

<div class="cl-c ex" markdown>
[пр. · разд. 5](notes/#ex-jc-pair) **Пара последовательностей главы**

$h=\dfrac2{12}=\dfrac16\ \Rightarrow\ d=-\dfrac34\ln\dfrac79=0{,}188$

больше наблюдаемых $h=0{,}167$
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#why-h-less-d) **Почему $h<d$**

в одном сайте может случиться несколько замен, а видно только, совпадают ли концы

повторная замена в уже изменённом сайте не добавляет различия, возвратная (A→G→A) стирает его, параллельные одинаковые замены в обеих линиях тоже не видны
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#def-saturation) **Насыщение**

малые $d$: $\frac34\big(1-e^{-4d/3}\big)=d-\frac23d^2+\dots$; $\ d\to\infty$: $h\to\frac34=1-\sum_i\pi_i^2$; наклон $\dfrac{dh}{dd}=e^{-4d/3}\to0$

вблизи насыщения малая ошибка в $h$ даёт огромную ошибку в $d$: $h=0{,}5\to d=0{,}824$, $h=0{,}7\to d=2{,}03$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#def-saturation) **При $h\ge\frac34$ расстояние не определено**

$d=-\frac34\ln(1-\frac43h)$ при $h\ge\frac34$ — логарифм не определён

последовательности, разошедшиеся очень давно, выглядят как случайные
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 5](notes/#jc-mle) **Расстояние JC — ОМП**

число различающихся сайтов из $N$ распределено как $\text{Bin}\big(N,\mathbb E[h](d)\big)$; при $h<\frac34$ расстояние JC — оценка максимального правдоподобия для $d$

ОМП вероятности успеха — доля $h$; $d\mapsto\mathbb E[h](d)$ монотонна (инвариантность ОМП к замене параметра)
</div>

</div>

## 6. Правдоподобие выравнивания на дереве

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. · разд. 6](notes/#6-правдоподобие-выравнивания-на-дереве) **Правдоподобие при известных узлах**

$l(S_{1:r}\mid T,B)=\pi_{s_r}\prod_{j\ne r}P_{s_{\text{anc}(j)},\,s_j}(b_j)$

один сайт; буква корня из $\boldsymbol\pi$, ветви меняют букву независимо; сайты независимы, правдоподобие выравнивания — произведение по сайтам; $b_j$ — длина ветви от $j$ к родителю, в ожидаемых заменах на сайт
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 6](notes/#6-правдоподобие-выравнивания-на-дереве) **Неизвестные внутренние узлы**

$l(S_{1:5}\mid T,B)=\sum_{S_{6:r}}l(S_{1:5},S_{6:r}\mid T,B)$

у корневого бинарного дерева $n-1$ внутренних узлов, вариантов $4^{n-1}$: $n=5$ — 256, $n=100$ — $4\cdot10^{59}$; перебор невозможен
</div>

<div class="cl-c thm" markdown>
[алг. · разд. 6](notes/#6-правдоподобие-выравнивания-на-дереве) **Алгоритм Фелзенштейна**

$l_j(i)=\begin{cases}1,&j\in L,\ s_j=i\\0,&j\in L,\ s_j\ne i\\ \prod_{k\in\mathbb C_j}\sum_{s\in A}P_{i,s}(b_k)\,l_k(s),&j\in V\end{cases}$

итог по корню $r$: $\sum_{i\in A}\pi_i\,l_r(i)$ — это $l(S_{1:5}\mid T,B)$

$l_j(i)=P(\text{буквы листьев под }j\mid s_j=i)$, $\mathbb C_j$ — дети $j$; стоимость $O(n\cdot4^2)$ на сайт вместо $4^{n-1}$ слагаемых
</div>

<div class="cl-c thm" markdown>
[утв. · разд. 6](notes/#6-правдоподобие-выравнивания-на-дереве) **Корень можно двигать**

$\sum_i\pi_iP_{i,x}(b_1)P_{i,y}(b_2)=\pi_xP_{x,y}(b_1+b_2)$

по детальному балансу и Колмогорову–Чепмену (обратимая модель) зависит только от $b_1+b_2$; значит, правдоподобие определено на некорневом дереве с $2n-3$ ветвями; программы без молекулярных часов (MrBayes) работают с некорневыми деревьями
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#6-правдоподобие-выравнивания-на-дереве) **Скорость и время неразделимы**

вероятности перехода зависят от ветви только через $Q\cdot\text{время}$

по последовательностям нельзя отличить быструю эволюцию за короткое время от медленной за долгое
</div>

</div>
