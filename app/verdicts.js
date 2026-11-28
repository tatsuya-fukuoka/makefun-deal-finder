// The four honest signals a deal can carry, in the order a shopper should look at them.

export const VERDICTS = {
  'new-low': { label: 'New low', rank: 0, glyph: '▼', hint: 'Cheapest this product has been, per a source we read.' },
  strong: { label: 'Strong price', rank: 1, glyph: '●', hint: 'Clearly under what it usually sells for or under rival stores.' },
  routine: { label: 'Routine sale', rank: 2, glyph: '○', hint: 'A normal holiday markdown; waiting costs little.' },
  inflated: { label: 'Inflated "was"', rank: 3, glyph: '△', hint: 'The crossed-out price overstates the real saving.' },
};

export const verdictOrder = Object.keys(VERDICTS);
