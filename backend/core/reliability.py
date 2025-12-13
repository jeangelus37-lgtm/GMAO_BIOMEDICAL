from datetime import datetime
from typing import List
from ..analytics.mtbf_mttr import compute_mtbf_hours, compute_mttr_hours
from ..analytics.weibull import estimate_weibull
from ..analytics.pareto import pareto_from_categories

def mtbf_from_failures(failure_events: List[datetime]) -> float:
    return compute_mtbf_hours(failure_events)

def mttr_from_repairs(pairs: List[tuple[datetime, datetime]]) -> float:
    return compute_mttr_hours(pairs)

def weibull_params(ttf_hours: List[float]) -> tuple[float, float]:
    return estimate_weibull(ttf_hours)

def pareto_failure_modes(modes: List[str]):
    return pareto_from_categories(modes)
