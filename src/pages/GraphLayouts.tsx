import { Stage, Layer, Circle, Line } from "react-konva";
import { useMemo, useState, type FC } from "react";
import Graph from "graphology";
import { randAirport, rand, randColor } from "@ngneat/falso";
import { circular, circlepack } from "graphology-layout";

const generateGraph = () => {
	const graph = new Graph();
	Array.from({ length: 10 }).forEach(() => {
		graph.updateNode(randAirport().code);
	});
	Array.from({ length: 10 }).forEach(() => {
		const [source, target] = rand(graph.nodes(), { length: 2 });
		graph.updateEdge(source, target);
	});
	return graph;
};

export const GraphLayouts: FC = () => {
	const [graph] = useState(generateGraph());
	const [layout, setLayout] = useState<"circular" | "circlepack" | "force">(
		"circular",
	);
	const layouts = useMemo(() => {
		if (layout === "circular") return circular(graph);
		return circlepack(graph);
	}, [graph, layout]);

	const scale = useMemo(() => {
		if (layout === "circular") return 300;
		if (layout === "circlepack") return 100;
		return 100;
	}, [layout]);
	return (
		<div
			style={{
				height: "calc(100dvh - 60px)",
				display: "flex",
				flexDirection: "row",
			}}
		>
			<div>
				<button onClick={() => setLayout("circular")}>Circular</button>
				<button onClick={() => setLayout("circlepack")}>Circlepack</button>
			</div>
			<Stage width={800} height={800} style={{ flex: "1 0 0px" }}>
				<Layer>
					{Object.entries(layouts).map(([node, layout]) => (
						<Circle
							key={node}
							x={layout.x * scale + 400}
							y={layout.y * scale + 400}
							width={100}
							height={100}
							fill={randColor()}
							stroke="black"
						/>
					))}
					{graph.edges().map((edgeId) => {
						const [source, target] = graph.extremities(edgeId);
						return (
							<Line
								key={`${source}-${target}`}
								points={[
									layouts[source].x * scale + 400,
									layouts[source].y * scale + 400,
									layouts[target].x * scale + 400,
									layouts[target].y * scale + 400,
								]}
								stroke="black"
								strokeWidth={1}
							/>
						);
					})}
				</Layer>
			</Stage>
			<div
				style={{
					flex: "1 0 0px",
					overflow: "scroll",
					display: "flex",
					flexDirection: "row",
				}}
			>
				<pre>{JSON.stringify(graph.toJSON(), null, 2)}</pre>
				<pre>{JSON.stringify(layouts, null, 2)}</pre>
				<pre>{JSON.stringify(graph.edges(), null, 2)}</pre>
			</div>
		</div>
	);
};
