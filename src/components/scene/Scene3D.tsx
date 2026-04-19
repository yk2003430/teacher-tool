// ==========================================
// 3D 场景组件 - 左键旋转，右键放置
// ==========================================

import { useRef, useState, useCallback, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, GizmoHelper, GizmoViewport } from '@react-three/drei';
import * as THREE from 'three';
import { useAppState, useAppDispatch } from '../../stores/AppStore';
import { type GeometryType, type GridPosition } from '../../types';
import SceneObject3D from './SceneObject3D';
import PlacementPreview from './PlacementPreview';

function snapToGrid(x: number, y: number, z: number): GridPosition {
  return {
    x: Math.round(x),
    y: Math.max(0, Math.round(y)),
    z: Math.round(z),
  };
}

function isPositionOccupied(
  x: number, y: number, z: number,
  objects: { position: GridPosition }[]
): boolean {
  return objects.some(
    (obj) => obj.position.x === x && obj.position.y === y && obj.position.z === z
  );
}

/** 获取 Three.js 场景引用的桥接组件 */
function SceneBridge({ onReady }: { onReady: (ctx: { scene: THREE.Scene; camera: THREE.Camera; gl: THREE.WebGLRenderer }) => void }) {
  const { scene, camera, gl } = useThree();
  useEffect(() => {
    onReady({ scene, camera, gl });
  }, [scene, camera, gl, onReady]);
  return null;
}

/** 视角切换控制器 */
function CameraController({ targetView }: { targetView: string | null }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (!targetView || !controlsRef.current) return;
    const controls = controlsRef.current;
    const target = new THREE.Vector3(0, 1.5, 0);
    let pos: THREE.Vector3;

    switch (targetView) {
      case 'front': pos = new THREE.Vector3(0, 1.5, 12); break;
      case 'left': pos = new THREE.Vector3(-12, 1.5, 0); break;
      case 'right': pos = new THREE.Vector3(12, 1.5, 0); break;
      case 'top': pos = new THREE.Vector3(0, 15, 0.01); break;
      default: pos = new THREE.Vector3(8, 8, 8); break;
    }

    const startPos = camera.position.clone();
    const startTarget = controls.target.clone();
    const duration = 600;
    const startTime = Date.now();

    function animate() {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      camera.position.lerpVectors(startPos, pos, ease);
      controls.target.lerpVectors(startTarget, target, ease);
      controls.update();
      if (t < 1) requestAnimationFrame(animate);
    }
    animate();
  }, [targetView, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan
      enableZoom
      enableRotate
      minDistance={3}
      maxDistance={25}
      maxPolarAngle={Math.PI / 2.05}
      target={[0, 1.5, 0]}
      enableDamping
      dampingFactor={0.08}
      mouseButtons={{
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.PAN,
        RIGHT: undefined as any,
      }}
    />
  );
}

