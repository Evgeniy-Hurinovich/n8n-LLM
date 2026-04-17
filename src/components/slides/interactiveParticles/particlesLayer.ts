import * as THREE from "three";
import { PARTICLE_FRAG, PARTICLE_VERT } from "./shaders";
import { TouchTexture } from "./touchTexture";

type WebglHost = {
  camera: THREE.PerspectiveCamera;
  fovHeight: number;
};

/**
 * Порт класса Particles из interactive-particles (без GSAP show/hide — сразу «показанное» состояние).
 */
export class ParticlesLayer {
  webgl: WebglHost;
  container = new THREE.Object3D();
  texture!: THREE.Texture;
  width!: number;
  height!: number;
  object3D!: THREE.Mesh;
  hitArea!: THREE.Mesh;
  touch!: TouchTexture;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private boundMove: (e: PointerEvent) => void;
  /** Элемент, по чьему rect считаем NDC (весь слайд), слушаем pointermove в capture — UI выше остаётся кликабельным */
  private interactionElement: HTMLElement;

  constructor(webgl: WebglHost, interactionElement: HTMLElement) {
    this.webgl = webgl;
    this.interactionElement = interactionElement;
    this.boundMove = this.onPointerMove.bind(this);
  }

  init(src: string, onLoaded?: () => void) {
    const loader = new THREE.TextureLoader();
    loader.load(src, (texture) => {
      this.texture = texture;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.colorSpace = THREE.SRGBColorSpace;

      const img = texture.image as HTMLImageElement;
      this.width = img.width;
      this.height = img.height;

      this.initPoints(true);
      this.initHitArea();
      this.initTouch();
      this.resize();
      this.applyShownUniforms();
      this.interactionElement.addEventListener("pointermove", this.boundMove, true);
      onLoaded?.();
    });
  }

  private applyShownUniforms() {
    const m = this.object3D.material as THREE.RawShaderMaterial;
    m.uniforms.uSize.value = 1.5;
    m.uniforms.uRandom.value = 2.0;
    m.uniforms.uDepth.value = 4.0;
  }

  private initPoints(discard: boolean) {
    const numPoints = this.width * this.height;
    let numVisible = numPoints;
    const threshold = 34;
    let originalColors: Float32Array | null = null;

    if (discard) {
      numVisible = 0;
      const img = this.texture.image as HTMLImageElement;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = this.width;
      canvas.height = this.height;
      ctx.scale(1, -1);
      ctx.drawImage(img, 0, 0, this.width, this.height * -1);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      originalColors = Float32Array.from(imgData.data);
      for (let i = 0; i < numPoints; i++) {
        if (originalColors[i * 4 + 0] > threshold) numVisible++;
      }
    }

    const uniforms = {
      uTime: { value: 0 },
      uRandom: { value: 1.0 },
      uDepth: { value: 2.0 },
      uSize: { value: 0.0 },
      uTextureSize: { value: new THREE.Vector2(this.width, this.height) },
      uTexture: { value: this.texture },
      uTouch: { value: null as THREE.Texture | null },
    };

    const material = new THREE.RawShaderMaterial({
      uniforms,
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      depthTest: false,
      transparent: true,
    });

    const geometry = new THREE.InstancedBufferGeometry();

    const positions = new THREE.BufferAttribute(new Float32Array(4 * 3), 3);
    positions.setXYZ(0, -0.5, 0.5, 0.0);
    positions.setXYZ(1, 0.5, 0.5, 0.0);
    positions.setXYZ(2, -0.5, -0.5, 0.0);
    positions.setXYZ(3, 0.5, -0.5, 0.0);
    geometry.setAttribute("position", positions);

    const uvs = new THREE.BufferAttribute(new Float32Array(4 * 2), 2);
    uvs.setXY(0, 0, 0);
    uvs.setXY(1, 1, 0);
    uvs.setXY(2, 0, 1);
    uvs.setXY(3, 1, 1);
    geometry.setAttribute("uv", uvs);

    geometry.setIndex([0, 2, 1, 2, 3, 1]);

    const indices = new Uint16Array(numVisible);
    const offsets = new Float32Array(numVisible * 3);
    const angles = new Float32Array(numVisible);

    for (let i = 0, j = 0; i < numPoints; i++) {
      if (discard && originalColors && originalColors[i * 4 + 0] <= threshold)
        continue;

      offsets[j * 3 + 0] = i % this.width;
      offsets[j * 3 + 1] = Math.floor(i / this.width);
      indices[j] = i;
      angles[j] = Math.random() * Math.PI;
      j++;
    }

    geometry.setAttribute(
      "pindex",
      new THREE.InstancedBufferAttribute(indices, 1, false),
    );
    geometry.setAttribute(
      "offset",
      new THREE.InstancedBufferAttribute(offsets, 3, false),
    );
    geometry.setAttribute(
      "angle",
      new THREE.InstancedBufferAttribute(angles, 1, false),
    );

    this.object3D = new THREE.Mesh(geometry, material);
    this.container.add(this.object3D);
  }

  private initTouch() {
    this.touch = new TouchTexture();
    (this.object3D.material as THREE.RawShaderMaterial).uniforms.uTouch.value =
      this.touch.texture;
  }

  private initHitArea() {
    const geometry = new THREE.PlaneGeometry(this.width, this.height, 1, 1);
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
    });
    this.hitArea = new THREE.Mesh(geometry, material);
    this.hitArea.visible = true;
    this.container.add(this.hitArea);
  }

  private onPointerMove(e: PointerEvent) {
    if (!this.hitArea) return;
    const rect = this.interactionElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.webgl.camera);
    const hits = this.raycaster.intersectObject(this.hitArea, false);
    if (hits.length > 0 && hits[0].uv) {
      this.touch.addTouch(hits[0].uv);
    }
  }

  update(delta: number) {
    if (!this.object3D) return;
    this.touch.update();
    (this.object3D.material as THREE.RawShaderMaterial).uniforms.uTime.value +=
      delta;
  }

  resize() {
    if (!this.object3D) return;
    const scale = this.webgl.fovHeight / this.height;
    this.object3D.scale.set(scale, scale, 1);
    this.hitArea.scale.set(scale, scale, 1);
  }

  dispose() {
    this.interactionElement.removeEventListener("pointermove", this.boundMove, true);
    if (this.object3D) {
      this.object3D.geometry.dispose();
      (this.object3D.material as THREE.RawShaderMaterial).dispose();
      this.container.remove(this.object3D);
    }
    if (this.hitArea) {
      this.hitArea.geometry.dispose();
      (this.hitArea.material as THREE.MeshBasicMaterial).dispose();
      this.container.remove(this.hitArea);
    }
    this.texture?.dispose();
  }
}
