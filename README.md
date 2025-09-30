# BetterMe, BetterFuture Demo Setup

## Adding Oprah Winfrey Image

To use a local image of Oprah Winfrey for your demo:

1. **Add your image file:**
   - Save your `OprahWinfrey.jpeg` file in the same folder as `index.html`
   - Make sure the filename matches exactly: `OprahWinfrey.jpeg`

2. **Update the image source:**
   - The app is currently set to use an Unsplash image
   - To use your local image instead, update line 45 in `script.js`:
   
   ```javascript
   // Change from:
   image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=120&h=120&fit=crop&crop=face",
   
   // To:
   image: "./OprahWinfrey.jpeg",
   ```

3. **Demo behavior:**
   - The app is now configured to always show Oprah Winfrey when someone uploads a photo
   - This makes it perfect for demonstrations
   - The image will appear in a circular frame with a nice shadow effect

## File Structure
```
your-project/
├── index.html
├── styles.css
├── script.js
├── OprahWinfrey.jpeg  (add this file)
└── README.md
```

## Testing
1. Open `index.html` in your browser
2. Click "Upload Photo" in the Facial Inspiration Engine section
3. Select any image file
4. Oprah Winfrey's profile will appear as the matched result