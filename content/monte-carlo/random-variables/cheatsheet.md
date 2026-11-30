## 1. Вероятностное пространство

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 1.1](notes/#def-omega) **Пространство элементарных исходов**

$\Omega$ — множество всех исходов опыта; исход $s\in\Omega$

в каждом испытании наступает ровно один исход
</div>

<div class="cl-c def" markdown>
[опр. 1.2](notes/#def-event) **Событие**

$A\subset\Omega$; $A$ произошло, если исход $s\in A$

при конечном $\Omega$ событие — любое подмножество
</div>

<div class="cl-c def" markdown>
[опр. 1.3](notes/#def-ops) **Операции над событиями**

$A\cap B$ — оба; $A\cup B$ — хотя бы одно; $A^c$ — не $A$
</div>

<div class="cl-c def" markdown>
[опр. 1.4](notes/#def-disjoint) **Несовместные события**

$A\cap B=\varnothing$

$\varnothing$ — невозможное событие, $\Omega$ — достоверное
</div>

<div class="cl-c def" markdown>
[опр. 1.5](notes/#def-sigma) **σ-алгебра**

$\varnothing\in\mathcal F$; $A\in\mathcal F\Rightarrow A^c\in\mathcal F$; $A_1,A_2,\ldots\in\mathcal F\Rightarrow\bigcup_iA_i\in\mathcal F$

события — элементы $\mathcal F$; на прямой берут борелевскую — наименьшую, содержащую интервалы
</div>

<div class="cl-c def" markdown>
[опр. 1.6](notes/#def-prob) **Вероятность: аксиомы Колмогорова**

$P(A)\ge0$; $P(\Omega)=1$; $P\big(\bigcup_iA_i\big)=\sum_iP(A_i)$

$A_1,A_2,\dots$ попарно несовместны (счётная аддитивность)
</div>

<div class="cl-c def" markdown>
[опр. 1.7](notes/#def-space) **Вероятностное пространство**

$(\Omega,\mathcal F,P)$
</div>

<div class="cl-c thm" markdown>
[теор. 1.8](notes/#thm-finite) **Конечное Ω (т. 1 лекции)**

$P(A)=\sum_{s_i\in A}w_i$ — вероятность

$w_i\ge0$, $w_1+\dots+w_N=1$; задана на всех подмножествах $\Omega$
</div>

<div class="cl-c thm" markdown>
[теор. 1.9](notes/#thm-complement) **Противоположное событие (т. 2 лекции)**

$P(A^c)=1-P(A)$

а также $P(\varnothing)=0$, $P(A)\le1$
</div>

<div class="cl-c thm" markdown>
[теор. 1.11](notes/#thm-union) **Формула сложения (т. 3(a, b) лекции)**

$P(A\cup B)=P(A)+P(B)-P(A\cap B)$

разность: $P(B\setminus A)=P(B)-P(A\cap B)$
</div>

<div class="cl-c thm" markdown>
[утв. 1.12](notes/#thm-monotone) **Монотонность (т. 3(c) лекции)**

$A\subset B\Rightarrow P(A)\le P(B)$
</div>

<div class="cl-c thm" markdown>
[теор. 1.13](notes/#thm-partition) **Разложение по разбиению (т. 4(a) лекции)**

$P(A)=\sum_iP(A\cap C_i)$

$C_0,C_1,\dots$ — разбиение $\Omega$, конечное или счётное
</div>

<div class="cl-c def" markdown>
[опр. 1.14](notes/#def-cond-prob) **Условная вероятность**

$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$

$P(B)>0$
</div>

<div class="cl-c def" markdown>
[опр. 1.15](notes/#def-indep) **Независимые события**

$P(A\cap B)=P(A)\,P(B)$

при $P(B)>0$ равносильно $P(A\mid B)=P(A)$
</div>

<div class="cl-c thm" markdown>
[теор. 1.16](notes/#thm-total) **Формула полной вероятности**

$P(A)=\sum_iP(A\mid C_i)\,P(C_i)$

$C_i$ — разбиение $\Omega$, все $P(C_i)>0$
</div>

<div class="cl-c thm" markdown>
[теор. 1.18](notes/#thm-bayes) **Формула Байеса**

$P(C_i\mid A)=\dfrac{P(A\mid C_i)\,P(C_i)}{P(A)}$

$P(A)>0$, $P(C_i)>0$; знаменатель — по формуле полной вероятности
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-total) **События не образуют разбиения**

$\sum_iP(A\mid C_i)\,P(C_i)\ne P(A)$, если $C_i$ не покрывают $\Omega$

в главе: $0{,}22$ вместо $0{,}52$; нужно добавить событие «вне всех $C_i$»
</div>

</div>

## 2. Случайная величина

[билет 1.1](../ticket-cards/#q-1-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 2.1](notes/#def-rv) **Случайная величина**

$X\colon\Omega\to\mathbb R$, и $\{X\le x\}\in\mathcal F$ при любом $x$

иначе у $\{X\le x\}$ нет вероятности
</div>

<div class="cl-c def" markdown>
[опр. 2.2](notes/#def-indicator) **Индикатор события**

$\mathbb 1_A(s)=1$ при $s\in A$, $\ \mathbb 1_A(s)=0$ при $s\notin A$

$P(\mathbb 1_A=1)=P(A)$
</div>

<div class="cl-c ex" markdown>
[пр. 2.3](notes/#ex-indicator-sum) **Число заразившихся — сумма индикаторов**

$X=X_1+X_2+X_3$

$X_1=\mathbb 1_A$, $A$ — «заразился первый»; так же $X_2$, $X_3$; отсюда $E(X)=3\cdot0{,}2=0{,}6$ ([пр. 6.12](notes/#ex-linearity))
</div>

<div class="cl-c def" markdown>
[опр. 2.4](notes/#def-distribution) **Распределение СВ**

$P(X\in M)=P\big(\{s:\ X(s)\in M\}\big)$

$M$ — борелевское множество; у дискретной $P(X\in M)=\sum_{x_i\in M}P(X=x_i)$
</div>

</div>

## 3. Функция распределения, дискретные и непрерывные СВ

[билет 1.1](../ticket-cards/#q-1-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 3.1](notes/#def-cdf) **Функция распределения (ФРВ)**

$F_X(x)=P(X\le x)$

определена для любой СВ
</div>

<div class="cl-c thm" markdown>
[утв. 3.4](notes/#thm-interval) **Вероятность интервала**

$P(a<X\le b)=F_X(b)-F_X(a)$

$a<b$; левый конец не входит, правый входит
</div>

<div class="cl-c thm" markdown>
[теор. 3.5](notes/#thm-cdf-props) **Свойства ФРВ (т. 4 лекции)**

$F_X(-\infty)=0$, $F_X(+\infty)=1$; не убывает; непрерывна справа

обратно: функция с этими свойствами — ФРВ некоторой СВ (теор. 4.12)
</div>

<div class="cl-c thm" markdown>
[утв. 3.6](notes/#thm-jump) **Скачок ФРВ**

$P(X=x)=F_X(x)-P(X<x)$

$F_X$ непрерывна в $x$ ⇔ $P(X=x)=0$
</div>

<div class="cl-c def" markdown>
[опр. 3.7](notes/#def-discrete-continuous) **Дискретная и непрерывная СВ**

дискретная: $\sum_iP(X=x_i)=1$ для конечного или счётного набора $x_i$ (ФРВ ступенчатая); непрерывная: $F_X$ непрерывна

бывают и смешанные: $\min(T;\,0{,}25)$
</div>

<div class="cl-c def" markdown>
[опр. 3.9](notes/#def-pmf) **Функция вероятности**

$f_X(x)=P(X=x)$, $\ F_X(x)=\sum_{x_i\le x}f_X(x_i)$

дискретная СВ
</div>

<div class="cl-c thm" markdown>
[утв. 3.10](notes/#thm-point-zero) **Вероятность точки**

$P(X=x)=0$ при любом $x$

$X$ непрерывна
</div>

<div class="cl-c def" markdown>
[опр. 3.11](notes/#def-pdf) **Плотность**

$F_X(x)=\int_{-\infty}^xf_X(v)\,dv$, $\ P(a<X\le b)=\int_a^bf_X(v)\,dv$

$f_X\ge0$; $f_X=F_X'$ там, где $f_X$ непрерывна
</div>

<div class="cl-c rem" markdown>
[зам. 3.13](notes/#rem-density) **Непрерывная СВ без плотности**

канторова лестница

в курсе у непрерывных СВ плотность есть
</div>

<div class="cl-c ex" markdown>
[пр. 3.8](notes/#ex-geom-cdf) **Геометрическое распределение**

$P(K=i)=(1-p)^{i-1}p$, $\ F_K(n)=1-(1-p)^n$ при целом $n\ge1$

$K$ — номер первого заразившегося контакта, контакты независимы; между целыми $F_K$ постоянна: $F_K(x)=1-(1-p)^{\lfloor x\rfloor}$ при $x\ge1$
</div>

<div class="cl-c ex" markdown>
[пр. 3.12](notes/#ex-pdf-time) **Показательное распределение**

$F_T(t)=1-e^{-\lambda t}$, $\ f_T(t)=\lambda e^{-\lambda t}$, $\ t\ge0$

$\lambda$ — интенсивность; в главе $\lambda=4$ в день, ФРВ — [пр. 3.3](notes/#ex-cdf-time)
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-cdf-count) **Концы интервала у дискретной СВ**

$P(0<X\le2)=0{,}48$, а $P(0\le X\le2)=0{,}992$

разница — $P(X=0)$; у непрерывной концы не важны
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-pdf-time) **Плотность — не вероятность**

$f_T(0)=4>1$

вероятность — площадь под плотностью
</div>

</div>

## 4. Преобразования случайных величин

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 4.1](notes/#def-preimage) **Носитель и прообраз**

$\mathcal X=\{x:\ f_X(x)>0\}$, $\ g^{-1}(M)=\{x\in\mathcal X:\ g(x)\in M\}$
</div>

<div class="cl-c thm" markdown>
[теор. 4.2](notes/#thm-transform) **Распределение $Y=g(X)$**

$P(Y\in M)=P\big(X\in g^{-1}(M)\big)$

дискретная $X$: $f_Y(y)=\sum_{x\in g^{-1}(y)}f_X(x)$
</div>

<div class="cl-c def" markdown>
[опр. 4.3](notes/#def-uniform) **Равномерное $U(a,b)$**

$f_X(x)=\dfrac1{b-a}$ при $a<x<b$, иначе $0$

$F_X(x)=\dfrac{x-a}{b-a}$ при $a<x<b$
</div>

<div class="cl-c thm" markdown>
[теор. 4.4](notes/#thm-monotone-transform) **Монотонное преобразование**

$f_Y(y)=f_X\big(g^{-1}(y)\big)\left|\dfrac{d}{dy}g^{-1}(y)\right|$, $\ y\in\mathcal Y$

$f_X$ непрерывна на носителе $\mathcal X$, $g$ строго монотонна на $\mathcal X$, $g^{-1}$ непрерывно дифференцируема на $\mathcal Y$; вне $\mathcal Y$ $f_Y=0$

$F_Y(y)=F_X\big(g^{-1}(y)\big)$, если $g$ возрастает, и $1-F_X\big(g^{-1}(y)\big)$, если убывает
</div>

<div class="cl-c ex" markdown>
[пр. 4.5](notes/#ex-exp-from-uniform) **Показательное из равномерного**

$U\sim U(0,1)\ \Rightarrow\ -\tfrac1\lambda\ln U$ показательна с интенсивностью $\lambda$

в главе $-\tfrac14\ln U$
</div>

<div class="cl-c def" markdown>
[опр. 4.6](notes/#def-std-normal) **Стандартное нормальное $\mathcal N(0,1)$**

$f_Z(z)=\dfrac1{\sqrt{2\pi}}e^{-z^2/2}$

ФРВ обозначают $\Phi$
</div>

<div class="cl-c ex" markdown>
[пр. 4.7](notes/#ex-lognormal) **Логнормальное: $Y=e^Z$**

$f_Y(y)=\dfrac1{y\sqrt{2\pi}}e^{-(\ln y)^2/2}$, $\ y>0$

$Z\sim\mathcal N(0,1)$
</div>

<div class="cl-c thm" markdown>
[теор. 4.8](notes/#thm-branches) **Несколько ветвей (т. 5 лекции)**

$f_Y(y)=\sum_{i=1}^kf_X\big(g_i^{-1}(y)\big)\left|\dfrac{d}{dy}g_i^{-1}(y)\right|$

носитель разбит на непересекающиеся $M_0,\dots,M_k$, $P(X\in M_0)=0$, $f_X$ непрерывна на каждом $M_i$; на $M_i$ ветвь $g_i=g$ строго монотонна, образ $\mathcal Y$ у всех ветвей один, $g_i^{-1}$ непрерывно дифференцируема на $\mathcal Y$; вне $\mathcal Y$ $f_Y=0$
</div>

<div class="cl-c ex" markdown>
[пр. 4.9](notes/#ex-chi2) **$Z^2$: хи-квадрат $\chi^2(1)$**

$f_Y(y)=\dfrac1{\sqrt{2\pi y}}e^{-y/2}$, $\ y>0$

две ветви $z<0$ и $z>0$
</div>

<div class="cl-c thm" markdown>
[теор. 4.10](notes/#thm-prob-integral) **Преобразование функцией распределения**

$F_X(X)\sim U(0,1)$

$F_X$ непрерывна
</div>

<div class="cl-c def" markdown>
[опр. 4.11](notes/#def-gen-inverse) **Обобщённая обратная функция**

$F^{-1}(u)=\inf\{x:\ F(x)\ge u\}$, $\ 0<u<1$
</div>

<div class="cl-c thm" markdown>
[теор. 4.12](notes/#thm-inverse-cdf) **Метод обратной функции (т. 4 лекции)**

$U\sim U(0,1)\ \Rightarrow\ F^{-1}(U)$ имеет функцию распределения $F$

$F$ со свойствами теор. 3.5; значит, любая такая $F$ — ФРВ
</div>

<div class="cl-c thm" markdown>
[теор. 4.13](notes/#thm-loc-scale) **Сдвиг и масштаб (т. 6 лекции)**

$X=\sigma Z+\mu\ \Leftrightarrow\ f_X(x)=\dfrac1\sigma f\Big(\dfrac{x-\mu}\sigma\Big)$

$\sigma>0$, $f$ — плотность $Z$
</div>

<div class="cl-c def" markdown>
[опр. 4.14](notes/#def-normal) **Нормальное $\mathcal N(\mu,\sigma^2)$**

$f_X(x)=\dfrac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$

$X=\sigma Z+\mu$, $Z\sim\mathcal N(0,1)$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-chi2) **Забытая ветвь**

одна ветвь $z>0$ для $Z^2$ даёт половину плотности

проверка: площадь под плотностью должна быть 1
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#def-normal) **Второй параметр нормального — дисперсия**

$2Z\sim\mathcal N(0,4)$, а не $\mathcal N(0,2)$
</div>

</div>

## 5. Математическое ожидание и дисперсия

[билет 1.1](../ticket-cards/#q-1-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 5.1](notes/#def-expectation) **Математическое ожидание**

$E(X)=\sum_ix_i\,f_X(x_i)$ или $\int_{-\infty}^{\infty}x\,f_X(x)\,dx$

ряд или интеграл сходится абсолютно
</div>

<div class="cl-c ex" markdown>
[пр. 5.2](notes/#ex-mean-T) **Среднее показательного**

$E(T)=\dfrac1\lambda$

в главе $\tfrac14$ дня
</div>

<div class="cl-c thm" markdown>
[утв. 5.3](notes/#thm-e-indicator) **Ожидание индикатора**

$E(\mathbb 1_A)=P(A)$

поэтому Монте-Карло оценивает вероятность долей розыгрышей
</div>

<div class="cl-c thm" markdown>
[теор. 5.4](notes/#thm-lotus) **Ожидание функции от СВ**

$E\big(g(X)\big)=\sum_ig(x_i)\,f_X(x_i)$ или $\int g(x)\,f_X(x)\,dx$

$X$ дискретна или имеет плотность $f_X$; $E\big(g(X)\big)$ существует ⇔ ряд (интеграл) сходится абсолютно

распределение $g(X)$ не нужно
</div>

<div class="cl-c thm" markdown>
[теор. 5.5](notes/#thm-e-affine) **Линейность для одной СВ**

$E\big(a\,g(X)+b\,h(X)\big)=a\,E\big(g(X)\big)+b\,E\big(h(X)\big)$

если $E\big(g(X)\big)$ и $E\big(h(X)\big)$ существуют; в частности $E(aX+b)=a\,E(X)+b$
</div>

<div class="cl-c def" markdown>
[опр. 5.6](notes/#def-var) **Дисперсия и стандартное отклонение**

$\mathrm{Var}(X)=E\big((X-\mu_X)^2\big)$, $\ \sigma_X=\sqrt{\mathrm{Var}(X)}$

$\mu_X=E(X)$
</div>

<div class="cl-c thm" markdown>
[теор. 5.7](notes/#thm-var-formula) **Формула для дисперсии**

$\mathrm{Var}(X)=E(X^2)-E^2(X)$

$E(X^2)<\infty$
</div>

<div class="cl-c thm" markdown>
[теор. 5.8](notes/#thm-var-affine) **Дисперсия при сдвиге и масштабе**

$\mathrm{Var}(aX+b)=a^2\,\mathrm{Var}(X)$

$\sigma_{aX+b}=\lvert a\rvert\,\sigma_X$
</div>

<div class="cl-c thm" markdown>
[теор. 5.9](notes/#thm-best-const) **Среднее — наилучшая константа**

$E\big((X-b)^2\big)=\mathrm{Var}(X)+\big(E(X)-b\big)^2$

$E(X^2)<\infty$, $b$ — любое число; минимум при $b=E(X)$, он равен $\mathrm{Var}(X)$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-e-affine) **Среднее функции ≠ функция среднего**

$E\big(g(X)\big)\ne g\big(E(X)\big)$ для нелинейной $g$

например, $E(X^2)\ge E^2(X)$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-mean-T) **Среднее не делит вероятность пополам**

$E(T)=0{,}25$, а медиана $\tfrac{\ln2}4\approx0{,}17$
</div>

</div>

## 6. Совместные, краевые и условные распределения

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 6.1](notes/#def-random-vector) **Случайный вектор**

$(X,Y)\colon s\mapsto\big(X(s),Y(s)\big)$

$X$, $Y$ — СВ одного опыта
</div>

<div class="cl-c def" markdown>
[опр. 6.2](notes/#def-joint-pmf) **Совместная функция вероятности**

$f(x,y)=P(X=x,\ Y=y)$

$\sum_{x,y}f(x,y)=1$; $\ P\big((X,Y)\in M\big)=\sum_{(x,y)\in M}f(x,y)$
</div>

<div class="cl-c def" markdown>
[опр. 6.4](notes/#def-joint-pdf) **Совместная плотность**

$P\big((X,Y)\in M\big)=\iint_Mf(x,y)\,dx\,dy$

$F(x,y)=P(X\le x,\ Y\le y)$, $\ f=\dfrac{\partial^2F}{\partial x\,\partial y}$ там, где $f$ непрерывна
</div>

<div class="cl-c def" markdown>
[опр. 6.7](notes/#def-marginal) **Краевое распределение**

$f_X(x)=\sum_yf(x,y)$ или $\int_{-\infty}^{+\infty}f(x,y)\,dy$

так же $f_Y$ — по другой переменной
</div>

<div class="cl-c def" markdown>
[опр. 6.8](notes/#def-conditional) **Условное распределение**

$f(y\mid x)=\dfrac{f(x,y)}{f_X(x)}$

$f_X(x)>0$; для функций вероятности и для плотностей
</div>

<div class="cl-c ex" markdown>
[пр. 6.9](notes/#ex-region-margins) **Плотность $e^{-y}$ при $0<x<y$**

$f_X(x)=e^{-x}$, $\ f_Y(y)=y\,e^{-y}$ (гамма); $\ f(x\mid y)=\dfrac1y$ на $(0,y)$, т. е. $U(0,y)$; $\ f(y\mid x)=e^{-(y-x)}$, $y>x$

зависимы: носитель — треугольник ([пр. 8.2](notes/#ex-indep-cont))
</div>

<div class="cl-c ex" markdown>
[пр. 6.6](notes/#ex-square) **Плотность $6xy^2$ на квадрате**

$f(x,y)=6xy^2$ при $0<x<1$, $0<y<1$; $\ f_X(x)=2x$, $\ f_Y(y)=3y^2$

краевые — [пр. 6.9](notes/#ex-region-margins); независимы ([пр. 8.2](notes/#ex-indep-cont))
</div>

<div class="cl-c thm" markdown>
[теор. 6.10](notes/#thm-e-two) **Ожидание функции двух СВ**

$E\big(g(X,Y)\big)=\sum_{x,y}g(x,y)\,f(x,y)$ или $\iint g(x,y)\,f(x,y)\,dx\,dy$

сумма или интеграл сходится абсолютно
</div>

<div class="cl-c thm" markdown>
[теор. 6.11](notes/#thm-linearity) **Линейность математического ожидания**

$E(aX+bY)=a\,E(X)+b\,E(Y)$

если $E(X)$ и $E(Y)$ существуют; при любой зависимости между $X$ и $Y$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-region) **Пределы двойного интеграла**

внутренние пределы зависят от внешней переменной; внешние — по рисунку области

иначе вклады выходят отрицательными
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#def-marginal) **Краевые не определяют совместного**

$(X_1,X_2)$ и $(X_1,X_1)$: краевые одинаковы, совместные разные
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-region-margins) **Пределы краевой плотности**

интегрировать только там, где $f(x,y)>0$

для $e^{-y}$ при $0<x<y$: $\int_x^\infty$, а не $\int_0^\infty$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-linearity) **Линейность — для сумм, не для произведений**

$E(XY)\ne E(X)\,E(Y)$ в общем случае
</div>

</div>

## 7. Условное ожидание и условная дисперсия

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 7.1](notes/#def-cond-exp) **Условное математическое ожидание**

$E\big(h(Y)\mid x\big)=\sum_yh(y)\,f(y\mid x)$ или $\int h(y)\,f(y\mid x)\,dy$

$f(y\mid x)$ — условная функция вероятности или плотность; ряд или интеграл сходится абсолютно
</div>

<div class="cl-c def" markdown>
[опр. 7.2](notes/#def-cond-exp-rv) **Условное ожидание относительно СВ**

$E\big(h(Y)\mid X\big)$ — СВ, равная $E\big(h(Y)\mid x\big)$ при $x=X(s)$

функция от $X$
</div>

<div class="cl-c thm" markdown>
[утв. 7.4](notes/#rem-best-predictor) **Наилучший прогноз**

$E\Big(\big(Y-g(X)\big)^2\Big)$ минимален при $g(x)=E(Y\mid x)$

$E(Y\mid X)$ — наилучший среднеквадратический прогноз $Y$ по $X$
</div>

<div class="cl-c def" markdown>
[опр. 7.5](notes/#def-cond-var) **Условная дисперсия**

$\mathrm{Var}(Y\mid x)=E(Y^2\mid x)-E^2(Y\mid x)$

дисперсия условного распределения
</div>

<div class="cl-c ex" markdown>
[пр. 7.3](notes/#ex-cond-exp-region) **Плотность $e^{-y}$: условные моменты**

$E(Y\mid x)=x+1$, $\ \mathrm{Var}(Y\mid x)=1$; $\ E(X\mid y)=\dfrac y2$, $\ \mathrm{Var}(X\mid y)=\dfrac{y^2}{12}$

дисперсии — [пр. 7.6](notes/#ex-cond-var); краевые: $E(X)=\mathrm{Var}(X)=1$, $E(Y)=\mathrm{Var}(Y)=2$ ([пр. 7.9](notes/#ex-total-region))
</div>

<div class="cl-c thm" markdown>
[теор. 7.7](notes/#thm-total-exp) **Формула полного математического ожидания**

$E(Y)=E\big(E(Y\mid X)\big)$

если $E(Y)$ существует; раскрыто: $E(Y)=\sum_xE(Y\mid x)\,f_X(x)$ или $\int E(Y\mid x)\,f_X(x)\,dx$
</div>

<div class="cl-c thm" markdown>
[теор. 7.8](notes/#thm-total-var) **Формула полной дисперсии**

$\mathrm{Var}(Y)=E\big(\mathrm{Var}(Y\mid X)\big)+\mathrm{Var}\big(E(Y\mid X)\big)$

разброс внутри + разброс между; $E(Y^2)<\infty$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-cond-var) **Условная дисперсия может быть больше краевой**

$\mathrm{Var}(X\mid y)=y^2/12>\mathrm{Var}(X)=1$ при $y>\sqrt{12}$

пример с плотностью $e^{-y}$
</div>

</div>

## 8. Независимость, ковариация, корреляция

[билет 1.1](../ticket-cards/#q-1-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 8.1](notes/#def-indep-rv) **Независимые СВ**

$f(x,y)=f_X(x)\,f_Y(y)$ при всех $x,y$

в совокупности: $f(y_1,\dots,y_n)=f_{Y_1}(y_1)\cdots f_{Y_n}(y_n)$
</div>

<div class="cl-c thm" markdown>
[теор. 8.3](notes/#thm-indep-prod) **Независимые СВ: вероятности и средние (т. 7 лекции)**

$P(X\in M,\ Y\in N)=P(X\in M)\,P(Y\in N)$; $\ E\big(g(X)h(Y)\big)=E\big(g(X)\big)E\big(h(Y)\big)$

$X$, $Y$ независимы; $M$, $N$ — любые множества; $E\big(g(X)\big)$ и $E\big(h(Y)\big)$ существуют; в частности $E(XY)=E(X)\,E(Y)$, если $E(X)$, $E(Y)$ существуют
</div>

<div class="cl-c def" markdown>
[опр. 8.4](notes/#def-cov) **Ковариация**

$\mathrm{Cov}(X,Y)=E\big((X-\mu_X)(Y-\mu_Y)\big)$

дисперсии $X$, $Y$ конечны; $\mathrm{Cov}=0$ — некоррелированные
</div>

<div class="cl-c thm" markdown>
[теор. 8.6](notes/#thm-indep-cov) **Независимые некоррелированы (т. 9 лекции)**

$X$, $Y$ независимы $\Rightarrow\ \mathrm{Cov}(X,Y)=0$

дисперсии конечны
</div>

<div class="cl-c thm" markdown>
[теор. 8.7](notes/#thm-cov-formula) **Формула для ковариации (т. 8 лекции)**

$\mathrm{Cov}(X,Y)=E(XY)-E(X)\,E(Y)$

дисперсии $X$, $Y$ конечны; при $Y=X$ — формула для дисперсии
</div>

<div class="cl-c thm" markdown>
[теор. 8.8](notes/#thm-var-sum) **Дисперсия линейной комбинации (т. 10 лекции)**

$\mathrm{Var}(aX+bY)=a^2\,\mathrm{Var}(X)+b^2\,\mathrm{Var}(Y)+2ab\,\mathrm{Cov}(X,Y)$

дисперсии $X$, $Y$ конечны; $a$, $b$ — любые числа
</div>

<div class="cl-c thm" markdown>
[след. 8.9](notes/#cor-var-indep) **Дисперсия суммы**

$\mathrm{Var}(Y_1+\dots+Y_n)=\mathrm{Var}(Y_1)+\dots+\mathrm{Var}(Y_n)$

дисперсии конечны и каждые две $Y_i$ некоррелированы (например, независимы)
</div>

<div class="cl-c def" markdown>
[опр. 8.10](notes/#def-corr) **Коэффициент корреляции**

$\rho_{XY}=\dfrac{\mathrm{Cov}(X,Y)}{\sigma_X\,\sigma_Y}$

дисперсии конечны и положительны
</div>

<div class="cl-c thm" markdown>
[теор. 8.11](notes/#thm-corr-bound) **Границы корреляции (т. 11 лекции)**

$-1\le\rho_{XY}\le1$

дисперсии $X$, $Y$ конечны и положительны; $\lvert\rho_{XY}\rvert=1$ ⇔ $Y=aX+b$ с вероятностью 1, $a\ne0$, знак $a$ — знак $\rho_{XY}$
</div>

<div class="cl-c rem" markdown>
[зам. 8.12](notes/#rem-corr-residual) **Ошибка лучшего линейного прогноза**

$\min_tE\Big(\big(Y-\mu_Y+t(X-\mu_X)\big)^2\Big)=\mathrm{Var}(Y)\,\big(1-\rho_{XY}^2\big)$

минимум при $t=-\mathrm{Cov}(X,Y)/\mathrm{Var}(X)$; $\rho_{XY}^2$ — доля дисперсии $Y$, объяснённая лучшей линейной функцией от $X$ ($R^2$)
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-indep-cov) **Некоррелированы ≠ независимы**

$V$ равновероятно $-1,0,1$; $W=V^2$: $\mathrm{Cov}(V,W)=0$, но $W$ — функция от $V$
</div>

</div>
