//// Convert each shape into a list of points called a RenderPath.

import gleam/float
import gleam/int
import gleam/list
import shape.{
  type Path, type Point, type Shape, Arc, Circle, Ink, Line, Point, Polygon,
}

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}

// ── The canvas (canvas.mjs) ───────────────────────────────────────────────────

/// Replace the drawing being animated in the page's
/// `<canvas id="animation-canvas">` element. If that element doesn't appear within
/// about 10 seconds, this logs an error to the browser console. This keeps the
/// current time, so a drawing that replaces a finished one appears complete. To
/// animate it from the start, also call reset_clock.
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(paths: List(RenderPath)) -> Nil

/// Set the animation's speed, as a multiple of its normal speed: 1.0 is normal and
/// is where it starts, 0.0 pauses, and a negative rate plays it backward.
/// Time stops at the start of the drawing and when its last path finishes, so
/// playing a finished drawing again takes a call to reset_clock.
@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

/// Jump the animation back to its start, where the canvas is empty.
@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

/// When `on` is True, the finished drawing keeps turning. Pausing the speed
/// slider pauses the turn as well.
@external(javascript, "./canvas.mjs", "setSpin")
pub fn set_spin(on: Bool) -> Nil

/// Download the current canvas frame as a PNG named fractal-studio.png.
@external(javascript, "./canvas.mjs", "exportPng")
pub fn export_png() -> Nil

pub fn render_path(path: Path, color: String) -> RenderPath {
  render_shape(path, path.shape, color)
}

fn render_shape(path: Path, shape: Shape, color: String) -> RenderPath {
  case shape {
    Line(a, b) -> stroked(path, [a, b], color)
    Circle(center, radius) ->
      stroked(path, arc_points(center, radius, 0.0, 360.0), color)
    Arc(center, radius, start, sweep) ->
      stroked(path, arc_points(center, radius, start, sweep), color)
    Polygon(center, radius, sides, turn) ->
      stroked(path, polygon_points(center, radius, sides, turn), color)
    Ink(inner, ink) -> render_shape(path, inner, ink)
  }
}

fn stroked(path: Path, points: List(Point), color: String) -> RenderPath {
  RenderPath(points, path.thickness, color, path.start, path.end)
}

// A circular arc, including both endpoints, so a 360° sweep closes.
fn arc_points(
  center: Point,
  radius: Float,
  start: Float,
  sweep: Float,
) -> List(Point) {
  let steps = 48
  arc_step(center, radius, start, sweep, steps, 0, [])
}

fn arc_step(
  center: Point,
  radius: Float,
  start: Float,
  sweep: Float,
  steps: Int,
  i: Int,
  acc: List(Point),
) -> List(Point) {
  case i > steps {
    True -> list.reverse(acc)
    False -> {
      let t = int.to_float(i) /. int.to_float(steps)
      let deg = start +. sweep *. t
      let point =
        Point(
          center.x +. radius *. cos_deg(deg),
          center.y +. radius *. sin_deg(deg),
        )
      arc_step(center, radius, start, sweep, steps, i + 1, [point, ..acc])
    }
  }
}

fn polygon_points(
  center: Point,
  radius: Float,
  sides: Int,
  turn: Float,
) -> List(Point) {
  let sides = case sides < 3 {
    True -> 3
    False -> sides
  }
  poly_step(center, radius, sides, turn, 0, [])
}

fn poly_step(
  center: Point,
  radius: Float,
  sides: Int,
  turn: Float,
  i: Int,
  acc: List(Point),
) -> List(Point) {
  case i > sides {
    True -> list.reverse(acc)
    False -> {
      let deg = turn +. 360.0 *. int.to_float(i) /. int.to_float(sides)
      let point =
        Point(
          center.x +. radius *. cos_deg(deg),
          center.y +. radius *. sin_deg(deg),
        )
      poly_step(center, radius, sides, turn, i + 1, [point, ..acc])
    }
  }
}

fn sin_deg(deg: Float) -> Float {
  let d = mod360(deg)
  case d <. 90.0 {
    True -> sin_small(d *. 0.01745329252)
    False ->
      case d <. 180.0 {
        True -> sin_small({ 180.0 -. d } *. 0.01745329252)
        False ->
          case d <. 270.0 {
            True -> 0.0 -. sin_small({ d -. 180.0 } *. 0.01745329252)
            False -> 0.0 -. sin_small({ 360.0 -. d } *. 0.01745329252)
          }
      }
  }
}

fn cos_deg(deg: Float) -> Float {
  sin_deg(deg +. 90.0)
}

// Taylor series for an angle already reduced into 0..π/2.
fn sin_small(x: Float) -> Float {
  let x2 = x *. x
  let x3 = x2 *. x
  let x5 = x3 *. x2
  let x7 = x5 *. x2
  let x9 = x7 *. x2
  x -. x3 /. 6.0 +. x5 /. 120.0 -. x7 /. 5040.0 +. x9 /. 362_880.0
}

fn mod360(deg: Float) -> Float {
  let turns = float.floor(deg /. 360.0)
  let d = deg -. turns *. 360.0
  case d <. 0.0 {
    True -> d +. 360.0
    False -> d
  }
}
