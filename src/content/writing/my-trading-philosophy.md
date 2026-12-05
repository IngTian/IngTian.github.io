---
title: My Trading Philosophy
date: 2026-12-05
kind: methods
cover: drawdown
blurb: "Trading is a fair business, so the job is to beat the breakeven by a few percentage points: the mindset, where an edge comes from, and how to execute, with the maths behind each rule."
---

The first book I read when I started trading was *The Candlestick Bible*. In it, there is a quote I like very much:

> If you believe trading is a holy grail, you should close your chart immediately or otherwise you will blow up your trading account.

**The Candlestick Bible**

## The Trading Mindset
As the motto on my desktop wallpaper says: ***be calibrated.***

### There is no free lunch
One of the big principles in trading, and in many other fields, is that **there is no free lunch**. This is the most important thing to know going into trading. Trading is indeed profitable and extremely challenging. It is profitable for a few precisely because it is challenging, so as a whole it is tough but fair. <mark>Trading is fundamentally a fair business.</mark> A liquid market is also highly efficient. That means for every single trade we enter, if we have zero edge, our expected return is zero.

Say our RR (reward to risk) is 3:1. The breakeven win rate is then precisely 25%. A skilled trader simply needs to beat that number by a little to profit. For example, if you win 30% of the time, your average reward per trade is 0.2R. If you risk 1% of your total capital per trade, that's 0.2% per trade on average. If you could make 100 trades a month, that's 20% in a single month! All your effort goes into beating the market by this little edge. Hence, don't believe anyone who claims a 60% win rate on 3:1 setups. If they could do this, they would be billionaires in no time. Trading is fundamentally a fair game, and as traders, **our job is to beat the breakeven by just a few percentage points.**

> #### The math: edge per trade
> Let $x$ be the reward-to-risk ratio, $p$ the win rate, and $G$ one trade's gain measured in $R$ (the amount risked). A win pays $+x$ and a loss costs $-1$, so
> $$
> \mathbb{E}[G] = p\,x - (1-p) = (1+x)\,(p - p^\ast), \qquad p^\ast = \frac{1}{1+x}.
> $$
> In words: <mark>your edge is the gap between your win rate and the breakeven</mark>, scaled by $1+x$.
>
> | | $x$ | $p$ | $p^\ast$ | $\mathbb{E}[G]$ | 100 trades at 1% risk |
> |---|---|---|---|---|---|
> | the example above | 3 | 30% | 25% | $4 \times 0.05 = 0.2R$ | +20% (about +22% compounded) |
> | the claim not to believe | 3 | 60% | 25% | $4 \times 0.35 = 1.4R$ | +140% |

### Don't take it personally
The market is very efficient, and trading is fundamentally a very niche and fair business. Hence, it's quite likely the market keeps going against you. That might mean the strategy is obsolete, which is very common, or it might simply be bad luck! **Don't take the losses (or the wins) personally.**

> #### The math: how long a losing streak is normal
> With win rate $p$, the chance that the next $k$ trades all lose is $(1-p)^k$. Over $n$ trades, the longest losing streak is typically about
> $$
> L_n \approx \log_{1/(1-p)}\!\big(n\,p\big).
> $$
> At the 3:1 example's $p = 30\%$, over 1,000 trades that is $\ln 300 / \ln(1/0.7) \approx 16$ losses in a row. <mark>A streak that long is normal for a strategy with a real edge</mark>, so on its own it can't tell you whether the strategy is obsolete or just unlucky.

### Don't reopen old wounds
This is a very important rule, in trading and in life: **don't take revenge for a trade.** A lost trade is lost. Don't take revenge trades trying to prove you are smarter than the market. When a trade goes wrong, it can surely be due to bad luck, but more often than not, the failure is structural. You have already set the stop loss and the target to account for the noise. If the trade still got stopped out, it's more likely that the failure is structural, and nothing new has happened in the few minutes since your loss, which means your setup is still broken. <mark>A broken setup shouldn't be entered.</mark>

