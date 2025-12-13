from collections import Counter
from typing import Iterable, List, Tuple
from ..database.schemas import ParetoItem

def pareto_from_categories(categories: Iterable[str]) -> List[ParetoItem]:
    cnt = Counter(c for c in categories if c)
    total = sum(cnt.values()) or 1
    sorted_items = sorted(cnt.items(), key=lambda kv: kv[1], reverse=True)
    cum = 0
    result: List[ParetoItem] = []
    for cat, c in sorted_items:
        cum += c
        result.append(ParetoItem(category=cat, count=c, cum_percent=round(100 * cum / total, 2)))
    return result