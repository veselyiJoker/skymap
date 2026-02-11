import React, { useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Map from 'react-map-gl/maplibre';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import Skybox from './Skybox';
import * as mapStyle from './mock.json';

const MAP_STYLE = mapStyle;

function Scene({ overlayRef }) {
  const { gl } = useThree();
  const controlsRef = useRef();

  const targetDomElement = overlayRef ? overlayRef.current : gl.domElement;

  return (
    <>
        <Skybox />
        <OrbitControls
          ref={controlsRef}
          args={[gl.domElement]}
          domElement={targetDomElement}
          enableDamping={ true }
          dampingFactor={0.16}
        />
    </>
  );
}

export default function App() {
  const canvasRef = useRef();

  return (
    <main ref={canvasRef} style={{ width: '100vw', height: '100vh' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, zIndex: 10 }}>
        <Map
          id='map'
          animate={ false }
          position={[0,0]}
          style={{ width: '100vw', height: '100vh' }}
          mapStyle={ MAP_STYLE }
          mapLib={maplibregl}
          projection="globe" 
        >
        </Map>
      </div>
      <Canvas>
        <Scene overlayRef={canvasRef} />
      </Canvas>
    </main>
  );
}