# Living Scene V2 Art Asset Request

**Status:** Project-owner asset handoff required

Assets must contain no baked labels, values, cities, UI, alerts, or attribution. Light should arrive from upper-left/front so runtime cyan, violet, and amber overlays remain coherent.

| File | Use | Recommended size | Alpha / safe margin | Runtime overlay | Responsive use |
| --- | --- | --- | --- | --- | --- |
| `weather-globe-tokyo.png` | Tokyo globe surface | 1200×1200 | Transparent; 8% clear perimeter | Beacon, weather readout, orbit/rim | Shared 16:10/16:9 |
| `weather-globe-london.png` | London globe surface | 1200×1200 | Transparent; 8% clear perimeter | Beacon, weather readout, orbit/rim | Shared 16:10/16:9 |
| `weather-globe-new-york.png` | New York globe surface | 1200×1200 | Transparent; 8% clear perimeter | Beacon, weather readout, orbit/rim | Shared 16:10/16:9 |
| `moon-surface.png` | Cratered texture below analytic phase mask | 900×900 | Transparent; 10% clear perimeter | Phase mask, rim, ticks, time | Shared 16:10/16:9 |
| `orbital-traffic-instrument.png` | Curved floating orbital apparatus | 1200×900 | Transparent; 12% clear perimeter | Craft markers, route beacon, values | Shared with CSS crop/scale |
| `holo-terrain-diorama.png` | Organic floating terrain projection | 1200×900 | Transparent; 12% clear perimeter | Contour scan, beacons, compact readout | Shared with CSS crop/scale |

Weather assets should be cyan/blue with restrained dark land/ocean contrast. Moon should be neutral blue-gray with a violet-compatible rim. Orbital should use cyan with small amber navigation points. Terrain should use blue/violet with restrained amber energy routes.

If an asset is absent or fails to load, its module retains the code-native fallback shell and an internal `ASSET PENDING` status. No generated substitute is treated as final.
