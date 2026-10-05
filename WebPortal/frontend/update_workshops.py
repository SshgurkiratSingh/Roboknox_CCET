import json
import os

filepath = 'data/workshops.json'
with open(filepath, 'r') as f:
    workshops = json.load(f)

new_workshop = {
    "id": "multiplexing",
    "title": "Multiplexing & Charlieplexing",
    "subtitle": "Learn how to control massive arrays of LEDs using only a few microcontroller pins by exploiting persistence of vision and tri-state logic.",
    "level": "Intermediate",
    "duration": "2 hours",
    "highlights": [
        "Matrix Scanning",
        "Persistence of Vision",
        "Charlieplexing",
        "Tri-state logic (High-Z)"
    ],
    "icon": "cube",
    "path": "/workshops/multiplexing",
    "resources": [
        {
            "label": "Multiplexing Guide",
            "href": "https://en.wikipedia.org/wiki/Multiplexed_display"
        },
        {
            "label": "Charlieplexing Explained",
            "href": "https://en.wikipedia.org/wiki/Charlieplexing"
        }
    ],
    "frames": []
}

workshops.insert(2, new_workshop) # insert after the first few

with open(filepath, 'w') as f:
    json.dump(workshops, f, indent=4)

print("Added multiplexing to workshops.json")
