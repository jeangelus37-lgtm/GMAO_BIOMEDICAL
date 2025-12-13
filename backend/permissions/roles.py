from enum import Enum

class Role(str, Enum):
    admin = "admin"
    tech = "tech"
    auditor = "auditor"
    viewer = "viewer"
