//# sourceMappingURL=studio.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";
import {
  setStudio as apply,
  depth,
  angle,
  symmetry,
  scale,
  colorMode as color_mode,
  animMode as anim_mode,
  paint,
  rotate,
  roll,
} from "./studio_ffi.mjs";

export {
  angle,
  anim_mode,
  apply,
  color_mode,
  depth,
  paint,
  roll,
  rotate,
  scale,
  symmetry,
};

export class Params extends $CustomType {
  constructor(depth, angle, symmetry, scale, color, anim) {
    super();
    this.depth = depth;
    this.angle = angle;
    this.symmetry = symmetry;
    this.scale = scale;
    this.color = color;
    this.anim = anim;
  }
}
export const Params$Params = (depth, angle, symmetry, scale, color, anim) =>
  new Params(depth, angle, symmetry, scale, color, anim);
export const Params$isParams = (value) => value instanceof Params;
export const Params$Params$depth = (value) => value.depth;
export const Params$Params$0 = (value) => value.depth;
export const Params$Params$angle = (value) => value.angle;
export const Params$Params$1 = (value) => value.angle;
export const Params$Params$symmetry = (value) => value.symmetry;
export const Params$Params$2 = (value) => value.symmetry;
export const Params$Params$scale = (value) => value.scale;
export const Params$Params$3 = (value) => value.scale;
export const Params$Params$color = (value) => value.color;
export const Params$Params$4 = (value) => value.color;
export const Params$Params$anim = (value) => value.anim;
export const Params$Params$5 = (value) => value.anim;
