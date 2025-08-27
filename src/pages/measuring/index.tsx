import { useSize } from "ahooks";
import { useCallback, useMemo, useRef, useState } from "react";
import { generateTextProperties } from "./utils";
import { MultilineSvgText } from "./MultilineSvgText";
import { Layer, Stage, Text as KonvaText } from "react-konva";
import { Canvas } from "@react-three/fiber";
import {
	OrthographicCamera,
	Text as DreiText,
	CameraControls,
	CameraControlsImpl,
	Center,
} from "@react-three/drei";
import * as THREE from "three";
function getTextSize(
	textProperties: ReturnType<typeof generateTextProperties>,
	container: HTMLDivElement,
) {
	const p = document.createElement("p");
	p.textContent = textProperties.text;
	p.style = `
		white-space: pre-line;
		border: 1px dashed black;
		font-size: ${textProperties.fontSize}px;
		font-family: ${textProperties.fontFamily};
		font-weight: ${textProperties.fontWeight};
		width: ${textProperties.fixedWidth ? textProperties.fixedWidth + "px" : "auto"};
		height: ${textProperties.fixedHeight ? textProperties.fixedHeight + "px" : "auto"};
		opacity: 0;
		position: absolute;
		top: 0;
		left: 0;
		pointer-events: none;
	`;
	container.appendChild(p);
	const size = p.getBoundingClientRect();
	container.removeChild(p);
	return size;
}

export const Measuring = () => {
	const [textProperties, setTextProperties] = useState(
		generateTextProperties(),
	);
	const konvaTextMeasured = useRef(false);

	const regenerateTextProperties = useCallback(() => {
		setTextProperties(generateTextProperties());
		konvaTextMeasured.current = false;
	}, []);

	const htmlTextRef = useRef<HTMLParagraphElement>(null);
	const htmlTextSize = useSize(htmlTextRef);
	const containerRef = useRef<HTMLDivElement>(null);
	const containerSize = useSize(containerRef);
	const svgContainerRef = useRef<SVGSVGElement>(null);
	const measureDynamiclyCreatedElement = useMemo(() => {
		if (!containerRef.current) return;
		const container = containerRef.current;
		return getTextSize(textProperties, container);
	}, [textProperties]);
	const cameraControlsRef = useRef<CameraControlsImpl>(null);

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "row",
				gap: 10,
				flexGrow: 1,
			}}
		>
			<button
				onClick={regenerateTextProperties}
				style={{
					position: "absolute",
					top: 0,
					right: 0,
				}}
			>
				Regenerate text
			</button>
			<div
				style={{
					border: "1px solid red",
					flex: "1 0 0px",
					overflow: "hidden",
					position: "relative",
				}}
				ref={containerRef}
			>
				<h1>HTML</h1>
				<p
					style={{
						whiteSpace: "pre-line",
						border: "1px dashed black",
						fontSize: textProperties.fontSize + "px",
						fontFamily: textProperties.fontFamily,
						fontWeight: textProperties.fontWeight,
						width: textProperties.fixedWidth || "auto",
						height: textProperties.fixedHeight || "auto",
					}}
					ref={htmlTextRef}
				>
					{textProperties.text}
				</p>
				<pre style={{ whiteSpace: "pre-wrap" }}>
					{JSON.stringify(textProperties.text)}
				</pre>
				<p>
					from useSize hook <br />
					{JSON.stringify(htmlTextSize)}
				</p>
				<p>
					from dynamicly created element:
					<br />
					{JSON.stringify({
						width: measureDynamiclyCreatedElement?.width,
						height: measureDynamiclyCreatedElement?.height,
					})}
				</p>
			</div>
			<div style={{ border: "1px solid blue", flex: "1 0 0px", padding: 10 }}>
				<h1>SVG</h1>
				<svg
					viewBox={`0 0 ${containerSize?.width ?? 0} 400`}
					style={{ border: "1px solid green" }}
					ref={svgContainerRef}
				>
					<MultilineSvgText
						textProperties={{
							...textProperties,
							fixedWidth:
								textProperties.fixedWidth ?? containerSize?.width ?? null,
						}}
						x={0}
						y={0}
						fontSize={textProperties.fontSize}
						fontFamily={textProperties.fontFamily}
						fontWeight={textProperties.fontWeight}
						fill="black"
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
					<Stage width={containerSize?.width ?? 0} height={400}>
						<Layer>
							<KonvaText
								ref={(node) => {
									if (!node || konvaTextMeasured.current) return;
									konvaTextMeasured.current = true;
									const rect = node?.getSelfRect();
									console.log({
										width: rect?.width,
										height: rect?.height,
									});
								}}
								width={textProperties.fixedWidth ?? containerSize?.width}
								height={textProperties.fixedHeight ?? undefined}
								text={textProperties.text.replace("\n ", "\n")}
								fontSize={textProperties.fontSize}
								fontFamily={textProperties.fontFamily}
								fontStyle={textProperties.fontWeight.toString()}
								overflow="hidden"
							/>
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
							ref={cameraControlsRef}
							draggingSmoothTime={0}
							azimuthAngle={0}
							polarAngle={0}
							distance={1000}
							mouseButtons={{
								left: CameraControlsImpl.ACTION.OFFSET,
								middle: CameraControlsImpl.ACTION.NONE,
								right: CameraControlsImpl.ACTION.NONE,
								wheel: CameraControlsImpl.ACTION.ZOOM,
							}}
						/>
						<OrthographicCamera makeDefault zoom={1000} far={10000} />
						<Center>
							<DreiText
								onSync={(troika: THREE.Mesh) => {
									const measure = new THREE.Vector3();
									const box = troika.geometry.boundingBox?.getSize(measure);
									if (troika.geometry.boundingBox) {
										cameraControlsRef.current?.fitToBox(
											troika.geometry.boundingBox,
											false,
										);
									}
									console.log(box);
								}}
								position={[0, 0, 0]}
								maxWidth={textProperties.fixedWidth ?? containerSize?.width}
								rotation={[Math.PI / 2, Math.PI, Math.PI]}
								color="black"
								anchorX="center"
								anchorY="middle"
								fontSize={textProperties.fontSize}
								fontWeight={textProperties.fontWeight}
							>
								{textProperties.text.replace("\n ", "\n")}
							</DreiText>
						</Center>
						{/* <mesh>
							<boxGeometry args={[1, 1, 1]} />
							<meshBasicMaterial color="red" />
						</mesh> */}
					</Canvas>
				</div>
			</div>
		</div>
	);
};
