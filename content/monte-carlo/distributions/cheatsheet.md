## 1. Схема Бернулли: четыре распределения

[билет 2.1](../ticket-cards/#q-2-1), [билет 4.1](../ticket-cards/#q-4-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 1.1](notes/#def-bern) **Распределение Бернулли**

$P(X=1)=p,\quad P(X=0)=1-p,\quad X\sim\text{Bern}(p)$

$0<p<1$; значение 1 — успех, 0 — неуспех; $p$ — вероятность успеха
</div>

<div class="cl-c thm" markdown>
[теор. 1.2](notes/#thm-bern-moments) **Среднее и дисперсия Бернулли**

$E(X)=p,\qquad \mathrm{Var}(X)=p(1-p)$

если $X\sim\text{Bern}(p)$; среднее равно вероятности успеха
</div>

<div class="cl-c def" markdown>
[опр. 1.3](notes/#def-scheme) **Схема Бернулли**

$X_1,X_2,\dots\sim\text{Bern}(p)$, независимы в совокупности: $P(X_1=x_1,\dots,X_m=x_m)=P(X_1=x_1)\cdots P(X_m=x_m)$

для любого $m$ и любых $x_i\in\{0,1\}$; вероятность любой последовательности из $m$ испытаний — $p$ за каждый успех и $1-p$ за каждый неуспех
</div>

<div class="cl-c def" markdown>
[опр. 1.4](notes/#def-bin) **Биномиальное распределение**

$Y=X_1+\dots+X_n\sim\text{Bin}(n,p)$

число успехов среди первых $n$ испытаний схемы Бернулли с вероятностью успеха $p$; $\text{Bin}(1,p)$ — Бернулли
</div>

<div class="cl-c thm" markdown>
[теор. 1.5](notes/#thm-bin-pmf) **Функция вероятности Bin**

$P(Y=k)=\binom nk\,p^k(1-p)^{n-k},\quad k=0,1,\dots,n$

если $Y\sim\text{Bin}(n,p)$; $\binom nk=\frac{n!}{k!\,(n-k)!}$
</div>

<div class="cl-c thm" markdown>
[теор. 1.6](notes/#thm-bin-moments) **Среднее и дисперсия Bin**

$E(Y)=np,\qquad \mathrm{Var}(Y)=np(1-p)$

если $Y\sim\text{Bin}(n,p)$
</div>

<div class="cl-c ex" markdown>
[пр. 1.7](notes/#ex-bin) **Контакты и район**

$\text{Bin}(5;\,0{,}2)$: $E=1$, $\mathrm{Var}=0{,}8$; $\text{Bin}(2000;\,0{,}002)$: $E=4$, $\mathrm{Var}=3{,}992$

в главе: 5 контактов с вероятностью заражения $0{,}2$; район из 2000 жителей, вероятность заболеть за день $0{,}002$
</div>

<div class="cl-c def" markdown>
[опр. 1.8](notes/#def-geom) **Геометрическое распределение**

$P(Y=k)=p(1-p)^k,\quad k=0,1,2,\dots,\quad Y\sim\text{Geom}(p)$

$Y$ — число неуспехов до первого успеха в схеме Бернулли с вероятностью успеха $p$; первый успех наступает с вероятностью 1
</div>

<div class="cl-c thm" markdown>
[теор. 1.9](notes/#thm-geom-moments) **Среднее и дисперсия Geom**

$E(Y)=\dfrac{1-p}{p},\qquad \mathrm{Var}(Y)=\dfrac{1-p}{p^2}$

если $Y\sim\text{Geom}(p)$; при $p=0{,}2$ в главе: $E=4$, $\mathrm{Var}=20$
</div>

<div class="cl-c def" markdown>
[опр. 1.10](notes/#def-nb) **Отрицательное биномиальное**

$Y\sim\text{NB}(r,p)$

$Y$ — число неуспехов до $r$-го успеха в схеме Бернулли с вероятностью успеха $p$; $r$ — натуральное число
</div>

<div class="cl-c thm" markdown>
[теор. 1.11](notes/#thm-nb-pmf) **Функция вероятности NB**

$P(Y=k)=\binom{k+r-1}{r-1}\,p^r(1-p)^k,\quad k=0,1,2,\dots$

если $Y\sim\text{NB}(r,p)$; последнее из $k+r$ испытаний — $r$-й успех
</div>

<div class="cl-c thm" markdown>
[теор. 1.12](notes/#thm-nb-sum) **NB как сумма геометрических**

$Y=G_1+\dots+G_r,\quad E(Y)=\dfrac{r(1-p)}{p},\quad \mathrm{Var}(Y)=\dfrac{r(1-p)}{p^2}$

$Y\sim\text{NB}(r,p)$; $G_1,\dots,G_r$ — серии неуспехов до $r$-го успеха; они независимы и каждая $\text{Geom}(p)$; при $r=1$ получается $\text{Geom}(p)$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#дисперсия-меньше-или-больше-среднего) **Дисперсия и среднее**

Bin: $\mathrm{Var}(Y)=E(Y)\,(1-p)$ — меньше среднего; NB (в том числе Geom): $\mathrm{Var}(Y)=E(Y)/p$ — больше среднего

меньше среднего — недодисперсия, больше — овердисперсия; $\sigma=\sqrt{\mathrm{Var}}$ — стандартное отклонение
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-geom-moments) **Два «геометрических»**

$Y\sim\text{Geom}(p)$ в главе: $k=0,1,\dots$, $P=p(1-p)^k$; номер первого успеха $Y+1$: $k=1,2,\dots$, $P=p(1-p)^{k-1}$

среднее номера — $\frac1p$ (на 1 больше), дисперсия та же; сначала выяснить, о какой величине речь
</div>

</div>

## 2. Мультиномиальное распределение

[билет 2.1](../ticket-cards/#q-2-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 2.1](notes/#def-mult) **Мультиномиальное распределение**

$(X_1,\dots,X_m)\sim\text{Mult}(n;\,p_1,\dots,p_m)$

$n$ независимых испытаний, в каждом ровно один из $m$ исходов, исход $j$ — с вероятностью $p_j$, $p_1+\dots+p_m=1$; $X_j$ — число испытаний с исходом $j$; $X_1+\dots+X_m=n$; при $m=2$ — $\text{Bin}(n,p_1)$
</div>

<div class="cl-c thm" markdown>
[теор. 2.2](notes/#thm-mult-pmf) **Функция вероятности Mult**

$P(X_1=k_1,\dots,X_m=k_m)=\dfrac{n!}{k_1!\,k_2!\cdots k_m!}\,p_1^{k_1}\cdots p_m^{k_m}$

для целых $k_1,\dots,k_m\ge0$ с $k_1+\dots+k_m=n$
</div>

<div class="cl-c ex" markdown>
[пр. 2.3](notes/#ex-mult) **Тяжесть десяти случаев**

$P(X_1=7,X_2=2,X_3=1)=\dfrac{10!}{7!\,2!\,1!}\,0{,}7^7\cdot0{,}2^2\cdot0{,}1\approx0{,}119$

в главе: $n=10$, вероятности $0{,}7;\ 0{,}2;\ 0{,}1$; последовательностей с таким составом 360
</div>

<div class="cl-c thm" markdown>
[теор. 2.4](notes/#thm-mult-marginal) **Один счётчик Mult**

$X_j\sim\text{Bin}(n,p_j),\quad E(X_j)=np_j,\quad \mathrm{Var}(X_j)=np_j(1-p_j)$

если $(X_1,\dots,X_m)\sim\text{Mult}(n;\,p_1,\dots,p_m)$; исход $j$ — успех, остальные — неуспех
</div>

<div class="cl-c thm" markdown>
[теор. 2.5](notes/#thm-mult-cov) **Ковариация счётчиков**

$\mathrm{Cov}(X_i,X_j)=-np_ip_j$

если $(X_1,\dots,X_m)\sim\text{Mult}(n;\,p_1,\dots,p_m)$ и $i\ne j$; счётчики отрицательно коррелированы; в главе $\mathrm{Cov}(X_1,X_3)=-0{,}7$, $\rho\approx-0{,}51$
</div>

</div>

## 3. Поток событий: распределения Пуассона, показательное и гамма

[билет 2.1](../ticket-cards/#q-2-1), [билет 3.1](../ticket-cards/#q-3-1)

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[подраздел](notes/#распределение-пуассона-число-событий) **Пуассоновский поток**

$\lambda$ — интенсивность: среднее число событий в единицу времени

три предположения: события не наступают одновременно (ординарность); числа событий на непересекающихся промежутках независимы (отсутствие последействия); интенсивность постоянна (стационарность)
</div>

<div class="cl-c def" markdown>
[опр. 3.1](notes/#def-pois) **Распределение Пуассона**

$P(Y=k)=\dfrac{\lambda^ke^{-\lambda}}{k!},\quad k=0,1,2,\dots,\quad Y\sim\text{Pois}(\lambda)$

$\lambda>0$; число событий пуассоновского потока за время $t$: $N_t\sim\text{Pois}(\lambda t)$
</div>

<div class="cl-c thm" markdown>
[теор. 3.2](notes/#thm-pois-limit) **Теорема Пуассона (закон редких событий)**

$P(Y_n=k)\to\dfrac{\lambda^ke^{-\lambda}}{k!}$

$Y_n\sim\text{Bin}(n,p_n)$, $np_n\to\lambda$ при $n\to\infty$; для каждого $k=0,1,2,\dots$; нужно много независимых испытаний с редким успехом
</div>

<div class="cl-c thm" markdown>
[теор. 3.3](notes/#thm-pois-moments) **Среднее и дисперсия Пуассона**

$E(Y)=\mathrm{Var}(Y)=\lambda$

если $Y\sim\text{Pois}(\lambda)$; дисперсия равна среднему — граница между Bin (меньше) и NB (больше)
</div>

<div class="cl-c thm" markdown>
[теор. 3.5](notes/#thm-pois-sum) **Сумма пуассоновских**

$Y_1+Y_2\sim\text{Pois}(\lambda_1+\lambda_2)$

$Y_1\sim\text{Pois}(\lambda_1)$ и $Y_2\sim\text{Pois}(\lambda_2)$ независимы; в главе $\text{Pois}(4)+\text{Pois}(2)=\text{Pois}(6)$
</div>

<div class="cl-c def" markdown>
[опр. 3.6](notes/#def-exp) **Показательное распределение**

$f_T(t)=\lambda e^{-\lambda t}$ при $t\ge0$, $f_T(t)=0$ при $t<0$; $F_T(t)=1-e^{-\lambda t}$ при $t\ge0$; $T\sim\text{Exp}(\lambda)$

$\lambda>0$; в потоке с интенсивностью $\lambda$ время до первого события $T$: $P(T>t)=P(N_t=0)=e^{-\lambda t}$
</div>

<div class="cl-c thm" markdown>
[теор. 3.7](notes/#thm-exp-moments) **Среднее и дисперсия Exp**

$E(T)=\dfrac1\lambda,\qquad \mathrm{Var}(T)=\dfrac1{\lambda^2}$

если $T\sim\text{Exp}(\lambda)$; при $\lambda=4$ в день среднее $\frac14$ дня, 6 часов
</div>

<div class="cl-c thm" markdown>
[теор. 3.8](notes/#thm-exp-memoryless) **Отсутствие памяти**

$P(T>s+t\mid T>s)=P(T>t)$

если $T\sim\text{Exp}(\lambda)$; для любых $s,t\ge0$; Exp — непрерывный аналог Geom, у которого памяти тоже нет
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#гамма-распределение-время-до-r-го-события) **Промежутки между событиями потока**

$T_1,T_2,\dots$ независимы, каждый $\text{Exp}(\lambda)$; $Z_r=T_1+\dots+T_r$ — время до $r$-го события

в главе принято без доказательства; непрерывный аналог теоремы 1.12
</div>

<div class="cl-c thm" markdown>
[теор. 3.9](notes/#thm-convolution) **Плотность суммы (свёртка)**

$f_Z(z)=\displaystyle\int_0^zf_1(x)\,f_2(z-x)\,dx,\quad z\ge0$

$Z=X_1+X_2$, где $X_1$, $X_2$ независимы, принимают только неотрицательные значения и имеют плотности $f_1$, $f_2$
</div>

<div class="cl-c thm" markdown>
[теор. 3.10](notes/#thm-gamma-sum) **Время до $r$-го события**

$f_{Z_r}(z)=\dfrac{\lambda^r}{(r-1)!}\,z^{r-1}e^{-\lambda z},\ z\ge0;\quad E(Z_r)=\dfrac r\lambda,\ \ \mathrm{Var}(Z_r)=\dfrac r{\lambda^2}$

$Z_r=T_1+\dots+T_r$, где $T_1,\dots,T_r$ независимы и каждая $\text{Exp}(\lambda)$
</div>

<div class="cl-c thm" markdown>
[теор. 3.11](notes/#thm-gamma-pois) **Время до $r$-го события и число событий**

$P(Z_r\le t)=P(N_t\ge r)=1-\displaystyle\sum_{k=0}^{r-1}\frac{(\lambda t)^ke^{-\lambda t}}{k!}$

в потоке с интенсивностью $\lambda$ при любом $t\ge0$
</div>

<div class="cl-c ex" markdown>
[пр. 3.12](notes/#ex-gamma) **Третий случай в первые полдня**

$P\big(Z_3\le\tfrac12\big)=1-e^{-2}\Big(1+2+\dfrac{2^2}{2}\Big)=1-5e^{-2}\approx0{,}323$

в главе $\lambda=4$ в день, $\lambda t=2$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#гамма-распределение-время-до-r-го-события) **Гамма-функция**

$\Gamma(\alpha)=\displaystyle\int_0^\infty x^{\alpha-1}e^{-x}\,dx$ при $\alpha>0$; $\Gamma(\alpha+1)=\alpha\,\Gamma(\alpha)$; $\Gamma(r)=(r-1)!$ при натуральном $r$

формула теоремы 3.10 имеет смысл и при нецелом $r>0$, если заменить $(r-1)!$ на $\Gamma(r)$
</div>

<div class="cl-c def" markdown>
[опр. 3.13](notes/#def-gamma) **Гамма-распределение**

$f(x)=\dfrac1{\Gamma(\alpha)\,\theta^\alpha}\,x^{\alpha-1}e^{-x/\theta}$ при $x>0$, $f(x)=0$ при $x\le0$; $X\sim\text{Gamma}(\alpha,\theta)$

$\alpha>0$ — форма, $\theta>0$ — масштаб; время до $r$-го события — $\text{Gamma}(r,\,1/\lambda)$; $\text{Gamma}(1,\theta)=\text{Exp}(1/\theta)$
</div>

<div class="cl-c thm" markdown>
[теор. 3.14](notes/#thm-gamma-moments) **Среднее, дисперсия и масштаб Gamma**

$E(X)=\alpha\theta,\quad \mathrm{Var}(X)=\alpha\theta^2;\quad bX\sim\text{Gamma}(\alpha,\,b\theta)$

если $X\sim\text{Gamma}(\alpha,\theta)$; $b>0$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#thm-gamma-moments) **Мода и коэффициент вариации Gamma**

мода $(\alpha-1)\theta$ при $\alpha>1$; коэффициент вариации (стандартное отклонение к среднему) $\dfrac1{\sqrt\alpha}$

среднее промежутков $\bar T_r=Z_r/r\sim\text{Gamma}\big(r,\frac1{r\lambda}\big)$: среднее $\frac1\lambda$, дисперсия $\frac1{r\lambda^2}$
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-exp-memoryless) **Параметр Exp: интенсивность или среднее**

$\text{Exp}(4)$ — в одном учебнике среднее $\frac14$, в другом среднее 4; SciPy: `scale` $=1/\lambda$

перед вычислением выяснить, какой параметр записан
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#thm-gamma-moments) **Параметр Gamma: масштаб или интенсивность**

время до $r$-го события — $\text{Gamma}(r,\,1/\lambda)$ через масштаб (как в главе) или $\text{Gamma}(r,\lambda)$ через интенсивность

`gamma(a, scale=θ)` в SciPy использует масштаб
</div>

</div>

## 4. Нормальное распределение

[билет 2.1](../ticket-cards/#q-2-1), [билет 3.1](../ticket-cards/#q-3-1)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 4.1](notes/#def-normal) **Нормальное распределение**

$f(y)=\dfrac1{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(y-\mu)^2}{2\sigma^2}},\ y\in\mathbb R;\quad Y\sim\mathcal N(\mu,\sigma^2)$

$\mu\in\mathbb R$, $\sigma>0$; $\mathcal N(0,1)$ — стандартное нормальное: $\varphi(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$, $\Phi(x)=\int_{-\infty}^x\varphi(u)\,du$; $\Phi$ не выражается элементарно (SciPy: `scipy.stats.norm.cdf`)
</div>

<div class="cl-c thm" markdown>
[теор. 4.2](notes/#thm-normal-std) **Стандартизация, среднее и дисперсия**

$X\sim\mathcal N(0,1)\Rightarrow\mu+\sigma X\sim\mathcal N(\mu,\sigma^2);\quad Y\sim\mathcal N(\mu,\sigma^2)\Rightarrow\frac{Y-\mu}\sigma\sim\mathcal N(0,1);\quad E(Y)=\mu,\ \mathrm{Var}(Y)=\sigma^2$

отсюда $P(Y\le y)=\Phi\big(\frac{y-\mu}\sigma\big)$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#thm-normal-std) **Правило трёх сигм**

в пределах $1\sigma$ от среднего — $0{,}683$, $2\sigma$ — $0{,}954$, $3\sigma$ — $0{,}997$

значение дальше $3\sigma$ от среднего бывает с вероятностью меньше $0{,}003$
</div>

<div class="cl-c thm" markdown>
[теор. 4.3](notes/#thm-clt) **Центральная предельная теорема**

$P\Big(\dfrac{S_n-n\mu}{\sigma\sqrt n}\le x\Big)\to\Phi(x)$ при $n\to\infty$

$X_1,X_2,\dots$ независимы, одинаково распределены, $E(X_i)=\mu$, $\mathrm{Var}(X_i)=\sigma^2$ конечна, $S_n=X_1+\dots+X_n$; для каждого $x$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#нормальное-распределение-как-предел-сумм) **Нормальные приближения**

$\text{Bin}(n,p)\approx\mathcal N\big(np,\,np(1-p)\big)$; $\text{Pois}(\lambda)\approx\mathcal N(\lambda,\lambda)$; $\text{Gamma}(r,\theta)\approx\mathcal N(r\theta,\,r\theta^2)$

при большом $np(1-p)$, большом $\lambda$, большом $r$ соответственно; теорема не говорит, насколько велико $n$: чем сильнее скошены слагаемые, тем больше нужно
</div>

<div class="cl-c ex" markdown>
[пр. 4.4](notes/#ex-normal-approx) **Поправка на непрерывность**

$Y\sim\text{Pois}(25)$: $P(Y\le20)\approx\Phi\Big(\dfrac{20{,}5-25}{5}\Big)=\Phi(-0{,}9)\approx0{,}184$

значение $k$ занимает столбик от $k-\frac12$ до $k+\frac12$, поэтому берут границу $20{,}5$; точное значение $0{,}185$
</div>

<div class="cl-c def" markdown>
[опр. 4.5](notes/#def-normal2) **Двумерное нормальное распределение**

$f(y)=\dfrac1{2\pi\sqrt{\det\Sigma}}\exp\Big(-\tfrac12(y-\mu)^\top\Sigma^{-1}(y-\mu)\Big),\ y\in\mathbb R^2;\quad Y\sim\mathcal N(\mu,\Sigma)$

$\Sigma=\begin{pmatrix}\sigma_1^2&\rho\sigma_1\sigma_2\\ \rho\sigma_1\sigma_2&\sigma_2^2\end{pmatrix}$, $\sigma_1,\sigma_2>0$, $-1<\rho<1$; для $k$ величин множитель $\frac1{2\pi}$ заменяют на $(2\pi)^{-k/2}$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#двумерное-нормальное-распределение) **Матрица $2\times2$ и эллипсы**

$\det\Sigma=\sigma_1^2\sigma_2^2(1-\rho^2),\quad \Sigma^{-1}=\dfrac{1}{\sigma_1^2\sigma_2^2(1-\rho^2)}\begin{pmatrix}\sigma_2^2&-\rho\sigma_1\sigma_2\\-\rho\sigma_1\sigma_2&\sigma_1^2\end{pmatrix}$

плотность постоянна на эллипсах $(y-\mu)^\top\Sigma^{-1}(y-\mu)=\text{const}$; внутри эллипса со значением $\le q^2$ — доля $1-e^{-q^2/2}$ вероятности
</div>

<div class="cl-c thm" markdown>
[теор. 4.6](notes/#thm-normal2) **Свойства двумерного нормального**

1) $Y_1\sim\mathcal N(\mu_1,\sigma_1^2)$, $Y_2\sim\mathcal N(\mu_2,\sigma_2^2)$; 2) $\mathrm{Cov}(Y_1,Y_2)=\rho\sigma_1\sigma_2$; 3) $aY_1+bY_2\sim\mathcal N\big(a\mu_1+b\mu_2,\ a^2\sigma_1^2+b^2\sigma_2^2+2ab\rho\sigma_1\sigma_2\big)$; 4) $Y_1,Y_2$ независимы $\Leftrightarrow\rho=0$

$Y\sim\mathcal N(\mu,\Sigma)$; в свойстве 3 числа $a,b$ не равны нулю одновременно
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-normal-approx) **Нормальное приближение при малом среднем**

$\text{Pois}(4)$: $P(Y<0)\approx\Phi\big(\frac{-0{,}5-4}{2}\big)\approx0{,}012$, хотя отрицательных значений нет; $P(Y\ge8)$ по кривой с поправкой на непрерывность $0{,}040$ вместо $0{,}051$

приближение недооценивает правый хвост
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#ex-normal2) **Некоррелированность и независимость**

свойство 4 теоремы 4.6 верно только для пары с двумерным нормальным распределением

в общем случае некоррелированные величины могут быть зависимы; нормальность каждой компоненты не делает пару двумерной нормальной
</div>

</div>

## 5. Смеси: распределение со случайным параметром

[билет 2.1](../ticket-cards/#q-2-1), [билет 3.1](../ticket-cards/#q-3-1), [билет 4.1](../ticket-cards/#q-4-1), [билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 5.1](notes/#def-mixture) **Смесь**

$P(X=k)=\sum_yP(X=k\mid\Lambda=y)\,P(\Lambda=y)$; для непрерывного $\Lambda$ с плотностью $g$ — $\int P(X=k\mid\Lambda=y)\,g(y)\,dy$

распределение $X$ — смесь условных распределений по распределению $\Lambda$ (параметр смеси); $X\mid\Lambda\sim\text{Pois}(\Lambda)$: при $\Lambda=y$ величина $X\sim\text{Pois}(y)$
</div>

<div class="cl-c thm" markdown>
[теор. 5.2](notes/#thm-mixture-moments) **Среднее и дисперсия смеси**

$E(X)=E\big(E(X\mid\Lambda)\big),\quad \mathrm{Var}(X)=E\big(\mathrm{Var}(X\mid\Lambda)\big)+\mathrm{Var}\big(E(X\mid\Lambda)\big)$

для смеси определения 5.1
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#5-смеси-распределение-со-случайным-параметром) **Случайная интенсивность пуассоновского потока**

$E(X)=E(\Lambda),\quad \mathrm{Var}(X)=E(\Lambda)+\mathrm{Var}(\Lambda)$

если $X\mid\Lambda\sim\text{Pois}(\Lambda)$; интенсивность случайна, а не постоянна — дисперсия больше среднего (овердисперсия)
</div>

<div class="cl-c thm" markdown>
[теор. 5.3](notes/#thm-thinning) **Прореживание**

$X\sim\text{Pois}(p\lambda)$

если $Y\sim\text{Pois}(\lambda)$ и $X\mid Y\sim\text{Bin}(Y,p)$ (каждый случай регистрируют с вероятностью $p$ независимо от других и от их числа); в главе $p=0{,}75$, $\lambda=4$: $\text{Pois}(3)$
</div>

<div class="cl-c thm" markdown>
[теор. 5.4](notes/#thm-pois-gamma) **Пуассон с гамма-интенсивностью**

$P(X=k)=\dfrac{\Gamma(k+\alpha)}{\Gamma(\alpha)\,k!}\Big(\dfrac1{1+\theta}\Big)^{\alpha}\Big(\dfrac\theta{1+\theta}\Big)^k,\ k=0,1,2,\dots$

если $\Lambda\sim\text{Gamma}(\alpha,\theta)$ и $X\mid\Lambda\sim\text{Pois}(\Lambda)$; при натуральном $\alpha=r$ это $\text{NB}(r,p)$ с $p=\frac1{1+\theta}$
</div>

<div class="cl-c def" markdown>
[опр. 5.5](notes/#def-nb-real) **NB с нецелым параметром**

$P(X=k)=\dfrac{\Gamma(k+r)}{\Gamma(r)\,k!}\,p^r(1-p)^k,\quad k=0,1,2,\dots$

вещественные $r>0$, $0<p<1$; при натуральном $r$ совпадает с определением 1.10
</div>

<div class="cl-c thm" markdown>
[теор. 5.6](notes/#thm-nb-mixture-moments) **Среднее и дисперсия Пуассона с гамма-интенсивностью**

$E(X)=\alpha\theta,\quad \mathrm{Var}(X)=\alpha\theta+\alpha\theta^2=E(X)+\dfrac{E^2(X)}{\alpha}$

в условиях теоремы 5.4; чем меньше $\alpha$, тем больше овердисперсия; при $\alpha=r$, $p=\frac1{1+\theta}$ — формулы теоремы 1.12
</div>

<div class="cl-c ex" markdown>
[пр. 5.7](notes/#ex-pois-gamma) **Дни с разной интенсивностью**

$\Lambda\sim\text{Gamma}(2,\,2)\ \Rightarrow\ X\sim\text{NB}(2,\tfrac13)$: $E(X)=4$, $\mathrm{Var}(X)=12$

в главе: $P(X=0)=\big(\frac13\big)^2\approx0{,}111$ против $0{,}018$ у $\text{Pois}(4)$; $P(X\ge8)=0{,}143$ против $0{,}051$
</div>

<div class="cl-c thm" markdown>
[теор. 5.8](notes/#thm-exp-pois) **Пуассон с показательной интенсивностью**

$X\sim\text{Geom}(p),\quad p=\dfrac1{1+\theta}$

если $\Lambda\sim\text{Exp}(1/\theta)$ и $X\mid\Lambda\sim\text{Pois}(\Lambda)$ (теорема 5.4 при $\alpha=1$); в главе $\theta=4$: $\text{Geom}(0{,}2)$
</div>

<div class="cl-c def" markdown>
[опр. 5.9](notes/#def-beta) **Бета-распределение**

$g(y)=\dfrac{y^{\alpha-1}(1-y)^{\beta-1}}{B(\alpha,\beta)},\ 0<y<1;\quad B(\alpha,\beta)=\dfrac{\Gamma(\alpha)\Gamma(\beta)}{\Gamma(\alpha+\beta)};\quad E(V)=\dfrac\alpha{\alpha+\beta}$

$V\sim\text{Beta}(\alpha,\beta)$, $\alpha>0$, $\beta>0$; $g(y)=0$ вне $(0,1)$
</div>

<div class="cl-c thm" markdown>
[теор. 5.10](notes/#thm-beta-binomial) **Бета-биномиальное распределение**

$P(X=k)=\dbinom nk\dfrac{B(\alpha+k,\ \beta+n-k)}{B(\alpha,\beta)},\ k=0,\dots,n;\quad E(X)=n\bar p,\ \ \mathrm{Var}(X)=n\bar p(1-\bar p)\,\dfrac{\alpha+\beta+n}{\alpha+\beta+1}$

если $V\sim\text{Beta}(\alpha,\beta)$, $X\mid V\sim\text{Bin}(n,V)$, $\bar p=\frac\alpha{\alpha+\beta}$; дисперсия больше, чем у $\text{Bin}(n,\bar p)$, при $n>1$; при $n=1$ смесь — $\text{Bern}(\bar p)$
</div>

</div>

## 6. Карта связей

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[связи](notes/#6-карта-связей) **Частный случай**

$\text{Bin}(1,p)=\text{Bern}(p)$; $\text{NB}(1,p)=\text{Geom}(p)$; $\text{Gamma}(1,\theta)=\text{Exp}(1/\theta)$

$\text{Mult}$ с $m=2$ — биномиальное; один счётчик $\text{Mult}$ биномиален при любом $m$ (теорема 2.4)
</div>

<div class="cl-c rem" markdown>
[связи](notes/#6-карта-связей) **Сумма независимых величин**

$n$ величин Бернулли — $\text{Bin}$ (опр. 1.4); $r$ геометрических — $\text{NB}$ (теор. 1.12); $r$ показательных — $\text{Gamma}$ (теор. 3.10)

пуассоновские — пуассоновская с суммой параметров (теор. 3.5)
</div>

<div class="cl-c rem" markdown>
[связи](notes/#6-карта-связей) **Другой вопрос к той же схеме**

схема Бернулли: неуспехи до первого успеха — $\text{Geom}$ (опр. 1.8); пуассоновский поток: число событий — $\text{Pois}$, промежутки — $\text{Exp}$, время до $r$-го события — $\text{Gamma}$

$P(Z_r\le t)=P(N_t\ge r)$ (теор. 3.11)
</div>

<div class="cl-c rem" markdown>
[связи](notes/#6-карта-связей) **Предел**

$\text{Bin}\to\text{Pois}$ (теор. 3.2); $\text{NB}\to\text{Pois}$ (теор. 7.1)

$\text{Bin}$, $\text{Pois}$ и $\text{Gamma}$ при больших параметрах приближённо нормальны (теор. 4.3)
</div>

<div class="cl-c rem" markdown>
[связи](notes/#6-карта-связей) **Смесь**

$\text{Pois}$ с гамма-интенсивностью — $\text{NB}$ (теор. 5.4); с показательной — $\text{Geom}$ (теор. 5.8); $\text{Bin}$ с пуассоновским числом испытаний — $\text{Pois}$ (теор. 5.3); $\text{Bin}$ с бета-вероятностью — бета-биномиальное (теор. 5.10)
</div>

</div>

## 7. Пуассон как предел отрицательного биномиального

[билет 3.1](../ticket-cards/#q-3-1)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. 7.1](notes/#thm-nb-limit) **Пуассон как предел NB**

$P(Y_r=k)\to\dfrac{\lambda^ke^{-\lambda}}{k!}$ при $r\to\infty$

$\lambda>0$, $Y_r\sim\text{NB}\big(r,\frac r{r+\lambda}\big)$; для каждого $k=0,1,2,\dots$
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#7-пуассон-как-предел-отрицательного-биномиального) **Фиксируют среднее**

$\dfrac{r(1-p)}p=\lambda\ \Rightarrow\ p=\dfrac r{r+\lambda}$; $E=\lambda$, $\mathrm{Var}=\lambda\Big(1+\dfrac\lambda r\Big)\to\lambda$ сверху

при фиксированном $p$ и $r\to\infty$ среднее уходит в бесконечность; у $\text{Bin}$ при $p_n=\lambda/n$ дисперсия подходит к $\lambda$ снизу
</div>

<div class="cl-c rem" markdown>
[подраздел](notes/#7-пуассон-как-предел-отрицательного-биномиального) **Смысл предела**

$\Lambda\sim\text{Gamma}(r,\theta)$, $\theta=\lambda/r$: среднее $\lambda$, дисперсия $\lambda^2/r\to0$

интенсивность перестаёт меняться, смесь становится $\text{Pois}$; добавка к дисперсии $\lambda^2/r$, на квадрат среднего — $1/r$
</div>

</div>
