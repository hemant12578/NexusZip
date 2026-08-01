import os
import sys

# Add backend directory to path so imports work cleanly
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from main import app

# Vercel entrypoint
handler = app
