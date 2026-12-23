# EGS-BBS · Blueprint & Build Ships
<p align="center"><img src="assets/studio/cover-en.png" width="100%" alt="EGS-BBS · Blueprint inspector and ship and base editor"></p>

<p align="center">
  <a href="https://github.com/Tefoke1/EGS-BBS/releases/download/v0.11.2/EGS-BBS-0.11.2-setup.exe"><img src="assets/navigation/download-en.svg" height="42" alt="Download the Windows installer"></a>
  <a href="https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.11.2"><img src="assets/navigation/app.svg" height="42" alt="EGS-BBS 0.11.2"></a>
  <a href="https://store.steampowered.com/news/app/383120"><img src="assets/navigation/game.svg" height="42" alt="Empyrion 1.21 · 5264"></a>
  <a href="CHANGELOG.md"><img src="assets/navigation/active-en.svg" height="42" alt="Active development"></a>
  <a href="README.ru.md"><img src="assets/navigation/language-en.svg" height="42" alt="Русский"></a>
</p>

**Find a buried thruster, trace a switch or see where your Erestrum goes.** Open a personal, Workshop or scenario blueprint on your PC. Inspect it, rebuild a section or start a new ship or base. EGS-BBS is free and works with **Empyrion alone**. Reforged Eden 2 is optional.

