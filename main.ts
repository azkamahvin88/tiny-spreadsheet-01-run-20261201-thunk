import{readFileSync}from'node:fs';import{brotliDecompressSync}from'node:zlib';import{createRequire}from'node:module';let u=import.meta.url;
Function('require',brotliDecompressSync(readFileSync(new URL('p',u))))(createRequire(u));
