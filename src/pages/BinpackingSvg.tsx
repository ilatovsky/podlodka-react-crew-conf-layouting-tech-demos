import { useMemo, useState, type FC } from "react";
import { randNumber } from "@ngneat/falso";
import potpack from "potpack";
function generateItems(count: number) {
	return Array.from({ length: count }).map(() => ({
		w: randNumber({ min: 1, max: 4 }) * 100,
		h: randNumber({ min: 1, max: 4 }) * 100,
	}));
}

export const BinpackingSvg: FC = () => {
	const [items, setItems] = useState<
		{
			w: number;
			h: number;
			x?: number;
			y?: number;
		}[]
	>(generateItems(10));

	const layouts = useMemo(() => {
		const copy = items.map((item) => ({ ...item }));
		const { w, h } = potpack(copy);
		return { w, h, items: copy };
	}, [items]);

	return (
		<div>
			<div
				style={{
					display: "flex",
					flexDirection: "row",
					alignItems: "start",
					position: "relative",
				}}
			>
				<svg
					style={{ flex: "1 0 0px" }}
					viewBox={`0 0 ${layouts.w} ${layouts.h}`}
				>
					{layouts.items.map((item, index) => (
						<rect
							key={index}
							x={item.x ?? 0}
							y={item.y ?? 0}
							width={item.w}
							height={item.h}
							fill="red"
							stroke="blue"
						/>
					))}
				</svg>
				<pre style={{ flex: "1 0 0px" }}>
					{JSON.stringify(layouts, null, 2)}
				</pre>
			</div>
			<button
				style={{ position: "absolute", top: 0, right: 0 }}
				onClick={() => setItems(generateItems(10))}
			>
				Generate
			</button>
		</div>
	);
};