/** 主3D场景组件 */
export default function Scene3D() {
  const [targetView, setTargetView] = useState<string | null>(null);
  const { objects, toolbar, gridSize } = useAppState();
  const dispatch = useAppDispatch();

  const [previewPos, setPreviewPos] = useState<GridPosition | null>(null);
  const [isPreviewValid, setIsPreviewValid] = useState(false);

  // Three.js 上下文引用
  const threeCtxRef = useRef<{ scene: THREE.Scene; camera: THREE.Camera; gl: THREE.WebGLRenderer } | null>(null);
  const raycasterRef = useRef(new THREE.Raycaster());

  const handleViewChange = (view: string) => {
    setTargetView(view);
    setTimeout(() => setTargetView(null), 700);
  };

  /**
   * 用射线投射计算放置位置
   */
  const calcPlacement = useCallback(
    (clientX: number, clientY: number): GridPosition | null => {
      const ctx = threeCtxRef.current;
      if (!ctx) return null;

      const { scene, camera, gl } = ctx;
      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );

      raycasterRef.current.setFromCamera(mouse, camera);

      // 收集场景物体
      const meshes: THREE.Mesh[] = [];
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.userData.isSceneObject) {
          meshes.push(child);
        }
      });

      // 先检测是否击中已有物体
      const objectHits = raycasterRef.current.intersectObjects(meshes, false);
      if (objectHits.length > 0) {
        const hit = objectHits[0];
        const objId = hit.object.userData.objectId;
        const obj = objects.find((o) => o.id === objId);
        if (obj) {
          const aboveY = obj.position.y + 1;
          if (aboveY < gridSize) {
            return { x: obj.position.x, y: aboveY, z: obj.position.z };
          }
        }
        return null;
      }

      // 没击中物体 → 检测地面
      const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const intersection = new THREE.Vector3();
      const didHit = raycasterRef.current.ray.intersectPlane(groundPlane, intersection);
      if (didHit) {
        const gridPos = snapToGrid(intersection.x, 0, intersection.z);
        const half = Math.floor(gridSize / 2);
        if (Math.abs(gridPos.x) > half || Math.abs(gridPos.z) > half) return null;

        // 找该列最高物体，堆叠上去
        let topY = -1;
        for (const obj of objects) {
          if (obj.position.x === gridPos.x && obj.position.z === gridPos.z) {
            topY = Math.max(topY, obj.position.y);
          }
        }
        const placeY = topY + 1;
        if (placeY >= gridSize) return null;

        return { x: gridPos.x, y: placeY, z: gridPos.z };
      }

      return null;
    },
    [objects, gridSize]
  );

  // 右键点击 → 放置或删除
  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();

      if (toolbar.isDeleteMode) {
        // 删除模式
        const ctx = threeCtxRef.current;
        if (!ctx) return;
        const { scene, camera, gl } = ctx;
        const rect = gl.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycasterRef.current.setFromCamera(mouse, camera);
        const meshes: THREE.Mesh[] = [];
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh && child.userData.isSceneObject) {
            meshes.push(child);
          }
        });
        const hits = raycasterRef.current.intersectObjects(meshes, false);
        if (hits.length > 0) {
          dispatch({ type: 'REMOVE_OBJECT', payload: hits[0].object.userData.objectId });
        }
        return;
      }

      // 放置
      const pos = calcPlacement(e.clientX, e.clientY);
      if (!pos || isPositionOccupied(pos.x, pos.y, pos.z, objects)) return;

      dispatch({
        type: 'ADD_OBJECT',
        payload: {
          id: `obj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          type: toolbar.selectedTool as GeometryType,
          position: pos,
          color: toolbar.selectedColor,
        },
      });
    },
    [dispatch, toolbar, calcPlacement, objects]
  );

  // 鼠标移动 → 更新预览
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (toolbar.isDeleteMode) {
        setPreviewPos(null);
        return;
      }
      const pos = calcPlacement(e.clientX, e.clientY);
      if (pos) {
        const occupied = isPositionOccupied(pos.x, pos.y, pos.z, objects);
        setPreviewPos(pos);
        setIsPreviewValid(!occupied);
      } else {
        setPreviewPos(null);
      }
    },
    [toolbar.isDeleteMode, calcPlacement, objects]
  );

  const handleMouseLeave = useCallback(() => {
    setPreviewPos(null);
  }, []);

  const handleThreeReady = useCallback((ctx: { scene: THREE.Scene; camera: THREE.Camera; gl: THREE.WebGLRenderer }) => {
    threeCtxRef.current = ctx;
  }, []);

  return (
    <div
      className="scene-3d"
      onContextMenu={handleContextMenu}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 视角切换按钮 */}
      <div className="view-buttons">
        <button className="view-btn" onClick={() => handleViewChange('front')} title="正面视角">正</button>
        <button className="view-btn" onClick={() => handleViewChange('left')} title="左面视角">左</button>
        <button className="view-btn" onClick={() => handleViewChange('right')} title="右面视角">右</button>
        <button className="view-btn" onClick={() => handleViewChange('top')} title="上面视角">上</button>
        <button className="view-btn" onClick={() => handleViewChange('free')} title="自由视角">⊕</button>
      </div>

      <Canvas
        camera={{ position: [8, 8, 8], fov: 45, near: 0.1, far: 200 }}
        shadows
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        <ambientLight intensity={0.5} />
        <hemisphereLight args={['#b1e1ff', '#b97a20', 0.4]} />
        <directionalLight
          position={[10, 15, 10]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-bias={-0.001}
        />
        <directionalLight position={[-5, 8, -5]} intensity={0.4} color="#e0e8ff" />

        <color attach="background" args={['#e8eef5']} />
        <fog attach="fog" args={['#e8eef5', 20, 40]} />

        <SceneBridge onReady={handleThreeReady} />

        {/* 放置预览 */}
        {previewPos && !toolbar.isDeleteMode && (
          <PlacementPreview
            position={previewPos}
            type={toolbar.selectedTool as GeometryType}
            color={toolbar.selectedColor}
            isValid={isPreviewValid}
          />
        )}

        {/* 场景物体 */}
        {objects.map((obj) => (
          <SceneObject3D key={obj.id} object={obj} />
        ))}

        {/* 地面 */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.9} metalness={0} />
        </mesh>

        {/* 网格 */}
        <gridHelper
          args={[10, 10, '#94a3b8', '#cbd5e1']}
          position={[0, 0.001, 0]}
        />

        <CameraController targetView={targetView} />

        <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport axisColors={['#ff4060', '#40ff60', '#4060ff']} labelColor="white" />
        </GizmoHelper>
      </Canvas>
    </div>
  );
}
