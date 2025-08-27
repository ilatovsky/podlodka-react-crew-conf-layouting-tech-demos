import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useRef, type FC } from "react";
import { useMap, useSize } from "ahooks";
import { randColor } from "@ngneat/falso";

function generateItem() {
	return [
		Math.floor(Math.random() * 90),
		Math.floor(Math.random() * 90),
	] as const;
}

export const DrawWithHtmlCulling: FC = () => {
	const [absoluteitems] = useMap<string, readonly [number, number]>(
		Array.from({ length: 100 }, () => [randColor(), generateItem()]),
	);

	const ref = useRef<HTMLDivElement>(null);

	const size = useSize(ref);

	return (
		<div ref={ref} style={{ flexGrow: 1 }}>
			<TransformWrapper
				initialScale={1}
				doubleClick={{ disabled: true }}
				panning={{
					excluded: ["span", "button", "item"],
				}}
				onTransformed={(state) => {
					console.log(state);
				}}
			>
				<TransformComponent>
					{size && (
						<div
							style={{
								width: size?.width,
								height: size?.height,
								// backgroundColor: "#333",
								position: "relative",
								overflow: "hidden",
							}}
						>
							{Array.from(absoluteitems.entries()).map(([key, item]) => (
								<span
									key={key}
									style={{
										backgroundColor: "#f33435",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										height: 80,
										aspectRatio: 1,
										position: "absolute",
										left: `${(size.width / 100) * item[0]}px`,
										top: `${(size.height / 100) * item[1]}px`,
										transform: `translateX(-50%) translateY(-50%)`,
										wordBreak: "break-all",
										whiteSpace: "pre-wrap",
									}}
								>
									{`absolute\n`}
									{key}
								</span>
							))}
						</div>
					)}
				</TransformComponent>
			</TransformWrapper>
		</div>
	);
};
