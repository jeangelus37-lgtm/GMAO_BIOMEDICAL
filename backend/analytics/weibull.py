import math
from typing import Iterable, Tuple

def estimate_weibull(times_to_failure: Iterable[float]) -> Tuple[float, float]:
    """
    Linearization method:
    ln(-ln(1-F)) = k * ln(t) - k * ln(lambda)
    Uses plotting positions F = (i-0.3)/(n+0.4).
    Returns (k, lambda). Safe fallback if insufficient.
    """
    t = sorted(x for x in times_to_failure if x > 0)
    n = len(t)
    if n < 3:
        return (0.0, 0.0)
    xs, ys = [], []
    for i, ti in enumerate(t, start=1):
        F = (i - 0.3) / (n + 0.4)
        if F >= 1.0 or F <= 0.0:
            continue
        y = math.log(-math.log(1 - F))
        x = math.log(ti)
        xs.append(x); ys.append(y)
    if len(xs) < 2:
        return (0.0, 0.0)
    # simple linear regression
    x_mean = sum(xs) / len(xs)
    y_mean = sum(ys) / len(ys)
    num = sum((x - x_mean) * (y - y_mean) for x, y in zip(xs, ys))
    den = sum((x - x_mean) ** 2 for x in xs) or 1e-12
    k = num / den
    b = y_mean - k * x_mean
    lam = math.exp(-b / k) if k != 0 else 0.0
    if not math.isfinite(k) or not math.isfinite(lam) or k <= 0 or lam <= 0:
        return (0.0, 0.0)
    return (k, lam)
