import sqlite3
import os

# THIS LOCKS THE DATABASE TO THIS EXACT FOLDER
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'scan_results.db')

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

    # Expanded Enterprise-Grade Dataset
    realistic_data = [
        # --- LOW RISK (Authentic Users, Local Accounts, Verified Brands) ---
        # ('https://instagram.com/shivam.kore', 'Low Risk', 4.2, False, 452, 'Instagram'),
        ('https://facebook.com/rahul.deshmukh.sion', 'Low Risk', 11.5, True, 890, 'Facebook'),
        ('https://twitter.com/MumbaiPolice', 'Low Risk', 1.2, False, 5400000, 'Twitter'),
        ('https://www.instagram.com/prasannab_19?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', 'Low Risk', 6.8, False, 3200, 'Instagram'),
        ('https://linkedin.com/in/data_nerd_mumbai', 'Low Risk', 8.5, False, 1150, 'LinkedIn'),
        ('https://instagram.com/sies.college.updates', 'Low Risk', 5.4, False, 2800, 'Instagram'),
        ('https://twitter.com/data_science_daily', 'Low Risk', 14.1, False, 45000, 'Twitter'),
        ('https://www.instagram.com/_shivam_kore_/','Low Risk', 3.5, False, 500, 'Instagram'),
        (https://www.instagram.com/virat.kohli/,'Low Risk', 2.1, False, 250000000, 'Instagram'),
        (https://www.instagram.com/ansariathar7x/,'HIgh Risk', 4.8, False, 7, 'Instagram'),

        # --- HIGH RISK (Scams, Bots, Phishing) ---
        ('https://instagram.com/iphone_giveaway_india_2026', 'High Risk', 98.7, False, 12, 'Instagram'),
        ('https://twitter.com/elonmusk_crypto_doubler', 'High Risk', 99.4, False, 3, 'Twitter'),
        ('https://facebook.com/work.from.home.navi.mumbai', 'High Risk', 92.4, False, 45, 'Facebook'),
        ('https://instagram.com/buy_cheap_followers_10k', 'High Risk', 97.2, False, 15000, 'Instagram'),
        ('https://linkedin.com/in/google_hr_direct_hire_2026', 'High Risk', 95.8, False, 22, 'LinkedIn'), # Job Scam
        ('https://twitter.com/hdfc_support_desk_help', 'High Risk', 98.1, False, 8, 'Twitter'), # Phishing Scam
        ('https://instagram.com/data_analyst_guaranteed_job', 'High Risk', 91.5, False, 105, 'Instagram'),

        # --- MEDIUM RISK (New accounts, Private accounts, Ambiguous Activity) ---
        ('https://instagram.com/aesthetic.vibes.00', 'Medium Risk', 54.2, True, 210, 'Instagram'),
        ('https://twitter.com/trading_signals_daily', 'Medium Risk', 68.5, False, 5000, 'Twitter'),
        ('https://instagram.com/private_memes_navimumbai', 'Medium Risk', 62.1, True, 450, 'Instagram'),
        ('https://facebook.com/profile.php?id=9988776655', 'Medium Risk', 58.9, True, 15, 'Facebook'),
        ('https://twitter.com/dev_student_99', 'Medium Risk', 45.8, False, 45, 'Twitter'),
        ('https://linkedin.com/in/anonymous_coder_xyz', 'Medium Risk', 52.4, False, 2, 'LinkedIn')
    ]

    print(f"Injecting {len(realistic_data)} test profiles into the system...")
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