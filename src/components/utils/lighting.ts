// src/utils/lighting.ts
import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene, renderer: THREE.WebGLRenderer) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  function setPointLight(screenLight: any) {
    try {
      if (screenLight && screenLight.material && screenLight.material.opacity > 0.9) {
        // `emissiveIntensity` might not exist on all materials; guard with fallback
        const emissiveIntensity = screenLight.material.emissiveIntensity ?? screenLight.material.emissive?.intensity ?? 0;
        pointLight.intensity = emissiveIntensity * 20;
      } else {
        pointLight.intensity = 0;
      }
    } catch (err) {
      pointLight.intensity = 0;
    }
  }

  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights() {
    // animate environmentIntensity if present on scene (some apps add it)
    try {
      gsap.to(scene as any, {
        environmentIntensity: 0.64,
        duration: duration,
        ease: ease,
      });
    } catch (e) {}

    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });

    // guard: only animate .character-rim if it exists (avoids GSAP warning)
    const rimEl = document.querySelector(".character-rim");
    if (rimEl) {
      gsap.to(rimEl as HTMLElement, {
        y: "55%",
        opacity: 1,
        delay: 0.2,
        duration: 2,
      });
    }
  }

  // Load HDR and create a PMREM-based environment map safely using the renderer
  (async () => {
    try {
      const loader = new RGBELoader().setPath("/models/");
      loader.setDataType(THREE.UnsignedByteType);

      const hdr = await loader.loadAsync("char_enviorment.hdr");

      // ensure hdr is valid and has image data before converting
      if (!hdr || (hdr as any).image == null) {
        try {
          if ((hdr as any)?.dispose) (hdr as any).dispose();
        } catch (e) {}
        return;
      }

      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();

      let envMap;
      try {
        envMap = pmrem.fromEquirectangular(hdr).texture;
      } catch (err) {
        // if conversion fails, clean up and leave environment unset
        try { (hdr as any).dispose?.(); } catch (e) {}
        try { pmrem.dispose(); } catch (e) {}
        return;
      }

      if (envMap) {
        scene.environment = envMap;
        // some projects add a custom property for environment intensity; set it if present
        (scene as any).environmentIntensity = 0;
      }

      // optional rotation guard (most scenes don't have environmentRotation)
      if ((scene as any).environmentRotation && typeof (scene as any).environmentRotation.set === "function") {
        try {
          (scene as any).environmentRotation.set(5.76, 85.85, 1);
        } catch (e) {}
      }

      try { (hdr as any).dispose?.(); } catch (e) {}
      try { pmrem.dispose(); } catch (e) {}
    } catch (err) {
      // Fail silently — prevents Three.js shader/environment errors from crashing app
      // console.warn("HDR environment load failed:", err);
    }
  })();

  return { setPointLight, turnOnLights };
};

export default setLighting;
