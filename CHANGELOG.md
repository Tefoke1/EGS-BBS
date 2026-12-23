# Changelog

## 0.11.2 · 2026-12-23

Game version: Empyrion 1.21 (build 5264) · Reforged Eden 2

- Update either edition in one click. The editor saves your project and restarts.
- Choose the folder, shortcuts and launch option during setup. Uninstalling from Windows keeps your projects and storage.
- Click the version number to verify and repair editor files.
- Installed copies of 0.11.0 get a 3.96 MB update. To move from the old ZIP, extract the new archive into an empty folder once.

## 0.11.0 · 2026-12-22

Game version: Empyrion 1.21 (build 5264) · Reforged Eden 2

- Installed copies support GitHub updates. Automatic downloads are optional. Installation requires confirmation. Portable users download the next ZIP manually.
- Restored textures on constructors, shield generators and other devices. Fixed missing trapdoors and trigger plates.
- The editor validates new game data before replacing the cache after an Empyrion or RE2 update.
- Click the version number to check for updates, expand individual release notes, copy diagnostics or open Boosty.

## 0.10.1 · 2026-12-17

Game version: Empyrion 1.21 (build 5264) · Reforged Eden 2

- Swap outer, inner or all armor, thrusters by thrust direction, fixed guns, turrets and drills. Compare stats, costs and conflicts before applying. Undo the whole refit in one step.
- Select a Factory resource and jump to its consumers in 3D. Hovering keeps the dialog steady.
- Dynamic X-ray fades the closest layer as you approach. The default radius is one cell.
- Search POIs by EPB name or filename. Browse catalog subgroups and device stats. Placement hints, an on-hover block card and visibility reset make switching builds easier.
- Updated hull import for Empyrion 1.21. Vanilla works on its own. RE2 is detected when installed.

## 0.9.11 · 2026-12-07

Game version: Empyrion 1.20.1 (build 5232) · Reforged Eden 2

First-run setup now works with Empyrion alone. Select Steam, SteamLibrary or the game folder. Reforged Eden 2 blocks, models and scenario selection are enabled when the scenario is installed.

## 0.9.10 · 2026-12-05

Game version: Empyrion 1.20.1 (build 5232) · Reforged Eden 2

**New since 0.8.0**

- **Scenario library.** Browse installed Empyrion and RE2 structures alongside personal and Workshop blueprints. Cards use the supplied image or generate an isometric sketch in the background for visible prefabs up to 8 MiB. Editing uses a copy. Protected game, world and Workshop folders cannot be overwritten. A partially recognised prefab can be inspected, with missing parts listed and EPB export disabled.
- **3D printing and modelling.** Export the whole build as binary STL, component-based 3MF or Wavefront OBJ. Set millimetres per grid cell and see the physical dimensions, including rotated parts. 3MF reuses repeated meshes. Check thin walls, open shells and overlapping parts in your slicer.
- **Deck plans and X-ray inspection.** Search an illustrated inventory by group, type and individual placement. Selecting a device opens its deck and highlights its footprint. Click a cell to select its entry, orbit the part through a translucent hull, or jump directly to that instance in first-person build mode.
- **Large blueprint navigation.** Decks and inventory labels are cached. On an already-open 609,206-block project, the first visit to Blueprint took 117 ms and revisiting a deck took 0.2 ms in the desktop test.
- **Factory compatibility.** Preview removal or replacement of incompatible devices for the selected scenario. See which parts change and why others cannot be replaced. Checks cover fit, mounting, device limits and the last primary core. Apply to the working copy and undo the entire change in one step. Affected devices can lose their settings and signal assignments.
- **Factory portraits.** Save a custom JPEG next to the EPB. Compose one, two or four views with independent angle, zoom, background, layer cut and visible categories. Add a styled title, block and device counts and the scenario name. The live preview updates while editing and the layout carries over to the next project.
- **Compartments and balance.** Check ventilated spaces or a point inside a room for a path to the exterior. Jump to marked openings. Compare the geometric centre with the dry centre of mass and see the offset in metres. Material-based masses now include all 56,354 blocks of MCRN-Leviathan-SC.
- **Filming and interface.** Choose a background in one thumbnail gallery. Five 8192 × 4096 panoramas are shared between photo/video and Factory portraits. The two orbital scenes add environment reflections. Input fields follow the dark theme and the library source filter now reads “All projects”.
- **EPB compatibility.** Read rotation codes 24–31 and retain their original encoding on save while the orientation is unchanged. BA_AlienTowerV2a now opens with all 506 blocks. RE2 Factory checks also recognise devices supplied by the installed scenario across Steam libraries.

