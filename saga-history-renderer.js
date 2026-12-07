'use strict';

const path = require('path');
const { Worker } = require('worker_threads');

function renderSagaHistorySvg(svg) {
  if (
    typeof svg !== 'string' &&
    !Buffer.isBuffer(svg) &&
    !(svg instanceof Uint8Array)
  ) {
    return Promise.reject(
      new TypeError('Saga History SVG must be text or a byte buffer.')
    );
  }

  return new Promise((resolve, reject) => {
    const worker = new Worker(
      path.join(__dirname, 'saga-history-renderer-worker.js'),
      {
        workerData: { svg }
      }
    );

    let settled = false;

    worker.once('message', result => {
      if (settled) return;
      settled = true;

      if (result && typeof result === 'object' && result.error) {
        reject(new Error(result.error));
        return;
      }

      resolve(Buffer.from(result));
    });

    worker.once('error', error => {
      if (settled) return;
      settled = true;
      reject(error);
    });

    worker.once('exit', code => {
      if (settled) return;
      settled = true;
      reject(
        new Error(
          `Saga History rendering worker exited before returning an image (code ${code}).`
        )
      );
    });
  });
}

module.exports = {
  renderSagaHistorySvg
};
