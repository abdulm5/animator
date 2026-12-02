//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
  setSpin as set_spin,
  exportPng as export_png,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Circle, Ink, Line, Point, Polygon } from "./shape.mjs";

export { export_png, reset_clock, set_drawing, set_speed, set_spin };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

function sin_small(x) {
  let x2 = x * x;
  let x3 = x2 * x;
  let x5 = x3 * x2;
  let x7 = x5 * x2;
  let x9 = x7 * x2;
  return (((x - (x3 / 6.0)) + (x5 / 120.0)) - (x7 / 5040.0)) + (x9 / 362880.0);
}

function mod360(deg) {
  let turns = $float.floor(deg / 360.0);
  let d = deg - (turns * 360.0);
  let $ = d < 0.0;
  if ($) {
    return d + 360.0;
  } else {
    return d;
  }
}

function sin_deg(deg) {
  let d = mod360(deg);
  let $ = d < 90.0;
  if ($) {
    return sin_small(d * 0.01745329252);
  } else {
    let $1 = d < 180.0;
    if ($1) {
      return sin_small((180.0 - d) * 0.01745329252);
    } else {
      let $2 = d < 270.0;
      if ($2) {
        return 0.0 - sin_small((d - 180.0) * 0.01745329252);
      } else {
        return 0.0 - sin_small((360.0 - d) * 0.01745329252);
      }
    }
  }
}

function cos_deg(deg) {
  return sin_deg(deg + 90.0);
}

function poly_step(
  loop$center,
  loop$radius,
  loop$sides,
  loop$turn,
  loop$i,
  loop$acc
) {
  while (true) {
    let center = loop$center;
    let radius = loop$radius;
    let sides = loop$sides;
    let turn = loop$turn;
    let i = loop$i;
    let acc = loop$acc;
    let $ = i > sides;
    if ($) {
      return $list.reverse(acc);
    } else {
      let deg = turn + (divideFloat(
        (360.0 * $int.to_float(i)),
        $int.to_float(sides)
      ));
      let point = new Point(
        center.x + (radius * cos_deg(deg)),
        center.y + (radius * sin_deg(deg)),
      );
      loop$center = center;
      loop$radius = radius;
      loop$sides = sides;
      loop$turn = turn;
      loop$i = i + 1;
      loop$acc = listPrepend(point, acc);
    }
  }
}

function polygon_points(center, radius, sides, turn) {
  let _block;
  let $ = sides < 3;
  if ($) {
    _block = 3;
  } else {
    _block = sides;
  }
  let sides$1 = _block;
  return poly_step(center, radius, sides$1, turn, 0, $List$Empty$const);
}

function stroked(path, points, color) {
  return new RenderPath(points, path.thickness, color, path.start, path.end);
}

function arc_step(
  loop$center,
  loop$radius,
  loop$start,
  loop$sweep,
  loop$steps,
  loop$i,
  loop$acc
) {
  while (true) {
    let center = loop$center;
    let radius = loop$radius;
    let start = loop$start;
    let sweep = loop$sweep;
    let steps = loop$steps;
    let i = loop$i;
    let acc = loop$acc;
    let $ = i > steps;
    if ($) {
      return $list.reverse(acc);
    } else {
      let t = divideFloat($int.to_float(i), $int.to_float(steps));
      let deg = start + (sweep * t);
      let point = new Point(
        center.x + (radius * cos_deg(deg)),
        center.y + (radius * sin_deg(deg)),
      );
      loop$center = center;
      loop$radius = radius;
      loop$start = start;
      loop$sweep = sweep;
      loop$steps = steps;
      loop$i = i + 1;
      loop$acc = listPrepend(point, acc);
    }
  }
}

function arc_points(center, radius, start, sweep) {
  let steps = 48;
  return arc_step(center, radius, start, sweep, steps, 0, $List$Empty$const);
}

function render_shape(loop$path, loop$shape, loop$color) {
  while (true) {
    let path = loop$path;
    let shape = loop$shape;
    let color = loop$color;
    if (shape instanceof Line) {
      let a = shape.start;
      let b = shape.end;
      return stroked(
        path,
        listPrepend(a, listPrepend(b, $List$Empty$const)),
        color,
      );
    } else if (shape instanceof Circle) {
      let center = shape.center;
      let radius = shape.radius;
      return stroked(path, arc_points(center, radius, 0.0, 360.0), color);
    } else if (shape instanceof Arc) {
      let center = shape.center;
      let radius = shape.radius;
      let start = shape.start;
      let sweep = shape.sweep;
      return stroked(path, arc_points(center, radius, start, sweep), color);
    } else if (shape instanceof Polygon) {
      let center = shape.center;
      let radius = shape.radius;
      let sides = shape.sides;
      let turn = shape.turn;
      return stroked(path, polygon_points(center, radius, sides, turn), color);
    } else {
      let inner = shape.shape;
      let ink = shape.color;
      loop$path = path;
      loop$shape = inner;
      loop$color = ink;
    }
  }
}

export function render_path(path, color) {
  return render_shape(path, path.shape, color);
}
