### 1. Split text

```js
import { splitText } from 'animejs';

let options =  {
    lines: Boolean | splitParameters,
    words: Boolean | splitParameters,
    chars: Boolean | splitParameters,
}

// basic
const split = splitText(target, splitParameters);


// individual
const { lines } = splitText(target, { lines: true });
const { words } = splitText(target, { words: true });
const { chars } = splitText(target, { chars: true });


// example with lines
import { animate, splitText, stagger } from 'animejs';

splitText('p', {
  lines: { wrap: 'clip' },
})
.addEffect(({ lines }) => animate(lines, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 750, ease: 'in(3)' }
  ],
  duration: 750,
  ease: 'out(3)',
  delay: stagger(200),
}));

// example with chars

import { animate, splitText, stagger } from 'animejs';

const { chars } = splitText('p', {
  chars: { wrap: 'clip' },
});

animate(chars, {
  y: [
    { to: ['100%', '0%'] },
    { to: '-100%', delay: 750, ease: 'in(3)' }
  ],
  duration: 750,
  ease: 'out(3)',
  delay: stagger(50),
  loop: true,
});

```

#### Split Parameters
- **wrap**:'hidden' | 'clip' | 'visible' | 'scroll' | 'auto' |null| Boolean -> Adds an extra wrapper element with the specified CSS overflow property to all split elements.
- **class**: str| null  -> Specifies a custom CSS class applied to all split elements.
- **clone**: 'left' | 'top' | 'right' | 'bottom' | 'center' |null| Boolean -> Clones the split elements in the specified direction by wrapping the lines, words, or characters within the following HTML structure and setting the top and left CSS properties accordingly.


----


### 2. scrambleText [NEW]

```js
import { scrambleText } from 'animejs';

let scrambleParams = {
    text: str,
    chars: 'lowercase' | 'uppercase' | 'numbers' | 'symbols' | 'braille' | 'blocks' | 'shades'
}

animate(target, { innerHTML: scrambleText(scrambleParams) });

// or

import { animate, scrambleText } from 'animejs';
animate('p', {
  innerHTML: scrambleText(),
  loop: true,
  loopDelay: 1000,
});
```