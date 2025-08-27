import { Vector3 } from "three";
import { type FC } from "react";

export const Box: FC<{
	position: Vector3;
	color: number;
	size: Vector3;
}> = ({ position, color, size }) => {
	return (
		<group position={position}>
			{/* <axesHelper args={[1000]} /> */}
			<mesh
				scale={size}
				position={new Vector3(size.x / 2, size.y / 2, size.z / 2)}
			>
				<boxGeometry args={[1, 1, 1]} />
				<meshStandardMaterial color={color} />
			</mesh>
		</group>
	);
};
