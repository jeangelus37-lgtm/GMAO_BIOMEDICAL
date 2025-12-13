def bathtub_curve_points(n: int = 12) -> dict[str, list[float]]:
    early = [max(0.0, 10 - i) for i in range(n)]
    random = [3.0 for _ in range(n)]
    wearout = [float(i) for i in range(n)]
    return {"early": early, "random": random, "wearout": wearout}
