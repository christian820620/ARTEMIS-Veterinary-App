import React, { forwardRef, Suspense, useLayoutEffect, useImperativeHandle, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import AnimalModel from "./AnimalModel";
import { isIntentionalClick } from "./selection";

class ViewerErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    this.props.onError(error);
  }

  render() {
    return this.state.error ? null : this.props.children;
  }
}

const Scene = forwardRef(function Scene({ model, onReady, initialView, ...interaction }, ref) {
  const controlsRef = useRef();
  useImperativeHandle(ref, () => ({
    snapshot() {
      const controls = controlsRef.current;
      return { position: controls.object.position.toArray(), target: controls.target.toArray() };
    },
    reset() {
      const controls = controlsRef.current;
      controls.enableDamping = false;
      controls.update();
      controls.reset();
      controls.enableDamping = true;
    },
  }), []);

  useLayoutEffect(() => {
    if (!initialView) return;
    const controls = controlsRef.current;
    controls.object.position.fromArray(initialView.position);
    controls.target.fromArray(initialView.target);
    controls.update();
  }, [initialView]);

  return <>
    <ambientLight intensity={1.8} />
    <directionalLight position={[4, 6, 5]} intensity={2.4} castShadow shadow-mapSize={[2048, 2048]} />
    <directionalLight position={[-4, 3, -2]} intensity={1.1} />
    <hemisphereLight color="#eaf5f2" groundColor="#56706d" intensity={1.2} />
    <AnimalModel model={model} {...interaction} onReady={onReady} />
    <OrbitControls ref={controlsRef} makeDefault enablePan enableZoom enableRotate minDistance={3.2} maxDistance={10} />
  </>;
});

const AnimalViewer = forwardRef(function AnimalViewer({ model, ...interaction }, ref) {
  const controlsRef = useRef();
  const gesture = useRef(null);
  function start(event) {
    gesture.current = event.isPrimary && event.button === 0
      ? { x: event.clientX, y: event.clientY } : null;
  }
  function track(event) {
    if (!isIntentionalClick(gesture.current, { x: event.clientX, y: event.clientY })) gesture.current = null;
  }
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [webglAvailable, setWebglAvailable] = useState(true);
  useImperativeHandle(ref, () => ({
    snapshot: () => controlsRef.current?.snapshot(),
    reset: () => controlsRef.current?.reset(),
  }), []);

  function handleCanvasCreated({ gl }) {
    if (!gl) setWebglAvailable(false);
  }

  if (!webglAvailable || error) {
    return <div className="viewer-state viewer-error" role="alert">
      <strong>3D viewer unavailable</strong>
      <span>{error ? "The representative model could not be loaded." : "WebGL is not available in this browser."}</span>
    </div>;
  }

  return <div className="animal-viewer" aria-label="Interactive 3D animal viewer"
    onPointerDownCapture={start} onPointerMoveCapture={track} onPointerUpCapture={track}
    onPointerCancelCapture={() => { gesture.current = null; }}>
    {!loaded && <div className="viewer-state viewer-loading" role="status">Loading representative model…</div>}
    <ViewerErrorBoundary onError={setError}>
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.7, 5.4], fov: 35, near: 0.1, far: 100 }} onCreated={handleCanvasCreated}>
        <color attach="background" args={["#edf5f2"]} />
        <Suspense fallback={null}>
        <Scene
          ref={controlsRef}
          model={model}
          {...interaction}
          gesture={gesture}
          onReady={() => setLoaded(true)}
        />
        </Suspense>
      </Canvas>
    </ViewerErrorBoundary>
  </div>;
});

export default AnimalViewer;
