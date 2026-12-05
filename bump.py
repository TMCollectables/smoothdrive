"""Release helper: python3 bump.py 1.5 "What changed"  -> updates sw.js, index.html and version.json together."""
import json, re, sys, datetime
v, notes = sys.argv[1], sys.argv[2]
p = 'sw.js'; s = open(p).read(); s = re.sub(r"const VERSION = '[^']+';", f"const VERSION = '{v}';", s); open(p, 'w').write(s)
p = 'index.html'; s = open(p).read(); s = re.sub(r"const APP_VERSION='[^']+';", f"const APP_VERSION='{v}';", s); open(p, 'w').write(s)
json.dump({"version": v, "date": datetime.date.today().isoformat(), "notes": notes}, open('version.json', 'w'))
print('bumped to', v)
