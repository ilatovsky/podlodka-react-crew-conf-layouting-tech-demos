import { useMap, useSize } from "ahooks";
import { Layer, Stage, Rect } from "react-konva";
import { useRef, useState, useMemo, type FC } from "react";
import { Portal } from "react-konva-utils";
import { nanoid } from "nanoid";
import { Canvas } from "@react-three/fiber";
import { Box } from "./Box";
import * as THREE from "three";
import {
	CameraControls,
	CameraControlsImpl,
	Center,
	OrthographicCamera,
} from "@react-three/drei";

function generateRect() {
	return {
		x: Math.floor(Math.random() * 100),
		y: Math.floor(Math.random() * 100),
		width: Math.max(Math.floor(Math.random() * 200), 100),
		height: Math.max(Math.floor(Math.random() * 200), 100),
		color: `#${Math.floor(Math.random() * 16777215).toString(16)}`,
	};
}

const COUNT = 3;

export const DrawWithCanvas: FC = () => {
	const [rects, { setAll: setRects }] = useMap(
		Array.from({ length: COUNT }, () => [nanoid(), generateRect()]),
	);

	const rectsSize = useMemo(() => {
		const size = [0, 0];

		Array.from(rects.entries()).forEach(([, rect]) => {
			size[0] = Math.max(size[0], rect.x + rect.width);
			size[1] = Math.max(size[1], rect.y + rect.height);
		});

		return size;
	}, [rects]);

	const ref = useRef<HTMLDivElement>(null);
	const size = useSize(ref);
	const [draggedKonvaRectId, setDraggedKonvaRectId] = useState<string | null>(
		null,
	);
	const cameraControlsRef = useRef<CameraControlsImpl>(null);

	return (
		<div
			style={{
				flexGrow: 1,
				display: "flex",
				flexDirection: "column",
				gap: 16,
				position: "relative",
			}}
		>
			<div
				ref={ref}
				style={{
					flex: "1 1 0px",
					position: "relative",
					border: "1px solid #00ff00",
				}}
			>
				{size && (
					<Stage
						width={size.width}
						height={size.height}
						draggable
						x={size.width / 2 - rectsSize[0] / 2}
						y={size.height / 2 - rectsSize[1] / 2}
					>
						<Layer>
							{Array.from(rects.entries()).map(([id, rect]) => (
								<Portal
									selector=".top-layer"
									enabled={id === draggedKonvaRectId}
									key={id}
								>
									<Rect
										x={rect.x}
										y={rect.y}
										width={rect.width}
										height={rect.height}
										fill={rect.color}
										draggable
										onDragStart={() => setDraggedKonvaRectId(id)}
										onDragEnd={() => setDraggedKonvaRectId(null)}
									/>
								</Portal>
							))}
						</Layer>
						<Layer name="top-layer" />
					</Stage>
				)}
			</div>
			<div
				style={{
					flex: "1 1 0px",
					position: "relative",
					border: "1px solid #0000ff",
				}}
			>
				<Canvas style={{ width: "100%", height: "100%" }}>
					<ambientLight intensity={0.5} />
					<directionalLight position={[1, 1, 1]} intensity={1} visible />
					<directionalLight position={[0, 5, 1]} intensity={1} />
					<CameraControls
						ref={cameraControlsRef}
						// smoothTime={0}
						draggingSmoothTime={0}
						azimuthAngle={0}
						polarAngle={0}
						// azimuthAngle={DEG2RAD * 45}
						// polarAngle={Math.atan(Math.sqrt(2))}
						distance={500}
						mouseButtons={{
							left: CameraControlsImpl.ACTION.OFFSET,
							middle: CameraControlsImpl.ACTION.NONE,
							right: CameraControlsImpl.ACTION.NONE,
							wheel: CameraControlsImpl.ACTION.ZOOM,
						}}
					/>
					<OrthographicCamera makeDefault zoom={1} far={1000} />
					<Center>
						{Array.from(rects.entries()).map(([id, rect], index) => (
							<Box
								key={id}
								position={new THREE.Vector3(rect.x, index * 10, rect.y)}
								color={parseInt(rect.color.slice(1), 16)}
								size={new THREE.Vector3(rect.width, 10, rect.height)}
							/>
						))}
					</Center>
				</Canvas>
				<div
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						display: "flex",
						gap: 10,
						padding: 20,
						opacity: 0.3,
					}}
				>
					<button
						style={{
							backgroundColor: "transparent",
							border: "none",
						}}
						onClick={() => {
							cameraControlsRef.current?.rotateTo(
								-Math.PI / 4,
								Math.atan(Math.sqrt(2)),
								true,
							);
						}}
					>
						iso
					</button>
					<button
						style={{
							backgroundColor: "transparent",
							border: "none",
						}}
						onClick={() => {
							cameraControlsRef.current?.rotateTo(0, 0, true);
						}}
					>
						flat
					</button>
				</div>
			</div>
			<button
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					aspectRatio: 1,
				}}
				onClick={() =>
					setRects(
						Array.from({ length: COUNT }, () => [nanoid(), generateRect()]),
					)
				}
			>
				REGENERATE
			</button>
		</div>
	);
};
