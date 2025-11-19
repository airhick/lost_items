# GLATT Mall Zurich - Lost Items Registration

A beautiful, modern web application for registering lost items at GLATT Mall in Zurich. This application allows users to upload photos of lost items, which are then sent to a webhook and stored locally in the browser.

## 🌟 Features

- **Modern, Clean UI**: White theme with rounded edges and smooth animations
- **Camera Integration**: Take photos directly from your device's camera (mobile & desktop)
- **Image Upload**: Drag & drop or click to upload images from your device
- **Webhook Integration**: Automatically sends images to the n8n webhook endpoint
- **Local Storage**: Stores uploaded images in browser's localStorage for easy reference
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Image Preview**: View images before submitting
- **Recent Items Gallery**: Displays the last 20 uploaded items

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for webhook integration)

### Installation

1. Simply open the `index.html` file in your web browser
2. No build process or dependencies required!

### Usage

1. **Choose Input Method**:
   - Click "Take Photo" to open your device's camera
   - Click "Upload Photo" to browse and select an image from your device
   - Or drag and drop an image onto the upload area

2. **Capture or Select Image**:
   - **Camera Mode**: Take a photo using your device's camera
   - **Upload Mode**: Select an image file from your device
   - Supported formats: PNG, JPG, JPEG
   - Maximum file size: 10MB

3. **Preview**:
   - Review the captured/uploaded image
   - Use "Change Image" button to select a different image

4. **Submit**:
   - Click "Submit Item" to send the image
   - The image will be sent to the webhook and stored locally

5. **View Recent Items**:
   - Scroll down to see all previously uploaded items
   - Items are stored in your browser's localStorage

## 🔧 Configuration

### Webhook URL

The webhook endpoint is configured in `script.js`:

```javascript
const WEBHOOK_URL = 'https://n8n.goreview.fr/webhook-test/glatt-lost-items';
```

To change the webhook URL, edit this constant in the `script.js` file.

### Storage Limits

The application stores up to 20 recent items in localStorage. To change this limit, modify the following line in `script.js`:

```javascript
const limitedItems = items.slice(0, 20);
```

## 📁 File Structure

```
/
├── index.html      # Main HTML structure
├── styles.css      # Styling and design
├── script.js       # Functionality and logic
└── README.md       # This file
```

## 🎨 Design Features

- **Color Scheme**: Clean white background with blue accents
- **Typography**: System fonts for optimal performance and readability
- **Animations**: Smooth transitions and hover effects
- **Shadows**: Subtle shadows for depth and modern look
- **Border Radius**: 12-24px rounded corners throughout

## 💾 Data Storage

### What is stored:
- Image data (Base64 encoded)
- Filename
- Upload timestamp
- File size

### Where it's stored:
- Browser's localStorage (client-side only)
- Webhook endpoint receives the image data

### Privacy:
- All data is stored locally in your browser
- No server-side storage except via the webhook
- Clear browser data to remove all stored items

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📱 Mobile Support

Fully responsive design that works on:
- Smartphones (iOS & Android)
- Tablets
- Desktop computers

## 🛠️ Technical Details

### Technologies Used:
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- localStorage API
- Fetch API for webhook integration
- FileReader API for image processing
- HTML5 Camera Capture API (input capture attribute)

### No Dependencies:
This project uses zero external libraries or frameworks, making it lightweight and fast.

## 🔒 Security Notes

- File type validation (images only)
- File size limit (10MB)
- Client-side validation before upload
- No sensitive data stored

## 📝 Future Enhancements

Potential features for future versions:
- Item description field
- Category selection
- Search and filter functionality
- Export items as PDF/CSV
- Multi-language support
- Admin dashboard

## 🐛 Troubleshooting

### Camera not working?
- Ensure you've granted camera permissions in your browser
- Check that your device has a camera
- Try using HTTPS or localhost (camera access requires secure context)
- On mobile, ensure the browser has camera permissions enabled

### Images not uploading?
- Check your internet connection
- Verify the webhook URL is accessible
- Check browser console for errors

### Images not showing in gallery?
- Check if localStorage is enabled in your browser
- Clear browser cache and reload
- Verify browser supports localStorage

### Drag & drop not working?
- Ensure you're using a supported browser
- Try clicking to upload instead
- Check if files are valid image formats

## 📄 License

© 2025 GLATT Mall Zurich - All rights reserved

## 👨‍💻 Support

For support or questions, please contact GLATT Mall administration.

---

**Built with ❤️ for GLATT Mall Zurich**

# lost_items
