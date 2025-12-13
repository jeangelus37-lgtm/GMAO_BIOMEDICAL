from datetime import datetime

def notify(event: str, message: str):
    # Placeholder: log or push to Electron IPC later
    print(f"[{datetime.utcnow().isoformat()}] {event}: {message}")
