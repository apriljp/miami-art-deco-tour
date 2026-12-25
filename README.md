# Miami Art Deco Tour

[Explore all 20 landmarks in 3D](https://apriljp.github.io/miami-art-deco-tour/) · [Watch the nighttime film](https://apriljp.github.io/miami-art-deco-tour/#film) · [Download the silent MP4](https://apriljp.github.io/miami-art-deco-tour/tour.mp4)

[![The Breakwater Hotel on Ocean Drive at night](ocean.jpg)](https://apriljp.github.io/miami-art-deco-tour/)

The tour starts on Ocean Drive in Miami Beach and reaches across Biscayne Bay to downtown Miami and Little Havana. Select a numbered pin or search for a landmark by name, street, architect or year. Each building opens in a real-time Three.js street scene.

- Drag to orbit. Scroll or pinch to zoom. Double-click or double-tap a detail to move closer.
- Choose Full view, Street, Detail or Aerial. Change the light between night, dusk and day.
- On a keyboard, use WASD to move, Q and E to change height, the arrow keys to switch buildings and Escape to return to the map.
- Share a specific view using its address, for example [the Colony Hotel](https://apriljp.github.io/miami-art-deco-tour/#building-1) or [Tower Theater](https://apriljp.github.io/miami-art-deco-tour/#building-20).

## The film

The 62-second film follows eight stops. The Colony, Breakwater, Carlyle and Avalon open the tour. Essex House, the National, Colony Theatre and Tower Theater follow. **Explore in 3D** opens the current stop. The film is silent and ends on the Tower marquee.

## Design and sources

The historic buildings are artistic reconstructions. Signs, elevations, materials and architectural features draw on historical and contemporary sources. Dimensions, unseen façades, adjacent buildings, interiors, landscaping and street activity are approximate. The map uses Miami-Dade County street, address, shoreline and footprint data. [Architectural references and map credits](CREDITS.md) · [Third-party notices](LICENSES.txt)

## Running the tour

The repository root is a self-contained GitHub Pages site. Serve the directory over HTTP with `python3 -m http.server 4173 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:4173). A WebGL 2 browser is required for interactive 3D.

[Download the editable project](source.zip) to inspect the source modules, regenerate the Three.js bundles, render the film or recreate the Blender library. The archive includes the runtime textures and GIS data. Copy the published `tour.mp4` to the extracted `public` folder to enable playback without re-rendering. See the included development notes for commands.
