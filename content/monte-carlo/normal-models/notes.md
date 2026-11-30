**Как обновить знание о среднем и дисперсии нормальных данных и откуда при неизвестной дисперсии берутся тяжёлые хвосты?**
<!-- sym: p P \propto \mid \theta \mathcal{N} \mu \sigma \pi \Gamma \alpha \beta x X f D -->
**Предварительно:**

- глава 6 — априорное, правдоподобие, апостериорное ([опр. 2.1–2.3](../bayesian-inference/#def-prior)), формула Байеса и знак $\propto$ ([теорема 2.4](../bayesian-inference/#thm-bayes-param)), сопряжённое априорное ([опр. 4.4](../bayesian-inference/#def-conjugate)), предсказательное распределение ([теорема 5.4](../bayesian-inference/#thm-post-pred)), достаточная статистика ([опр. 10.1](../bayesian-inference/#def-suff));
- глава 2 — $\mathcal N(\mu,\sigma^2)$, второй аргумент — дисперсия ([опр. 4.1](../distributions/#def-normal)), гамма-распределение с формой $\alpha$ и гамма-функция $\Gamma$ ([опр. 3.13](../distributions/#def-gamma), [теорема 3.14](../distributions/#thm-gamma-moments)), свёртка ([теорема 3.9](../distributions/#thm-convolution));
- глава 1 — замена переменной ([теорема 4.4](../random-variables/#thm-monotone-transform)), совместная, краевая и условная плотности ([опр. 6.4](../random-variables/#def-joint-pdf), [6.7](../random-variables/#def-marginal), [6.8](../random-variables/#def-conditional)).

<!-- sym: \varepsilon y \boldsymbol -->
**Сквозной пример — гемоглобин пациента.** Истинный уровень гемоглобина $\theta$ (г/л) неизвестен. Прибор показывает $y=\theta+\varepsilon$ с ошибкой $\varepsilon\sim\mathcal N(0,\sigma^2)$, не зависящей от $\theta$ и от других ошибок, так что $y\mid\theta\sim\mathcal N(\theta,\sigma^2)$. В популяции гемоглобин имеет среднее 140 г/л и стандартное отклонение 10 г/л. Четыре показания пациента: $\boldsymbol y=(120,\ 127,\ 116,\ 125)$.

## 1. Одно наблюдение: нормальное среднее с нормальным априорным

Стандартное отклонение ошибки прибора $\sigma=5$ г/л, первое показание $y=120$, а до него известно только $\theta\sim\mathcal N(140;\ 100)$. Параметр и показание измеряются в одних единицах, поэтому все распределения ложатся на одну ось (рис. 1.1).

<figure markdown>
<iframe class="widget" data-src="widgets/update.html" data-zoom="1.05"></iframe>
<figcaption>Рис. 1.1. Одно показание $y=120$, в масштабе: общая ось для $\theta$ и показаний, по вертикали плотность.</figcaption>
</figure>

<!-- sym: \tau -->
<div class="blk def" id="def-normal-normal" markdown>
**Определение 1.1** (нормально-нормальная модель, normal–normal model). Пусть числа $\mu$, $\tau>0$, $\sigma>0$ известны. **Нормально-нормальная модель** — пара

$$
y\mid\theta\sim\mathcal N(\theta,\sigma^2)\ \ \text{(правдоподобие)},\qquad \theta\sim\mathcal N(\mu,\tau^2)\ \ \text{(априорное распределение)}.
$$

Числа $\mu$ и $\tau$ — параметры априорного — называют **гиперпараметрами**; $\sigma$ — известный параметр правдоподобия.
</div>

В примере $\mu=140$, $\tau=10$, $\sigma=5$ (рис. 1.1, шаги 1–2). Правдоподобие как функция $\theta$ выше всего при $\theta=120$, априорная плотность — при $\theta=140$. Их произведение — экспонента от минус суммы двух квадратов по $\theta$, то есть снова нормальная плотность.

<!-- sym: M U R a b -->
<div class="blk thm" id="thm-nn-post" markdown>
**Теорема 1.2** (апостериорное распределение и краевое правдоподобие). Обозначим $\mathcal N(y;a,b)$ плотность $\mathcal N(a,b)$ в точке $y$; числовые аргументы из-за десятичной запятой разделяем «;». В нормально-нормальной модели

$$
\theta\mid y\sim\mathcal N(M,U^2),\qquad \frac1{U^2}=\frac1{\sigma^2}+\frac1{\tau^2},\qquad M=U^2\Big(\frac y{\sigma^2}+\frac\mu{\tau^2}\Big),\qquad p(y)=\mathcal N(y;\ \mu,\ \sigma^2+\tau^2).
$$

Идея: выделить полный квадрат по $\theta$ в показателе произведения; остаток даёт плотность $y$ (рис. 1.1, шаги 3–4).
<details class="proof" markdown><summary>Доказательство</summary>
Умножим показатель произведения $\mathcal N(y;\theta,\sigma^2)\,\mathcal N(\theta;\mu,\tau^2)$ на $-2$ и выделим полный квадрат:

$$
\frac{(y-\theta)^2}{\sigma^2}+\frac{(\theta-\mu)^2}{\tau^2}=\frac{(\theta-M)^2}{U^2}+R,\qquad R=\frac{y^2}{\sigma^2}+\frac{\mu^2}{\tau^2}-\frac{M^2}{U^2}.
$$

Подставим $U^2=\frac{\sigma^2\tau^2}{\sigma^2+\tau^2}$ и $\frac M{U^2}=\frac{y\tau^2+\mu\sigma^2}{\sigma^2\tau^2}$: в числителе $(y^2\tau^2+\mu^2\sigma^2)(\sigma^2+\tau^2)-(y\tau^2+\mu\sigma^2)^2$ члены $y^2\tau^4$ и $\mu^2\sigma^4$ сокращаются, и $R=\frac{(y-\mu)^2}{\sigma^2+\tau^2}$. Нормирующие множители совпадают, так как $\sigma^2\tau^2=U^2(\sigma^2+\tau^2)$. Получилось тождество

$$
\mathcal N(y;\theta,\sigma^2)\,\mathcal N(\theta;\mu,\tau^2)=\mathcal N(\theta;M,U^2)\,\mathcal N(y;\mu,\sigma^2+\tau^2).\tag{$*$}
$$

Интеграл $(*)$ по $\theta$ слева равен $p(y)$, справа — второму множителю. Разделим $(*)$ на $p(y)$: $p(\theta\mid y)=\mathcal N(\theta;M,U^2)$. ∎
</details>
</div>

Краевое правдоподобие — плотность показания $y=\theta+\varepsilon$ до того, как известно $\theta$. Это смесь $\mathcal N(\theta,\sigma^2)$ по $\theta$, и дисперсии в ней складываются: пациент даёт $\tau^2$, прибор — $\sigma^2$. Так же складываются дисперсии любых независимых нормальных величин.

<!-- sym: Z a_1 a_2 b_1 b_2 f_X f_Z t -->
<div class="blk thm" id="cor-normal-sum" markdown>
**Следствие 1.3** (сумма независимых нормальных величин). Если $X\sim\mathcal N(a_1,b_1)$ и $Z\sim\mathcal N(a_2,b_2)$ независимы, то $X+Z\sim\mathcal N(a_1+a_2,\ b_1+b_2)$.

Идея: плотность суммы — свёртка $f_{X+Z}(t)=\int f_X(x)\,f_Z(t-x)\,dx$ (теорема 3.9 главы 2, здесь по всей прямой). При $t=y+a_2$ множитель $f_Z(t-x)=\mathcal N(y;x,b_2)$, и интеграл — левая часть $(*)$ при $\theta=x$, $\mu=a_1$, $\tau^2=b_1$, $\sigma^2=b_2$; он равен $\mathcal N(y;a_1,b_1+b_2)$.
</div>

<div class="blk def" id="def-precision" markdown>
**Определение 1.4** (точность, precision). **Точность** распределения $\mathcal N(a,b)$ — число $1/b$, обратное дисперсии.
</div>

<figure markdown>
<iframe class="widget" data-src="widgets/weights.html" data-zoom="1.05"></iframe>
<figcaption>Рис. 1.2. Точности и апостериорное среднее для показания $y=120$, в масштабе: точки на оси — показание, априорное среднее и $M$; полосы — точности.</figcaption>
</figure>

<!-- sym: w -->
<div class="blk thm" id="thm-precision-weights" markdown>
**Утверждение 1.5** (точности складываются, среднее взвешивается). В теореме 1.2 точность апостериорного распределения — сумма точностей показания и априорного, а $M$ — среднее показания и априорного среднего с весами, пропорциональными точностям:

$$
M=w\,y+(1-w)\,\mu,\qquad w=\frac{1/\sigma^2}{1/\sigma^2+1/\tau^2}=\frac{\tau^2}{\sigma^2+\tau^2}.
$$

Идея: подставить $U^2=\big(\frac1{\sigma^2}+\frac1{\tau^2}\big)^{-1}$ в формулу для $M$.
</div>

**Апостериорное среднее лежит между показанием и априорным средним, ближе к более точному**, а $U<\sigma$ и $U<\tau$. Так же устроен прогноз для кнопки в [утверждении 8.1 главы 6](../bayesian-inference/#thm-weighted), только там вес задаёт число бросков.

**Аналогия — две оценки расстояния.** Расстояние до остановки сначала прикинули на глаз, потом прошли его, считая шаги. Разумный итог лежит между двумя оценками, ближе к подсчёту шагов, потому что он точнее; прикидка играет роль априорного среднего $\mu$, подсчёт шагов — показания $y$, а вес каждой оценки обратен её дисперсии. Аналогия перестаёт работать на прикидке: это второй замер того же расстояния, а априорное распределение описывает разброс самого $\theta$ ещё до измерения и задаётся моделью. Кроме того, точности складываются так, только пока ошибки двух оценок не связаны: в теореме 1.2 ошибка прибора не зависит от априорного распределения.

<div class="blk ex" id="ex-one-reading" markdown>
**Пример 1.6** (одно показание). $\mu=140$, $\tau=10$, $\sigma=5$, $y=120$.

1. Точности: показания $1/25=0{,}04$, априорного $0{,}01$, апостериорного $0{,}05$; $U^2=20$, $U\approx4{,}47$.
2. $w=0{,}04/0{,}05=0{,}8$, $M=0{,}8\cdot120+0{,}2\cdot140=124$ (рис. 1.2; рис. 1.1, шаг 3).
3. $p(120)=\mathcal N(120;\,140;\,125)\approx0{,}0072$ (рис. 1.1, шаг 4).
</div>

<!-- sym: \tilde -->
Следующее показание $\tilde y=\theta+\tilde\varepsilon$ с новой ошибкой $\tilde\varepsilon\sim\mathcal N(0,\sigma^2)$.

<div class="blk thm" id="thm-nn-pred" markdown>
**Теорема 1.7** (апостериорное предсказательное распределение). Пусть $\tilde y\mid\theta\sim\mathcal N(\theta,\sigma^2)$ и при данном $\theta$ не зависит от $y$. Тогда $\tilde y\mid y\sim\mathcal N(M,\ \sigma^2+U^2)$.

Идея: при данном $y$ слагаемые $\theta\sim\mathcal N(M,U^2)$ и $\tilde\varepsilon$ независимы, их сумма нормальна по следствию 1.3. Это усреднение $p(\tilde y\mid\theta)$ по апостериорному распределению из [теоремы 5.4 главы 6](../bayesian-inference/#thm-post-pred).
</div>

Дисперсия прогноза — дисперсия ошибки $\sigma^2$ плюс апостериорная дисперсия $\theta$, $U^2$. В примере $\tilde y\mid y\sim\mathcal N(124;\,45)$, стандартное отклонение $6{,}71$ (рис. 1.1, шаг 5). Дисперсию ошибки нового показания данные не уменьшают.

## 2. Несколько наблюдений и неинформативный предел

У пациента четыре показания. Можно применить теорему 1.2 четыре раза подряд, беря апостериорное за новое априорное, но проще свести данные к двум числам.

<!-- sym: y_i y_1 y_n \bar s -->
<div class="blk def" id="def-sample-stats" markdown>
**Определение 2.1** (выборочное среднее и выборочная дисперсия, sample mean, sample variance). Для $y_1,\dots,y_n$

$$
\bar y=\frac1n\sum_{i=1}^ny_i,\qquad s^2=\frac1{n-1}\sum_{i=1}^n(y_i-\bar y)^2 .
$$
</div>

У пациента $\bar y=122$, отклонения $-2,\ 5,\ -6,\ 3$, поэтому $s^2=\frac{4+25+36+9}3=\frac{74}3\approx24{,}7$ и $s\approx4{,}97$.

В показателе правдоподобия независимых показаний стоит сумма $\sum_i(y_i-\theta)^2$; рис. 2.1 раскладывает её на две части.

<figure markdown>
<iframe class="widget" data-src="widgets/sumsq.html" data-zoom="1.05"></iframe>
<figcaption>Рис. 2.1. Отклонения четырёх показаний от $\theta=130$, в масштабе: каждое $y_i-\theta$ — отклонение от $\bar y$ плюс общий сдвиг $\bar y-\theta$.</figcaption>
</figure>

<div class="blk thm" id="lem-sumsq" markdown>
**Лемма 2.2** (разложение суммы квадратов). При любом $\theta$

$$
\sum_{i=1}^n(y_i-\theta)^2=(n-1)s^2+n(\bar y-\theta)^2 .
$$

Идея: $y_i-\theta=(y_i-\bar y)+(\bar y-\theta)$, а перекрёстный член $2(\bar y-\theta)\sum_i(y_i-\bar y)$ равен нулю (рис. 2.1).
</div>

При $\theta=130$: $330=74+4\cdot8^2$. **От $\theta$ зависит только слагаемое $n(\bar y-\theta)^2$**, поэтому правдоподобие по $\theta$ с точностью до множителя совпадает с правдоподобием одного показания $\bar y$ с дисперсией $\sigma^2/n$.

<div class="blk thm" id="thm-nn-n" markdown>
**Теорема 2.3** (несколько наблюдений). Пусть $y_1,\dots,y_n$ при данном $\theta$ независимы, $y_i\mid\theta\sim\mathcal N(\theta,\sigma^2)$ и $\theta\sim\mathcal N(\mu,\tau^2)$. Тогда

$$
\theta\mid\boldsymbol y\sim\mathcal N(M,U^2),\qquad \frac1{U^2}=\frac n{\sigma^2}+\frac1{\tau^2},\qquad M=U^2\Big(\frac{n\bar y}{\sigma^2}+\frac\mu{\tau^2}\Big),
$$

а следующее показание $\tilde y\mid\boldsymbol y\sim\mathcal N(M,\ \sigma^2+U^2)$.

Идея: лемма 2.2, затем теоремы 1.2 и 1.7 с $\bar y$ и $\sigma^2/n$.
<details class="proof" markdown><summary>Доказательство</summary>
По лемме 2.2

$$
p(\boldsymbol y\mid\theta)=(2\pi\sigma^2)^{-n/2}\exp\Big(-\frac{(n-1)s^2}{2\sigma^2}\Big)\exp\Big(-\frac{n(\bar y-\theta)^2}{2\sigma^2}\Big).
$$

Первые два множителя от $\theta$ не зависят и сокращаются при нормировке; третий отличается от $\mathcal N(\bar y;\theta,\sigma^2/n)$ постоянным множителем. Остаётся теорема 1.2 с $\bar y$ и $\sigma^2/n$; ошибка нового показания по-прежнему имеет дисперсию $\sigma^2$. ∎
</details>
</div>

**Каждое показание прибавляет к точности $1/\sigma^2$**, а $\bar y$ — достаточная статистика для $\theta$ ([опр. 10.1 главы 6](../bayesian-inference/#def-suff)).

<div class="blk ex" id="ex-four-readings" markdown>
**Пример 2.4** (четыре показания). $n=4$, $\bar y=122$, $\sigma=5$, $\mu=140$, $\tau=10$.

1. Точность данных $4/25=0{,}16$, априорного $0{,}01$, апостериорного $0{,}17$: $U^2\approx5{,}88$, $U\approx2{,}43$.
2. $M=\frac{0{,}16\cdot122+0{,}01\cdot140}{0{,}17}=\frac{20{,}92}{0{,}17}\approx123{,}06$; вес данных $\approx0{,}94$.
3. Следующее показание: $\mathcal N(123{,}06;\ 30{,}9)$, стандартное отклонение $5{,}56$.
</div>

### Предельные переходы к неинформативному априорному

Что будет, если о пациенте почти ничего не известно или показаний очень много?

<figure markdown>
<iframe class="widget" data-src="widgets/plots.html" data-mode="limits" data-zoom="1.05"></iframe>
<figcaption>Рис. 2.2. Два пути к $\mathcal N(\bar y,\sigma^2/n)$, в масштабе. а) Четыре показания, $\tau$ растёт. б) $\tau=10$, показаний всё больше при том же $\bar y=122$.</figcaption>
</figure>

<div class="blk thm" id="thm-flat-limit" markdown>
**Утверждение 2.5** (два предела). В теореме 2.3 апостериорное распределение приближается к $\mathcal N(\bar y,\sigma^2/n)$:

1. при $\tau\to\infty$ и фиксированном $n$: $1/\tau^2\to0$, поэтому $U^2\to\sigma^2/n$ и $M\to\bar y$ (рис. 2.2 а);
2. при $n\to\infty$ и фиксированном $\tau$: вес априорного $\frac{1/\tau^2}{n/\sigma^2+1/\tau^2}\to0$, поэтому $M-\bar y\to0$ и $U^2 n/\sigma^2\to1$ (рис. 2.2 б).

</div>

Тот же ответ сразу даёт функция $p(\theta)\propto1$ на всей прямой: $p(\theta\mid\boldsymbol y)\propto\exp\big(-\frac{n(\bar y-\theta)^2}{2\sigma^2}\big)$. Плотностью она не является: её интеграл бесконечен.

<div class="blk def" id="def-improper" markdown>
**Определение 2.6** (неинформативное и несобственное априорное, noninformative prior, improper prior). **Неинформативным** называют априорное, которое почти не влияет на апостериорное; строгого определения у термина нет. **Несобственное** априорное — функция $p(\theta)\ge0$ с бесконечным интегралом, например $p(\theta)\propto1$ (дискретный случай — [раздел 2 главы 5](../covid-models/#2-коррекция-обрезки-ряда-справа)). Формулу Байеса с ним применяют, если апостериорное интегрируемо.
</div>

У пациента с плоским априорным $\theta\mid\boldsymbol y\sim\mathcal N(122;\ 6{,}25)$, стандартное отклонение $2{,}5$. Предел 2 — пример теоремы Бернштейна–фон Мизеса: при большом $n$ апостериорное перестаёт зависеть от априорного ([глава 9](../mle-consistency/#5-байесовская-оценка-теорема-бернштейнафон-мизеса)).

## 3. Неизвестная дисперсия при известном среднем: обратное χ²

<!-- sym: v -->
Насколько ошибается прибор? Измерим пять раз эталонный образец с известным уровнем $\theta=150$ г/л. В этом разделе $\boldsymbol y$ — показания эталона:

$$
\boldsymbol y=(146,\ 153,\ 149,\ 157,\ 145),\qquad y_i-150=(-4,\ 3,\ -1,\ 7,\ -5).
$$

Теперь неизвестна только $\sigma^2$, и правдоподобие — функция $\sigma^2$:

$$
p(\boldsymbol y\mid\sigma^2)=\prod_{i=1}^n\frac1{\sqrt{2\pi\sigma^2}}\,e^{-\frac{(y_i-\theta)^2}{2\sigma^2}}\propto(\sigma^2)^{-n/2}\exp\Big(-\frac{nv}{2\sigma^2}\Big),\qquad v=\frac1n\sum_{i=1}^n(y_i-\theta)^2 .
$$

Данные входят только через $v$, средний квадрат отклонения от известного среднего, — достаточную статистику. У эталона $v=\frac{16+9+1+49+25}5=20$.

<figure markdown>
<iframe class="widget" data-src="widgets/plots.html" data-mode="invchi2" data-zoom="1.05"></iframe>
<figcaption>Рис. 3.1. Дисперсия ошибки прибора по пяти показаниям эталона, в масштабе: априорное распределение, правдоподобие (отмасштабировано до площади 1) и апостериорное распределение $\sigma^2$.</figcaption>
</figure>

Правдоподобие — степень $\sigma^2$, умноженная на $e^{-b/\sigma^2}$ с $b>0$ (рис. 3.1). Произведение двух таких функций снова такое же: показатели степени складываются, $b$ тоже. Сопряжённое априорное ищем среди плотностей этого вида.

<div class="blk def" id="def-invgamma" markdown>
**Определение 3.1** (обратное гамма-распределение, inverse gamma distribution). Пусть $\alpha>0$, $\beta>0$. Распределение с плотностью

$$
f(x)=\frac{\beta^\alpha}{\Gamma(\alpha)}\,x^{-(\alpha+1)}e^{-\beta/x}\quad\text{при }x>0
$$

называют **обратным гамма-распределением** $\text{Inv-Gamma}(\alpha,\beta)$. Это распределение $1/X$, где $X$ — гамма-величина с формой $\alpha$ и масштабом $1/\beta$ (замена $x\mapsto1/x$, теорема 4.4 главы 1); среднее $\frac\beta{\alpha-1}$ при $\alpha>1$, мода $\frac\beta{\alpha+1}$.
</div>


<!-- sym: \chi \nu X_1 X_j X_\nu -->
<div class="blk def" id="def-chi2" markdown>
**Определение 3.2** (распределение хи-квадрат, chi-squared distribution). Пусть $X_1,\dots,X_\nu$ независимы, $X_j\sim\mathcal N(0,1)$. Распределение $X_1^2+\dots+X_\nu^2$ называют **хи-квадрат с $\nu$ степенями свободы**, $\chi^2_\nu$. Это гамма-распределение с формой $\nu/2$ и масштабом 2; при нецелом $\nu>0$ этим и определяют $\chi^2_\nu$.
</div>

При $\nu=1$ это распределение $X_1^2$ из [примера 4.9 главы 1](../random-variables/#ex-chi2) — гамма с формой ½ и масштабом 2. Формы независимых гамма-величин с общим масштабом при сложении складываются (проверяется свёрткой, теорема 3.9 главы 2; для целых форм это [теорема 3.10](../distributions/#thm-gamma-sum)), отсюда $\nu/2$.

<!-- sym: \nu_0 \sigma_0 -->
<div class="blk def" id="def-invchi2" markdown>
**Определение 3.3** (масштабированное обратное хи-квадрат, scaled inverse chi-squared). Пусть $\nu_0>0$, $\sigma_0^2>0$, $X\sim\chi^2_{\nu_0}$. Распределение $\nu_0\sigma_0^2/X$ называют **масштабированным обратным хи-квадрат** $\text{Inv-}\chi^2(\nu_0,\sigma_0^2)$; $\nu_0$ — **число степеней свободы**, $\sigma_0^2$ — **масштаб**.
</div>

<div class="blk thm" id="thm-invchi2" markdown>
**Утверждение 3.4** (плотность и моменты). $\text{Inv-}\chi^2(\nu_0,\sigma_0^2)=\text{Inv-Gamma}\big(\frac{\nu_0}2,\frac{\nu_0\sigma_0^2}2\big)$:

$$
p(\sigma^2)\propto(\sigma^2)^{-(\frac{\nu_0}2+1)}\exp\Big(-\frac{\nu_0\sigma_0^2}{2\sigma^2}\Big),
$$

среднее $\frac{\nu_0}{\nu_0-2}\,\sigma_0^2$ при $\nu_0>2$, мода $\frac{\nu_0}{\nu_0+2}\,\sigma_0^2$.

Идея: по теореме 3.14 главы 2 величина $X/(\nu_0\sigma_0^2)$ — гамма с масштабом $2/(\nu_0\sigma_0^2)$; обратная к ней по определению 3.1 имеет $\beta=\nu_0\sigma_0^2/2$.
</div>

<div class="blk thm" id="thm-var-post" markdown>
**Теорема 3.5** (апостериорное распределение дисперсии). Пусть при известном $\theta$ показания $y_i\mid\sigma^2\sim\mathcal N(\theta,\sigma^2)$ независимы, $i=1,\dots,n$, и $\sigma^2\sim\text{Inv-}\chi^2(\nu_0,\sigma_0^2)$. Тогда

$$
\sigma^2\mid\boldsymbol y\sim\text{Inv-}\chi^2\Big(\nu_0+n,\ \frac{\nu_0\sigma_0^2+nv}{\nu_0+n}\Big).
$$

Идея: $(\sigma^2)^{-n/2}e^{-\frac{nv}{2\sigma^2}}\cdot(\sigma^2)^{-(\frac{\nu_0}2+1)}e^{-\frac{\nu_0\sigma_0^2}{2\sigma^2}}=(\sigma^2)^{-(\frac{\nu_0+n}2+1)}e^{-\frac{\nu_0\sigma_0^2+nv}{2\sigma^2}}$ — ядро утверждения 3.4 с $\nu_0+n$ степенями свободы.
</div>

**Априорное ведёт себя как $\nu_0$ воображаемых измерений со средним квадратом отклонения $\sigma_0^2$**: степени свободы складываются как числа измерений, а масштаб — среднее $\sigma_0^2$ и $v$ с весами $\nu_0$ и $n$, как воображаемые броски кнопки в главе 6.

<div class="blk ex" id="ex-calibration" markdown>
**Пример 3.6** (калибровка по эталону). Производитель обещает ошибку около 5 г/л, но уверен в этом так, будто сделал 4 измерения: $\nu_0=4$, $\sigma_0^2=25$. С показаниями эталона ($n=5$, $v=20$):

1. $\nu=\nu_0+n=9$, масштаб $\frac{4\cdot25+5\cdot20}9=\frac{200}9\approx22{,}2$;
2. апостериорное среднее $\frac97\cdot22{,}2\approx28{,}6$, мода $\frac9{11}\cdot22{,}2\approx18{,}2$ (рис. 3.1).
</div>

Апостериорное скошено вправо: пять показаний исключают большие $\sigma^2$ хуже, чем малые. При $\nu_0\to0$ априорное становится несобственным, $p(\sigma^2)\propto1/\sigma^2$, а апостериорное — $\text{Inv-}\chi^2(n,v)$.

## 4. Краевые апостериорные: избавиться от лишнего параметра

Теперь неизвестны и $\theta$, и $\sigma^2$, а данные — четыре показания пациента. Нужен ответ про $\theta$, а $\sigma^2$ мешает.

<!-- sym: \ln -->
**Неинформативное априорное для двух параметров.** $\theta$ и $\ln\sigma^2$ считают независимыми и равномерными на прямой: при смене единиц $\sigma^2$ умножается на число, а логарифм лишь сдвигается. Замена переменной с производной $\frac{d\ln\sigma^2}{d\sigma^2}=\frac1{\sigma^2}$ даёт несобственное априорное

$$
p(\theta,\sigma^2)\propto\frac1{\sigma^2}.
$$

<figure markdown>
<iframe class="widget" data-src="widgets/student.html" data-zoom="1.05"></iframe>
<figcaption>Рис. 4.1. Совместное апостериорное распределение $(\theta,\sigma^2)$ по четырём показаниям пациента и его срезы, в масштабе.</figcaption>
</figure>

<div class="blk thm" id="thm-joint-post" markdown>
**Утверждение 4.1** (совместное апостериорное распределение). Пусть $y_i\mid\theta,\sigma^2\sim\mathcal N(\theta,\sigma^2)$ независимы, $i=1,\dots,n$, и $p(\theta,\sigma^2)\propto1/\sigma^2$. Тогда

$$
p(\theta,\sigma^2\mid\boldsymbol y)\propto(\sigma^2)^{-(\frac n2+1)}\exp\Big(-\frac{(n-1)s^2+n(\bar y-\theta)^2}{2\sigma^2}\Big).
$$

Идея: правдоподобие даёт $(\sigma^2)^{-n/2}$ и сумму квадратов из леммы 2.2, априорное — ещё $(\sigma^2)^{-1}$ (рис. 4.1, шаг 1).
</div>

Апостериорное нормируется, если $n\ge2$ и не все $y_i$ равны; иначе $s^2=0$ и интеграл по $\sigma^2$ расходится.

<!-- sym: \theta_1 \theta_2 -->
<div class="blk def" id="def-marginal-post" markdown>
**Определение 4.2** (мешающий параметр, краевое апостериорное распределение; nuisance parameter, marginal posterior). Пусть параметр — пара $(\theta_1,\theta_2)$, а интересует только $\theta_1$. Тогда $\theta_2$ — **мешающий параметр**, а **краевое апостериорное распределение** $\theta_1$ — краевое распределение совместного апостериорного:

$$
p(\theta_1\mid\boldsymbol y)=\int p(\theta_1,\theta_2\mid\boldsymbol y)\,d\theta_2 .
$$
</div>

У пациента $\theta_1=\theta$, $\theta_2=\sigma^2$. Интеграл по $\theta$ вдоль каждой горизонтали рис. 4.1 даёт краевое распределение $\sigma^2$ (шаг 2); краевое распределение $\theta$ — среднее горизонтальных срезов (шаги 3–4, утверждение 4.3).

<!-- sym: N \theta_2^{(j)} -->
<div class="blk thm" id="thm-marg-mix" markdown>
**Утверждение 4.3** (краевое — среднее условных). Краевое апостериорное — среднее условных плотностей $p(\theta_1\mid\theta_2,\boldsymbol y)$ (срезов, нормированных по $\theta_1$) по $p(\theta_2\mid\boldsymbol y)$:

$$
p(\theta_1\mid\boldsymbol y)=\int p(\theta_1\mid\theta_2,\boldsymbol y)\,p(\theta_2\mid\boldsymbol y)\,d\theta_2\approx\frac1N\sum_{j=1}^Np\big(\theta_1\mid\theta_2^{(j)},\boldsymbol y\big),
$$

где $\theta_2^{(1)},\dots,\theta_2^{(N)}$ — независимые розыгрыши из $p(\theta_2\mid\boldsymbol y)$.

Идея: совместная плотность — условная, умноженная на краевую; интеграл — математическое ожидание по $\theta_2$, а его по закону больших чисел приближает среднее по розыгрышам (рис. 4.1, шаги 3–4).
</div>

Такое приближение называют методом Монте-Карло (Monte Carlo); его разбирает [глава 14](../monte-carlo-methods/).

## 5. Распределение Стьюдента: краевое апостериорное среднего

### Краевое апостериорное дисперсии

<div class="blk thm" id="thm-sigma-marg" markdown>
**Теорема 5.1** (краевое апостериорное распределение дисперсии). В условиях утверждения 4.1 $\sigma^2\mid\boldsymbol y\sim\text{Inv-}\chi^2(n-1,\ s^2)$.

Идея: гауссов интеграл $\int e^{-\frac{n(\bar y-\theta)^2}{2\sigma^2}}d\theta=\sqrt{2\pi\sigma^2/n}$ поднимает показатель степени на $\frac12$: $-\big(\frac n2+1\big)+\frac12=-\big(\frac{n-1}2+1\big)$. Остаётся ядро утверждения 3.4 с $\nu_0=n-1$, $\sigma_0^2=s^2$.
</div>

Это ответ раздела 3 при $\nu_0\to0$, но с $n-1$ степенями свободы и $s^2$ вместо $n$ и $v$: одна степень свободы ушла на оценку среднего через $\bar y$. У пациента $\text{Inv-}\chi^2(3;\ 24{,}7)$: мода $14{,}8$, медиана $31{,}3$ (рис. 4.1, шаг 2).

### Условное апостериорное среднего

<div class="blk thm" id="thm-theta-cond" markdown>
**Теорема 5.2** (условное апостериорное распределение среднего). В условиях утверждения 4.1 $\theta\mid\sigma^2,\boldsymbol y\sim\mathcal N\big(\bar y,\ \sigma^2/n\big)$.

Идея: при делении совместной плотности на краевую из теоремы 5.1 остаётся только множитель $\exp\big(-\frac{n(\bar y-\theta)^2}{2\sigma^2}\big)$.
</div>

При известной $\sigma^2$ это ответ раздела 2 с плоским априорным. Розыгрыш по утверждению 4.3 идёт в два шага: $\sigma^2\sim\text{Inv-}\chi^2(n-1,s^2)$, затем $\theta\mid\sigma^2\sim\mathcal N(\bar y,\sigma^2/n)$. Оценка на рис. 4.1 (шаг 4) — среднее $N=200$ таких нормальных плотностей.

### Краевое апостериорное среднего: распределение Стьюдента

Какое распределение у этого среднего (рис. 5.1)?

<figure markdown>
<iframe class="widget" data-src="widgets/student.html" data-mode="t" data-zoom="1.05"></iframe>
<figcaption>Рис. 5.1. Апостериорное распределение $\theta$ при неизвестной и при известной $\sigma$, в масштабе; точки — оценка Монте-Карло с рис. 4.1, скобки — 95-процентные интервалы.</figcaption>
</figure>

<!-- sym: T V t_\nu t -->
<!-- sym: ^c -->
<div class="blk def" id="def-student" markdown>
**Определение 5.3** (распределение Стьюдента, Student's t-distribution). Пусть $X\sim\mathcal N(0,1)$ и $V\sim\chi^2_\nu$ независимы. Распределение $T=\frac X{\sqrt{V/\nu}}$ называют **распределением Стьюдента с $\nu$ степенями свободы**, $t_\nu$. Его плотность

$$
t_\nu(x)=\frac{\Gamma\big(\frac{\nu+1}2\big)}{\sqrt{\pi\nu}\,\Gamma\big(\frac\nu2\big)}\Big(1+\frac{x^2}\nu\Big)^{-\frac{\nu+1}2}.
$$

Распределение $m+cT$ с числами $m$ и $c>0$ обозначают $t_\nu(m,c)$: $m$ — сдвиг, $c$ — масштаб; $c$ стоит на месте стандартного отклонения, а не дисперсии.
</div>

При $\nu\to\infty$ отношение $V/\nu\to1$ по закону больших чисел, и $t_\nu$ приближается к $\mathcal N(0,1)$. При любом $\nu$ хвосты убывают степенно, как $|x|^{-(\nu+1)}$, тем медленнее, чем меньше $\nu$.

<div class="blk thm" id="thm-student-post" markdown>
**Теорема 5.4** (краевое апостериорное распределение среднего). В условиях утверждения 4.1

$$
\theta\mid\boldsymbol y\sim t_{n-1}\Big(\bar y,\ \frac s{\sqrt n}\Big),\qquad\text{то есть}\qquad \frac{\theta-\bar y}{s/\sqrt n}\ \Big|\ \boldsymbol y\sim t_{n-1}.
$$

Идея: по двухшаговой схеме $\theta=\bar y+\frac\sigma{\sqrt n}X$ с $X\sim\mathcal N(0,1)$, не зависящей от $\sigma^2$, а по теореме 5.1 $\sigma^2=\frac{(n-1)s^2}V$ с $V\sim\chi^2_{n-1}$. Поэтому $\frac{\theta-\bar y}{s/\sqrt n}=\frac\sigma sX=\frac X{\sqrt{V/(n-1)}}$.
<details class="proof" markdown><summary>Доказательство прямым интегрированием</summary>
<!-- sym: A z -->
Обозначим $A=(n-1)s^2+n(\theta-\bar y)^2$. По утверждению 4.1 $p(\theta\mid\boldsymbol y)\propto\int_0^\infty(\sigma^2)^{-(\frac n2+1)}e^{-\frac A{2\sigma^2}}\,d\sigma^2$. Замена $z=\frac A{2\sigma^2}$, $d\sigma^2=-\frac A{2z^2}dz$ (минус уходит при перестановке пределов):

$$
\int_0^\infty\Big(\frac{2z}A\Big)^{\frac n2+1}e^{-z}\,\frac A{2z^2}\,dz=\Big(\frac2A\Big)^{\frac n2}\Gamma\Big(\frac n2\Big)\propto A^{-\frac n2}\propto\Big(1+\frac{n(\theta-\bar y)^2}{(n-1)s^2}\Big)^{-\frac n2}.
$$

При $\nu=n-1$ и $x=\frac{\theta-\bar y}{s/\sqrt n}$ это $\big(1+\frac{x^2}\nu\big)^{-\frac{\nu+1}2}$ — ядро $t_{n-1}$. ∎
</details>
</div>

**Распределение Стьюдента — смесь нормальных плотностей $\mathcal N(\bar y,\sigma^2/n)$ по апостериорному распределению $\sigma^2$**; плотности с большими $\sigma^2$ дают тяжёлые хвосты.

<div class="blk ex" id="ex-student" markdown>
**Пример 5.5** (гемоглобин при неизвестной $\sigma$). $n=4$, $\bar y=122$, $s\approx4{,}97$, поэтому $\theta\mid\boldsymbol y\sim t_3(122;\ 2{,}48)$.

1. 95-процентный интервал: $122\pm3{,}18\cdot2{,}48=[114{,}1;\ 129{,}9]$, где $3{,}18$ — квантиль уровня $0{,}975$ распределения $t_3$.
2. При известной $\sigma=5$: $\mathcal N(122;\ 6{,}25)$ и $122\pm1{,}96\cdot2{,}5=[117{,}1;\ 126{,}9]$.
3. $P(\theta>130\mid\boldsymbol y)$: $0{,}024$ против $0{,}0007$ (рис. 5.1).

При неизвестной $\sigma$ интервал шире в 1,6 раза, а $P(\theta>130\mid\boldsymbol y)$ больше в 30 с лишним раз.
</div>

### Сравнение с классической статистикой

<div class="blk rem" id="rem-classical" markdown>
**Замечание 5.6** (байесовский и классический интервалы). В классической статистике $\frac{\bar y-\theta}{s/\sqrt n}\,\big|\,\theta,\sigma^2\sim t_{n-1}$. Формула та же, что в теореме 5.4, но там случайно $\theta$, а здесь $\theta$ и $\sigma^2$ — числа и случайна выборка. Поэтому байесовский 95-процентный интервал численно равен классическому доверительному $\bar y\pm t_{n-1;\,0{,}975}\,s/\sqrt n$, а смысл у них разный ([раздел 1 главы 9](../mle-consistency/#1-две-точки-зрения-на-параметр)).
</div>

### Апостериорное предсказательное

<div class="blk thm" id="thm-student-pred" markdown>
**Теорема 5.7** (апостериорное предсказательное распределение). Пусть в условиях утверждения 4.1 новое показание $\tilde y\mid\theta,\sigma^2\sim\mathcal N(\theta,\sigma^2)$ не зависит от $\boldsymbol y$ при данных $\theta,\sigma^2$. Тогда

$$
\tilde y\mid\boldsymbol y\sim t_{n-1}\Big(\bar y,\ s\sqrt{1+\tfrac1n}\Big).
$$

Идея: при данном $\sigma^2$ по теореме 5.2 и следствию 1.3 $\tilde y\sim\mathcal N\big(\bar y,\ \sigma^2(1+\frac1n)\big)$; дальше рассуждение теоремы 5.4 с множителем $\sqrt{1+\frac1n}$.
</div>

Квадрат масштаба $s^2+s^2/n$: $s^2$ отвечает за ошибку прибора, $s^2/n$ — за апостериорную неопределённость $\theta$, как $\sigma^2$ и $U^2$ в теореме 1.7. У пациента масштаб $4{,}97\cdot\sqrt{1{,}25}\approx5{,}55$, и 95-процентный интервал для следующего показания $122\pm3{,}18\cdot5{,}55=[104{,}3;\ 139{,}7]$.

## 6. Экспоненциальное семейство: откуда сопряжённые пары

Бета-распределение для кнопки, нормальное для среднего и обратное хи-квадрат для дисперсии обновляются одинаково: к параметрам априорного прибавляется статистика данных (рис. 6.1). Почему?

<figure markdown>
<iframe class="widget" data-src="widgets/expfam.html" data-zoom="1.05"></iframe>
<figcaption>Рис. 6.1. Три сопряжённые пары курса: параметры апостериорного — сумма параметров априорного и статистики данных. Числа — из главы 6 (кнопка) и примеров 2.4 и 3.6.</figcaption>
</figure>

<!-- sym: \eta \psi h s(D) -->
<div class="blk def" id="def-expfam" markdown>
**Определение 6.1** (экспоненциальное семейство, exponential family). Семейство распределений $p(D\mid\boldsymbol\eta)$ называют **экспоненциальным**, если

$$
p(D\mid\boldsymbol\eta)=h(D)\exp\big(\boldsymbol\eta^T\boldsymbol s(D)-\psi(\boldsymbol\eta)\big),
$$

где $\boldsymbol\eta$ — **естественный параметр** (natural parameter), $\boldsymbol s(D)$ — статистика данных, $h(D)\ge0$ от $\boldsymbol\eta$ не зависит, а $\psi(\boldsymbol\eta)$ нормирует плотность по $D$.
</div>

Данные входят в множитель, зависящий от $\boldsymbol\eta$, только через $\boldsymbol s(D)$, поэтому $\boldsymbol s(D)$ — достаточная статистика.

<!-- sym: q n_h n_t -->
<div class="blk ex" id="ex-expfam-tack" markdown>
**Пример 6.2** (броски кнопки). Вероятность «головы» $q$ (в главе 6 — $\theta$); в серии $D$ из $n$ бросков $n_h$ «голов» и $n_t$ «хвостов»:

$$
q^{n_h}(1-q)^{n_t}=\exp\Big(n_h\ln\frac q{1-q}+n\ln(1-q)\Big):\qquad \eta=\ln\frac q{1-q},\quad s(D)=n_h,\quad\psi(\eta)=n\ln(1+e^\eta).
$$

Здесь $\psi$ записана на всю серию из $n$ бросков; на один бросок она равна $\ln(1+e^\eta)$. Естественный параметр — логарифм шансов (логит).
</div>

<div class="blk ex" id="ex-expfam-normal" markdown>
**Пример 6.3** (нормальное с известной $\sigma^2$). Раскроем квадрат в $\prod_i\mathcal N(y_i;\theta,\sigma^2)$:

$$
(2\pi\sigma^2)^{-\frac n2}e^{-\frac{\sum_iy_i^2}{2\sigma^2}}\cdot\exp\Big(\theta\,\frac{\sum_iy_i}{\sigma^2}-\frac{n\theta^2}{2\sigma^2}\Big):\qquad \eta=\theta,\quad s(D)=\frac{\sum_iy_i}{\sigma^2},\quad\psi(\eta)=\frac{n\eta^2}{2\sigma^2}.
$$
</div>

<!-- sym: \gamma -->
<div class="blk thm" id="thm-expfam-conj" markdown>
**Теорема 6.4** (сопряжённое априорное для экспоненциального семейства). Если $p(\boldsymbol\eta)\propto\exp\big(\boldsymbol\eta^T\boldsymbol\alpha-\gamma\,\psi(\boldsymbol\eta)\big)$ с гиперпараметрами $\boldsymbol\alpha$ и $\gamma$, то

$$
p(\boldsymbol\eta\mid D)\propto\exp\big(\boldsymbol\eta^T(\boldsymbol\alpha+\boldsymbol s(D))-(\gamma+1)\,\psi(\boldsymbol\eta)\big).
$$

Идея: показатели экспонент правдоподобия и априорного складываются, $h(D)$ сокращается при нормировке.
</div>

**Обновление — «гиперпараметры плюс достаточная статистика»**: $\boldsymbol\alpha$ накапливает статистики, а $\gamma$ считает учтённые наборы данных, включая воображаемые. Если $\psi$ записана на одно наблюдение, то для $n$ независимых наблюдений статистики складываются, а $\gamma\to\gamma+n$.

<div class="blk ex" id="ex-expfam-check" markdown>
**Пример 6.5** (проверка на известных парах).

1. **Нормальное среднее** ($\psi$ на весь набор из $n$ показаний). Априорное $\exp\big(\theta\alpha-\gamma\frac{n\theta^2}{2\sigma^2}\big)$ — нормальное с точностью $\frac1{\tau^2}=\frac{\gamma n}{\sigma^2}$ и $\frac\mu{\tau^2}=\alpha$. После обновления точность $\frac{(\gamma+1)n}{\sigma^2}=\frac1{\tau^2}+\frac n{\sigma^2}$, а $\alpha+\frac{\sum_iy_i}{\sigma^2}=\frac\mu{\tau^2}+\frac{n\bar y}{\sigma^2}$ — это теорема 2.3; у пациента $M\approx123{,}06$, как в примере 2.4 (рис. 6.1).
2. **Кнопка** ($\psi$ на один бросок). Априорное $e^{\eta\alpha}(1+e^\eta)^{-\gamma}$ после замены $\eta=\ln\frac q{1-q}$ (производная $\frac1{q(1-q)}$) пропорционально $q^{\alpha-1}(1-q)^{\gamma-\alpha-1}$ — это $\text{Beta}(\alpha,\gamma-\alpha)$, и обновление даёт $\text{Beta}(\alpha+n_h,\ \gamma-\alpha+n_t)$, как в [теореме 4.1 главы 6](../bayesian-inference/#thm-beta-post).
</div>

**Таблица 6.1.** Члены экспоненциального семейства в курсе и их сопряжённые априорные.

| Правдоподобие | Достаточная статистика | Сопряжённое априорное | Где |
|---|---|---|---|
| биномиальное | $n_h$ | бета | [теорема 4.1 главы 6](../bayesian-inference/#thm-beta-post) |
| мультиномиальное | счётчики исходов | Дирихле | [теорема 7.2 главы 6](../bayesian-inference/#thm-dir-post) |
| пуассоновское | сумма счётчиков | гамма | [теорема 3.1 главы 7](../bayes-conjugate/#thm-gamma-post) |
| нормальное, известная $\sigma^2$ | $\sum_iy_i/\sigma^2$ | нормальное | [теорема 2.3](#thm-nn-n) |
| нормальное, известное $\theta$ | $\sum_i(y_i-\theta)^2$ | $\text{Inv-}\chi^2$ ($\eta=-\frac1{2\sigma^2}$) | [теорема 3.5](#thm-var-post) |


## Термины
| Термин | English | Где введён |
|---|---|---|
| нормально-нормальная модель, гиперпараметры | normal–normal model, hyperparameters | [опр. 1.1](#def-normal-normal) |
| точность | precision | [опр. 1.4](#def-precision) |
| выборочное среднее, выборочная дисперсия | sample mean, sample variance | [опр. 2.1](#def-sample-stats) |
| неинформативное, несобственное априорное | noninformative, improper prior | [опр. 2.6](#def-improper) |
| обратное гамма-распределение | inverse gamma distribution | [опр. 3.1](#def-invgamma) |
| хи-квадрат | chi-squared distribution | [опр. 3.2](#def-chi2) |
| масштабированное обратное хи-квадрат | scaled inverse chi-squared | [опр. 3.3](#def-invchi2) |
| мешающий параметр, краевое апостериорное | nuisance parameter, marginal posterior | [опр. 4.2](#def-marginal-post) |
| распределение Стьюдента | Student's t-distribution | [опр. 5.3](#def-student) |
| экспоненциальное семейство, естественный параметр | exponential family, natural parameter | [опр. 6.1](#def-expfam) |

## Обозначения лекции

| Объект | На лекции | Здесь |
|---|---|---|
| названия | КФП, апр-ФПВ, пост-ФПВ, пост-ПФПВ | краевое правдоподобие, априорное, апостериорное, предсказательное |
| модель | «смесь нормальных распределений» | $p(y)$ — смесь $\mathcal N(\theta,\sigma^2)$ по $\theta$ (теорема 1.2) |
| статистики | $(\bar y,s^2)$ — «достаточные статистики» | для $\theta$ при известной $\sigma^2$ достаточно $\bar y$; пара нужна для $(\theta,\sigma^2)$ (утверждение 4.1) |
| одно показание | лишний множитель $\exp\big(-\frac{\mu^2}{2\tau^2}\big)$ в апостериорном | остаток целиком уходит в $p(y)$ (теорема 1.2); под $\propto$ ответ тот же |
| обратное хи-квадрат | $\nu_0\sigma_0/X$, $\exp\big(-\frac{\nu_0\sigma_0}{2\sigma^2}\big)$; интеграл по $\sigma^2$ от $-\infty$ | $\sigma_0^2$ вместо $\sigma_0$; интеграл от 0 |
| $t_{n-1}(\bar y,s/\sqrt n)$ | «нецентрированное распределение Стьюдента» | сдвинутое и масштабированное; нецентральное (noncentral t) — другое распределение |
| экспоненциальное семейство | естественный параметр $\boldsymbol\theta$, $\psi$ на весь набор $D$ | $\boldsymbol\eta$, чтобы не путать со средним $\theta$ |

## Что дальше

[Глава 9](../mle-consistency/): почему при большом $n$ апостериорное сосредотачивается около оценки максимального правдоподобия. [Глава 14](../monte-carlo-methods/): метод Монте-Карло. [Глава 15](../mcmc/): розыгрыш совместного апостериорного гемоглобина по срезам раздела 5.

## Источники

Курс «Стохастические модели и методы Монте-Карло» (НИУ ВШЭ, А. Д. Неверов), лекция 3, слайды 17–30; A. Gelman et al., *Bayesian Data Analysis*, 3rd ed., главы 2–3. Пример с гемоглобином, розыгрыши Монте-Карло и выкладки, которых нет на слайдах, — собственные.

---
**Закрывает билеты:** 9.2, 10.2, 11.2, 13.2 · **Задачи КР:** —

**← Назад:** [7. Байес для параметра: Beta и Gamma](../bayes-conjugate/) · **Дальше →:** [9. Оценка максимального правдоподобия: состоятельность](../mle-consistency/)
