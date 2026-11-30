## 1. Одно наблюдение: нормальное среднее с нормальным априорным

[билет 9.2](../ticket-cards/#q-9-2), [билет 10.2](../ticket-cards/#q-10-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 1.1](notes/#def-normal-normal) **Нормально-нормальная модель**

$y\mid\theta\sim\mathcal N(\theta,\sigma^2)$ (правдоподобие), $\ \theta\sim\mathcal N(\mu,\tau^2)$ (априорное)

$\mu$, $\tau>0$, $\sigma>0$ известны; $\mu$ и $\tau$ — гиперпараметры, $\sigma$ — известный параметр правдоподобия
</div>

<div class="cl-c thm" markdown>
[теор. 1.2](notes/#thm-nn-post) **Апостериорное и краевое правдоподобие**

$\theta\mid y\sim\mathcal N(M,U^2)$, $\ \dfrac1{U^2}=\dfrac1{\sigma^2}+\dfrac1{\tau^2}$, $\ M=U^2\Big(\dfrac y{\sigma^2}+\dfrac\mu{\tau^2}\Big)$

$p(y)=\mathcal N(y;\,\mu,\,\sigma^2+\tau^2)$ — краевое правдоподобие; в нормально-нормальной модели; $\mathcal N(y;a,b)$ — плотность $\mathcal N(a,b)$ в точке $y$, второй аргумент — дисперсия
</div>

<div class="cl-c thm" markdown>
[след. 1.3](notes/#cor-normal-sum) **Сумма независимых нормальных**

$X+Z\sim\mathcal N(a_1+a_2,\ b_1+b_2)$

$X\sim\mathcal N(a_1,b_1)$ и $Z\sim\mathcal N(a_2,b_2)$ независимы
</div>

<div class="cl-c def" markdown>
[опр. 1.4](notes/#def-precision) **Точность**

для $\mathcal N(a,b)$ точность равна $1/b$

число, обратное дисперсии
</div>

<div class="cl-c thm" markdown>
[утв. 1.5](notes/#thm-precision-weights) **Точности складываются, среднее взвешивается**

$M=w\,y+(1-w)\,\mu$, $\ w=\dfrac{1/\sigma^2}{1/\sigma^2+1/\tau^2}=\dfrac{\tau^2}{\sigma^2+\tau^2}$

в теореме 1.2 точность апостериорного — сумма точностей показания и априорного; $M$ лежит между $y$ и $\mu$, ближе к более точному, $U<\sigma$ и $U<\tau$
</div>

<div class="cl-c thm" markdown>
[теор. 1.7](notes/#thm-nn-pred) **Апостериорное предсказательное**

$\tilde y\mid y\sim\mathcal N(M,\ \sigma^2+U^2)$

$\tilde y\mid\theta\sim\mathcal N(\theta,\sigma^2)$ и при данном $\theta$ не зависит от $y$; дисперсию ошибки нового показания данные не уменьшают
</div>

</div>

## 2. Несколько наблюдений и неинформативный предел

[билет 9.2](../ticket-cards/#q-9-2), [билет 10.2](../ticket-cards/#q-10-2), [билет 13.2](../ticket-cards/#q-13-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 2.1](notes/#def-sample-stats) **Выборочное среднее и дисперсия**

$\bar y=\dfrac1n\sum_{i=1}^ny_i$, $\ s^2=\dfrac1{n-1}\sum_{i=1}^n(y_i-\bar y)^2$

в знаменателе $s^2$ стоит $n-1$
</div>

<div class="cl-c thm" markdown>
[лемма 2.2](notes/#lem-sumsq) **Разложение суммы квадратов**

$\sum_{i=1}^n(y_i-\theta)^2=(n-1)s^2+n(\bar y-\theta)^2$

при любом $\theta$; от $\theta$ зависит только $n(\bar y-\theta)^2$
</div>

<div class="cl-c thm" markdown>
[теор. 2.3](notes/#thm-nn-n) **Несколько наблюдений**

$\theta\mid\boldsymbol y\sim\mathcal N(M,U^2)$, $\ \dfrac1{U^2}=\dfrac n{\sigma^2}+\dfrac1{\tau^2}$, $\ M=U^2\Big(\dfrac{n\bar y}{\sigma^2}+\dfrac\mu{\tau^2}\Big)$

$\tilde y\mid\boldsymbol y\sim\mathcal N(M,\ \sigma^2+U^2)$; $y_1,\dots,y_n$ при данном $\theta$ независимы, $y_i\mid\theta\sim\mathcal N(\theta,\sigma^2)$, $\theta\sim\mathcal N(\mu,\tau^2)$; каждое показание прибавляет к точности $1/\sigma^2$, $\bar y$ — достаточная статистика для $\theta$
</div>

<div class="cl-c thm" markdown>
[утв. 2.5](notes/#thm-flat-limit) **Два предела к неинформативному**

апостериорное приближается к $\mathcal N(\bar y,\sigma^2/n)$

в теореме 2.3: при $\tau\to\infty$ и фиксированном $n$ имеем $U^2\to\sigma^2/n$, $M\to\bar y$; при $n\to\infty$ и фиксированном $\tau$ имеем $M-\bar y\to0$, $U^2n/\sigma^2\to1$ (вес априорного $\frac{1/\tau^2}{n/\sigma^2+1/\tau^2}\to0$)
</div>

<div class="cl-c def" markdown>
[опр. 2.6](notes/#def-improper) **Неинформативное и несобственное априорное**

несобственное: $p(\theta)\ge0$ с бесконечным интегралом, например $p(\theta)\propto1$

неинформативное — почти не влияет на апостериорное, строгого определения нет; формулу Байеса с несобственным применяют, если апостериорное интегрируемо; $p(\theta)\propto1$ даёт $p(\theta\mid\boldsymbol y)\propto\exp\big(-\frac{n(\bar y-\theta)^2}{2\sigma^2}\big)$
</div>

</div>

## 3. Неизвестная дисперсия при известном среднем: обратное χ²

[билет 11.2](../ticket-cards/#q-11-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 3.1](notes/#def-invgamma) **Обратное гамма-распределение**

$f(x)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}\,x^{-(\alpha+1)}e^{-\beta/x}$ при $x>0$

$\alpha>0$, $\beta>0$; $\text{Inv-Gamma}(\alpha,\beta)$ — распределение $1/X$, $X$ гамма с формой $\alpha$ и масштабом $1/\beta$; среднее $\frac\beta{\alpha-1}$ при $\alpha>1$, мода $\frac\beta{\alpha+1}$
</div>

<div class="cl-c def" markdown>
[опр. 3.2](notes/#def-chi2) **Хи-квадрат**

$\chi^2_\nu$ — распределение $X_1^2+\dots+X_\nu^2$

$X_1,\dots,X_\nu$ независимы, $X_j\sim\mathcal N(0,1)$; это гамма с формой $\nu/2$ и масштабом 2; при нецелом $\nu>0$ этим и определяют $\chi^2_\nu$
</div>

<div class="cl-c def" markdown>
[опр. 3.3](notes/#def-invchi2) **Масштабированное обратное хи-квадрат**

$\text{Inv-}\chi^2(\nu_0,\sigma_0^2)$ — распределение $\nu_0\sigma_0^2/X$, $\ X\sim\chi^2_{\nu_0}$

$\nu_0>0$, $\sigma_0^2>0$; $\nu_0$ — число степеней свободы, $\sigma_0^2$ — масштаб
</div>

<div class="cl-c thm" markdown>
[утв. 3.4](notes/#thm-invchi2) **Плотность и моменты $\text{Inv-}\chi^2$**

$\text{Inv-}\chi^2(\nu_0,\sigma_0^2)=\text{Inv-Gamma}\big(\tfrac{\nu_0}2,\tfrac{\nu_0\sigma_0^2}2\big)$, $\ p(\sigma^2)\propto(\sigma^2)^{-(\frac{\nu_0}2+1)}\exp\Big(-\dfrac{\nu_0\sigma_0^2}{2\sigma^2}\Big)$

среднее $\frac{\nu_0}{\nu_0-2}\,\sigma_0^2$ при $\nu_0>2$, мода $\frac{\nu_0}{\nu_0+2}\,\sigma_0^2$
</div>

<div class="cl-c thm" markdown>
[теор. 3.5](notes/#thm-var-post) **Апостериорное дисперсии**

$\sigma^2\mid\boldsymbol y\sim\text{Inv-}\chi^2\Big(\nu_0+n,\ \dfrac{\nu_0\sigma_0^2+nv}{\nu_0+n}\Big)$

$\theta$ известно, $y_i\mid\sigma^2\sim\mathcal N(\theta,\sigma^2)$ независимы, $\sigma^2\sim\text{Inv-}\chi^2(\nu_0,\sigma_0^2)$; $v=\frac1n\sum_i(y_i-\theta)^2$ — достаточная статистика; априорное — как $\nu_0$ воображаемых измерений со средним квадратом отклонения $\sigma_0^2$; при $\nu_0\to0$ априорное несобственное $p(\sigma^2)\propto1/\sigma^2$, апостериорное $\text{Inv-}\chi^2(n,v)$
</div>

</div>

## 4. Краевые апостериорные: избавиться от лишнего параметра

[билет 13.2](../ticket-cards/#q-13-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. 4.1](notes/#thm-joint-post) **Совместное апостериорное $(\theta,\sigma^2)$**

$p(\theta,\sigma^2\mid\boldsymbol y)\propto(\sigma^2)^{-(\frac n2+1)}\exp\Big(-\dfrac{(n-1)s^2+n(\bar y-\theta)^2}{2\sigma^2}\Big)$

$y_i\mid\theta,\sigma^2\sim\mathcal N(\theta,\sigma^2)$ независимы, $p(\theta,\sigma^2)\propto1/\sigma^2$ (получено, если считать $\theta$ и $\ln\sigma^2$ независимыми и равномерными на прямой); нормируется при $n\ge2$ и не всех равных $y_i$
</div>

<div class="cl-c def" markdown>
[опр. 4.2](notes/#def-marginal-post) **Мешающий параметр, краевое апостериорное**

$p(\theta_1\mid\boldsymbol y)=\int p(\theta_1,\theta_2\mid\boldsymbol y)\,d\theta_2$

параметр — пара $(\theta_1,\theta_2)$, интересует только $\theta_1$; $\theta_2$ — мешающий
</div>

<div class="cl-c thm" markdown>
[утв. 4.3](notes/#thm-marg-mix) **Краевое — среднее условных**

$p(\theta_1\mid\boldsymbol y)=\displaystyle\int p(\theta_1\mid\theta_2,\boldsymbol y)\,p(\theta_2\mid\boldsymbol y)\,d\theta_2\approx\dfrac1N\sum_{j=1}^Np\big(\theta_1\mid\theta_2^{(j)},\boldsymbol y\big)$

$\theta_2^{(1)},\dots,\theta_2^{(N)}$ — независимые розыгрыши из $p(\theta_2\mid\boldsymbol y)$; приближение — метод Монте-Карло
</div>

</div>

## 5. Распределение Стьюдента: краевое апостериорное среднего

[билет 10.2](../ticket-cards/#q-10-2), [билет 11.2](../ticket-cards/#q-11-2), [билет 13.2](../ticket-cards/#q-13-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. 5.1](notes/#thm-sigma-marg) **Краевое апостериорное дисперсии**

$\sigma^2\mid\boldsymbol y\sim\text{Inv-}\chi^2(n-1,\ s^2)$

в условиях утверждения 4.1; $n-1$ степеней свободы, одна ушла на оценку среднего через $\bar y$
</div>

<div class="cl-c thm" markdown>
[теор. 5.2](notes/#thm-theta-cond) **Условное апостериорное среднего**

$\theta\mid\sigma^2,\boldsymbol y\sim\mathcal N\big(\bar y,\ \sigma^2/n\big)$

в условиях утверждения 4.1; розыгрыш в два шага: $\sigma^2\sim\text{Inv-}\chi^2(n-1,s^2)$, затем $\theta\mid\sigma^2$
</div>

<div class="cl-c def" markdown>
[опр. 5.3](notes/#def-student) **Распределение Стьюдента**

$T=\dfrac X{\sqrt{V/\nu}}\sim t_\nu$, $\ t_\nu(x)=\dfrac{\Gamma\big(\frac{\nu+1}2\big)}{\sqrt{\pi\nu}\,\Gamma\big(\frac\nu2\big)}\Big(1+\dfrac{x^2}\nu\Big)^{-\frac{\nu+1}2}$

$X\sim\mathcal N(0,1)$ и $V\sim\chi^2_\nu$ независимы; $t_\nu(m,c)$ — распределение $m+cT$, $c>0$: $m$ — сдвиг, $c$ — масштаб (на месте стандартного отклонения, не дисперсии); при $\nu\to\infty$ $t_\nu\to\mathcal N(0,1)$; хвосты степенные, $|x|^{-(\nu+1)}$
</div>

<div class="cl-c thm" markdown>
[теор. 5.4](notes/#thm-student-post) **Краевое апостериорное среднего**

$\theta\mid\boldsymbol y\sim t_{n-1}\Big(\bar y,\ \dfrac s{\sqrt n}\Big)$, $\ \dfrac{\theta-\bar y}{s/\sqrt n}\ \Big|\ \boldsymbol y\sim t_{n-1}$

в условиях утверждения 4.1; $t$-распределение — смесь $\mathcal N(\bar y,\sigma^2/n)$ по апостериорному распределению $\sigma^2$, большие $\sigma^2$ дают тяжёлые хвосты
</div>

<div class="cl-c rem" markdown>
[зам. 5.6](notes/#rem-classical) **Байесовский и классический интервалы**

$\dfrac{\bar y-\theta}{s/\sqrt n}\,\Big|\,\theta,\sigma^2\sim t_{n-1}$ (классическая статистика)

в теореме 5.4 случайно $\theta$, здесь $\theta$ и $\sigma^2$ — числа и случайна выборка; байесовский 95-процентный интервал численно равен $\bar y\pm t_{n-1;\,0{,}975}\,s/\sqrt n$, смысл разный
</div>

<div class="cl-c thm" markdown>
[теор. 5.7](notes/#thm-student-pred) **Апостериорное предсказательное**

$\tilde y\mid\boldsymbol y\sim t_{n-1}\Big(\bar y,\ s\sqrt{1+\tfrac1n}\Big)$

в условиях утверждения 4.1; $\tilde y\mid\theta,\sigma^2\sim\mathcal N(\theta,\sigma^2)$ не зависит от $\boldsymbol y$ при данных $\theta,\sigma^2$; квадрат масштаба $s^2+s^2/n$
</div>

</div>

## 6. Экспоненциальное семейство: откуда сопряжённые пары

[билет 11.2](../ticket-cards/#q-11-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 6.1](notes/#def-expfam) **Экспоненциальное семейство**

$p(D\mid\boldsymbol\eta)=h(D)\exp\big(\boldsymbol\eta^T\boldsymbol s(D)-\psi(\boldsymbol\eta)\big)$

$\boldsymbol\eta$ — естественный параметр, $\boldsymbol s(D)$ — статистика данных, $h(D)\ge0$ от $\boldsymbol\eta$ не зависит, $\psi(\boldsymbol\eta)$ нормирует плотность по $D$; $\boldsymbol s(D)$ — достаточная статистика
</div>

<div class="cl-c ex" markdown>
[пр. 6.2](notes/#ex-expfam-tack) **Броски кнопки**

$\eta=\ln\dfrac q{1-q}$, $\ s(D)=n_h$, $\ \psi(\eta)=n\ln(1+e^\eta)$

$q$ — вероятность «головы», $D$ — серия из $n$ бросков, $q^{n_h}(1-q)^{n_t}=\exp\big(n_h\ln\frac q{1-q}+n\ln(1-q)\big)$; $\psi$ записана на всю серию, на один бросок $\ln(1+e^\eta)$
</div>

<div class="cl-c ex" markdown>
[пр. 6.3](notes/#ex-expfam-normal) **Нормальное с известной $\sigma^2$**

$\eta=\theta$, $\ s(D)=\dfrac{\sum_iy_i}{\sigma^2}$, $\ \psi(\eta)=\dfrac{n\eta^2}{2\sigma^2}$

$h(D)=(2\pi\sigma^2)^{-\frac n2}e^{-\frac{\sum_iy_i^2}{2\sigma^2}}$
</div>

<div class="cl-c thm" markdown>
[теор. 6.4](notes/#thm-expfam-conj) **Сопряжённое априорное для экспоненциального семейства**

$p(\boldsymbol\eta)\propto\exp\big(\boldsymbol\eta^T\boldsymbol\alpha-\gamma\,\psi(\boldsymbol\eta)\big)\ \Rightarrow\ p(\boldsymbol\eta\mid D)\propto\exp\big(\boldsymbol\eta^T(\boldsymbol\alpha+\boldsymbol s(D))-(\gamma+1)\,\psi(\boldsymbol\eta)\big)$

$\boldsymbol\alpha$, $\gamma$ — гиперпараметры: $\boldsymbol\alpha$ накапливает статистики, $\gamma$ считает учтённые наборы данных; если $\psi$ записана на одно наблюдение, то для $n$ независимых наблюдений статистики складываются, $\gamma\to\gamma+n$
</div>

<div class="cl-c ex" markdown>
[пр. 6.5](notes/#ex-expfam-check) **Проверка на известных парах**

нормальное: $\dfrac1{\tau^2}=\dfrac{\gamma n}{\sigma^2}$, $\ \dfrac\mu{\tau^2}=\alpha$; кнопка: априорное $\text{Beta}(\alpha,\gamma-\alpha)$, апостериорное $\text{Beta}(\alpha+n_h,\ \gamma-\alpha+n_t)$

нормальное среднее ($\psi$ на весь набор из $n$ показаний) — это [теорема 2.3](notes/#thm-nn-n); кнопка ($\psi$ на один бросок) — [теорема 4.1 главы 6](../bayesian-inference/#thm-beta-post)
</div>

<div class="cl-c rem" markdown>
[табл. 6.1](notes/#6-экспоненциальное-семейство-откуда-сопряжённые-пары) **Сопряжённые пары**

правдоподобие: достаточная статистика → сопряжённое априорное

биномиальное: $n_h$ → бета; мультиномиальное: счётчики исходов → Дирихле; пуассоновское: сумма счётчиков → гамма

нормальное, известная $\sigma^2$: $\sum_iy_i/\sigma^2$ → нормальное ([теор. 2.3](notes/#thm-nn-n)); нормальное, известное $\theta$: $\sum_i(y_i-\theta)^2$ → $\text{Inv-}\chi^2$, $\eta=-\frac1{2\sigma^2}$ ([теор. 3.5](notes/#thm-var-post))
</div>

</div>
