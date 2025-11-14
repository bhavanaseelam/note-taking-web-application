from pymongo import MongoClient

# MongoDB connection
try:
    client = MongoClient('mongodb://localhost:27017/')
    db = client["note_app"]
    users_collection = db["users"]
    notes_collection = db["notes"]
    
    # Check connection
    client.admin.command('ismaster')
    print("MongoDB connection successful")
except Exception as e:
    print(f"MongoDB connection failed: {e}")
    # You might want to exit the application here if the database connection fails
    # import sys
    # sys.exit(1)