# Norse Search Widget

An embeddable search widget built with Preact, Vite, and Vanilla Extract. This widget can be integrated into any website to provide a customizable search interface.

## Features

- 🚀 Built with Preact for minimal bundle size
- 🎨 Styled with Vanilla Extract for type-safe, zero-runtime CSS
- 📦 Bundled with Vite for optimal performance
- 🔌 Framework-agnostic - works with any website
- 🎨 Customizable styles - no Shadow DOM, easy to override with CSS
- 🌐 Configurable per tenant (colors, border radius, text)
- 📱 Responsive design

## Usage

### Using UMD Build (Direct Script Tag)

The simplest way to use the widget is with automatic initialization:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Search Widget Demo</title>
    <!-- Import widget styles -->
    <link
      rel="stylesheet"
      href="https://search-widget.c211.io/latest/search-widget.css"
    />
  </head>
  <body>
    <!-- Container for the widget with tenant ID, API domain, and locale -->
    <div
      id="search-widget"
      tid="your-tenant-id"
      d="https://your-domain.com"
      l="en"
      wid="your-widget-id"
      st="_blank"
      ml="Search for resources at our partner, 211"
      si="false"
    ></div>

    <!-- Load the widget script - it will auto-initialize -->
    <script src="https://search-widget.c211.io/latest/search-widget.umd.js"></script>
  </body>
</html>
```

The widget will automatically detect the following attributes:

- `tid` (required) - Tenant ID
- `d` (required) - Domain
- `l` (optional) - Locale (defaults to "en")
- `wid` (optional) - Widget ID used for analytics tracking
- `st` (optional) - Search target (e.g., "\_blank", "\_self", "\_parent", "\_top"; defaults to "\_blank")
- `ml` (optional) - Modal label text to display above search inputs (e.g., "Search for resources at our partner, 211")
- `si` (optional) - Style important flag ("true" or "false"; defaults to "false"). When set to "true", adds `!important` to widget styles to override conflicting styles from the host website. **Not recommended** unless you experience style conflicts.

The widget will fetch the tenant configuration from the specified domain before rendering. The locale defaults to "en" if not specified.

### Changing Locale Dynamically

The widget fetches locale-specific configuration from the CMS when it mounts. To update the locale, the widget needs to be unmounted and remounted with the new locale setting.

A convenient method is exposed on `window.searchWidget` that handles this automatically:

```javascript
// Update the widget to Spanish
// This will unmount the current instance and remount with Spanish locale
window.searchWidget.updateLocale("es");
```

### Customizing Styles

The widget uses CSS variables for theming and does not use Shadow DOM, making it easy to customize with your own CSS:

```html
<style>
  /* Override primary color and border radius via CSS variables */
  #search-widget {
    --widget-primary: #764ba2;
    --widget-radius: 12px;
  }

  /* Or target specific widget elements by ID */
  #sw-container {
    background-color: #764ba2 !important;
    padding: 2rem !important;
  }
</style>
```

## Search link

Search opens `https://<tenant domain>/<locale>/search` with the query, `location`
and, when a place was picked, its `coords`.

- **Area** (a state, county, city or ZIP that Norse knows the shape of): the
  geocoder hit carries a `region_id`, sent as `region` (e.g. `county:53033`).
  Norse lists the resources in that area. The radius select stays: picking an
  area sets it to "Area only" (no `distance` sent), and any other choice is
  sent as `distance`, the miles past the area's outline (at most 100).
  `coords` stay as the origin for sorting by distance.
- **Point** (an address, "Use my location", or a place with no `region_id`):
  `coords` plus the picked `distance`, a radius search as before. Going back
  from an area to a point restores the visitor's own radius pick, else the
  CMS default radius.

See `docs/area-search.md` in Norse for how Norse searches an area.

## Development

### Prerequisites

- Node.js (v24 or higher recommended)
- npm or yarn

### Setup

1. Clone the repository:

```bash
git clone https://github.com/211-Connect/Norse-Search-Widget.git
cd Norse-Search-Widget
```

2. Install dependencies:

```bash
yarn
```

3. Build widget in watch mode:

```bash
yarn dev
```

4. Serve demo page (`index.html`) to show search widget:

```bash
yarn serve
```

This will start a local server at `http://localhost:4173` with the demo page.

### Build

To build the widget for production:

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory:

- `search-widget.umd.js` - UMD build for direct script inclusion
- `search-widget.es.js` - ES module build for modern bundlers
- `search-widget.css` - Widget styles (required)
- `index.html` - demonstration page
- `index.css` - styles for the demonstration page

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
