import os
import json
from PIL import Image, ImageChops

def get_dominant_color(image_path):
    try:
        img = Image.open(image_path)
        img = img.resize((50, 50)) 
        img = img.convert('RGB')
        
        pixels = list(img.getdata())
        r_total = sum([p[0] for p in pixels])
        g_total = sum([p[1] for p in pixels])
        b_total = sum([p[2] for p in pixels])
        count = len(pixels)
        
        r, g, b = r_total//count, g_total//count, b_total//count
        if r + g + b < 100:
            r = min(255, r + 50)
            g = min(255, g + 50)
            b = min(255, b + 50)
            
        return f"#{r:02x}{g:02x}{b:02x}"
    except Exception as e:
        return "#1e3a8a" 

def create_glitch_image(image_path, output_path):
    try:
        img = Image.open(image_path)
        img = img.convert('RGB')
        
        r, g, b = img.split()
        r_shifted = ImageChops.offset(r, 15, 0)
        b_shifted = ImageChops.offset(b, -15, 0)
        
        glitched = Image.merge("RGB", (r_shifted, g, b_shifted))
        # Use 100 quality so user doesn't see degradation
        glitched.save(output_path, "JPEG", quality=100)
        return True
    except Exception as e:
        return False

bits_dir = "/home/gurkirat/Projects/Roboknox_CCET/WebPortal/frontend/public/bits"
colors_dict = {}

print("Starting preprocessing...")

# Automatically process all images
for filename in sorted(os.listdir(bits_dir)):
    if not filename.lower().endswith(('.jpg', '.jpeg', '.png')):
        continue
    if "_glitch" in filename:
        continue
        
    filepath = os.path.join(bits_dir, filename)
    
    color = get_dominant_color(filepath)
    colors_dict[f"/bits/{filename}"] = color
    
    glitch_filename = filename.replace(".jpg", "_glitch.jpg").replace(".png", "_glitch.jpg").replace("~", "_")
    glitch_filepath = os.path.join(bits_dir, glitch_filename)
    
    print(f"Processing {filename} -> Color: {color}")
    create_glitch_image(filepath, glitch_filepath)

# Save colors to json
data_dir = "/home/gurkirat/Projects/Roboknox_CCET/WebPortal/frontend/data"
os.makedirs(data_dir, exist_ok=True)
with open(os.path.join(data_dir, "bits_colors.json"), "w") as f:
    json.dump(colors_dict, f, indent=2)

print("Preprocessing complete!")