> #### The math: a stop-out is evidence
> In the notation of the regime section below, $q$ is the chance your regime read is right, and $p_1$ and $p_0$ are your win rates when it is right and when it is wrong. A loss is more likely when the read is wrong ($1 - p_0 > 1 - p_1$), so by Bayes' rule a stop-out always lowers $q$:
> $$
> q' = P(R \mid \text{stopped out}) = \frac{q\,(1-p_1)}{q\,(1-p_1) + (1-q)\,(1-p_0)} < q.
> $$
> If nothing new happens in the minutes after the loss, a re-entry is the same setup with a worse regime read. With the illustrative numbers used there ($x = 2$, $p_1 = 45\%$, $p_0 = 20\%$) and $q = 60\%$, the first trade wins 35%, above the 33.3% breakeven. After one stop-out, $q' = 0.33/0.65 \approx 51\%$, and the same setup now wins about 32.7%. <mark>The revenge trade is a losing bet even though the first trade wasn't.</mark>

### Think for yourself
As *The New Market Wizards* shows, this art takes a considerable amount of effort to master. Ironically, "there are a million ways to make money in the markets," yet each one is innate to the trader. One of my best friends is a great investor and stock picker. I couldn't follow his style even if he taught me his art: I can't sit through months of turbulence without control. On the contrary, he said he couldn't sit in front of a monitor all day. In the spirit of Gödel's incompleteness theorem, I believe no trading strategy can be consistent and complete at the same time. If you copy someone else's decisions, you will more often than not be inconsistent with your own strategy. Once a trade conflicts with your strategy and is taken solely because someone else took it, you have no idea when to exit or when to take profit, which is literally walking blindfolded. <mark>I believe that's the fundamental reason we shouldn't follow others.</mark>

Another reason you probably should not follow others is that **real edges are exclusive**. If you have a real edge, the moment you publish it is the moment it gets traded away. If I knew you would buy here, I would either front-run you or dump everything I have on your head, because you would be providing thick liquidity. Hence, real edges are exclusive. There is absolutely no benefit in disclosure. If some social-media figures disclose their art and tell you that you can be just like them, it's most likely a shovel business for them: selling courses, gaining popularity, and so on.

### Don't trade if you don't want to
This is another important lesson from *The New Market Wizards*. Trading requires both **intent and skill**. The need for skill is easy to understand, but keep in mind that you also need dedication to each trade, and that requires serious intent. If you don't want to trade, for whatever reason, <mark>the best action is to step away from the chart.</mark>

## The Fundamental Philosophy of Trading
*If the market is fundamentally fair, how come we beat the breakeven?*

### Trading is getting paid by the other side
The market exists because of one thing: **disagreement**. One quote I learned from my best friend:

> The biggest consensus in the market is that there is no consensus.

**My best friend**

If there were a visible consensus, we would see a one-sided market. If everyone believed SPX was going to the moon, no one would sell, and you would see prices gap up all the way to the moon. If everyone believed SPX was trash, no one would buy, everyone would be pressing the sell button, and SPX would go all the way to hell. We rarely see that. Instead, we often see markets swing violently between price levels. <mark>Every sell order has to be matched with a buy order, and vice versa.</mark> When we profit from a trade, the other side loses at least the opportunity cost. *So how come the other side is handing us their money?*

> #### The math: a futures market is zero-sum
> Every futures contract has one long and one short. A move from $F_0$ to $F_1$ pays the long $q\,(F_1 - F_0)$ and costs the short exactly that. Summing over every trader $i$,
> $$
> \sum_i \text{PnL}_i = 0 \ \text{ before costs}, \qquad \sum_i \text{PnL}_i = -\sum_i c_i < 0 \ \text{ after costs}.
> $$
> <mark>Your profit is, dollar for dollar, someone else's loss</mark>, and the market as a whole pays the broker and the exchange.

The worst answer is "I'm smarter than them and they are bullshit." Unlike poker, where you can pick your opponents, you don't get to choose your trading counterparty. Sitting right in front of you are the most skilled traders on the globe: institutions, skilled retail traders, and sometimes even insiders. Some of them see proprietary order-flow data, have better execution infrastructure, and are generally more knowledgeable. Hence, **we profit in three ways: when our opponents make mistakes, when they are forced to trade against their will, and when we carry a risk they don't want to carry.** Each family of setups below lives on one of the three.