## 0.8.0 · 2026-11-21

Game version: Empyrion 1.20.1 (build 5232) · Reforged Eden 2

- Choose one shared folder for models, recovery saves, photos and videos. Manage it from the storage menu.
- Open blueprints with up to 2,000,000 blocks. Inspect block airtightness, display the centre of mass or hide the realistic builder floor.
- Locate a signal device in 3D from its ship map. Assign groups directly to the eight quick-access buttons.
- Three space backgrounds and a capture gallery. During manual filming press F to fly, Space to ascend and Ctrl to descend. Use the wheel to adjust sliders.
- Faster camera movement and Full HD MP4 export on megaprojects. The author permits code reuse, changes and redistribution without separate permission.

## 0.7.0 · 2026-11-21

Game version: Empyrion 1.20.1 (build 5232) · Reforged Eden 2

- Inspect a blueprint, then press F to build in first person. Place rows, rotate multi-cell devices, work in symmetry and undo a whole row in one step.
- Equip shapes across materials in twelve quick slots. Paint individual faces, sample colors and textures, and rotate a texture or decal under the brush.
- Peel the outermost layers from the longest dimensions first. The inspector follows the part under the reticle.
- Estimate takeoff and payload at a chosen gravity. Compare thrust in six directions, acceleration and handling alongside component and Factory resource thumbnails.
- Trace a signal from its transmitter through logic to each receiver. Assign groups to eight switches and try the interactive two-sensor door tutorial.
- Frame a 4K PNG or an MP4 in the Photo / video workspace. Combine camera movement with a layer reveal on X, Y or Z.

## 0.7.0-beta.10 · 2026-11-19

Empyrion Galactic Survival **1.20.1 (build 5232)** · Reforged Eden 2.

- Models and photo materials took 25.85 and 30.92 seconds to prepare in two empty-cache runs. Beta.9 logged 71.96 seconds on the same PC. Lossless storage reduced the native texture cache from 3.75 to 1.25 GB.
- First launch opens with language selection, then finds Steam libraries. Welcome includes a performance check for all three rendering modes.
- Large projects show loading progress and can be cancelled before the scene changes. Fixed Mantar Dreadnought and Stargate SGU Destiny imports and the incorrect 256-cell export limit.
- Open and save projects in the native EPB format. Saving to the game creates a personal blueprint with a ship portrait. A companion JPG is available for local saves.
- Updated base-game and RE2 catalogs, xeno steel selection and core-based placement. Device groups, transmitters, receivers and 13 circuit types persist in the blueprint.
- The dedicated MP4 workspace combines X/Y/Z layer animation with manual, orbit and cinematic camera paths.

## 0.7.0-beta.1 — 2026-11-17

**Game version:** Empyrion Galactic Survival **1.20.1 (build 5232)** · Reforged Eden 2.

Native EPB export and personal library; million-block capacity and lower large-city memory; cinematic photo/PNG mode; MP4 camera paths, orbit and shot sequence; visible project loading; flight wheel speed; library refresh and material/forcefield fixes. New bilingual illustrated documentation and transparent security notes. Experimental beta: see README for measured limits.

## 0.6.0-beta.2 · 2026-11-16

- Streaming game-archive import: measured peak memory reduced from 7.8 to 1.04 GB without changing models or textures.
- Visible floor-grid switch; grid stays above the floor in realistic mode too.
- Open a saved project on EXE launch using --project.
- First import measured about2.3x faster on the test PC; model/texture counts and elapsed time are visible.
- Ships above10,000 blocks share geometry; painted faces batch independently without losing detail.

## 0.6.0-beta.1 · 2026-11-16

- Native shape catalog and separate material selection.
- Block selection, attached rotation rings and copying.
- Library filters, three-axis sections and inspector tabs.
- New viewport navigation and EGS-BBS branding.
- Large ships: incremental block edits, GPU sections and delta autosaves.
- Replace placed materials with mass recalculation; Ctrl+Z undo and Shift+Z redo.
- Red delete preview, Del for selected parts and visible shortcut labels.
- Large-project outlines, captured flight mouse and first-run Steam setup.

## 0.5.0 · 2026-11-16

- 300,000-block limit, block-by-block construction and MP4.
- Face painting, textures and decals.
- Corrected default material colors and opaque window frames.
