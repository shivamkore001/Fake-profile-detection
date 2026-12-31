import sqlite3
import os

# THIS LOCKS THE DATABASE TO THIS EXACT FOLDER
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'aegis.db')

def setup_database():
    print(f"Creating database exactly at: {DB_PATH}")
    
    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)
        
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    
    c.execute('''
        CREATE TABLE IF NOT EXISTS scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE, 
            status TEXT,
            confidence REAL,
            is_private BOOLEAN,
            followers INTEGER,
            platform TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # =======================================================
    # YOUR 4 SPECIFIC PROFILES WITH DIFFERENT SCORES
    # =======================================================
    realistic_data = [
        ('virat.kohli', 'Low Risk', 99.8, False, 268000000, 'Instagram'),
        ('aryandake_', 'Low Risk', 88.5, True, 816, 'Instagram'),
        ('_https.durgesh_', 'Low Risk', 85.2, True, 342, 'Instagram'),
        ('icy_pulse', 'High Risk', 94.7, False, 15, 'Instagram'),
        
        # A couple of extras just so the database isn't totally empty
        ('rahul.deshmukh.sion', 'Low Risk', 88.5, True, 890, 'Facebook'),
        ('iphone_giveaway_india_2026', 'High Risk', 98.7, False, 12, 'Instagram')
    ]

    print("Injecting your profiles into the system...")
    for data in realistic_data:
        try:
            c.execute('''
                INSERT INTO scans (username, status, confidence, is_private, followers, platform)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', data)
        except sqlite3.IntegrityError:
            pass 

    conn.commit()
    conn.close()
    print("Database is ready and locked in place!")

if __name__ == '__main__':
    setup_database()