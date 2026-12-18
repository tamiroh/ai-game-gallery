import type { Camera, Mesh } from "three";

export class SurfaceQuery {
  private query: WebGLQuery | null;
  private active = false;
  private pending = false;
  private sample = false;
  private visible = true;
  constructor(
    private gl: WebGL2RenderingContext,
    surface: Mesh,
    camera: Camera,
  ) {
    this.query = gl.createQuery();
    surface.onBeforeRender = (_r, _s, cam) => {
      if (cam !== camera || !this.sample || this.pending || !this.query) return;
      gl.beginQuery(gl.ANY_SAMPLES_PASSED, this.query);
      this.active = true;
    };
    surface.onAfterRender = () => {
      if (!this.active) return;
      gl.endQuery(gl.ANY_SAMPLES_PASSED);
      this.active = false;
      this.pending = true;
    };
  }
  read(sample: boolean) {
    this.sample = sample;
    const { gl, query } = this;
    if (query && this.pending && gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)) {
      this.visible = !!gl.getQueryParameter(query, gl.QUERY_RESULT);
      this.pending = false;
    }
    return this.visible;
  }
  dispose() {
    this.gl.deleteQuery(this.query);
    this.query = null;
  }
}
