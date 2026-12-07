<p align="center"><img src="assets/brand.svg" width="80" alt="EGS-BBS"></p>
<h1 align="center">EGS-BBS</h1>
<p align="center">Empyrion Galactic Survival: Build &amp; Blueprint Ships</p>
<p align="center">
  <a href="https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.9.11"><img src="assets/navigation/app.svg" height="44" alt="EGS-BBS 0.9.11"></a>
  <a href="https://store.steampowered.com/news/app/383120"><img src="assets/navigation/game.svg" height="44" alt="Empyrion 1.20.1 · 5232"></a>
  <a href="CHANGELOG.md"><img src="assets/navigation/active-en.svg" height="44" alt="Active development"></a>
</p>
<p align="center">
  <a href="README.ru.md"><img src="assets/navigation/language-en.svg" height="44" alt="Русский"></a>
  <a href="https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.9.11"><img src="assets/navigation/download-en.svg" height="44" alt="Download"></a>
  <a href="CHANGELOG.md"><img src="assets/navigation/notes-en.svg" height="44" alt="What’s new"></a>
  <a href="docs/TRUST.md"><img src="assets/navigation/architecture-en.svg" height="44" alt="How it works"></a>
  <a href="docs/DEPENDENCIES.md"><img src="assets/navigation/licenses-en.svg" height="44" alt="Licenses"></a>
  <a href="#system-requirements"><img src="assets/navigation/hardware-en.svg" height="44" alt="PC requirements"></a>
  <a href="#roadmap"><img src="assets/navigation/roadmap-en.svg" height="44" alt="Roadmap"></a>
</p>

A free local Windows editor for Empyrion and Reforged Eden 2. Open a blueprint of up to **2,000,000 blocks**, find a device inside the hull and edit it in first person. Save an `.epb` for the Factory, a scale model for your slicer or a film of the build.

![Kamonohashi MKIV · EGS-BBS 0.9.11](assets/v0910-hero-en.webp)

## New since 0.8.0

- **Scenario library.** Browse installed Empyrion and RE2 structures alongside personal and Workshop blueprints. Cards use the supplied image or generate an isometric sketch in the background for visible prefabs up to 8 MiB. Editing uses a copy. Protected game, world and Workshop folders cannot be overwritten. A partially recognised prefab can be inspected, with missing parts listed and EPB export disabled.
- **3D printing and modelling.** Export the whole build as binary STL, component-based 3MF or Wavefront OBJ. Set millimetres per grid cell and see the physical dimensions, including rotated parts. 3MF reuses repeated meshes. Check thin walls, open shells and overlapping parts in your slicer.
- **Deck plans and X-ray inspection.** Search an illustrated inventory by group, type and individual placement. Selecting a device opens its deck and highlights its footprint. Click a cell to select its entry, orbit the part through a translucent hull, or jump directly to that instance in first-person build mode.
- **Large blueprint navigation.** Decks and inventory labels are cached. On an already-open 609,206-block project, the first visit to Blueprint took 117 ms and revisiting a deck took 0.2 ms in the desktop test.
- **Factory compatibility.** Preview removal or replacement of incompatible devices for the selected scenario. See which parts change and why others cannot be replaced. Checks cover fit, mounting, device limits and the last primary core. Apply to the working copy and undo the entire change in one step. Affected devices can lose their settings and signal assignments.
- **Factory portraits.** Save a custom JPEG next to the EPB. Compose one, two or four views with independent angle, zoom, background, layer cut and visible categories. Add a styled title, block and device counts and the scenario name. The live preview updates while editing and the layout carries over to the next project.
- **Compartments and balance.** Check ventilated spaces or a point inside a room for a path to the exterior. Jump to marked openings. Compare the geometric centre with the dry centre of mass and see the offset in metres. Material-based masses now include all 56,354 blocks of MCRN-Leviathan-SC.
- **Filming and interface.** Choose a background in one thumbnail gallery. Five 8192 × 4096 panoramas are shared between photo/video and Factory portraits. The two orbital scenes add environment reflections. Input fields follow the dark theme and the library source filter now reads “All projects”.
- **EPB compatibility.** Read rotation codes 24–31 and retain their original encoding on save while the orientation is unchanged. BA_AlienTowerV2a now opens with all 506 blocks. RE2 Factory checks also recognise devices supplied by the installed scenario across Steam libraries.

## See it in the editor

![Select a lamp on its deck, then inspect the same light through the hull](assets/v0910-decks-en.gif)

![Factory portrait layouts showing one, two and four views](assets/v0910-portraits-en.gif)

![Changing the print scale updates the model’s dimensions](assets/v0910-print-en.gif)

## Building, engineering and filming

- **Build and paint.** Fly in first person, place rows, rotate or move devices, mirror across X and undo a stroke. Assign forms to twelve slots. Paint individual faces or sample a texture, colour or decal.
- **Inspect and measure.** Cut along X, Y or Z, peel the outer layers, or isolate a family of devices. Compare six-way thrust, estimated payload and lift at a chosen gravity, power, CPU and Factory resources. Export coordinates to CSV, a deck schedule to Markdown, or print the plan to PDF.
- **Wire devices.** Set up groups, eight control-panel shortcuts and logic circuits. Follow a signal from a lever or sensor to its receiver and locate the device in 3D.
- **Record the build.** Export a 4K PNG or H.264 MP4. Combine manual camera flight, an orbit or cinematic shots with individual blocks, layer reveals or a moving cutaway. Set the aspect ratio, frame rate and bitrate. [Watch the trailer](https://youtu.be/xuxi-RvV9kw)

## From download to Factory

1. Extract the ZIP and run **EGS-BBS.exe**. Choose a language and a shared folder for models, recovery saves and captures. The editor locates your Steam library. You can reuse the same storage folder after an update.
2. Start a project or open a personal, Workshop or scenario blueprint. Choose **Save** to write a personal `.epb`, create its Factory portrait or select a 3D export format.
3. In game, open **F2 → Blueprints**, select the ship and add it to the Factory. Supply the listed resources and start production.

## System requirements

| Component | Recommended |
|---|---|
| OS | Windows 10 or 11, x64 |
| CPU and memory | Multicore x64. 16 GB RAM for typical builds, 32 GB for megaprojects |
| GPU | WebGL 2. For megaprojects and photo mode, a discrete GPU with 8 GB VRAM |
| Storage and game | SSD with several GB free for the cache. Empyrion alone is enough. Install the optional Reforged Eden 2 scenario to use its blocks and models |

On megaprojects, cinematic mode can run below 30 FPS. Use the fast builder for editing.

## Download safety and usage

Download the Windows ZIP from Releases. The EXE is unsigned. Each release includes `SHA256SUMS.txt` and a verification report. The editor reads models and textures from your installed game. [How to verify the archive](docs/TRUST.md#english)

You can use the editor for free, change or reuse its original code and share your own versions without asking the author. The software is provided as is, without warranty. Do not use it to deliberately harm other players or claim someone else’s work as your own.

## Roadmap

![Shipped features and planned improvements](assets/roadmap-en.svg)

## Support and credits

Created by **AlienLorem (Tefoke1)**. If the editor helped with your build, you can support development.

<a href="https://boosty.to/alienlorem/donate"><img src="assets/boosty-en.svg" width="270" alt="Support the author on Boosty"></a>

The screenshots and animations show [Kamonohashi MKIV [RE] on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=2824045585).

[Report an issue](https://github.com/Tefoke1/EGS-BBS/issues)
