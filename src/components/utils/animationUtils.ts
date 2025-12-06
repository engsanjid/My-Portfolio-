import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { eyebrowBoneNames, typingBoneNames } from "../../data/boneData";

const setAnimations = (gltf: GLTF) => {
  if (!gltf || !gltf.scene) {
    console.warn("GLTF not loaded — animations disabled");
    return { mixer: null, startIntro() {}, hover() {} };
  }

  const character = gltf.scene;
  const mixer = new THREE.AnimationMixer(character);

  
  if (Array.isArray(gltf.animations) && gltf.animations.length > 0) {
    // PLAY INTRO CLIP
    const introClip = gltf.animations.find((clip) => clip.name === "introAnimation");
    if (introClip) {
      const introAction = mixer.clipAction(introClip);
      introAction.setLoop(THREE.LoopOnce, 1);
      introAction.clampWhenFinished = true;
      introAction.play();
    }

    // EXTRA KEY ANIMATIONS
    const clipNames = ["key1", "key2", "key5", "key6"];
    clipNames.forEach((name) => {
      const clip = THREE.AnimationClip.findByName(gltf.animations, name);
      if (!clip) return;

      const action = mixer.clipAction(clip);
      action.play();
      action.timeScale = 1.2;
    });

    // TYPING ANIMATION (filtered by bones)
    const typingAction = createBoneAction(gltf, mixer, "typing", typingBoneNames);
    if (typingAction) {
      typingAction.enabled = true;
      typingAction.play();
      typingAction.timeScale = 1.2;
    }
  }

  //----------------------------------------
  // INTRO FUNCTION
  //----------------------------------------
  function startIntro() {
    const introClip = gltf.animations.find((clip) => clip.name === "introAnimation");
    if (!introClip) return;

    const introAction = mixer.clipAction(introClip);
    introAction.reset().play();

    setTimeout(() => {
      const blink = gltf.animations.find((clip) => clip.name === "Blink");
      if (blink) mixer.clipAction(blink).play().fadeIn(0.5);
    }, 2500);
  }

  //----------------------------------------
  // HOVER EYEBROW FUNCTION
  //----------------------------------------
  function hover(gltf: GLTF, hoverDiv: HTMLDivElement | null) {
    if (!hoverDiv) return;

    const eyebrowAction = createBoneAction(gltf, mixer, "browup", eyebrowBoneNames);
    if (eyebrowAction) {
      eyebrowAction.setLoop(THREE.LoopOnce, 1);
      eyebrowAction.clampWhenFinished = true;
    }

    let isHovering = false;

    const onHover = () => {
      if (!eyebrowAction || isHovering) return;
      isHovering = true;
      eyebrowAction.reset();
      eyebrowAction.enabled = true;
      eyebrowAction.setEffectiveWeight(4);
      eyebrowAction.fadeIn(0.5).play();
    };

    const onLeave = () => {
      if (!eyebrowAction || !isHovering) return;
      isHovering = false;
      eyebrowAction.fadeOut(0.6);
    };

    hoverDiv.addEventListener("mouseenter", onHover);
    hoverDiv.addEventListener("mouseleave", onLeave);

    // cleanup function
    return () => {
      hoverDiv.removeEventListener("mouseenter", onHover);
      hoverDiv.removeEventListener("mouseleave", onLeave);
    };
  }

  return { mixer, startIntro, hover };
};

//-------------------------------------------------------------
// CREATE SAFE BONE-FILTERED ANIMATION ACTION
//-------------------------------------------------------------
const createBoneAction = (
  gltf: GLTF,
  mixer: THREE.AnimationMixer,
  clipName: string,
  boneNames: string[]
): THREE.AnimationAction | null => {
  if (!gltf.animations) return null;

  const clip = THREE.AnimationClip.findByName(gltf.animations, clipName);
  if (!clip) {
    console.warn(`Animation clip "${clipName}" not found.`);
    return null;
  }

  const filtered = filterAnimationTracks(clip, boneNames);
  if (!filtered || filtered.tracks.length === 0) {
    console.warn(`Clip "${clipName}" has no matching bone tracks.`);
    return null;
  }

  return mixer.clipAction(filtered);
};

//-------------------------------------------------------------
// BONE TRACK FILTERING
//-------------------------------------------------------------
const filterAnimationTracks = (
  clip: THREE.AnimationClip,
  boneNames: string[]
): THREE.AnimationClip => {
  const filteredTracks = clip.tracks.filter((track) =>
    boneNames.some((bone) => track.name.includes(bone))
  );

  return new THREE.AnimationClip(
    `${clip.name}_filtered`,
    clip.duration,
    filteredTracks
  );
};

export default setAnimations;
