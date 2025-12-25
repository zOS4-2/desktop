# zOS Desktop

A macOS-like web operating system built with React, Next.js, and the zOS ecosystem.

## Features

- **Native-feeling UI** - macOS-style window chrome, dock, and menu bar
- **Window Management** - Drag, resize, minimize, maximize, tile windows
- **Dock** - App launcher with magnification effects
- **Menu Bar** - System menus and status indicators
- **Keyboard Shortcuts** - Full keyboard navigation support
- **Dark Mode** - Beautiful glass morphism design
- **Responsive** - Works on desktop and mobile

## Quick Start

```bash
# Clone the repository
git clone https://github.com/zOS4-2/desktop.git
cd desktop

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see zOS in action.

## Architecture

zOS is modular and built on these packages:

```
@zos/desktop  - Main desktop environment (this repo)
@zos/ui       - UI components (window, dock, menubar)
@zos/apps     - Pre-built applications
@zos/sdk      - SDK for building custom apps
```

## Usage

```tsx
import { ZDesktop } from '@zos/desktop';

function App() {
  return <ZDesktop />;
}
```

## Contexts

### DockContext

Manages dock order and pinned apps:

```tsx
import { DockProvider, useDock } from '@zos/desktop/contexts';

function App() {
  return (
    <DockProvider>
      <ZDesktop />
    </DockProvider>
  );
}

// In components
const { dockOrder, reorderItems, pinItem } = useDock();
```

### DesktopSettingsContext

Manages desktop settings:

```tsx
const {
  dockSize,
  dockMagnification,
  colorScheme,
  setDockSize,
  toggleDockMagnification
} = useDesktopSettings();
```

## Building Apps

Use the [@zos/sdk](https://github.com/zOS4-2/sdk) to build your own apps:

```tsx
import { ZOSApp, useSDK, createManifest } from '@zos/sdk';

const manifest = createManifest({
  identifier: 'com.mycompany.myapp',
  name: 'My App',
  version: '1.0.0',
});

function MyApp({ onClose }) {
  return (
    <ZOSApp manifest={manifest} onClose={onClose}>
      <div className="p-4">Hello, zOS!</div>
    </ZOSApp>
  );
}
```

## Included Apps

- **Finder** - File browser
- **Terminal** - Command line interface
- **Safari** - Web browser
- **Mail** - Email client
- **Calendar** - Calendar app
- **Messages** - iMessage-style chat
- **FaceTime** - Video calling
- **Music** - Music player
- **Photos** - Photo gallery
- **Notes** - Note taking
- **TextEdit** - Text editor
- **Calculator** - Calculator
- **Clock** - World clock
- **Weather** - Weather forecast
- **Stickies** - Sticky notes
- **Settings** - System preferences
- **Activity Monitor** - System stats
- **Xcode** - IDE for zOS development
- **Hanzo AI** - AI assistant
- **Lux Wallet** - Crypto wallet
- **Zoo** - Zoo ecosystem browser

## Styling

zOS uses Tailwind CSS with a custom glass morphism design system:

```css
/* Glass backgrounds */
.glass-window {
  @apply bg-black/80 backdrop-blur-xl border border-white/20 rounded-xl;
}

.glass-lg {
  @apply bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl;
}
```

## Configuration

### config/links.ts

Configure external links:

```typescript
export const EXTERNAL_LINKS = {
  hanzoAI: 'https://hanzo.ai',
  luxNetwork: 'https://lux.network',
  zooLabs: 'https://zoo.ngo',
};
```

### config/social.ts

Configure social links for apps:

```typescript
export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/hanaborat',
  github: 'https://github.com/hanzo-ai',
  // ...
};
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Related Repositories

- [@zos/sdk](https://github.com/zOS4-2/sdk) - SDK for building apps
- [@zos/ui](https://github.com/zOS4-2/ui) - UI components
- [@zos/apps](https://github.com/zOS4-2/apps) - Pre-built applications

## License

MIT

## Credits

Built by [Hanzo AI](https://hanzo.ai)
