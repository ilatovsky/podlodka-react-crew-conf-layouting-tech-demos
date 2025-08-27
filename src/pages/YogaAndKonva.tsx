import { Layer, Rect, Stage } from "react-konva";
import { type FC } from "react";
import { useRequest } from "ahooks";
import { loadYoga } from "yoga-layout/load";
import type { Node } from "yoga-layout";
import { randColor } from "@ngneat/falso";
const getLayouts = async () => {
	const yoga = await loadYoga();
	const layout = yoga.Node.create();
	layout.setGap(yoga.GUTTER_ALL, 10);
	layout.setFlexDirection(yoga.FLEX_DIRECTION_ROW);
	layout.setFlexWrap(yoga.WRAP_WRAP);
	const layoutsMap = new Map<number, Node>();
	Array.from({ length: 10 }).forEach((_, i) => {
		const node = yoga.Node.create();
		node.setWidth((i + 1) * 100);
		node.setHeight(100);
		layout.insertChild(node, i);
		layoutsMap.set(i, node);
	});

	layout.calculateLayout(1200, "auto");
	const items = Array.from(layoutsMap.values()).map((node) =>
		node.getComputedLayout(),
	);
	const size = layout.getComputedLayout();
	layout.freeRecursive();
	return { items, size };
};

export const YogaAndKonva: FC = () => {
	const { data: layouts } = useRequest(getLayouts);

	return (
		<div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
			<Stage
				width={layouts?.size.width}
				height={layouts?.size.height}
				style={{ flex: "0 0 auto" }}
			>
				<Layer>
					{layouts?.items.map(({ left, top, width, height }, index) => (
						<Rect
							key={index}
							x={left}
							y={top}
							width={width}
							height={height}
							fill={randColor()}
							stroke="blue"
						/>
					))}
				</Layer>
			</Stage>
			<pre style={{ flex: "1 1 auto", overflowX: "scroll" }}>
				{JSON.stringify(layouts, null, 2)}
			</pre>
		</div>
	);
};
