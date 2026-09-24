import os
import json
import instaloader
import shutil

# Initialize Instaloader
L = instaloader.Instaloader(download_pictures=True, download_video_thumbnails=False, download_geotags=False, download_comments=False, save_metadata=False, compress_json=False)

MEMBERS_FILE = 'data/members.json'
IMAGE_DIR = 'public/Images/members'

def fetch_photos():
    if not os.path.exists(IMAGE_DIR):
        os.makedirs(IMAGE_DIR)

    with open(MEMBERS_FILE, 'r') as f:
        members = json.load(f)

    updated = False
    for member in members:
        # If they don't have a photo yet but do have an instagram handle
        if not member.get('photo') and member.get('instagram'):
            handle = member['instagram'].strip('@')
            print(f"[*] Fetching profile picture for {member['name']} (@{handle})...")
            
            try:
                # Get the profile from instagram
                profile = instaloader.Profile.from_username(L.context, handle)
                
                # Instaloader downloads to a folder named after the handle. 
                # We can just download the profile pic directly using their URL if we want, 
                # but instaloader's built-in download works too.
                L.download_profile(handle, profile_pic_only=True)
                
                # Find the downloaded .jpg file in the newly created directory
                downloaded_dir = handle
                if os.path.exists(downloaded_dir):
                    for file in os.listdir(downloaded_dir):
                        if file.endswith('.jpg'):
                            # Move and rename the file
                            src = os.path.join(downloaded_dir, file)
                            dest_filename = f"{member['id']}.jpg"
                            dest_path = os.path.join(IMAGE_DIR, dest_filename)
                            
                            shutil.move(src, dest_path)
                            print(f"[+] Successfully saved {dest_filename}")
                            
                            # Update the JSON data
                            member['photo'] = f"/Images/members/{dest_filename}"
                            updated = True
                            break
                    
                    # Clean up the leftover directory created by Instaloader
                    shutil.rmtree(downloaded_dir)
            except Exception as e:
                print(f"[-] Failed to fetch for {handle}: {e}")

    # Save the updated members.json
    if updated:
        with open(MEMBERS_FILE, 'w') as f:
            json.dump(members, f, indent=2)
        print("\n[+] Updated data/members.json with new photo paths!")
    else:
        print("\n[*] No new photos were fetched.")

if __name__ == "__main__":
    fetch_photos()
