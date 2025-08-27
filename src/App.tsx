import { useMemo, type FC } from "react";
import { Link, Route, Switch, useSearch } from "wouter";
import { DrawWithHtml } from "./pages/DrawWithHtml";
import { DrawWithSvg } from "./pages/DrawWithSvg";
import { DrawWithCanvas } from "./pages/draw-with-canvas";
import { Measuring } from "./pages/measuring";
import { MeasureImage } from "./pages/measure-image";
import { YogaAndKonva } from "./pages/YogaAndKonva";
import { BinpackingSvg } from "./pages/BinpackingSvg";
import { GraphLayouts } from "./pages/GraphLayouts";
import { DrawWithHtmlCulling } from "./pages/DrawWithHtmlCulling";

export const App: FC = () => {
	const search = useSearch();
	const isPreview = useMemo(
		() => !!new URLSearchParams(search).get("preview"),
		[search],
	);
	return (
		<>
			{!isPreview && (
				<Route
					path={/^[/].+/}
					component={() => (
						<Link to="/" style={{ padding: 20 }}>
							Home
						</Link>
					)}
				/>
			)}
			<Switch>
				<Route
					path="/"
					component={() => (
						<ul>
							<li>
								<Link to="/draw-with-html">Draw with html</Link>
							</li>
							<li>
								<Link to="/draw-with-svg">Draw with svg</Link>
							</li>
							<li>
								<Link to="/draw-with-canvas">Draw with canvas</Link>
							</li>
							<li>
								<Link to="/measuring">Measuring</Link>
							</li>
							<li>
								<Link to="/measure-image">Measure image</Link>
							</li>
							<li>
								<Link to="/yoga-and-konva">Yoga and Konva</Link>
							</li>
							<li>
								<Link to="/binpacking-svg">Binpacking Svg</Link>
							</li>
							<li>
								<Link to="/graph-layouts">Graph Layouts</Link>
							</li>
							<li>
								<Link to="/draw-with-html-culling">Draw with html culling</Link>
							</li>
						</ul>
					)}
				/>
				<Route path="/draw-with-html" component={DrawWithHtml} />
				<Route path="/draw-with-svg" component={DrawWithSvg} />
				<Route path="/draw-with-canvas" component={DrawWithCanvas} />
				<Route path="/measuring" component={Measuring} />
				<Route path="/measure-image" component={MeasureImage} />
				<Route path="/yoga-and-konva" component={YogaAndKonva} />
				<Route path="/binpacking-svg" component={BinpackingSvg} />
				<Route path="/graph-layouts" component={GraphLayouts} />
				<Route path="/draw-with-html-culling" component={DrawWithHtmlCulling} />
				<Route component={() => <div>404</div>} />
			</Switch>
		</>
	);
};
