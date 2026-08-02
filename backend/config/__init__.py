# PyMySQL is a pure-Python MySQL driver, used instead of `mysqlclient` because
# mysqlclient requires a C compiler + MySQL dev headers, which most Windows
# (and many Mac) setups don't have out of the box. This shim makes Django's
# `django.db.backends.mysql` engine — which expects the MySQLdb API — use
# PyMySQL transparently. No settings.py changes needed beyond this file.
import pymysql

pymysql.install_as_MySQLdb()
