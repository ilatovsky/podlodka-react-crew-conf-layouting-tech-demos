import { forwardRef, useMemo, useState } from "react";
import type { generateTextProperties } from "./utils";

type Props = {
	textProperties: ReturnType<typeof generateTextProperties>;
} & React.SVGTextElementAttributes<SVGTextElement>;

const svgns = "http://www.w3.org/2000/svg";

export const MultilineSvgText = forwardRef<SVGTextElement, Props>(
	({ textProperties, x, y, ...props }, ref) => {
		const [size, setSize] = useState<{ width: number; height: number } | null>(
			null,
		);
		const chunks = useMemo(() => {
			const lines = textProperties.text.split("\n");
			if (!textProperties.fixedWidth) {
				return lines;
			}

			const chunks: string[] = [];

			for (const line of lines) {
				let currentLine = "";
				const svg = document.createElementNS(svgns, "svg");
				svg.style = "opacity: 0; position: absolute; top: 0; left: 0;";
				document.body.appendChild(svg);
				const textTag = document.createElementNS(svgns, "text");
				textTag.setAttribute("opacity", "0");
				textTag.setAttribute("font-size", textProperties.fontSize + "px");
				textTag.setAttribute("font-family", textProperties.fontFamily);
				textTag.setAttribute(
					"font-weight",
					textProperties.fontWeight.toString(),
				);
				textTag.setAttribute("text-anchor", "start");
				textTag.setAttribute("dominant-baseline", "hanging");
				svg.appendChild(textTag);

				for (const word of line.trim().split(" ")) {
					textTag.textContent = [currentLine, word].join(" ");
					if (textTag.getBBox().width < textProperties.fixedWidth) {
						currentLine = [currentLine, word].join(" ");
					} else {
						chunks.push(currentLine);
						currentLine = word;
					}
				}
				chunks.push(currentLine);
				svg.remove();
			}
			setSize({
				width: textProperties.fixedWidth,
				height:
					textProperties.fixedHeight ?? chunks.length * textProperties.fontSize,
			});

			return chunks;
		}, [textProperties]);

		return (
			<>
				<text {...props} ref={ref}>
					{chunks.map((chunk, index) => (
						<tspan
							dominantBaseline="hanging"
							key={index}
							x={x}
							y={
								((typeof y === "string" ? Number(y) : y) ?? 0) +
								index * textProperties.fontSize
							}
						>
							{chunk.trim()}
						</tspan>
					))}
				</text>
				<text dominantBaseline="hanging" y={300}>
					{JSON.stringify(size)}
				</text>
			</>
		);
	},
);
