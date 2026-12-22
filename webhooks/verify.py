import hashlib
import hmac
import time


def verify_formsubmit(raw_body: bytes, header: str, secret: str, tolerance: int = 300) -> bool:
    """Verify the X-FormSubmit-Signature header ("t=<unix seconds>,v1=<hex HMAC>")."""
    try:
        parts = dict(p.split("=", 1) for p in header.split(","))
        t = int(parts.get("t", "0"))
    except ValueError:
        return False
    if abs(time.time() - t) > tolerance:
        return False
    expected = hmac.new(secret.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, parts.get("v1", ""))
