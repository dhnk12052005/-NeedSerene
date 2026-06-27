# ¿NeedSerene Potion Shop

A interactive 3D magic potion shop simulation built with **Three.js** and **WebGL** for the **Computer Graphics** course (ET4730E).

## Team Members
* **Phạm Thị Thúy Hằng** (202414624)
* **Đỗ Nguyễn Anh Đức** (202414618)

## Key Features
* **3-Story Interactive Environment:** Basement laboratory, Ground floor cashier/reception, and Second-floor showroom.
* **Procedural Plush Characters:** Grumpy Pallas Cat (brewing), Bernese Dog (recipe reader), Call Duck (cashier), and Pacman Frog (sleeping showroom assistant) modeled entirely in code using primitive shapes.
* **Magic Lighting & Atmosphere:** Directional moonlit shadows (`PCFSoftShadowMap`), volumetric moonbeams, and dynamic flickering flame lights.
* **Custom Math-Based VFX:** Trigonometric flame scaling, modulo-based rising bubbles, and fading volumetric smoke spheres (optimized CPU simulations).
* **Spline-Curve Path Animations:** A paper bird flying along a 3D `CatmullRomCurve3` spline curve across multiple floors.

## Running Locally

1. Clone or download the repository.
2. Serve the directory using any local HTTP server (due to WebGL/module CORS policies), for example:
   ```bash
   npx http-server -p 8000
   ```
3. Open `http://localhost:8000` in your web browser.
