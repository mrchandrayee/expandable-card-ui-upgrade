# Expandable Card UI Upgrade

Runnable reconstruction of the uploaded 13.17-second screen recording.

## Run locally
No framework, package install or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Recreated UI
- Header: EXPANDABLE CARD UI UPGRADE — HTML | CSS | JS.
- Basic and Premium Expandable Card columns.
- Project Overview card, initially expanded.
- Team Members card, initially collapsed; click its chevron to expand.
- Project description, High Priority, In Progress and May 20, 2025 metadata.
- Team Members expansion with member avatars and +4 Members label.
- Premium teal border, folder icon, purple team icon, soft shadow and hover treatment.
- Accessible expand buttons with aria-expanded state.
- Responsive mobile layout.

## Legible source code extracted from the screen

### HTML structure
```html
<div class="expand-card premium-card">
  <div class="expand-header">
    <div class="expand-icon"></div>
    <div class="expand-info">
      <h3>Project Overview</h3>
      <p>Complete project details...</p>
    </div>
    <button class="expand-btn">
      <i class="bi bi-chevron-down"></i>
    </button>
  </div>
  <div class="expand-content">
    <p>This project aims to deliver...</p>
    <div class="card-meta"></div>
  </div>
</div>
```

### CSS values visible in the video
```css
.premium-card {
  position: relative;
  background: #fff;
  border: 1px solid #b8eeee;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 15px 35px
    rgba(13, 165, 166, .10);
  transition: all .3s ease;
}

.expand-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
}

.premium-card.active .expand-content {
  max-height: 300px;
  opacity: 1;
}

.expand-content {
  max-height: 0;
  opacity: 0;
  transition: all .3s ease;
}
```

### JavaScript visible in the video
```js
const button = card.querySelector(".expand-btn");
button.addEventListener("click", () => {
  card.classList.toggle("active");
});
```

The video code panels are small, so this project preserves the readable source snippets and builds out the rest of the functional UI. It is a faithful runnable reconstruction, not a byte-for-byte copy of unseen original source. No backend/API is connected.
