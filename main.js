// main.js

import gsap from "gsap";
import * as THREE from "three";

// Loaders & Controls (Three.js v0.128.0 examples)
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Expose globally for CDN-style usage
window.THREE = THREE;
window.gsap = gsap;
window.GLTFLoader = GLTFLoader;
window.DRACOLoader = DRACOLoader;
window.OrbitControls = OrbitControls;
