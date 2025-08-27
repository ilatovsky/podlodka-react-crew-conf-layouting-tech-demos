import { Image as DreiImage } from "@react-three/drei";
import { useTexture } from "@react-three/drei";
import { type FC } from "react";
import * as THREE from "three";

export const R3FImage: FC<{ url: string }> = ({ url }) => {
	const dreiImage = useTexture(url, (texture) => {
		console.log("drei:", {
			width: texture.image.width,
			height: texture.image.height,
		});
	});
	return (
		<DreiImage
			side={THREE.DoubleSide}
			texture={dreiImage}
			scale={[dreiImage.image.width / 100, dreiImage.image.height / 100]}
			position={[0, 0, 0]}
			// rotation={[0, 0, 0]}
			rotation-x={Math.PI / 2}
			rotation-y={Math.PI}
		/>
	);
};
