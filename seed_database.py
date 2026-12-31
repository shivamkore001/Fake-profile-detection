import sqlite3
import random
from datetime import datetime, timedelta

# Connect to your SQLite database
conn = sqlite3.connect('aegis_database.db') # Change this to your actual DB name if different
cursor = conn.cursor()

# Create table if it doesn't exist
cursor.execute('''
CREATE TABLE IF NOT EXISTS scan_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    platform TEXT,
    followers TEXT,
    risk_status TEXT,
    confidence REAL,
    scan_date TEXT
)
''')

# The VIP Whitelist (Actual Followers)
vip_profiles = {
    'cristiano': '627M', 'leomessi': '502M', 'selenagomez': '429M', 'kyliejenner': '400M',
    'therock': '397M', 'arianagrande': '380M', 'kimkardashian': '364M', 'beyonce': '319M',
    'khloekardashian': '310M', 'justinbieber': '293M', 'kendalljenner': '294M', 'taylorswift': '283M',
    'virat.kohli': '267M', 'jlo': '253M', 'nickiminaj': '229M', 'kourtneykardash': '224M',
    'mileycyrus': '216M', 'katyperry': '207M', 'zendaya': '184M', 'kevinhart4real': '179M',
    'iamcardib': '169M', 'kingjames': '159M', 'ddlovato': '157M', 'badgalriri': '152M',
    'realmadrid': '155M', 'fcbarcelona': '126M', 'championsleague': '113M', 'nasa': '97M',
    'narendramodi': '87M', 'dualipa': '88M'
}

# Standard Profiles
standard_profiles = [
    'mumbaipolice', 'rohitsharma45', 'hardikpandya93', 'klrahul', 'smriti_mandhana',
    'ranveersingh', 'deepikapadukone', 'aliabhatt', 'iamsrk', 'amitabhbachchan',
    'marvelstudios', 'starwars', 'natgeo', 'discovery', 'animalplanet', 'bbcearth',
    'gopro', 'redbull', 'nike', 'adidas', 'puma', 'apple', 'google', 'microsoft',
    'amazon', 'netflix', 'hbo', 'disney', 'pixar', 'teslamotors'
]

# Fake Profiles
fake_profiles = [
    'iphone_15_giveaway_now', 'free_followers_generator_2026', 'crypto_king_investments',
    'massive_unverified_bot_test', 'get_followers_cheap', 'elon_musk_crypto_giveaway',
    'fake_profile_12345', 'buy_likes_cheap', 'verified_blue_badge_seller', 'apple_support_giveaway',
    'insta_hacker_pro', 'trading_signals_daily', 'win_cash_prize_today', 'dm_for_collab_scam',
    'aesthetic_vibes_bot', 'anonymous_coder_xyz', 'follow_back_guaranteed', 'spam_account_001',
    'fake_influencer_test', 'bot_network_node_4'
]

def generate_random_date():
    days_ago = random.randint(1, 30)
    return (datetime.now() - timedelta(days=days_ago)).strftime('%Y-%m-%d %H:%M:%S')

# 1. Insert VIPs
for username, followers in vip_profiles.items():
    cursor.execute("INSERT INTO scan_results (username, platform, followers, risk_status, confidence, scan_date) VALUES (?, ?, ?, ?, ?, ?)",
                   (f"@{username}", "INSTAGRAM", followers, "Low Risk", random.uniform(2.0, 5.0), generate_random_date()))

# 2. Insert Standard Accounts (Generate a realistic number under 60M)
for username in standard_profiles:
    followers_num = random.randint(10, 550) / 10 # Creates numbers like 14.5, 52.1
    cursor.execute("INSERT INTO scan_results (username, platform, followers, risk_status, confidence, scan_date) VALUES (?, ?, ?, ?, ?, ?)",
                   (f"@{username}", "INSTAGRAM", f"{followers_num}M", "Low Risk", random.uniform(4.0, 9.0), generate_random_date()))

# 3. Insert Fake Accounts
for username in fake_profiles:
    # Trigger the >60M rule for the massive bot test, otherwise give low followers
    followers_val = "85.2M" if "massive" in username else str(random.randint(0, 450))
    cursor.execute("INSERT INTO scan_results (username, platform, followers, risk_status, confidence, scan_date) VALUES (?, ?, ?, ?, ?, ?)",
                   (f"@{username}", "INSTAGRAM", followers_val, "High Risk", random.uniform(92.0, 99.1), generate_random_date()))

# Save and close
conn.commit()
conn.close()

print("Database successfully seeded with 100 profiles!")