> #### The math: fair on average, not everywhere
> For a random entry at a short horizon, where the market's drift is negligible, $\mathbb{E}[G] = 0$. A setup is a set of situations $S$ where $\mathbb{E}[G \mid S] > 0$. Splitting the average over $S$ and everything else,
> $$
> 0 = \mathbb{E}[G] = P(S)\,\mathbb{E}[G \mid S] + P(S^c)\,\mathbb{E}[G \mid S^c].
> $$
> So the market can be fair overall and still unfair inside $S$, paid for by whoever trades there for a reason other than price: a mistake, a constraint, or a risk they want to hand off. The same line also says: <mark>if a setup has positive expectation, entries outside it have negative expectation.</mark>

### Trading is Exercising the Law of Large Numbers
You can't have a 100% win rate, or anything near it. Trading is like poker in this way: your process can be meticulous, you can do all the right things, and you still lose. That's common. The essence of trading is to exploit market inefficiency, i.e., noise. **Noise cuts both ways.** It gives you the opportunity to take the other side of a bad trade. It also wipes you out occasionally for no reason. However, in the long run, after hundreds or even thousands of trades, <mark>your return averages out to your true edge, by the Law of Large Numbers.</mark>

As trading is fundamentally fair, the expected return of any trade should, on average, be 0 before costs and **strictly negative after costs**, at least at the short horizons we trade. (Over years, stock indices drift upward, which is what investors are paid for; over minutes and hours, that drift is tiny next to the noise.) Given any trade with RR $x$, the breakeven win rate is thus
$$
	p^\ast = \frac{1}{x+1}
$$
In other words, if your win rate on such setups is higher than this number, you profit in the long term. If not, you lose money.

> #### The math: breakeven after costs
> Let $c$ be one round trip's cost (commission plus slippage), measured in $R$. A win then nets $x - c$ and a loss costs $1 + c$, so
> $$
> \mathbb{E}[G] = p\,(x - c) - (1-p)(1 + c) = p\,(1+x) - (1+c) \quad\Longrightarrow\quad p^\ast = \frac{1 + c}{1 + x}.
> $$
> $c$ is a fixed dollar cost divided by the dollars at risk, so <mark>the tighter the stop, the bigger the cost</mark>. At $x = 2$, with illustrative costs: $c = 0$ needs 33.3%, $c = 0.05$ needs 35%, $c = 0.1$ needs 36.7%.

> #### The math: how many trades the edge needs
> One trade has mean $\mu = \mathbb{E}[G]$ and standard deviation $\sigma = (1+x)\sqrt{p(1-p)}$. Over $N$ independent trades the total has mean $N\mu$ and standard deviation $\sigma\sqrt{N}$: the edge grows like $N$, the noise only like $\sqrt{N}$.
> $$
> \frac{\text{signal}}{\text{noise}} = \frac{N\mu}{\sigma\sqrt{N}} = \frac{\mu}{\sigma}\sqrt{N}
> $$
> For the 3:1 example ($p = 30\%$): $\mu = 0.2R$ and $\sigma = 4\sqrt{0.21} \approx 1.83R$.
> - **100 trades, one month:** $20R \pm 18R$. Roughly <mark>1 month in 7 loses money, even with a real edge</mark> (normal approximation).
> - **Edge two standard deviations above zero:** $\sqrt{N} = 2\sigma/\mu \approx 18.3$, so $N \approx 336$ trades.
>
> That is "hundreds, or even thousands, of trades" in numbers.

### Prediction is Fundamentally Betting the Regime
If trading is so fair, and trading anywhere at any price always brings an expected return of about 0 at our horizon, where can your edge be? In my opinion, **trading is fundamentally betting on the regime for your trade's timeframe.** For example, you are betting on whether the market stays bullish for the next week. If it does, your setups, which are built on the hypothesis that next week will be bullish, will win more often than the breakeven. If you are wrong, you are left with luck, which is obviously non-zero. Therefore, your win rate is
$$
	P(W)=P(R)P(W|R)+P(R^{c})P(W|R^{c})
$$
where $W$ is the event that you win, and $R$ is the event that your bet on the regime is correct. If you have no edge, this number comes out to the breakeven.

