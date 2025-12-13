def moving_average(xs: list[float], window: int = 3) -> list[float]:
    if not xs or window <= 1:
        return xs
    out = []
    for i in range(len(xs)):
        w = xs[max(0, i-window+1):i+1]
        out.append(sum(w) / len(w))
    return out
