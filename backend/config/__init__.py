"""Configure PyMySQL as MySQLdb driver for Django (pure-Python, works on Python 3.14+)."""
import pymysql

pymysql.version_info = (2, 2, 7, "final", 0)
pymysql.install_as_MySQLdb()
