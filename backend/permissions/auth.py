from fastapi import Header, HTTPException
from .roles import Role

async def require_role(allowed: set[Role], x_role: str | None = Header(None)):
    role = Role(x_role) if x_role in Role.__members__ else Role.viewer
    if role not in allowed:
        raise HTTPException(status_code=403, detail="Insufficient role")
