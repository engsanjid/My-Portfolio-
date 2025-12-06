import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        try {
          // use loadAsync to get clearer errors and avoid unmet texture callbacks
          const gltf = await loader.loadAsync(blobUrl);

          // try compileAsync but guard errors so promise doesn't hang/crash
          try {
            await renderer.compileAsync(gltf.scene, camera, scene);
          } catch (compileErr) {
            // compile can fail harmlessly on some devices; continue loading model
            // console.warn('compileAsync failed:', compileErr);
          }

          // set mesh properties safely
          gltf.scene.traverse((child: any) => {
            if (child.isMesh) {
              const mesh = child as THREE.Mesh;
              mesh.castShadow = true;
              mesh.receiveShadow = true;
              mesh.frustumCulled = true;
            }
          });

          resolve(gltf);

          setCharTimeline(gltf.scene, camera);
          setAllTimeline();
          const footR = gltf.scene.getObjectByName("footR");
          const footL = gltf.scene.getObjectByName("footL");
          if (footR) (footR as any).position.y = 3.36;
          if (footL) (footL as any).position.y = 3.36;
        } finally {
          // cleanup
          URL.revokeObjectURL(blobUrl);
          dracoLoader.dispose();
        }
      } catch (err) {
        console.error(err);
        reject(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