**[EGS-BBS website](https://tefoke1.github.io/EGS-BBS/)** · [Open an EPB file](https://tefoke1.github.io/EGS-BBS/open-epb/) · [Fix forbidden blocks](https://tefoke1.github.io/EGS-BBS/factory/) · [3D print scale calculator](https://tefoke1.github.io/EGS-BBS/3d-printing/)

[Watch the trailer](https://youtu.be/xuxi-RvV9kw) · [Quick start](#start) · [Inspect](#inspect) · [Build](#build) · [Factory](#factory) · [Photo & video](#studio) · [All changes](CHANGELOG.md)

## 01  /  Inside the ship

<table>
<tr><th width="50%">Orbit the hull</th><th width="50%">Slice along X, Y or Z</th></tr>
<tr><td align="center"><img src="assets/studio/orbit.gif" width="100%" alt="Kamonohashi MKIV in the 3D viewport"></td><td align="center"><img src="assets/studio/sections.gif" width="100%" alt="Successive cuts through the same ship on three axes"></td></tr>
</table>

### New in 0.11.2

**One-click updates** now work in both the installed and [portable editions](#start). The editor saves your project, applies the update and restarts.

Click the version number to verify and repair editor files, manage GitHub checks at startup, copy diagnostics or support the author on Boosty.

### Common tasks

| What you want to do | Where to go |
| --- | --- |
| Upgrade armor without changing the cabin | **Replace** → outer hull. Check the highlighted cells first. |
| Compare lift before buying new thrusters | Select a thrust direction and compare mass, acceleration, power, CPU and Factory costs. |
| Find the expensive device in a crowded ship | Select a Factory resource, pick a consumer and jump to its position. |
| See through the wall in front of you | Turn on **Dynamic X-ray** in scene settings. Move closer to fade the nearest layer. |
| Look up a structure you saw in game | Search the library by the name stored in the EPB or by filename. |

<a name="start"></a>
## 02  /  From download to first blueprint

| Windows x64 | First launch | Updates |
| --- | --- | --- |
| [Installer](https://github.com/Tefoke1/EGS-BBS/releases/download/v0.11.2/EGS-BBS-0.11.2-setup.exe) | Choose a folder, desktop and Start menu shortcuts, and whether to launch after setup. | Click **Update** in the editor. Windows uninstall also keeps your projects and storage. |
| [Portable ZIP](https://github.com/Tefoke1/EGS-BBS/releases/download/v0.11.2/EGS-BBS-0.11.2-windows-x64.zip) | Extract everything into an empty writable folder. Run the top-level **EGS-BBS.exe** beside **app**. | Update in the editor. Keep the **app** folder next to the launcher. |

**Coming from 0.11.0?** If you used setup, click the version number and check for the **3.96 MB** update. If you used the old ZIP, extract the new ZIP into an empty folder once. From earlier releases, choose either download above.

1. Choose either edition above. Both include Python and Node.js.
2. Pick your language and a storage folder for cached models, recovery files and captures. You can reuse this folder after an upgrade.
3. Select Steam, SteamLibrary or the Empyrion folder. The first launch reads local game files and detects installed Workshop content. No Steam sign-in is required.
4. Open an `.epb` or browse the library. Start from scratch with **SV** (small vessel), **CV** (capital vessel), **HV** (hover vessel) or **BA** (base).

<table>
<tr><th width="50%">Find a POI by display name</th><th width="50%">Inspect a base in 3D</th></tr>
<tr><td align="center"><img src="assets/studio/poi-en.gif" width="100%" alt="Searching for Temporary Drone Base and its internal name"></td><td align="center"><img src="assets/studio/station.gif" width="100%" alt="Sentinel Station seen from different angles"></td></tr>
</table>

**Example** · Search for `Temporary Drone Base` in the RE2 library. The matching prefab is `R2BA_XenuDroneBaseStart`. A name supplied by a playfield or translation may differ from the name inside the EPB.

<details>
<summary>Library previews and protected originals</summary>

Filter by source, scenario or structure type. Cards use an existing preview where available. For visible prefabs up to 8 MiB the editor can generate an isometric sketch in the background. The editor works on copies and protects Workshop, game and world folders. A partially recognized prefab can be inspected with its missing parts listed. EPB export stays disabled for that project.

</details>

<a name="inspect"></a>
## 03  /  Inspection and diagnostics

<table>
<tr><th width="50%">Isolate device families</th><th width="50%">Dynamic X-ray at close range</th></tr>
<tr><td align="center"><img src="assets/studio/layers.gif" width="100%" alt="Hiding systems one by one on Thanatos"></td><td align="center"><img src="assets/studio/xray.gif" width="100%" alt="Approaching the hull to reveal an interior device"></td></tr>
</table>

- **Visibility** · Limit a slice to one deck, peel the outer shell or hide whole categories. Opening another blueprint restores every category. Hover over a block to see its card in the viewport.
- **Dynamic X-ray** · Start with the default one-cell radius. Adjust transparency, softness, view direction and hull-only filtering. Back away to restore the surface.

<table>
<tr><th width="50%">Airtightness and leaks</th><th width="50%">Mass distribution</th></tr>
<tr><td align="center"><img src="assets/studio/airtight.gif" width="100%" alt="Airtightness overlay on the hull"></td><td align="center"><img src="assets/studio/balance.gif" width="100%" alt="Center of mass markers on Thanatos"></td></tr>
</table>

| Check | What to look for |
| --- | --- |
| Air | Trace a path from a ventilated compartment to a breach. Pick an air cell to test a room without a vent. |
| Balance | Compare the reference center with the mass-weighted center. Check how far it shifts and which blocks lack mass data. |
| Performance | Inspect CPU, power, mass and thrust in six directions. Set gravity to estimate vertical lift and payload on SVs and CVs. Verify estimates in game. |

<table>
<tr><th width="50%">Find a specific block on a deck</th><th width="50%">Mirror construction across X</th></tr>
<tr><td align="center"><img src="assets/studio/deck-en.gif" width="100%" alt="Highlighting individual lights on their deck"></td><td align="center"><img src="assets/studio/mirror.gif" width="100%" alt="Building matching halves around the symmetry plane"></td></tr>
</table>

**Blueprint view** · Expand the illustrated inventory from group to block type to individual placement. Select an item to switch decks and highlight it. Click a cell to find its inventory entry. Jump to 3D or first-person building. Export coordinates to CSV, save a Markdown schedule or print the plan to PDF.

<a name="build"></a>
## 04  /  Building, painting and refits

<p align="center"><img src="assets/studio/catalog-en.gif" width="710" alt="Catalog groups and device information on hover"><br><sub>Browse subgroups or search by name, ID or purpose. Hover for device data.</sub></p>

| Control | Action |
| --- | --- |
| **F** | Enter or leave first-person building. Fly inside the model to edit it. |
| **B** | Build, move, rotate or remove parts. Right-click with an empty hand to open the catalog. |
| **V** | Paint a face. Right-click for the palette, middle-click to sample a color, texture or decal. |
| **1 … =** | Assign a part or swatch to one of twelve slots while hovering over it. |

Build rows and mirrored sections. Pick hull material and shape separately. Device cards show available scenario data such as thrust, power, medical effects and weapon damage. Direct hits and blast damage are listed separately. Placement hints flag orientation issues.

<table>
<tr><th width="50%">Choose which armor to change</th><th width="50%">Select by thrust direction</th></tr>
<tr><td align="center"><img src="assets/studio/armor.gif" width="100%" alt="Previewing all, inner and outer hull scopes"></td><td align="center"><img src="assets/studio/thrusters.gif" width="100%" alt="Selecting groups of thrusters by thrust direction"></td></tr>
</table>

**Replace** · Preview the affected blocks, costs and conflicts. Apply the group in one operation and undo or redo it together.

- **Hull** · Select all, outside, inside or an XYZ range. An exterior face touches air connected to the outside through adjacent faces. You can exclude recesses and keep direct exposure only.
- **Propulsion** · Filter by model or direction of force. Forward means the ship accelerates forward. Compare speed and acceleration estimates, lift reserve and energy demand. Hover modules have their own HV selection.
- **Weapons and tools** · Select fixed guns, turrets or drills separately. Check fit, occupied cells, mounting and scenario limits before applying.

### Devices and signal logic

<p align="center"><img src="assets/studio/signals-en.gif" width="950" alt="Device groups, control panel and signal logic panels"><br><sub>Follow a signal from a switch or sensor to its receiver.</sub></p>

Organize device groups, assign eight control-panel shortcuts, inspect logic circuits and locate connected devices in 3D.

<a name="factory"></a>
## 05  /  Factory and export

<p align="center"><img src="assets/studio/cost-en.gif" width="950" alt="Factory resource list and the devices that use each resource"><br><sub>Hover to see the cost breakdown. Select a resource to inspect its consumers in 3D.</sub></p>

**Where did the cobalt go?** The Factory follows recipes back to the blocks on your ship. Compare quantities and shares, then step through the matching devices. The list scrolls independently of the project and save dialogs.

<table>
<tr><th width="50%">Resolve incompatible blocks</th><th width="50%">Set physical print size</th></tr>
<tr><td align="center"><img src="assets/studio/repair-en.gif" width="100%" alt="Previewing changes required by the target scenario"></td><td align="center"><img src="assets/studio/print-en.gif" width="100%" alt="Print scale and output dimensions in the save dialog"></td></tr>
</table>

| Output | Workflow |
| --- | --- |
| **Empyrion · EPB** | Choose the target scenario. Preview removal or compatible replacements and review unresolved parts. Save a personal copy, then use **F2 → Blueprints → Factory** in game. |
| **Factory preview · JPEG** | Frame one view or a collage. Set the angle, zoom, layers and cutaway per panel. Add a styled name, scenario, block and device counts. Reuse the settings on the next project. |
| **3MF · STL · OBJ** | Export the whole build. Enter millimeters per grid cell and check the resulting dimensions. 3MF reuses repeated parts. Inspect thin walls and overlapping shells in a slicer. |

> **Keep the original.** Back up saves before changing scenario content. A modified POI can break scenario logic. Check signals, special device settings and Factory acceptance in game.

<a name="studio"></a>
## 06  /  Photo and video

<p align="center"><img src="assets/studio/portrait-en.gif" width="680" alt="Single, split and four-view Factory preview layouts"><br><sub>Design a live Factory preview and save it alongside the blueprint.</sub></p>

<table>
<tr><th width="50%">Five 8K panoramas</th><th width="50%">Camera movement</th></tr>
<tr><td align="center"><img src="assets/studio/panoramas.gif" width="100%" alt="Five space backgrounds on the same ship"></td><td align="center"><img src="assets/studio/film.gif" width="100%" alt="Camera moving around Kamonohashi above a planet"></td></tr>
</table>

Adjust lighting, exposure and framing. Fly manually, orbit the ship or arrange cinematic shots on the timeline. Reveal the build block by block, layer by layer or with a moving cut. Export a **4K PNG** or **H.264 MP4** with your choice of aspect ratio, frame rate and bitrate.

## 07  /  System and support

| Requirement | Recommendation |
| --- | --- |
| Windows | 10 or 11, x64 · multicore CPU · SSD with several GB free for the cache |
| Memory | 16 GB RAM for typical ships, 32 GB for large projects. Editor limit of **2,000,000 blocks**. |
| Graphics | WebGL 2. A dedicated GPU with 8 GB VRAM is recommended for large models and photo mode. |

<details>
<summary>File verification, permissions and third-party software</summary>

The updater verifies the Ed25519 signature on release metadata and the SHA-256 of the downloaded package. The EXEs have no Windows Authenticode signature. For manual downloads, compare the installer or ZIP hash with `SHA256SUMS.txt` in the [release](https://github.com/Tefoke1/EGS-BBS/releases/tag/v0.11.2). [Verification guide](docs/TRUST.md#english) · [Dependencies and licenses](docs/DEPENDENCIES.md)

You may use the editor for free, modify and reuse its original code and share your own versions without asking. It is provided as is, without warranty. Do not claim others’ work as your own or use the editor to harm other players.

</details>

Created by **AlienLorem (Tefoke1)**. [Report a problem](https://github.com/Tefoke1/EGS-BBS/issues) · [Community thread](https://empyriononline.com/threads/tool-egs-bbs-blueprint-build-ships.103177/) · [Support development on Boosty](https://boosty.to/alienlorem/donate)

Workshop builds shown here · [Kamonohashi MKIV](https://steamcommunity.com/sharedfiles/filedetails/?id=2824045585) · [Alexander – Destroyer](https://steamcommunity.com/sharedfiles/filedetails/?id=1439615050) · [Thanatos](https://steamcommunity.com/sharedfiles/filedetails/?id=1090967294) · [Sentinel Station](https://steamcommunity.com/sharedfiles/filedetails/?id=1297771046)
