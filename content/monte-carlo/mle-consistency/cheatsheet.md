## 1. Две точки зрения на параметр

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 1.1](notes/#def-estimator) **Оценка**

$\hat\theta(D)$ — функция от данных, её значение принимают за приближение $\theta$

если данные порождены $P(D\mid\theta_0)$, оценка — случайная величина; среднее и дисперсия по всем данным — $E_{\theta_0}(\hat\theta)$, $\mathrm{Var}_{\theta_0}(\hat\theta)$
</div>

<div class="cl-c def" markdown>
[опр. 1.3](notes/#def-bias-mse) **Смещение и среднеквадратическая ошибка**

$b(\hat\theta)=E_{\theta_0}(\hat\theta)-\theta_0$, $\ \text{MSE}(\hat\theta)=E_{\theta_0}\big[(\hat\theta-\theta_0)^2\big]$

несмещённая: $b(\hat\theta)=0$ при любом $\theta_0$
</div>

<div class="cl-c thm" markdown>
[утв. 1.4](notes/#thm-mse) **Разложение MSE**

$\text{MSE}(\hat\theta)=\mathrm{Var}_{\theta_0}(\hat\theta)+b^2(\hat\theta)$
</div>

<div class="cl-c ex" markdown>
[пр. 1.5](notes/#ex-two-estimators) **Байесовская оценка кнопки как оценка**

$\tilde\theta=\dfrac{n_h+2}{14}$ — среднее $\text{Beta}(2+n_h,\,2+n_t)$, $\ n=10$

при $\theta_0=0{,}3$: смещение $\frac2{35}\approx0{,}057$, дисперсия $\frac3{280}\approx0{,}0107$, MSE $\frac{137}{9800}\approx0{,}0140<0{,}021$ у $n_h/10$; точнее частоты лишь при $\theta_0$ между $\frac{1-\sqrt{3/8}}2\approx0{,}19$ и $\frac{1+\sqrt{3/8}}2\approx0{,}81$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-two-estimators) **MSE равна дисперсии только у несмещённой оценки**

у $\tilde\theta$ дисперсия $0{,}0107$, а MSE $0{,}0140$

утверждение 1.4: $\text{MSE}=\mathrm{Var}+b^2$
</div>

</div>

## 2. Оценка максимального правдоподобия

[билет 15.2](../ticket-cards/#q-15-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 2.1](notes/#def-mle) **ОМП и логарифм правдоподобия**

$\hat\theta_{\text{ML}}(D)=\arg\max_\theta P(D\mid\theta)$, $\ \ell(\theta)=\ln P(D\mid\theta)$

считаем, что точка максимума существует и единственна; для независимых $D_n=(x_1,\dots,x_n)$: $\ell(\theta)=\sum_{i=1}^n\ln p(x_i\mid\theta)$ и $\hat\theta_{\text{ML}}=\arg\max_\theta\ell(\theta)$
</div>

<div class="cl-c ex" markdown>
[пр. 2.2](notes/#ex-mle-tack) **ОМП кнопки**

$\ell(\theta)=n_h\ln\theta+n_t\ln(1-\theta)$, $\ \hat\theta_{\text{ML}}=n_h/n$

$n=n_h+n_t$; при $n_h=0$ или $n_t=0$ максимум на краю, снова $n_h/n$
</div>

<div class="cl-c ex" markdown>
[пр. 2.3](notes/#ex-mle-pois) **ОМП интенсивности Пуассона**

$\ell(\lambda)=\sum_i\big(x_i\ln\lambda-\lambda-\ln x_i!\big)$, $\ \hat\lambda_{\text{ML}}=\bar x=\dfrac1n\sum_ix_i$

$x_1,\dots,x_n$ независимы, $x_i\sim\text{Pois}(\lambda)$; если все $x_i=0$, максимум в $\lambda=0=\bar x$
</div>

<div class="cl-c ex" markdown>
[пр. 2.4](notes/#ex-mle-normal) **ОМП нормальной модели**

$\hat\theta_{\text{ML}}=\bar y$, $\ \hat\sigma^2_{\text{ML}}=\dfrac1n\sum_i(y_i-\bar y)^2=\dfrac{n-1}n\,s^2$

$y_i\sim\mathcal N(\theta,\sigma^2)$ независимы, оба параметра неизвестны; $\ell=-\frac n2\ln(2\pi\sigma^2)-\frac{(n-1)s^2+n(\bar y-\theta)^2}{2\sigma^2}$; $\hat\sigma^2_{\text{ML}}$ смещена, $E\big(\hat\sigma^2_{\text{ML}}\big)=\frac{n-1}n\sigma^2$; $s^2$ несмещена
</div>

<div class="cl-c thm" markdown>
[утв. 2.5](notes/#thm-invariance) **Инвариантность ОМП**

ОМП $\eta=g(\theta)$ равна $g\big(\hat\theta_{\text{ML}}\big)$

$g$ взаимно однозначна; несмещённость так не переносится: $s^2$ несмещена, но $E(s)<\sigma$
</div>

</div>

## 3. Состоятельность и закон больших чисел

[билет 15.2](../ticket-cards/#q-15-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 3.1](notes/#def-consistent) **Сходимость по вероятности, состоятельная оценка**

$Z_n\to a$ по вероятности: $\lim_{n\to\infty}P\big(|Z_n-a|>\epsilon\big)=0$ для любого $\epsilon>0$

оценка состоятельна, если при любом $\theta_0$ значения $\hat\theta(D_n)$ по $n$ независимым наблюдениям из $p(x\mid\theta_0)$ сходятся по вероятности к $\theta_0$
</div>

<div class="cl-c thm" markdown>
[теор. 3.2](notes/#thm-chebyshev) **Неравенство Чебышёва**

$P\big(|Z-E(Z)|>\epsilon\big)\le\dfrac{\mathrm{Var}(Z)}{\epsilon^2}$

дисперсия $Z$ конечна, $\epsilon>0$
</div>

<div class="cl-c thm" markdown>
[теор. 3.3](notes/#thm-lln) **Закон больших чисел**

$\bar X_n=\frac1n\sum_{i=1}^nX_i\to\mu$ по вероятности

$X_1,X_2,\dots$ независимы и одинаково распределены, $E(X_i)=\mu$, дисперсия $\sigma^2$ конечна; $P\big(|\bar X_n-\mu|>\epsilon\big)\le\frac{\sigma^2}{n\epsilon^2}$
</div>

<div class="cl-c thm" markdown>
[теор. 3.5](notes/#thm-slln) **Усиленный закон больших чисел**

$P\big(\lim_{n\to\infty}\bar X_n=\mu\big)=1$

$X_1,X_2,\dots$ независимы, одинаково распределены, $E(X_i)=\mu$ конечно (конечной дисперсии не нужно); сходимость с вероятностью 1 (почти наверное) сильнее сходимости по вероятности, обратное неверно
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-slln) **Несмещённая оценка может быть несостоятельной**

$\hat\theta=X_1$ (первый бросок): среднее $\theta_0$, но при $\theta_0=0{,}3$ и $\epsilon<0{,}3$ промах с вероятностью 1 при любом $n$

смещение — свойство при фиксированном $n$, состоятельность — при $n\to\infty$; $\hat\sigma^2_{\text{ML}}$ смещена, но состоятельна
</div>

</div>

## 4. Дивергенция Кульбака–Лейблера

[билет 15.2](../ticket-cards/#q-15-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 4.1](notes/#def-kl) **Дивергенция Кульбака–Лейблера**

$D_{\mathrm{KL}}(P\,\|\,Q)=\sum_xP(x)\ln\dfrac{P(x)}{Q(x)}=E_P\Big(\ln\dfrac{P(X)}{Q(X)}\Big)$

$P$ и $Q$ на одном множестве исходов; для плотностей — интеграл; слагаемые с $P(x)=0$ нулевые; если $Q(x)=0<P(x)$ хотя бы в одной точке, $D_{\mathrm{KL}}=+\infty$; первым стоит распределение, по которому усредняют
</div>

<div class="cl-c thm" markdown>
[лемма 4.3](notes/#lem-log) **Логарифм ниже касательной**

$\ln z\le z-1$

при $z>0$, равенство только при $z=1$
</div>

<div class="cl-c thm" markdown>
[теор. 4.4](notes/#thm-kl) **Свойства дивергенции**

$D_{\mathrm{KL}}(P\,\|\,Q)\ge0$; $\ D_{\mathrm{KL}}(P\,\|\,Q)=0\iff P=Q$
</div>

<div class="cl-c rem" markdown>
[зам. 4.5](notes/#rem-kl) **Дивергенция — не расстояние**

несимметрична: для района $D_{\mathrm{KL}}(Q\,\|\,P)\approx0{,}213\ne0{,}401=D_{\mathrm{KL}}(P\,\|\,Q)$

$P=\text{NB}(2,\frac13)$, $Q=\text{Pois}(4)$; опасны нули модели: $Q(11)=0<P(11)$ даёт бесконечную дивергенцию
</div>

</div>

## 5. Состоятельность ОМП и неверная модель

[билет 15.2](../ticket-cards/#q-15-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 5.1](notes/#def-model) **Истинное распределение, модель, верная модель**

$x_1,\dots,x_n$ независимы с одним неизвестным $p^*(x)$; модель — семейство $p(x\mid\theta)$

модель верна, если $p^*=p(\cdot\mid\theta_0)$ при некотором $\theta_0$, иначе неверна (misspecified)
</div>

<div class="cl-c thm" markdown>
[теор. 5.2](notes/#thm-mle-consistency) **Состоятельность ОМП**

$\hat\theta_{\text{ML}}(D_n)\to\theta^*=\arg\min_\theta D_{\mathrm{KL}}\big(p^*\,\|\,p(\cdot\mid\theta)\big)$ с вероятностью 1 при $n\to\infty$

$x_1,x_2,\dots$ независимы и одинаково распределены по $p^*$, модель удовлетворяет условиям регулярности (зам. 5.3); $\theta^*$ — параметр ближайшего к $p^*$ распределения модели, не истинное значение; $\theta^*=\theta_0$ только при верной модели (след. 5.5)
</div>

<div class="cl-c rem" markdown>
[зам. 5.3](notes/#rem-regularity) **Условия регулярности**

переход от сходимости функций к сходимости точек минимума: достаточно равномерной по $\theta$ сходимости и единственной точки минимума предела

условия Вальда: $\ln p(x\mid\theta)$ непрерывен по $\theta$, множество параметров ограничено и замкнуто, $E_{p^*}\big(\sup_\theta|\ln p(x\mid\theta)|\big)<\infty$; для Пуассона ($\lambda\in(0,\infty)$) множество не ограничено, там $\hat\lambda_{\text{ML}}=\bar x\to E_{p^*}(x)$ следует прямо из теоремы 3.5
</div>

<div class="cl-c def" markdown>
[опр. 5.4](notes/#def-identifiable) **Идентифицируемая модель**

$\theta_1\ne\theta_2\Rightarrow p(\cdot\mid\theta_1)\ne p(\cdot\mid\theta_2)$

разные значения параметра задают разные распределения; неидентифицируема, например, модель $x\sim\mathcal N(a+b,\,1)$ с неизвестными $a$, $b$: различима только сумма
</div>

<div class="cl-c thm" markdown>
[след. 5.5](notes/#cor-correct-model) **Верная модель**

$\theta^*=\theta_0$: ОМП сходится к $\theta_0$ с вероятностью 1, оценка состоятельна

модель верна, $p^*=p(\cdot\mid\theta_0)$, и идентифицируема
</div>

<div class="cl-c ex" markdown>
[пр. 5.6](notes/#ex-pois-misspec) **Пуассон для района при неверной модели**

$\lambda^*=E_{p^*}(k)$

при любой истине с конечным средним; для района $\lambda^*=4$, остаток $D_{\mathrm{KL}}\approx0{,}401$ — плата за дисперсию 4 вместо 12
</div>

<div class="cl-c ex" markdown>
[пр. 5.7](notes/#ex-bin2) **Сцепленные кнопки**

$q^*=\dfrac{E_{p^*}(k)}2=\dfrac{0{,}1+2\cdot0{,}4}2=0{,}45$

$p^*=(0{,}5;\ 0{,}1;\ 0{,}4)$ для числа «голов» $k=0,1,2$ в паре; модель $\text{Bin}(2,q)$; ближайшее $\text{Bin}(2;\,0{,}45)=(0{,}3025;\ 0{,}495;\ 0{,}2025)$, дивергенция $\approx0{,}364$
</div>

</div>

## 6. Байесовская оценка: теорема Бернштейна–фон Мизеса

[билет 15.2](../ticket-cards/#q-15-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 6.1](notes/#def-fisher) **Информация Фишера**

$I(\theta)=-E_\theta\Big(\dfrac{\partial^2}{\partial\theta^2}\ln p(X\mid\theta)\Big)$

$E_\theta$ — среднее при $X\sim p(\cdot\mid\theta)$; при условиях регулярности равна $E_\theta\big(\big(\frac{\partial}{\partial\theta}\ln p(X\mid\theta)\big)^2\big)$; для нескольких параметров — матрица
</div>

<div class="cl-c ex" markdown>
[пр. 6.2](notes/#ex-fisher-tack) **Информация Фишера для кнопки**

$I(\theta)=\dfrac1{\theta(1-\theta)}$, $\ -\ell''(\hat\theta)=n\,I(\hat\theta)$

для одного броска $X\in\{0,1\}$; $-\ell''(\hat\theta)=\frac{n}{\hat\theta(1-\hat\theta)}$ — обратная дисперсия нормальной кривой
</div>

<div class="cl-c thm" markdown>
[теор. 6.3](notes/#thm-bvm) **Бернштейна–фон Мизеса**

$\theta\mid D_n\approx\mathcal N\Big(\hat\theta_{\text{ML}},\ \big(n\,I(\hat\theta_{\text{ML}})\big)^{-1}\Big)$ при $n\to\infty$

модель верна, $\theta_0$ — истинное значение, модель регулярна (в частности, $\theta_0$ — внутренняя точка множества параметров, модель идентифицируема, $I(\theta_0)>0$; у кнопки $0<\theta_0<1$), априорная плотность положительна и непрерывна около $\theta_0$; «$\approx$»: наибольшая по множествам разность апостериорной и нормальной вероятностей стремится к нулю по вероятности
</div>

<div class="cl-c thm" markdown>
[след. 6.5](notes/#cor-bvm) **Байесовская оценка при большом $n$**

априорное в пределе не влияет; ширина задаётся $n\,I(\hat\theta_{\text{ML}})\approx n\,I(\theta_0)$

в условиях теоремы 6.3; апостериорное среднее состоятельно, если у априорного конечное среднее (у $\text{Beta}$ — всегда): апостериорное стягивается к $\hat\theta_{\text{ML}}$, а та сходится к $\theta_0$ (след. 5.5)
</div>

<div class="cl-c rem" markdown>
[зам. 6.6](notes/#rem-asymp-normal) **Асимптотическая нормальность ОМП**

$\hat\theta_{\text{ML}}(D_n)\approx\mathcal N\big(\theta_0,(nI(\theta_0))^{-1}\big)$ по всем выборкам

модель верна и регулярна, $n$ велико; стандартная ошибка $1/\sqrt{-\ell''(\hat\theta_{\text{ML}})}$; для кнопки $(nI)^{-1}=\frac{\theta_0(1-\theta_0)}n$ — точная дисперсия частоты
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#rem-asymp-normal) **При неверной модели $(nI)^{-1}$ неверна**

Пуассон для района: $\big(nI(\hat\lambda)\big)^{-1}=\hat\lambda/n=4/n$, а на самом деле $\mathrm{Var}(\bar x)=12/n$

дисперсия наклона $\ell'(4)=\sum_i(x_i/4-1)$ равна $n\cdot12/16$, а не $nI=n/4$; ошибка занижена в $\sqrt3\approx1{,}7$ раза; для среднего её оценивают как $\sqrt{s^2/n}$
</div>

</div>
