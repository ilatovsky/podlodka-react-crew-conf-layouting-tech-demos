import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useRef, type FC } from "react";
import { Rnd } from "react-rnd";
import { useMap, useSize } from "ahooks";

function generateItem() {
	return [
		Math.floor(Math.random() * 90),
		Math.floor(Math.random() * 90),
	] as const;
}

function randomHexColor(): string {
	const hex = Math.floor(Math.random() * 0xffffff)
		.toString(16)
		.padStart(6, "0");
	return `#${hex}`;
}

export const DrawWithHtml: FC = () => {
	const [absoluteitems, { set: setAbsoluteItem }] = useMap<
		string,
		readonly [number, number]
	>();
	const [rndItems, { set: setRndItems }] = useMap<
		string,
		readonly [number, number]
	>();

	const [transformItems, { set: setTransformItems }] = useMap<
		string,
		readonly [number, number]
	>();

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
							{Array.from(transformItems.entries()).map(([key, item]) => (
								<span
									key={key}
									style={{
										backgroundColor: "#33f435",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										height: 80,
										aspectRatio: 1,
										position: "absolute",
										top: 0,
										left: 0,
										transform: `
											translateX(${(size.width / 100) * item[0]}px) 
											translateY(${(size.height / 100) * item[1]}px)
										`,
										wordBreak: "break-all",
										whiteSpace: "pre-wrap",
									}}
								>
									{`transform\n`}
									{key}
								</span>
							))}
							{Array.from(rndItems.entries()).map(([key, item]) => (
								<Rnd
									key={key}
									default={{
										x: Math.min(
											Math.floor(size.width / 100) * item[0],
											size.width,
										),
										y: Math.min(
											Math.floor(size.width / 100) * item[1],
											size.height,
										),
										width: 80,
										height: 80,
									}}
								>
									<span
										style={{
											backgroundColor: key,
											display: "flex",
											alignItems: "center",
											justifyContent: "center",
											height: "100%",
										}}
									>
										{`rnd\n`}
										{key}
									</span>
								</Rnd>
							))}
							<button
								onClick={() =>
									setAbsoluteItem(randomHexColor(), generateItem())
								}
								style={{
									aspectRatio: 1,
									position: "absolute",
									top: "50%",
									left: "40%",
									transform: "translateX(-50%) translateY(-50%)",
								}}
							>
								A
							</button>
							<button
								onClick={() =>
									setTransformItems(randomHexColor(), generateItem())
								}
								style={{
									aspectRatio: 1,
									position: "absolute",
									top: "50%",
									left: "50%",
									transform: "translateX(-50%) translateY(-50%)",
								}}
							>
								T
							</button>
							<button
								onClick={() => setRndItems(randomHexColor(), generateItem())}
								style={{
									aspectRatio: 1,
									position: "absolute",
									top: "50%",
									left: "60%",
									transform: "translateX(-50%) translateY(-50%)",
								}}
							>
								R
							</button>
						</div>
					)}
				</TransformComponent>
			</TransformWrapper>
		</div>
	);
};
