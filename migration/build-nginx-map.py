"""Generate the nginx map of legacy jceasia.org (Squarespace) paths -> new routes
from migration/redirect-map.csv. Only rows whose new_path differs from old_path
become 301s. Usage:
  python3 migration/build-nginx-map.py > /etc/nginx/snippets/jceasia-legacy-redirects.map
  nginx -t && systemctl reload nginx
"""
import csv, re, sys, os

here = os.path.dirname(os.path.abspath(__file__))
print("# Generated from migration/redirect-map.csv by migration/build-nginx-map.py. Do not edit by hand.")
for row in csv.DictReader(open(os.path.join(here, "redirect-map.csv"))):
    old, new = row["old_path"], row["new_path"]
    if not new or old == new:
        continue
    # case-insensitive, optional trailing slash, exact path ($uri excludes the query string)
    print(f'~*^{re.escape(old).replace("/", "/")}/?$ {new};')