> #### The math: how good your regime read must be
> Write $q = P(R)$ for how often your regime read is right, $p_1 = P(W \mid R)$ and $p_0 = P(W \mid R^c)$, with $p_0 < p^\ast < p_1$. Your win rate $q\,p_1 + (1-q)\,p_0$ beats the breakeven exactly when
> $$
> q > q^\ast = \frac{p^\ast - p_0}{p_1 - p_0}.
> $$
> <mark>The whole edge lives in the regime read</mark>: the setup only turns a correct read into a win rate above $p^\ast$. With illustrative numbers: at $x = 2$ ($p^\ast = 1/3$), a setup that wins 45% in the right regime and 20% in the wrong one needs the regime read right more than $(0.333 - 0.2)/(0.45 - 0.2) \approx 53\%$ of the time.

## Strategies and Setups

> #### The three families at a glance
> | Family | Your bet on the regime | Who pays you | Why they pay | Setups |
> |---|---|---|---|---|
> | Forced trading | the move keeps going, fed by forced orders | traders forced out by margin calls and drawdown limits | a constraint | breakouts |
> | Taking the defence line | the regime stays the same | the side that lost the trench, betting the regime turns | a mistake | pullbacks, breakout retests, ranges |
> | Reversals | the regime ends | the crowd that stays with the regime | a risk you carry and they won't | reversals |

### Forced Trading
This is the most common, like it or not. When you get a margin call, you have to take the loss (unless you are rich enough to top up the margin). This is especially unforgiving for institutional traders: if a pod hits its drawdown limit, the entire team gets wiped out. When the market is in free fall, or on a rocket to the sky, many traders are forced to liquidate their positions, so long positions turn into sell orders, and vice versa. As traders, we can take advantage of this tailwind if we are positioned wisely. <mark>This is the soul of breakout trades.</mark>

### Taking the defence line left by others
Prices are made up of defence lines, which I call **trenches**. Trenches form at consensus, and they draw demand and supply. When the battle is won at a price level and the price goes above it, the advancing force is likely to fail to break through the next level and get pushed back. This is your opportunity to join the rally. They gave up their guns and ammunition; you take the line, and the risk of not holding it. In essence, <mark>you are assuming the current regime doesn't change</mark>: a sideways market stays sideways, and a bull stays a bull. This is the backbone philosophy of several strategies, e.g., pullbacks, breakout retests and ranges.

### Reversals
On some extremely rare occasions, you can bet on a reversal, i.e., that the current regime is going to end. I don't like reversal trades, because if you traded every reversal opportunity equally, you would lose most of them and win only once. There is also the famous quote: "The market can stay irrational longer than you can stay solvent." Of course, bearing such high risk also means this can be horribly profitable. Think of Michael Burry, who bet against the housing market before the Great Financial Crisis. <mark>You are compensated fairly for taking the risk of standing against everyone in the market.</mark>

> #### The math: a reversal is a low-$p$, high-$x$ bet
> A reversal breaks even only when $x > x^\ast = \dfrac{1-p}{p}$. At $p = 10\%$ that is $x > 9$, and the chance the next 20 reversals all lose is $0.9^{20} \approx 12\%$. The edge can be real while the ride is unbearable: the variance per trade, $(1+x)^2\,p(1-p)$, grows with the square of $x$.

## Execution
You will earn nothing if your execution is horrible, even with a good signal. Here are some fundamental principles for carrying out a trade.

### Don't put everything in the same basket
**NEVER GO ALL IN.** This is simply a consequence of the nature of trading. Trading is fundamentally a game of the Law of Large Numbers. You can be wrong all the time, so your size should be calculated from your true edge and your global risk limits. More often than not, you will find your strategy can't reach a very high win rate, so it would be folly to put everything in one trade: you would easily blow up your account.

> #### The math: size from the edge
> The fraction of capital to risk per trade that maximizes long-run growth (the Kelly fraction) is
> $$
> f^\ast = p - \frac{1-p}{x} = \frac{\mathbb{E}[G]}{x}.
> $$
> For the 3:1 example, $f^\ast = 0.2/3 \approx 6.7\%$. Because the true $p$ is only ever estimated, traders risk a fraction of $f^\ast$; the 1% above is about a seventh of it. Going all in, $f = 1$, <mark>loses everything on the first loss</mark>, which at $p = 30\%$ comes with probability 70%.

