import {
	CameraControls,
	CameraControlsImpl,
	Center,
	OrthographicCamera,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, type FC } from "react";
import { Image as KonvaImage, Layer, Stage } from "react-konva";
import { useImage } from "react-konva-utils";
import { R3FImage } from "./R3FImage";

export const MeasureImage: FC = () => {
	const [konvaImage] = useImage("/Bruno Guerrero Unsplash.jpg");

	useEffect(() => {
		if (!konvaImage) return;
		console.log("konva:", {
			width: konvaImage.width,
			height: konvaImage.height,
		});
	}, [konvaImage]);
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "row",
				gap: 10,
				flexGrow: 1,
			}}
		>
			<div
				style={{
					border: "1px solid red",
					flex: "1 0 0px",
					overflow: "hidden",
					position: "relative",
				}}
			>
				<h1>HTML</h1>
				<img
					src="/Tanya Barrow Unsplash.jpg"
					alt="image"
					onLoad={(e) => {
						console.log("html:", {
							width: e.currentTarget.naturalWidth,
							height: e.currentTarget.naturalHeight,
						});
					}}
				/>
			</div>
			<div style={{ border: "1px solid blue", flex: "1 0 0px", padding: 10 }}>
				<h1>SVG</h1>
				<svg width={400} height={400}>
					<image
						href="/Beautiful Image from Unsplash (1).jpg"
						width={400}
						height={400}
						onLoad={(e) => {
							const img = new Image();
							img.onload = () => {
								console.log("svg:", {
									width: img.width,
									height: img.height,
								});
							};
							img.src = e.currentTarget.getAttribute("href") ?? "";
						}}
					/>
				</svg>
			</div>
			<div
				style={{
					display: "flex",
					gap: 10,
					flexDirection: "column",
					flex: "1 0 0px",
				}}
			>
				<div
					style={{ border: "1px solid green", flex: "1 0 0px", padding: 10 }}
				>
					<h1>Konva</h1>
					<Stage width={400} height={400}>
						<Layer>
							<KonvaImage image={konvaImage} />
						</Layer>
					</Stage>
				</div>
				<div
					style={{
						border: "1px solid magenta",
						flex: "1 0 0px",
						padding: 10,
						position: "relative",
					}}
				>
					<h1>R3F</h1>
					<Canvas style={{ position: "absolute", inset: 0 }}>
						<ambientLight intensity={0.5} />
						<directionalLight position={[1, 1, 1]} intensity={1} visible />
						<directionalLight position={[0, 5, 1]} intensity={1} />
						<CameraControls
							draggingSmoothTime={0}
							azimuthAngle={0}
							polarAngle={0}
							distance={100}
							mouseButtons={{
								left: CameraControlsImpl.ACTION.OFFSET,
								middle: CameraControlsImpl.ACTION.NONE,
								right: CameraControlsImpl.ACTION.NONE,
								wheel: CameraControlsImpl.ACTION.ZOOM,
							}}
						/>
						<OrthographicCamera makeDefault zoom={100} far={10000} />
						<Center>
							<R3FImage url="/Beautiful Image from Unsplash.jpg" />
						</Center>
					</Canvas>
				</div>
			</div>
		</div>
	);
};
