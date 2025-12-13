from datetime import datetime
from typing import Iterable

def compute_mtbf_hours(failure_times: Iterable[datetime]) -> float:
    times = sorted(t for t in failure_times)
    if len(times) < 2:
        return 0.0
    diffs = [(times[i] - times[i-1]).total_seconds() / 3600 for i in range(1, len(times))]
    return sum(diffs) / len(diffs)

def compute_mttr_hours(end_start_pairs: Iterable[tuple[datetime, datetime]]) -> float:
    durations = []
    for end, start in end_start_pairs:
        if end and start and end >= start:
            durations.append((end - start).total_seconds() / 3600)
    if not durations:
        return 0.0
    return sum(durations) / len(durations)
