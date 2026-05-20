[README_diff.md](https://github.com/user-attachments/files/28056780/README_diff.md)
--- README.md (原始)


+++ README.md (修改后)
# Velorix Hero Section

A modern, animated Hero Section built with React and TypeScript featuring smooth video fade transitions and a sleek dark glass navigation design.

## Features

- **Smooth Video Fade Animations**: Custom opacity transition effects using `requestAnimationFrame` for buttery-smooth 60fps animations
- **Auto-looping Background Video**: Chrome star video that seamlessly loops with fade in/out effects
- **Dark Glass Navigation**: Frosted glass effect navigation bar with backdrop blur
- **Responsive Design**: Mobile-first approach with responsive typography and layout
- **Custom Fonts**: Uses Plus Jakarta Sans for headings and JetBrains Mono for subtitles
- **Clean UI Components**: Minimalist design with hover effects and transitions

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Lucide React** - Icon library (ArrowRight)
- **CSS/Tailwind-style classes** - Styling

## Installation

1. Install dependencies:

```bash
npm install lucide-react
```

2. Ensure you have React and TypeScript configured in your project.

## Usage

Import and use the `HeroSection` component in your React application:

```tsx
import HeroSection from './Qwen_tsx_20260520_2xmwgw52f';

function App() {
  return <HeroSection />;
}
```

## Component Structure

### Navigation Bar
- Logo on the left ("velorix")
- Center navigation links with dark glass effect
- CTA button on the right ("Join the wait")

### Hero Content
- Main heading with gradient text effect
- Subtitle with monospace font
- CTA button with arrow icon ("Watch it unfold")

### Video Section
- Bottom-centered looping video with fade animations
- Automatic play/pause with smooth opacity transitions

## Customization

### Fonts
The component loads Google Fonts automatically:
- **Plus Jakarta Sans** - For headings and UI text
- **JetBrains Mono** - For subtitle/monospace text

### Video Source
To change the background video, modify the `src` attribute in the `<video>` element:

```tsx
src="your-video-url.mp4"
```

### Colors & Styling
Modify the inline styles and className properties to customize:
- Background color (currently black)
- Text colors and opacity
- Glass effect intensity
- Button styles

## Animation Details

The video fade animation system includes:

1. **Fade In**: 500ms transition from opacity 0 to 1 when video loads
2. **Fade Out**: 500ms transition starting 0.55 seconds before video ends
3. **Loop**: Automatic restart with 100ms delay after video completes
4. **Frame-based Animation**: Uses `requestAnimationFrame` for smooth 60fps rendering

## Browser Support

- Modern browsers with support for:
  - CSS `backdrop-filter`
  - HTML5 Video
  - `requestAnimationFrame`
  - ES6+ JavaScript features

## License

MIT
