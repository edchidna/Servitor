'use strict';

const path = require('path');
const { parentPort, workerData } = require('worker_threads');
const { Resvg } = require('@resvg/resvg-js');

try {
  if (
    !workerData ||
    (
      typeof workerData.svg !== 'string' &&
      !(workerData.svg instanceof Uint8Array)
    )
  ) {
    throw new TypeError('Saga History SVG was not provided to the rendering worker.');
  }

  const svgInput = typeof workerData.svg === 'string'
    ? workerData.svg
    : Buffer.from(workerData.svg);

  const renderer = new Resvg(svgInput, {
    font: {
      fontFiles: [
        path.join(
          __dirname,
          'assets',
          'fonts',
          'PirataOne-Regular.ttf'
        )
      ],
      loadSystemFonts: true
    }
  });

  const png = renderer.render().asPng();
  parentPort.postMessage(png);
} catch (error) {
  parentPort.postMessage({
    error: error && error.message
      ? error.message
      : String(error)
  });
}
