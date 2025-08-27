import { useRef, useState, type FC } from "react";
import { useSize } from "ahooks";

function generateItem() {
	return [
		Math.floor(Math.random() * 90),
		Math.floor(Math.random() * 90),
	] as const;
}

const RECT_SIZE = 150;
const AMOUNT_OF_ITEMS = 10;
function generateNewItems() {
	return Array.from({ length: AMOUNT_OF_ITEMS }, generateItem);
}

export const DrawWithSvg: FC = () => {
	const [items, setItems] = useState(generateNewItems());

	const ref = useRef<HTMLDivElement>(null);
	const size = useSize(ref);

	return (
		<div
			style={{
				flexGrow: 1,
				display: "flex",
				flexDirection: "column",
			}}
		>
			<div style={{ display: "flex", justifyContent: "center", padding: 16 }}>
				<button onClick={() => setItems(generateNewItems())}>
					Generate new items
				</button>
			</div>
			<div style={{ flexGrow: 1, position: "relative" }} ref={ref}>
				{size && (
					<svg
						style={{
							position: "absolute",
							inset: 0,
						}}
						viewBox={`0 0 ${size?.width ?? 0} ${size?.height ?? 0}`}
					>
						{items.map((item, index) => {
							const nextItem = items[index + 1];
							const xdelta = item[0] > (nextItem?.[0] ?? 0) ? 1 : -1;
							const ydelta = item[1] > (nextItem?.[1] ?? 0) ? 1 : -1;

							return (
								<g key={index}>
									<rect
										x={(size.width / 100) * item[0] - RECT_SIZE / 2}
										y={(size.height / 100) * item[1] - RECT_SIZE / 2}
										width={RECT_SIZE}
										height={RECT_SIZE}
										fill={`#000000${Math.floor(255 / (index + 1)).toString(16)}`}
										// stroke={`#000000${Math.floor(255 / index)
										// 	.toString(16)
										// 	.padStart(6, "0")}`}
										// strokeWidth={2}
										// strokeDasharray={xdelta || ydelta ? "10 5" : undefined}
									/>
									<foreignObject
										x={(size.width / 100) * item[0] - RECT_SIZE / 2}
										y={(size.height / 100) * item[1] - RECT_SIZE / 2}
										width={RECT_SIZE}
										height={RECT_SIZE}
									>
										<div
											style={{
												width: "100%",
												height: "100%",
												display: "flex",
												flexDirection: "column",
												padding: 16,
												justifyContent: "center",
												alignItems: "stretch",
												boxSizing: "border-box",
											}}
										>
											<input
												type="text"
												style={{
													border: "1px solid #ccc",
													boxSizing: "border-box",
													fontSize: 16,
												}}
											/>
										</div>
									</foreignObject>
									{nextItem && (xdelta || ydelta) ? (
										<line
											x1={
												(size.width / 100) * item[0] - (RECT_SIZE / 2) * xdelta
											}
											y1={
												(size.height / 100) * item[1] - (RECT_SIZE / 2) * ydelta
											}
											x2={
												(size.width / 100) * nextItem[0] +
												(RECT_SIZE / 2) * xdelta
											}
											y2={
												(size.height / 100) * nextItem[1] +
												(RECT_SIZE / 2) * ydelta
											}
											stroke="#222"
											strokeWidth={2}
											markerEnd="url(#arrowhead)"
										/>
									) : null}
								</g>
							);
						})}
					</svg>
				)}
			</div>
		</div>
	);
};
