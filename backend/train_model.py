import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import joblib

# ================== 1. Synthetic Data Generation ==================
# We need data that matches the 9 features in your app.py
# Features: [followers, following, posts, ff_ratio, username_len, has_num, bio_len, has_pic, pf_ratio]

def generate_fake_profiles(n=1000):
    data = []
    for _ in range(n):
        following = np.random.randint(500, 5000)
        followers = np.random.randint(0, 100)  # Fakes usually have low followers
        posts = np.random.randint(0, 5)        # Low activity
        
        # Fake characteristics
        username_len = np.random.randint(8, 20)
        has_num = np.random.choice([0, 1], p=[0.2, 0.8]) # Fakes often have numbers
        bio_len = np.random.randint(0, 20)     # Short/Empty bio
        has_pic = np.random.choice([0, 1], p=[0.6, 0.4]) # 40% chance of having pic
        
        # Ratios
        ff_ratio = followers / (following + 1)
        pf_ratio = posts / (followers + 1)
        
        data.append([followers, following, posts, ff_ratio, username_len, has_num, bio_len, has_pic, pf_ratio, 1]) # 1 = Fake
    return np.array(data)

def generate_real_profiles(n=1000):
    data = []
    for _ in range(n):
        following = np.random.randint(50, 1000)
        followers = np.random.randint(200, 50000) # Real ppl have followers
        posts = np.random.randint(10, 500)        # Healthy activity
        
        # Real characteristics
        username_len = np.random.randint(5, 15)
        has_num = np.random.choice([0, 1], p=[0.8, 0.2]) # Mostly text usernames
        bio_len = np.random.randint(20, 150)   # Detailed bio
        has_pic = 1                            # Real ppl usually have pics
        
        # Ratios
        ff_ratio = followers / (following + 1)
        pf_ratio = posts / (followers + 1)
        
        data.append([followers, following, posts, ff_ratio, username_len, has_num, bio_len, has_pic, pf_ratio, 0]) # 0 = Real
    return np.array(data)

# Combine Data
print("Generating synthetic training dataset...")
fake_data = generate_fake_profiles(2000)
real_data = generate_real_profiles(2000)
dataset = np.vstack((fake_data, real_data))
np.random.shuffle(dataset)

# Create DataFrame
columns = ['followers', 'following', 'posts', 'ff_ratio', 'username_len', 'has_num', 'bio_len', 'has_pic', 'pf_ratio', 'label']
df = pd.DataFrame(dataset, columns=columns)

# ================== 2. Model Training ==================
X = df.drop('label', axis=1)
y = df['label']

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Random Forest
print("Training Random Forest Classifier...")
model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
print(f"\nModel Accuracy: {accuracy_score(y_test, y_pred) * 100:.2f}%")
print("\nClassification Report:\n", classification_report(y_test, y_pred))

# ================== 3. Save Model ==================
joblib.dump(model, 'fake_profile_model.pkl')
print("\nSUCCESS: 'fake_profile_model.pkl' saved! Ready for app.py.")