Also note that **different trades driven by the same driver are fundamentally the same trade** if that driver fires. For example, consider an account made up of 4 trades: a gold miner, gold, NQ and SPX. Needless to say, NQ has a horribly high correlation with SPX, and the two almost always move in the same direction. The same applies to gold and gold miners. In a crisis, NQ and SPX would fall, and so would the gold-related trades. Why? Because in a crisis people need to sell everything for the cash to cover their ass, i.e., their margin calls. Anything that can be sold will get sold: bonds, gold, bitcoin, anything liquid. This is called <mark>the dash for cash</mark>. For example, a fast rate-hiking cycle can push stocks and bonds down together, as it did in 2022. If that comes with fundamental risks, like overvaluation, we might be in a crisis, and your whole account would go down.

> #### The math: correlated trades are one trade
> For $N$ positions of equal risk $\sigma$ with pairwise correlation $\rho$, the account's risk and its number of truly independent bets are
> $$
> \sigma_{\text{total}} = \sigma\sqrt{N\big(1 + (N-1)\rho\big)}, \qquad N_{\text{eff}} = \frac{N}{1 + (N-1)\rho}.
> $$
> With the 4 positions above and $\rho = 0.9$ (everything sold together in a dash for cash), $N_{\text{eff}} = 4/3.7 \approx 1.1$: <mark>four positions, one trade.</mark>

### Don't hold for another minute
The deadliest mistake in trading is to **mix up trading with investing**. The two are fundamentally different, and they run on totally different principles. In investing, you enter and exit on reasons and valuation: as long as the reasons and the valuation hold, you stay. Trading, as we've said, is exploiting market inefficiency, and <mark>the price itself is the arbiter of your performance.</mark> If a stop loss is about to get hit, don't move it up or down to get more room. Let it get hit and admit the loss. If you move it and think you just need to wait it out, you are turning a position you entered as a trade into an investment. In short, you are being inconsistent, and now you honestly have no way to stop except an account blowup.

> #### The math: a moved stop breaks the breakeven
> The breakeven $p^\ast = 1/(1+x)$ assumes a loss costs exactly $1R$. If losses actually average $L$ (in $R$), it becomes
> $$
> p^\ast = \frac{L}{L + x}.
> $$
> At $x = 2$: $L = 1$ needs 33%, but let losers run to $L = 2$ and you need 50%. Once the stop can move, <mark>nothing caps the loss.</mark>

### Don't enter in the middle of nowhere
Think of price levels as battlefields. Key price levels are (usually) trenches, and anything in between is heavily fought battleground. As traders, we should always try to **enter in the trenches**. Entering in the middle of nowhere gives you a horrible RR for no benefit, and visually no cover.

> #### The math: RR depends on where you enter
> For a long with the stop $S$ just behind the trench and the target $T$ at the next level, entering at price $E$ gives
> $$
> x(E) = \frac{T - E}{E - S},
> $$
> which falls as $E$ moves away from the trench: the reward shrinks and the risk grows at the same time. With $S = 100$ and $T = 130$, entering at 105 gives $x = 25/5 = 5$; entering halfway, at 115, gives $x = 15/15 = 1$. <mark>Half the way to the target, a 5:1 trade has become 1:1.</mark>

### Trade consistent with the strategy's time frame
A trade should be consistent with the strategy's time frame. **The longer you hold, the more risk you bear.** More "unexpected stuff" may happen: in November 2026, a scandal around Nvidia's CEO wiped nearly \$200 billion off the company's market value in a single day. If you are only betting on a turn over a short period, staying in the trade for 2 days would be odd, and you would be technically wrong.

> #### The math: risk grows like $\sqrt{t}$
> If price moves with volatility $\sigma$ per bar, the typical move over $t$ bars is $\sigma\sqrt{t}$. NQ trades about 23 hours a day, so 2 days is roughly $46 \times 4 = 184$ fifteen-minute bars, and $\sqrt{184} \approx 14$. <mark>A stop sized for 15-minute noise faces about 14 times that noise over 2 days</mark>, so holding past the plan makes it far more likely that noise alone hits the stop.

---

> #### Disclaimer
> This essay describes how I think about trading. It is not investment advice, and nothing in it is a recommendation to buy or sell anything. Trading futures with leverage can lose more than you put in.
