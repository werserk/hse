## 2. Вероятность как степень доверия

[билет 2.2](../ticket-cards/#q-2-2), [билет 4.2](../ticket-cards/#q-4-2), [билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c rem" markdown>
[раздел 2](notes/#2-вероятность-как-степень-доверия) **Частотный и байесовский взгляд**

байесовская: вероятность — степень доверия к утверждению при имеющейся информации; $\theta\in[0,1]$ — случайная величина, у неё одно распределение до данных и другое после

частотная: вероятность — объективное свойство опыта, $\theta$ — неизвестное число, и «$P(\theta<0{,}5)$» смысла не имеет; байесовскому взгляду повторяемые испытания не нужны
</div>

<div class="cl-c def" markdown>
[опр. 2.1](notes/#def-prior) **Априорное распределение**

$p(\theta)$ — плотность $\theta$ до наблюдения данных

для кнопки $p(\theta)=6\theta(1-\theta)$ на $[0,1]$; множитель 6 — потому что $\int_0^1\theta(1-\theta)\,d\theta=\tfrac16$
</div>

<div class="cl-c def" markdown>
[опр. 2.2](notes/#def-likelihood) **Правдоподобие**

$P(D_n\mid\theta)=\theta^{n_h}(1-\theta)^{n_t}$

$P(D\mid\theta)$ как функция $\theta$ при фиксированных данных $D$; формула — для серии $D_n$ бросков кнопки, $n_h$ «голов», $n_t$ «хвостов», $n=n_h+n_t$; не плотность по $\theta$: интеграл не обязан равняться 1; ОМП — $\theta$ с максимальным правдоподобием, для кнопки $n_h/n$; для $D_{10}$ правдоподобие $\theta^3(1-\theta)^7$, площадь $\tfrac1{1320}$
</div>

<div class="cl-c def" markdown>
[опр. 2.3](notes/#def-posterior) **Апостериорное распределение и краевое правдоподобие**

$p(\theta\mid D)$ — условная плотность $\theta$ при данных $D$; $P(D)$ — вероятность данных, когда $\theta$ неизвестен с плотностью $p(\theta)$

$P(D)$ называют также evidence
</div>

<div class="cl-c thm" markdown>
[теор. 2.4](notes/#thm-bayes-param) **Формула Байеса для параметра**

$p(\theta\mid D)=\dfrac{P(D\mid\theta)\,p(\theta)}{P(D)},\qquad P(D)=\displaystyle\int P(D\mid\theta)\,p(\theta)\,d\theta$

$\theta$ имеет априорную плотность $p(\theta)$, $P(D\mid\theta)$ — правдоподобие данных $D$; $P(D)$ от $\theta$ не зависит, поэтому $p(\theta\mid D)\propto P(D\mid\theta)\,p(\theta)$
</div>

<div class="cl-c ex" markdown>
[пр. 2.5](notes/#ex-tack-posterior) **Кнопка после $D_{10}$**

$P(D_{10})=6\,B(5,9)=\dfrac2{2145}\approx9{,}3\cdot10^{-4}$

числитель Байеса $6\theta^4(1-\theta)^8$; мода апостериорной плотности $\tfrac13$, между максимумами правдоподобия $0{,}3$ и априорной плотности $\tfrac12$
</div>

</div>

## 3. Кнопка: бета-распределение как априорное

[билет 4.2](../ticket-cards/#q-4-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[раздел 3](notes/#3-кнопка-бета-распределение-как-априорное) **Бета-распределение $\text{Beta}(\alpha_h,\alpha_t)$**

$p(\theta)=\dfrac{\theta^{\alpha_h-1}(1-\theta)^{\alpha_t-1}}{B(\alpha_h,\alpha_t)},\qquad 0<\theta<1$

$\alpha_h>0$, $\alpha_t>0$; $B(\alpha_h,\alpha_t)=\dfrac{\Gamma(\alpha_h)\Gamma(\alpha_t)}{\Gamma(\alpha_h+\alpha_t)}=\displaystyle\int_0^1\theta^{\alpha_h-1}(1-\theta)^{\alpha_t-1}d\theta$; при натуральных $a,b$: $B(a,b)=\dfrac{(a-1)!\,(b-1)!}{(a+b-1)!}$; $\alpha_0=\alpha_h+\alpha_t$; $\text{Beta}(1,1)$ — равномерное, $\text{Beta}(2,2)$ — максимум в $\tfrac12$, $\text{Beta}(3,2)$ — в $\tfrac23$
</div>

<div class="cl-c thm" markdown>
[утв. 3.1](notes/#thm-beta-moments) **Среднее и дисперсия бета-распределения**

$E(\theta)=\dfrac{\alpha_h}{\alpha_0},\quad E(\theta^2)=\dfrac{\alpha_h(\alpha_h+1)}{\alpha_0(\alpha_0+1)},\quad \mathrm{Var}(\theta)=\dfrac{\alpha_h\alpha_t}{\alpha_0^2(\alpha_0+1)}$

$\theta\sim\text{Beta}(\alpha_h,\alpha_t)$, $\alpha_0=\alpha_h+\alpha_t$
</div>

<div class="cl-c ex" markdown>
[пр. 3.2](notes/#ex-beta-prior) **Априорное распределение кнопки**

$\text{Beta}(2,2)$: $\alpha_0=4$, $E(\theta)=0{,}5$, $\mathrm{Var}(\theta)=\tfrac{2\cdot2}{16\cdot5}=0{,}05$

стандартное отклонение $\approx0{,}22$; у $\text{Beta}(19,39)$ среднее $\tfrac{19}{58}\approx0{,}33$, стандартное отклонение $\approx0{,}06$
</div>

</div>

## 4. Апостериорное: прибавить счётчики

[билет 4.2](../ticket-cards/#q-4-2), [билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[теор. 4.1](notes/#thm-beta-post) **Апостериорное для схемы Бернулли**

$\theta\mid D_n\sim\text{Beta}(\alpha_h+n_h,\ \alpha_t+n_t)$

$\theta\sim\text{Beta}(\alpha_h,\alpha_t)$; при известном $\theta$ броски — схема Бернулли с вероятностью «головы» $\theta$; в серии $D_n$ из $n=n_h+n_t$ бросков $n_h$ «голов» и $n_t$ «хвостов»; важны только $n_h$ и $n_t$, а не порядок; апостериорное после одного броска служит априорным для следующего
</div>

<div class="cl-c thm" markdown>
[утв. 4.2](notes/#thm-beta-evidence) **Краевое правдоподобие для схемы Бернулли**

$P(D_n)=\dfrac{B(\alpha_h+n_h,\ \alpha_t+n_t)}{B(\alpha_h,\alpha_t)}$

в условиях теоремы 4.1; если наблюдают только $X\sim\text{Bin}(n,\theta)$, апостериорное то же, а $P(X=n_h)=\binom n{n_h}P(D_n)$
</div>

<div class="cl-c ex" markdown>
[пр. 4.3](notes/#ex-d10) **Кнопка, $D_{10}$**

$\text{Beta}(2,2)\ \to\ \text{Beta}(2+3,\ 2+7)=\text{Beta}(5,9)$

$P(D_{10})=\dfrac{B(5,9)}{B(2,2)}=\dfrac2{2145}\approx9{,}3\cdot10^{-4}$, как в примере 2.5
</div>

<div class="cl-c def" markdown>
[опр. 4.4](notes/#def-conjugate) **Сопряжённое априорное распределение**

семейство сопряжено к правдоподобию, если апостериорное лежит в том же семействе

при любом априорном из семейства и любых данных; по теореме 4.1 бета-распределения сопряжены к правдоподобию схемы Бернулли и к биномиальному
</div>

</div>

## 5. Предсказательные распределения

[билет 2.2](../ticket-cards/#q-2-2), [билет 4.2](../ticket-cards/#q-4-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 5.1](notes/#def-prior-pred) **Априорное предсказательное распределение**

$P(D')=\displaystyle\int P(D'\mid\theta)\,p(\theta)\,d\theta=E\big(P(D'\mid\theta)\big)$

среднее по априорному распределению $\theta$; краевое правдоподобие — значение априорного предсказательного распределения в фактически наблюдённых данных
</div>

<div class="cl-c ex" markdown>
[пр. 5.2](notes/#ex-prior-pred) **10 бросков до данных**

$E(X)=10\cdot0{,}5=5,\quad \mathrm{Var}(X)=10\cdot\dfrac{2\cdot2\cdot(4+10)}{4^2\cdot(4+1)}=7$

$\theta\sim\text{Beta}(2,2)$: $P(x_1=H)=E(\theta)=0{,}5$, число «голов» $X$ — бета-биномиальное; для $n$ бросков при $\text{Beta}(\alpha_h,\alpha_t)$ дисперсия $n\,\dfrac{\alpha_h\alpha_t(\alpha_0+n)}{\alpha_0^2(\alpha_0+1)}$; у $\text{Bin}(10;\,0{,}5)$ дисперсия $2{,}5$
</div>

<div class="cl-c def" markdown>
[опр. 5.3](notes/#def-post-pred) **Апостериорное предсказательное распределение**

$P(D'\mid D)=\dfrac{P(D',D)}{P(D)}$

условное распределение новых данных $D'$ при наблюдённых $D$
</div>

<div class="cl-c thm" markdown>
[теор. 5.4](notes/#thm-post-pred) **Прогноз — среднее по апостериорному**

$P(D'\mid D)=\displaystyle\int P(D'\mid\theta)\,p(\theta\mid D)\,d\theta=E\big(P(D'\mid\theta)\mid D\big)$

если при известном $\theta$ новые данные не зависят от старых: $P(D'\mid D,\theta)=P(D'\mid\theta)$
</div>

<div class="cl-c thm" markdown>
[след. 5.5](notes/#cor-next) **Вероятность «головы» на следующем броске**

$P(x_{n+1}=H\mid D_n)=E(\theta\mid D_n)=\dfrac{\alpha_h+n_h}{\alpha_0+n}$

априорное $\theta\sim\text{Beta}(\alpha_h,\alpha_t)$, наблюдена серия $D_n$ схемы Бернулли с $n_h$ «головами»
</div>

<div class="cl-c ex" markdown>
[пр. 5.6](notes/#ex-next) **11-й бросок**

$P(x_{11}=H\mid D_{10})=\dfrac{2+3}{4+10}=\dfrac5{14}\approx0{,}357$

при априорном $\text{Beta}(2,2)$; среднее $\text{Beta}(5,9)$; ОМП (частота «голов») $0{,}3$
</div>

<div class="cl-c def" markdown>
[опр. 5.7](notes/#def-bayes-est) **Байесовская оценка**

$E(\theta\mid D)$ — среднее апостериорного распределения

для схемы Бернулли совпадает с прогнозом следующего броска; MAP — мода апостериорной плотности, для $\text{Beta}(a,b)$ при $a,b>1$ равна $\dfrac{a-1}{a+b-2}$, после $D_{10}$ это $\tfrac13$
</div>

<div class="cl-c thm" markdown>
[след. 5.8](notes/#cor-laplace) **Правило Лапласа**

$P(x_{n+1}=H\mid D_n)=\dfrac{n_h+1}{n+2}$

если априорное $\theta$ равномерное, $\text{Beta}(1,1)$; никогда не даёт 0 или 1; на $D_{10}$ — $\tfrac13$; после трёх «хвостов» подряд — $\tfrac15$ при частоте 0; в машинном обучении — сглаживание Лапласа
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#5-предсказательные-распределения) **Среднее функции ≠ функция среднего**

$E(\theta\mid D)$ вместо $\theta$ в $P(D'\mid\theta)$ можно подставлять, только если $P(D'\mid\theta)$ линейна по $\theta$

иначе неопределённость $\theta$ теряется; после $D_{10}$ две «головы» подряд: $E(\theta^2\mid D_{10})=\tfrac17\approx0{,}143$ против $0{,}128$ при подстановке $\tfrac5{14}$
</div>

</div>

## 6. Сравнение моделей: краевое правдоподобие и фактор Байеса

[билет 2.2](../ticket-cards/#q-2-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 6.1](notes/#def-model) **Краевое правдоподобие модели**

$P(D\mid\xi)=\displaystyle\int P(D\mid\theta_\xi,\xi)\,p(\theta_\xi\mid\xi)\,d\theta_\xi$

модель — правдоподобие вместе с априорным распределением параметра, номер $\xi=1,\dots,k$; у модели без неизвестных параметров интеграла нет, $P(D\mid\xi)$ — просто вероятность данных
</div>

<div class="cl-c thm" markdown>
[утв. 6.2](notes/#thm-model-post) **Апостериорные вероятности моделей**

$P(D)=\displaystyle\sum_{j=1}^kP(D\mid\xi=j)\,P(\xi=j),\qquad P(\xi=i\mid D)=\dfrac{P(D\mid\xi=i)\,P(\xi=i)}{P(D)}$

при $P(D)>0$ и $P(\xi=i)>0$ для всех $i$; $P(D)$ — полная вероятность данных (total evidence)
</div>

<div class="cl-c ex" markdown>
[пр. 6.3](notes/#ex-models) **Симметрична ли кнопка**

$P(D_{10}\mid\xi=1)=2^{-10}\approx9{,}77\cdot10^{-4},\qquad P(D_{10}\mid\xi=2)=\dfrac{B(4,8)}{B(1,1)}=\dfrac1{1320}\approx7{,}58\cdot10^{-4}$

$\xi=1$: $\theta=\tfrac12$ ровно; $\xi=2$: $\theta\sim\text{Beta}(1,1)$; отношение $\tfrac{1320}{1024}\approx1{,}29$; при $P(\xi=1)=P(\xi=2)=\tfrac12$: $P(\xi=1\mid D_{10})=\tfrac{1320}{1320+1024}\approx0{,}56$
</div>

<div class="cl-c def" markdown>
[опр. 6.4](notes/#def-bf) **Фактор Байеса (в определении лектора)**

$\mathrm{BF}_{i,j}=\log\dfrac{P(\xi=i\mid D)}{P(\xi=j\mid D)}$ — логарифм отношения апостериорных вероятностей, то есть $\log\dfrac{P(D\mid\xi=i)\,P(\xi=i)}{P(D\mid\xi=j)\,P(\xi=j)}$

при $P(D)>0$ и $P(\xi=i)>0$ для всех $i$; при $P(\xi=i)=P(\xi=j)$ равен $\log P(D\mid\xi=i)-\log P(D\mid\xi=j)$; $\mathrm{BF}_{i,j}>0$ — апостериорная вероятность модели $i$ больше; для кнопки $\mathrm{BF}_{1,2}=\ln\tfrac{1320}{1024}\approx0{,}25$ (логарифм натуральный; знак от основания не зависит)
</div>

<div class="cl-c rem" markdown>
[зам. 6.5](notes/#rem-bf) **Общепринятое определение фактора Байеса**

$K_{ij}=\dfrac{P(D\mid\xi=i)}{P(D\mid\xi=j)},\qquad \mathrm{BF}_{i,j}=\log K_{ij}+\log\dfrac{P(\xi=i)}{P(\xi=j)}$

$K_{ij}$ (часто $B_{ij}$) — отношение краевых правдоподобий, без логарифма и без априорных вероятностей; апостериорные шансы = $K_{ij}$ × априорные шансы $\tfrac{P(\xi=i)}{P(\xi=j)}$; фактор лектора совпадает с $\log K_{ij}$ только при равных априорных вероятностях
</div>

<div class="cl-c rem" markdown>
[раздел 6](notes/#6-сравнение-моделей-краевое-правдоподобие-и-фактор-байеса) **Краевое правдоподобие штрафует гибкость**

сумма краевых правдоподобий одной модели по всем возможным сериям равна 1 — «бюджет» вероятности

$\xi=2$ даёт $\tfrac1{11}\approx0{,}09$ каждому $n_h$ от 0 до 10, $\xi=1$ отдаёт $0{,}89$ значениям $n_h$ от 3 до 7; при $n_h=1$ $\mathrm{BF}_{1,2}\approx-2{,}23$; отдельного штрафа за число параметров не нужно; максимум правдоподобия у $\xi=2$ всегда не меньше; для непрерывных данных аналогия неточна
</div>

<div class="cl-c trap" markdown>
[ловушка](notes/#6-сравнение-моделей-краевое-правдоподобие-и-фактор-байеса) **Фактор Байеса чувствителен к априорному**

с $\text{Beta}(2,2)$ вместо $\text{Beta}(1,1)$ для $D_{10}$: $\mathrm{BF}_{1,2}=\ln\tfrac{2145}{2048}\approx0{,}05$, а не $0{,}25$

чувствителен к априорному в гибкой модели гораздо сильнее, чем апостериорное распределение $\theta$
</div>

</div>

## 7. Мультиномиальное правдоподобие и распределение Дирихле

[билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 7.1](notes/#def-dir) **Распределение Дирихле $\text{Dir}(\boldsymbol\alpha)$**

$p(\boldsymbol\theta)=\dfrac{\Gamma(\alpha_0)}{\Gamma(\alpha_1)\cdots\Gamma(\alpha_k)}\,\theta_1^{\alpha_1-1}\cdots\theta_k^{\alpha_k-1}$

$\alpha_1,\dots,\alpha_k>0$, $\alpha_0=\sum_i\alpha_i$; $\theta_i>0$, $\sum_i\theta_i=1$; плотность по первым $k-1$ вероятностям; $k=2$ — $\text{Beta}(\alpha_1,\alpha_2)$; $\text{Dir}(1,1,1)$ равномерно, плотность по $(\theta_1,\theta_2)$ равна 2
</div>

<div class="cl-c thm" markdown>
[теор. 7.2](notes/#thm-dir-post) **Апостериорное для мультиномиального правдоподобия**

$\boldsymbol\theta\mid\boldsymbol n\sim\text{Dir}(\alpha_1+n_1,\ \dots,\ \alpha_k+n_k)$

$\boldsymbol\theta\sim\text{Dir}(\alpha_1,\dots,\alpha_k)$, при известном $\boldsymbol\theta$ счётчики $\boldsymbol n\sim\text{Mult}(n;\,\theta_1,\dots,\theta_k)$; Дирихле сопряжены к мультиномиальному правдоподобию
</div>

<div class="cl-c thm" markdown>
[утв. 7.3](notes/#thm-dir-mean) **Среднее Дирихле и прогноз**

$E(\theta_i)=\dfrac{\alpha_i}{\alpha_0},\qquad P(x_{n+1}=i\mid\boldsymbol n)=E(\theta_i\mid\boldsymbol n)=\dfrac{\alpha_i+n_i}{\alpha_0+n}$

$\boldsymbol\theta\sim\text{Dir}(\boldsymbol\alpha)$; прогноз — если при известном $\boldsymbol\theta$ наблюдения независимы
</div>

<div class="cl-c ex" markdown>
[пр. 7.4](notes/#ex-dir) **Тяжесть десяти случаев**

$\text{Dir}(1,1,1)$, счётчики $(7,2,1)$ $\to$ $\text{Dir}(8,3,2)$, $\alpha_0+n=13$

тяжёлый следующий: $\tfrac{1+1}{3+10}=\tfrac2{13}\approx0{,}15$ (частота $0{,}1$); лёгкий: $\tfrac8{13}\approx0{,}62$ (частота $0{,}7$); прогноз сдвинут к априорному среднему $\tfrac13$
</div>

</div>

## 8. Влияние априорного и выбор гиперпараметров

[билет 4.2](../ticket-cards/#q-4-2), [билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c thm" markdown>
[утв. 8.1](notes/#thm-weighted) **Прогноз — взвешенное среднее**

$\dfrac{\alpha_h+n_h}{\alpha_0+n}=\dfrac{\alpha_0}{\alpha_0+n}\cdot\dfrac{\alpha_h}{\alpha_0}+\dfrac{n}{\alpha_0+n}\cdot\dfrac{n_h}{n}$

при $n\ge1$; веса — априорного среднего и ОМП; $\alpha_0$ — число воображаемых бросков, при $n=\alpha_0$ данные и априорное весят поровну; на $D_{10}$: $\tfrac4{14}\cdot0{,}5+\tfrac{10}{14}\cdot0{,}3=\tfrac5{14}$; байесовский прогноз меньше реагирует на случайные колебания данных, и тем меньше, чем сильнее априорное; плата — смещение к $\tfrac12$, пока данных мало
</div>

<div class="cl-c ex" markdown>
[пр. 8.2](notes/#ex-hyper) **Откуда $\text{Beta}(2,2)$; два способа выбора гиперпараметров**

способ 1: $m=P(x_1=H)$ и сила $\alpha_0$ $\to$ $\text{Beta}(m\alpha_0,\ (1-m)\alpha_0)$; способ 2: $\text{Beta}(1,1)$ и воображаемая серия $k_h,k_t$ $\to$ $\text{Beta}(1+k_h,\ 1+k_t)$

$\text{Beta}(2,2)$ — это $\text{Beta}(1,1)$ после одной воображаемой «головы» и одного «хвоста», или $m=\tfrac12$ с $\alpha_0=4$; $\text{Beta}(1,1)$ в утверждении 8.1 весит как два броска
</div>

<div class="cl-c thm" markdown>
[утв. 8.3](notes/#thm-moment-match) **Гиперпараметры по среднему и дисперсии**

$\alpha_0=\dfrac{m(1-m)}v-1,\qquad \alpha_h=m\,\alpha_0,\qquad \alpha_t=(1-m)\,\alpha_0$

бета со средним $m$ и дисперсией $v$, $0<v<m(1-m)$; для кнопки $m=0{,}5$, $v=0{,}05$ дают $\alpha_0=4$, то есть $\text{Beta}(2,2)$
</div>

</div>

## 9. Смешанные априорные распределения

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 9.1](notes/#def-mix-prior) **Смешанное априорное распределение**

$p(\theta)=\displaystyle\sum_{i=1}^kP(Y=i)\,p(\theta\mid Y=i)$

скрытая переменная $Y$ принимает значения $1,\dots,k$ с вероятностями $P(Y=i)$; при $Y=i$ параметр $\theta$ имеет плотность $p(\theta\mid Y=i)$
</div>

<div class="cl-c thm" markdown>
[теор. 9.2](notes/#thm-mix-post) **Апостериорное для смешанного априорного**

$p(\theta\mid D)=\displaystyle\sum_{i=1}^kP(Y=i\mid D)\,p(\theta\mid D,Y=i),\qquad P(Y=i\mid D)=\dfrac{P(Y=i)\,P(D\mid Y=i)}{\sum_jP(Y=j)\,P(D\mid Y=j)}$

$P(D\mid Y=i)=\int P(D\mid\theta)\,p(\theta\mid Y=i)\,d\theta$; для слагаемых $\text{Beta}(a_i,b_i)$: $\text{Beta}(a_i+n_h,\ b_i+n_t)$ и $P(D\mid Y=i)=\tfrac{B(a_i+n_h,\ b_i+n_t)}{B(a_i,b_i)}$; семейство смесей сопряжённых априорных тоже сопряжено
</div>

<div class="cl-c ex" markdown>
[пр. 9.3](notes/#ex-mix) **Тип кнопки после $D_{10}$**

веса $0{,}4;\ 0{,}4;\ 0{,}2\ \to\ 0{,}281;\ 0{,}0007;\ 0{,}718$ для $\text{Beta}(1,20)\to\text{Beta}(4,27)$, $\text{Beta}(20,1)\to\text{Beta}(23,8)$, $\text{Beta}(2,2)\to\text{Beta}(5,9)$

краевые правдоподобия типов $1{,}82\cdot10^{-4}$, $4{,}27\cdot10^{-7}$, $9{,}32\cdot10^{-4}$; прогноз «головы» $0{,}281\cdot\tfrac4{31}+0{,}0007\cdot\tfrac{23}{31}+0{,}718\cdot\tfrac5{14}\approx0{,}293$
</div>

</div>

## 10. Достаточная статистика и сопряжённые априорные

[билет 7.2](../ticket-cards/#q-7-2)

<div class="cl-grid" markdown>

<div class="cl-c def" markdown>
[опр. 10.1](notes/#def-suff) **Достаточная статистика**

$s(D)=s(\tilde D)\ \Rightarrow\ L(\theta\mid D)=c\cdot L(\theta\mid\tilde D)$ при всех $\theta$

для любых данных $D$, $\tilde D$; $L(\theta\mid D)=P(D\mid\theta)$; множитель $c$ от $\theta$ не зависит (может зависеть от $D$ и $\tilde D$)
</div>

<div class="cl-c ex" markdown>
[пр. 10.2](notes/#ex-suff-tack) **Кнопка**

$s(D)=(n_h,n_t)$ достаточна, $c=1$

все $\binom{10}3=120$ серий с тремя «головами» имеют правдоподобие $\theta^3(1-\theta)^7$
</div>

<div class="cl-c ex" markdown>
[пр. 10.3](notes/#ex-suff-pois) **Пуассоновские счётчики**

$L(\lambda\mid D)=\dfrac{e^{-n\lambda}\,\lambda^{x_1+\dots+x_n}}{x_1!\cdots x_n!},\qquad s(D)=x_1+\dots+x_n$

$x_i$ независимы, $\text{Pois}(\lambda)$; сумма достаточна, но $c$ не обязательно равен 1
</div>

<div class="cl-c thm" markdown>
[утв. 10.4](notes/#thm-suff-post) **Апостериорное зависит от данных через достаточную статистику**

$s(D)=s(\tilde D)\ \Rightarrow\ p(\theta\mid D)=p(\theta\mid\tilde D)$

$s$ — достаточная статистика; при любом априорном распределении; достаточность — свойство пары «статистика и модель»: если броски кнопки зависимы, счётчиков уже недостаточно
</div>

<div class="cl-c rem" markdown>
[табл. 10.1](notes/#10-достаточная-статистика-и-сопряжённые-априорные) **Сопряжённые пары курса**

обновление = гиперпараметры + достаточная статистика: $(\alpha_h,\alpha_t)+(n_h,n_t)$ и $\boldsymbol\alpha+\boldsymbol n$

схема Бернулли, $\text{Bin}(n,\theta)$: $\text{Beta}(\alpha_h,\alpha_t)\to(\alpha_h+n_h,\ \alpha_t+n_t)$; мультиномиальное: $\text{Dir}(\boldsymbol\alpha)\to\boldsymbol\alpha+\boldsymbol n$; пуассоновское, $k$ событий за время $H$: $\text{Gamma}(a,1/b)\to\big(a+k,\ \tfrac1{b+H}\big)$, $b$ — обратный масштаб ([глава 7](../bayes-conjugate/#3-gamma-апостериорное-для-интенсивности)); нормальное с известной дисперсией: нормальное, своё правило ([глава 8](../normal-models/#1-одно-наблюдение-нормальное-среднее-с-нормальным-априорным))
</div>

</div>
