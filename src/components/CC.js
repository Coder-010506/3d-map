import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function CC() {

  const mountRef = useRef(null);

  useEffect(() => {

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );

    // Camera directly in front
    camera.position.set(0, 10, 60);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambient);

    const directional = new THREE.DirectionalLight(0xffffff, 2);
    directional.position.set(20, 30, 20);
    scene.add(directional);

    const loader = new GLTFLoader();

    loader.load("/Untitled.glb", (gltf) => {

      const model = gltf.scene;

      // center model
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());

      model.position.sub(center);

      scene.add(model);

      console.log("Model loaded");

    });

    function animate() {

      requestAnimationFrame(animate);

      renderer.render(scene, camera);

    }

    animate();

  }, []);

  return (
    <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />
  );
}

export default CC;