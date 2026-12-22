#!/usr/bin/env sh
# Send a test submission to your FormSubmit endpoint and print the JSON response.
# Usage: ./curl.sh https://formsubmit.app/f/YOUR_FORM_ID
# Note: if you've set a domain allowlist on the form, requests without an Origin header (like this one) are rejected.
ENDPOINT="${1:?Usage: ./curl.sh https://formsubmit.app/f/YOUR_FORM_ID}"
curl -sS -X POST "$ENDPOINT" \
  -H "Accept: application/json" \
  --data-urlencode "name=Test" \
  --data-urlencode "email=test@example.com" \
  --data-urlencode "message=Hello from curl"
echo
