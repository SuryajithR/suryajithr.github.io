# Seasonal Greeting & Festival Animation Guide

## 1. What is this feature?

The seasonal greeting is a small card displayed on your portfolio website.

It can show greetings for special occasions, such as:

- Goodbye, 2026
- Onam
- Halloween
- Diwali
- Christmas
- New Year

The card also displays an automatic animation every **5 seconds**.

## 2. Where is the code?

You will work with two files:

| File | What it controls |
|---|---|
| Your HTML file | Greeting title and message |
| `assets/css/styles.css` | Card appearance and animation styling |
| Your JavaScript file | Festival symbols, colors, and animation timing |

## 3. How to change the greeting

Open your HTML file and find the `.seasonal-greeting` section.

Change only the title and message.

Example:

```html
<h3 class="seasonal-greeting__title">GOODBYE, 2026</h3>
<p class="seasonal-greeting__message">
  Thank you for the memories, lessons, and moments that made this year special.
</p>
```

For Onam, you could change it to:

```html
<h3 class="seasonal-greeting__title">HAPPY ONAM</h3>
<p class="seasonal-greeting__message">
  Wishing you happiness, prosperity, and beautiful celebrations.
</p>
```

## 4. How to change the festival animation

Open your JavaScript file.

Find the section:

`FESTIVAL GREETING ANIMATIONS`

Inside it, look for the `festival` settings:

```js
const festival = {
  effect: 'fireworks',
  symbols: ['✦', '✧', '✺'],
  colors: ['#a995ff', '#ffd166', '#ffffff', '#8b7cff'],
  interval: 5000
};
```

You can change these settings for each festival.

### Goodbye, 2026

```js
symbols: ['✦', '✧', '✺'],
colors: ['#a995ff', '#ffd166', '#ffffff', '#8b7cff'],
```

### Onam

```js
symbols: ['✿', '❀', '❁'],
colors: ['#ff9933', '#ffd700', '#ff5c8a', '#ffffff'],
```

### Halloween

```js
symbols: ['🦇', '✦', '🎃'],
colors: ['#ff7518', '#9b5de5', '#222222', '#ffd166'],
```

### Diwali

```js
symbols: ['✦', '✺', '✧'],
colors: ['#ffd700', '#ff8c00', '#ffffff', '#ffcf56'],
```

**What do these settings mean?**

- `symbols`: The shapes or emojis used in the animation.
- `colors`: The colors used for the particles.
- `interval`: How often the animation repeats, in milliseconds.
- `5000` means 5 seconds.

The current animation uses the same outward burst movement for every festival. Changing the symbols and colors changes its appearance, but not its movement.

## 5. How to change the animation timing

Find:

```js
interval: 5000
```

Use these values:

| Timing | Value |
|---|---:|
| 3 seconds | `3000` |
| 5 seconds | `5000` |
| 8 seconds | `8000` |
| 10 seconds | `10000` |

For the current design, keep it at `5000`.

## 6. Important things to remember

1. Keep the existing HTML card structure.
2. Change only the greeting title and message.
3. Change the festival symbols and colors in JavaScript.
4. Keep the CSS animation code in `styles.css`.
5. Do not add another copy of the animation JavaScript.
6. Save all files and refresh your website to see the changes.

## 7. Quick festival update checklist

- [ ] Update the greeting title.
- [ ] Update the greeting message.
- [ ] Change the festival symbols.
- [ ] Change the festival colors.
- [ ] Check the animation on desktop.
- [ ] Check the animation on mobile.

---

**Remember:** You do not need to redesign the card for every festival. Keep the same card and update its text, symbols, and colors to give your portfolio a fresh seasonal look.