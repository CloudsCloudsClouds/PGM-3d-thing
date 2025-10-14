import { useEffect, useRef } from "preact/hooks";
import * as THREE from "npm:three@0.180.0";

export default function ModelViewer() {
  const mountRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!mountRef.current) return;

    let width = 800;
    let height = 600;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Position camera
    camera.position.z = 5;

    // Create a temporary cube while waiting for the model
    /* const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube); */

    // Load the 3D model
    // assets/taxi.glb
    const car = new THREE.Object3D();
    const loader = new THREE.GLTFLoader();

    // Load the GLTF model
    loader.load(
      "https://raw.githubusercontent.com/threejs/three.js/dev/examples/models/gltf/taxi.glb",
      (gltf) => {
        car.add(gltf.scene);
        scene.add(car);
      }
    );

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Rotate the model
      car.rotation.x += 0.01;
      car.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const container = mountRef.current;
      if (!container) return;
      
      width = container.clientWidth;
      height = container.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    globalThis.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      globalThis.removeEventListener('resize', handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{
        width: "800px",
        height: "600px",
        margin: "0 auto"
      }}
    />
  );
}