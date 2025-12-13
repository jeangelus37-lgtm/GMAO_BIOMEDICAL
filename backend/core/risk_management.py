def criticity_score(severity: int, occurrence: int, detection: int) -> int:
    """
    AMDEC RPN = severity * occurrence * detection
    """
    s = max(1, min(10, severity))
    o = max(1, min(10, occurrence))
    d = max(1, min(10, detection))
    return s * o * d

def level_from_rpn(rpn: int) -> str:
    if rpn >= 200: return "high"
    if rpn >= 100: return "medium"
    return "low"
