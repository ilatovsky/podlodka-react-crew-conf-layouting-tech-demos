import {
	randQuote,
	randBoolean,
	randNumber,
	randFontFamily,
} from "@ngneat/falso";

export const generateTextProperties = () => {
	let text = randQuote();

	if (randBoolean()) {
		Array.from({ length: randNumber({ min: 0, max: 4 }) }, () =>
			randNumber({ min: 0, max: text.length - 1 }),
		).forEach((index) => {
			text = text.slice(0, index) + "\n" + text.slice(index);
		});
	}

	return {
		fontSize: randNumber({ min: 10, max: 32 }),
		fontFamily: randFontFamily(),
		fontWeight: randNumber({ min: 1, max: 9 }) * 100,
		text,
		fixedWidth: randBoolean() ? randNumber({ min: 300, max: 600 }) : null,
		fixedHeight: randBoolean() ? randNumber({ min: 200, max: 320 }) : null,
	};
};
