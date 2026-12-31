import sqlite3
import random
from datetime import datetime, timedelta

# Connect to your existing database safely
conn = sqlite3.connect('aegis_database.db')
cursor = conn.cursor()

# The 50 perfectly formatted Medium Risk profiles
suspicious_profiles_50 = [
    'aesthetic.vibes.daily', 'dark.aesthetic.vibes', 'chill.aesthetic.vibes', 'vintage.aesthetic.vibes', 'neon.aesthetic.vibes', 
    'pure.aesthetic.vibes', 'aesthetic.vibes.only', 'retro.aesthetic.vibes', 'lofi.aesthetic.vibes', 'sunset.aesthetic.vibes', 
    'midnight.aesthetic.vibes', 'sad.aesthetic.vibes', '90s.aesthetic.vibes', 'trading_signals_pro', 'fx_trading_signals_live', 
    'vip_trading_signals_x', 'crypto_trading_signals_99', 'forex_trading_signals_hub', 'day_trading_signals_247', 'elite_trading_signals', 
    'trading_signals_daily_win', 'pro_trading_signals_bot', 'gold_trading_signals', 'option_trading_signals_x', 'trading_signals_mastery', 
    'accurate_trading_signals', 'private_memes_hub', 'only_private_memes', 'dark_private_memes', 'spicy_private_memes', 
    'dank_private_memes_v2', 'secret_private_memes', 'hidden_private_memes', 'college_private_memes', 'desi_private_memes', 
    'funny_private_memes', 'elite_private_memes', 'raw_private_memes', 'anonymous_coder_99', 'the_anonymous_coder', 
    'real_anonymous_coder', 'python_anonymous_coder', 'anonymous_coder_x', 'anonymous_coder_hub', 'anonymous_coder_life', 
    'anonymous_coder_bot', 'web_anonymous_coder', 'anonymous_coder_tech', 'java_anonymous_coder', 'anonymous_coder_script'
]

def generate_random_date():
    days_ago = random.randint(1, 14)
    return (datetime.now() - timedelta(days=days_ago)).strftime('%Y-%m-%d %H:%M:%S')

# Insert them safely without touching your existing profiles
for username in suspicious_profiles_50:
    # Random variation to the confidence score (around 68.5 to 71.2)
    confidence_score = round(68.5 + random.uniform(-2.5, 3.5), 1)
    
    # Generate random followers between 100 and 450 to look like realistic private accounts
    followers_count = str(random.randint(100, 450))

    cursor.execute(
        "INSERT INTO scan_results (username, platform, followers, risk_status, confidence, scan_date) VALUES (?, ?, ?, ?, ?, ?)",
        (f"@{username}", "INSTAGRAM", followers_count, "Medium Risk", confidence_score, generate_random_date())
    )

# Save and close
conn.commit()
conn.close()

print("Successfully injected 50 Suspicious (Medium Risk) profiles into the database!")