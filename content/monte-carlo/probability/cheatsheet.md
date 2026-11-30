## 1. Дерево, противоположное событие и формула Байеса

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[подраздел](notes/#1-дерево-противоположное-событие-и-формула-байеса) **Три приёма на дереве**

вдоль пути перемножают: $P(C\cap D)=P(C)\,P(D\mid C)$; вероятности разных путей в одно событие складывают (листья несовместны); «хотя бы один» считают через противоположное событие

дерево: ветка — вариант шага с вероятностью при условии предыдущих шагов, путь — цепочка веток, лист — конец пути
</div>

<div class="cl-c ex" markdown>
[пр. 1.1](notes/#ex-factory) **Лаборатория ошибочного анализа**

$P(A\mid D)=\dfrac{P(A)\,P(D\mid A)}{P(D)}=\dfrac{0{,}012}{0{,}032}=\dfrac38$

в главе: лаборатория A делает 60% анализов и ошибается в 2%, лаборатория B — 40% и 5%; $P(D)=0{,}032$, $P(B\mid D)=\frac58$
</div>

<div class="cl-c thm" markdown>
[утв. 1.2](notes/#prop-at-least-one) **Хотя бы одно из независимых событий**

$P(A_1\cup\dots\cup A_n)=1-\prod_{i=1}^n\big(1-P(A_i)\big)$

если $A_1,\dots,A_n$ независимы в совокупности
</div>

<div class="cl-c ex" markdown>
[пр. 1.4](notes/#1-дерево-противоположное-событие-и-формула-байеса) **Редкая причина**

$P(\text{болен}\mid +)=\dfrac{0{,}009}{0{,}009+0{,}0495}=\dfrac{18}{117}=\dfrac2{13}\approx0{,}15$

в главе: больны 1% жителей, тест положительный у 90% больных и у 5% здоровых; ответ мал, потому что путь «здоров → положительно» в 5,5 раза вероятнее
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#1-дерево-противоположное-событие-и-формула-байеса) **Сложение вероятностей пересекающихся событий**

$P(A\cup B)=P(A)+P(B)$ верно только для несовместных событий

«хотя бы один» для пересекающихся событий считают через противоположное событие
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#1-дерево-противоположное-событие-и-формула-байеса) **Несовместные ≠ независимые**

несовместные события с положительными вероятностями зависимы: если $A$ наступило, $B$ уже невозможно

в главе: анализ сделан либо в лаборатории A, либо в B
</div>

</div>

## 2. Показательные сроки: целая часть, минимум, максимум

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. 2.1](notes/#prop-floor) **Целая часть показательной величины**

$\lfloor T\rfloor\sim\text{Geom}(p),\quad p=1-e^{-\lambda},\quad P(\lfloor T\rfloor=k)=p(1-p)^k,\ k=0,1,2,\dots$

если $T\sim\text{Exp}(\lambda)$
</div>

<div class="cl-c ex" markdown>
[пр. 2.2](notes/#ex-ceil) **День первого тяжёлого случая**

$\lambda=1$: $p=1-e^{-1}\approx0{,}632$; $P(\lfloor T\rfloor=0,1,2)=0{,}632;\ 0{,}233;\ 0{,}086$; $P(T>3)=e^{-3}\approx0{,}050$

по отсутствию памяти после трёх пустых дней $T-3\sim\text{Exp}(1)$: прошедшие дни прогноз не меняют
</div>

<div class="cl-c thm" markdown>
[утв. 2.3](notes/#prop-min-max) **Минимум и максимум независимых величин**

$P\big(\min_iT_i>t\big)=\prod_{i=1}^nP(T_i>t),\qquad F_{\max_iT_i}(t)=\prod_{i=1}^nF_{T_i}(t)$

если $T_1,\dots,T_n$ независимы; при любом $t$
</div>

<div class="cl-c thm" markdown>
[теор. 2.4](notes/#thm-min-exp) **Минимум показательных величин**

1) $\min_iT_i\sim\text{Exp}(\lambda_\Sigma)$; 2) $P(T_j\text{ наименьшая})=\lambda_j/\lambda_\Sigma$, в частности $P(T_1<T_2)=\dfrac{\lambda_1}{\lambda_1+\lambda_2}$

$T_i\sim\text{Exp}(\lambda_i)$, $i=1,\dots,n$, независимы, $\lambda_\Sigma=\lambda_1+\dots+\lambda_n$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#def-phase) **Фазы срока системы**

пока работают $r$ одинаковых элементов $\text{Exp}(\lambda)$, время до ближайшего отказа — $\text{Exp}(r\lambda)$; после отказа остальные по отсутствию памяти как новые

срок системы — сумма фаз: от начала до первого отказа и промежутки между соседними отказами; среднее срока — сумма средних фаз
</div>

<div class="cl-c ex" markdown>
[пр. 2.5](notes/#первый-и-последний-отказ) **Четыре анализатора, нужны два**

$E(T)=\dfrac1{4\lambda}+\dfrac1{3\lambda}+\dfrac1{2\lambda}=\dfrac{13}{12\lambda}$

лаборатория встаёт на третьем отказе; в главе при $\lambda=\frac12$ в год — $\frac{13}6\approx2{,}2$ года
</div>

<div class="cl-c ex" markdown>
[пр. 2.6](notes/#ex-max-k) **Максимум $k$ показательных сроков**

$F_T(t)=\big(1-e^{-\lambda t}\big)^k,\ \ f_T(t)=k\lambda e^{-\lambda t}\big(1-e^{-\lambda t}\big)^{k-1},\ \ E(T)=\dfrac1\lambda\Big(1+\dfrac12+\dots+\dfrac1k\Big)$

$T=\max_iT_i$, $T_i\sim\text{Exp}(\lambda)$ независимы; функция распределения при $t\ge0$, $t>0$ для плотности; среднее — по фазам с $k,k-1,\dots,1$ работающими
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-max-k) **Произведение функций распределения, а не плотностей**

произведение дают функции распределения; плотность максимума не равна произведению плотностей
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-max-k) **Среднее минимума**

минимум $n$ сроков $\text{Exp}(\lambda)$ имеет среднее $\frac1{n\lambda}$, а не $\frac1\lambda$
</div>

</div>

## 3. Два потока: кто первый и сколько чьих

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. 3.1](notes/#thm-poisson-split) **Пуассоновские величины при известной сумме**

$Y_2\mid(Y_1+Y_2=n)\sim\text{Bin}\Big(n,\dfrac{\lambda_2}{\lambda_1+\lambda_2}\Big)$

$Y_1\sim\text{Pois}(\lambda_1)$ и $Y_2\sim\text{Pois}(\lambda_2)$ независимы; без условия на сумму число событий второго потока — $\text{Pois}(\lambda_2)$, а не биномиальное
</div>

<div class="cl-c rem" markdown>
[зам. 3.3](notes/#3-два-потока-кто-первый-и-сколько-чьих) **Слияние и разделение потоков**

два независимых пуассоновских потока сливаются в один; при известном общем числе случаев метки потоков — независимые подбрасывания монеты

прореживание (теор. 5.3 главы 2) идёт в обратную сторону: поток делится метками
</div>

</div>

## 4. Модели в два шага: полное среднее и случайный параметр

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[подраздел](notes/#3-полное-среднее-и-полная-дисперсия) **Полное среднее и полная дисперсия**

$E(Y)=E\big(E(Y\mid X)\big),\qquad \mathrm{Var}(Y)=E\big(\mathrm{Var}(Y\mid X)\big)+\mathrm{Var}\big(E(Y\mid X)\big)$

$E(Y\mid X)$ — условное среднее, случайная величина, функция от $X$; $\mathrm{Var}(Y\mid X)$ — условная дисперсия; полная дисперсия — разброс $Y$ при фиксированном $X$, усреднённый по $X$, плюс разброс условных средних между значениями $X$
</div>

<div class="cl-c thm" markdown>
[теор. 4.1](notes/#thm-total-var) **Ковариация через условное среднее**

$\mathrm{Cov}(X,Y)=\mathrm{Cov}\big(X,\,E(Y\mid X)\big)$

если $E(X^2)$ и $E(Y^2)$ конечны
</div>

<div class="cl-c ex" markdown>
[пр. 4.2](notes/#thm-total-var) **Интенсивность дня и число случаев**

$\mathrm{Cov}(\Lambda,Y)=\mathrm{Var}(\Lambda)=4,\qquad \mathrm{corr}=\dfrac4{\sqrt4\cdot\sqrt8}=\dfrac1{\sqrt2}\approx0{,}71$

дни двух видов: $\Lambda=2$ или $6$ с вероятностями $\frac12$, $E(Y\mid\Lambda)=\Lambda$, $\mathrm{Var}(Y)=8$
</div>

<div class="cl-c thm" markdown>
[след. 4.3](notes/#cor-random-sum) **Случайная сумма**

$E(S)=E(N)\,E(\xi),\qquad \mathrm{Var}(S)=E(N)\,\mathrm{Var}(\xi)+E(\xi)^2\,\mathrm{Var}(N)$

$S=\xi_1+\dots+\xi_N$; $\xi_i$ одинаково распределены, $N$ принимает значения $0,1,2,\dots$, все величины независимы; при $N=0$ сумма $S=0$
</div>

<div class="cl-c ex" markdown>
[пр. 4.4](notes/#случайная-сумма) **Звонки за день**

$N\sim\text{Pois}(4)$, $E(\xi)=2$, $\mathrm{Var}(\xi)=1$: $E(S)=4\cdot2=8,\quad \mathrm{Var}(S)=4\cdot1+2^2\cdot4=20$

если бы случаев было ровно 4 каждый день, дисперсия была бы 4; остальные 16 даёт случайное число случаев
</div>

<div class="cl-c thm" markdown>
[утв. 4.5](notes/#prop-cont-total) **Полная вероятность по непрерывному параметру**

$P(A)=\displaystyle\int P(A\mid p)\,f(p)\,dp$

параметр $p$ имеет плотность $f$; $P(A\mid p)$ — вероятность $A$ при данном $p$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#случайный-параметр) **Условная вероятность при наблюдении**

по утверждению 4.5 усредняют и числитель, и знаменатель формулы условной вероятности
</div>

<div class="cl-c ex" markdown>
[пр. 4.6](notes/#ex-reagents) **Партия реагентов**

$P(A)=\displaystyle\int_0^1\big(4p^3-3p^4\big)\,dp=\dfrac25$, при этом $g(\tfrac12)=\dfrac5{16}\approx0{,}31\ne0{,}4$

четыре теста, результат засчитан при $\ge3$ сработавших, $p\sim U(0,1)$, $g(p)=4p^3-3p^4$; подставлять среднее $p$ нельзя
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#случайная-сумма) **Сумма $N$ слагаемых, а не $N\xi_1$**

$S$ — сумма $N$ независимых слагаемых, а не $N\xi_1$ (одно число контактов, умноженное на $N$)
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#случайная-сумма) **Забытое второе слагаемое дисперсии**

в формуле полной дисперсии два слагаемых; чаще всего забывают второе — разброс условных средних
</div>

</div>

## 5. Площадь в квадрате и атомы

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 5.1](notes/#def-geom-prob) **Геометрическая вероятность**

$P(\text{точка}\in S_0)=|S_0|/|G|$

$G$ — фигура конечной положительной площади; точка выбрана в $G$ равномерно, если формула верна для любой части $S_0\subset G$, у которой есть площадь; то же с длиной и объёмом
</div>

<div class="cl-c thm" markdown>
[утв. 5.2](notes/#prop-tail-mean) **Среднее через хвост**

$E(W)=\displaystyle\int_0^\infty P(W>w)\,dw$

$W$ неотрицательна
</div>

<div class="cl-c ex" markdown>
[пр. 5.3](notes/#5-площадь-в-квадрате-и-атомы) **Медсестра и курьер**

$P(W>w)=(1-w)^2,\quad E(W)=\displaystyle\int_0^1(1-w)^2\,dw=\dfrac13,\quad P\big(W<\tfrac14\big)=1-\big(\tfrac34\big)^2=\dfrac7{16}$

$A,B\sim U(0,1)$ независимы, $W=|A-B|$; $\{W>w\}$ — два треугольника с катетами $1-w$
</div>

<div class="cl-c ex" markdown>
[пр. 5.4](notes/#ex-bus) **Ожидание результата**

$P(W=0)=\frac14;\quad P(W>w)=\begin{cases}\frac34-\frac w2,&0<w\le1\\[2pt]\frac{(2-w)^2}4,&1\le w\le2\end{cases};\quad E(W)=\dfrac7{12}$ часа

$A\sim U(0,1)$, $B\sim U(0,2)$ независимы, $W=\max(B-A,0)$; плотность на $(0,2)$ равна $\frac12$ при $w<1$ и $\frac{2-w}2$ при $w>1$, её интеграл $\frac34$, а не 1
</div>

<div class="cl-c def" markdown>
[опр. 5.5](notes/#def-mixed) **Атом, смешанное распределение**

$c$ — атом $W$, если $P(W=c)>0$; в атоме $F_W$ делает скачок $P(W=c)$

распределение смешанное: есть и атомы, и плотность с интегралом $1-\sum_cP(W=c)$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#def-mixed) **«Ждать нечего» — не пустое событие**

$W=0$ — значение величины, а не пустое событие

если в задаче $W=\max(\dots,0)$, ищут атом в нуле; плотность без атома даёт в сумме меньше 1
</div>

</div>
