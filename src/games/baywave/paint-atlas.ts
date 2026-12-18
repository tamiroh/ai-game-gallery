import * as T from "three";

export class PaintAtlas {
  readonly context: CanvasRenderingContext2D;

  constructor(
    private columns: number,
    private rows: number,
    private width: number,
  ) {
    const sheet = document.createElement("canvas");
    sheet.width = columns * width;
    sheet.height = width / 2;
    const context = sheet.getContext("2d");
    if (!context) throw new Error("Could not prepare artwork");
    this.context = context;
  }

  paint(renderer: T.WebGLRenderer, draw: (index: number) => void) {
    const { columns, rows, width, context: c } = this;
    const sheet = c.canvas;
    const strip = new T.CanvasTexture(sheet);
    const texture = new T.DataTexture(null, sheet.width, sheet.height * rows);
    texture.flipY = true;
    texture.anisotropy = 4;
    texture.magFilter = T.LinearFilter;
    texture.minFilter = T.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.source.dataReady = false;
    texture.needsUpdate = true;
    const offset = new T.Vector2();
    try {
      renderer.initTexture(texture);
      for (let y = 0; y < rows; y++) {
        c.clearRect(0, 0, sheet.width, sheet.height);
        for (let x = 0; x < columns; x++) {
          c.save();
          c.translate(x * width, 0);
          c.scale(width / 512, width / 512);
          c.beginPath();
          c.rect(0, 0, 512, 256);
          c.clip();
          draw(y * columns + x);
          c.restore();
        }
        offset.y = (rows - 1 - y) * sheet.height;
        texture.generateMipmaps = y === rows - 1;
        renderer.copyTextureToTexture(strip, texture, null, offset);
      }
      return texture;
    } catch (error) {
      texture.dispose();
      throw error;
    } finally {
      strip.dispose();
      sheet.width = sheet.height = 0;
    }
  }
}
