//// The drawing Path types produced by the evaluator and rendered by the
//// animator.
////
//// The canvas maps a 1000-wide box centred on the origin onto its full size, and
//// x, y, and thickness are all in those units.

/// A point in world coordinates.
pub type Point {
  Point(x: Float, y: Float)
}

pub type Shape {
  Line(start: Point, end: Point)
  // A circle and an arc are stroked as polylines. Angles are degrees.
  Circle(center: Point, radius: Float)
  Arc(center: Point, radius: Float, start: Float, sweep: Float)
  // A regular polygon. `turn` rotates it, in degrees.
  Polygon(center: Point, radius: Float, sides: Int, turn: Float)
  // A shape drawn in one chosen colour. `color` is a CSS hex string.
  Ink(shape: Shape, color: String)
}

pub type Path {
  // start and end are the times (in tenths of a second) between which the path is
  // drawn: the reveal runs linearly from nothing at start to the complete shape at
  // end. A path with end <= start appears complete the moment it starts.
  Path(shape: Shape, start: Float, end: Float, thickness: Float)
}
