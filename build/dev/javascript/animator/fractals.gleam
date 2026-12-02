//// Fractal Studio presets. Each one is an ordinary draw program, so opening it
//// fills the code editor and the studio sliders change it on the next run.
//// Koch stays at four generations: another generation multiplies the strokes by
//// four, which is more than a slider drag should ask of the interpreter.

import gleam/list

pub fn all() -> List(#(String, String)) {
  [
    #("tree of trees", tree),
    #("dragon spiral", dragon),
    #("koch bloom", koch),
    #("arc mandala", mandala),
  ]
}

pub fn source(name: String) -> Result(String, Nil) {
  list.key_find(all(), name)
}

/// The preset at this index, wrapping around the list.
pub fn pick(index: Int) -> String {
  let names = list.map(all(), fn(preset) { preset.0 })
  case names {
    [] -> "arc mandala"
    [first, ..] ->
      case list.drop(names, wrap(index, list.length(names))) {
        [name, ..] -> name
        [] -> first
      }
  }
}

fn wrap(index: Int, count: Int) -> Int {
  let m = index % count
  case m < 0 {
    True -> m + count
    False -> m
  }
}

const tree =
  "fn draw(shape_slider: Int) -> List(Path) {
  let spread = studio_angle() + shape_slider / 12
  let len = studio_scale() * 5
  let n = case studio_depth() > 7 {
    True -> 7
    False -> studio_depth()
  }
  let copies = case n > 6 {
    True -> case studio_symmetry() > 8 {
      True -> 8
      False -> studio_symmetry()
    }
    False -> studio_symmetry()
  }
  grove(copies, n, spread, len)
}

fn grove(k: Int, n: Int, spread: Int, len: Int) -> List(Path) {
  case k < 1 {
    True -> []
    False -> {
      let dir = turn(0, 0 - len, 360 * k / studio_symmetry())
      list.append(
        branch(Point(0, 40), dir, 0, n, spread),
        grove(k - 1, n, spread, len),
      )
    }
  }
}

fn branch(p: Point, d: Point, level: Int, n: Int, spread: Int) -> List(Path) {
  case level == n {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = turn(d.x * 2 / 3, d.y * 2 / 3, 0 - spread)
      let right = turn(d.x * 2 / 3, d.y * 2 / 3, spread)
      [
        stem(p, q, level),
        ..list.append(
          branch(q, left, level + 1, n, spread),
          branch(q, right, level + 1, n, spread),
        )
      ]
    }
  }
}

fn stem(a: Point, b: Point, level: Int) -> Path {
  let t = clock(a, level)
  let w = case level > 5 {
    True -> 2
    False -> 7 - level
  }
  Path(Ink(Line(a, b), paint(level * 3, level)), t, t + 6, w)
}

fn clock(p: Point, level: Int) -> Int {
  case studio_anim() == 1 {
    True -> { abs(p.x) + abs(p.y) } / 25
    False -> level * 4
  }
}
"

const dragon =
  "fn draw(shape_slider: Int) -> List(Path) {
  let step = studio_scale() * 8
  let dir = turn(step, 0, shape_slider * 2)
  let n = case studio_depth() > 7 {
    True -> 7
    False -> studio_depth()
  }
  let copies_n = case n > 6 {
    True -> case studio_symmetry() > 8 {
      True -> 8
      False -> studio_symmetry()
    }
    False -> studio_symmetry()
  }
  copies(copies_n, dir, n, studio_angle())
}

fn copies(k: Int, dir: Point, n: Int, bend: Int) -> List(Path) {
  case k < 1 {
    True -> []
    False -> {
      let spun = turn(dir.x, dir.y, 360 * k / studio_symmetry())
      list.append(
        dragon(Point(0, 0), spun, n, bend, 1),
        copies(k - 1, dir, n, bend),
      )
    }
  }
}

fn dragon(p: Point, d: Point, n: Int, bend: Int, i: Int) -> List(Path) {
  case n == 0 {
    True -> {
      let q = Point(p.x + d.x, p.y + d.y)
      [stem(p, q, i)]
    }
    False -> {
      let left = turn(d.x * 5 / 7, d.y * 5 / 7, 0 - bend)
      let mid = Point(p.x + left.x, p.y + left.y)
      let right = turn(d.x * 5 / 7, d.y * 5 / 7, bend)
      list.append(
        dragon(p, left, n - 1, bend, i * 2),
        dragon(mid, right, n - 1, bend, i * 2 + 1),
      )
    }
  }
}

fn stem(a: Point, b: Point, i: Int) -> Path {
  let t = clock(a, i)
  Path(Ink(Line(a, b), paint(i, i / 6)), t, t + 3, 2)
}

fn clock(p: Point, i: Int) -> Int {
  case studio_anim() == 1 {
    True -> { abs(p.x) + abs(p.y) } / 20
    False -> i / 3
  }
}
"

const koch =
  "fn draw(shape_slider: Int) -> List(Path) {
  let n = case studio_depth() > 6 {
    True -> 4
    False -> 1 + studio_depth() / 2
  }
  let radius = studio_scale() * 4
  let bend = studio_angle() + shape_slider / 8
  let sides = case n > 3 {
    True -> case studio_symmetry() > 6 {
      True -> 6
      False -> studio_symmetry()
    }
    False -> studio_symmetry()
  }
  bloom(0, sides, radius, n, bend)
}

fn bloom(k: Int, sides: Int, radius: Int, n: Int, bend: Int) -> List(Path) {
  case k == sides {
    True -> []
    False -> {
      let spin = bend / 10
      let a = turn(radius, 0, 360 * k / sides + spin)
      let b = turn(radius, 0, 360 * { k + 1 } / sides + spin)
      list.append(
        koch(a, b, n, k * 20, bend),
        bloom(k + 1, sides, radius, n, bend),
      )
    }
  }
}

fn koch(a: Point, b: Point, n: Int, i: Int, bend: Int) -> List(Path) {
  case n == 0 {
    True -> [stem(a, b, i)]
    False -> {
      let dx = { b.x - a.x } / 3
      let dy = { b.y - a.y } / 3
      let p = Point(a.x + dx, a.y + dy)
      let r = Point(a.x + dx * 2, a.y + dy * 2)
      let peak = turn(dx, dy, 0 - bend)
      let q = Point(p.x + peak.x, p.y + peak.y)
      list.append(
        koch(a, p, n - 1, i, bend),
        list.append(
          koch(p, q, n - 1, i + 1, bend),
          list.append(
            koch(q, r, n - 1, i + 2, bend),
            koch(r, b, n - 1, i + 3, bend),
          ),
        ),
      )
    }
  }
}

fn stem(a: Point, b: Point, i: Int) -> Path {
  let t = clock(a, i)
  Path(Ink(Line(a, b), paint(i, i / 4)), t, t + 4, 2)
}

fn clock(p: Point, i: Int) -> Int {
  case studio_anim() == 1 {
    True -> { abs(p.x) + abs(p.y) } / 22
    False -> i
  }
}
"

const mandala =
  "fn draw(shape_slider: Int) -> List(Path) {
  let radius = studio_scale() * 4
  let twist = studio_angle() + shape_slider / 5
  [
    Path(Ink(Circle(Point(0, 0), radius / 8), paint(0, 0)), 0, 8, 3),
    ..rings(studio_depth(), radius, twist)
  ]
}

fn rings(level: Int, radius: Int, twist: Int) -> List(Path) {
  case level < 1 {
    True -> []
    False ->
      list.append(
        petals(studio_symmetry(), radius, twist * level, level),
        rings(level - 1, radius * 3 / 4, twist),
      )
  }
}

fn petals(k: Int, radius: Int, twist: Int, level: Int) -> List(Path) {
  case k < 1 {
    True -> [polygon(radius, level, twist)]
    False -> {
      let c = turn(radius / 2, 0, twist + 360 * k / studio_symmetry())
      [
        Path(
          Ink(Arc(c, radius / 3, twist, studio_angle()), paint(k + level * 5, level)),
          clock(c, level),
          clock(c, level) + 8,
          2,
        ),
        ..petals(k - 1, radius, twist, level)
      ]
    }
  }
}

fn polygon(radius: Int, level: Int, twist: Int) -> Path {
  Path(
    Ink(Polygon(Point(0, 0), radius, studio_symmetry(), twist), paint(level, level)),
    clock(Point(0, 0), level),
    clock(Point(0, 0), level) + 10,
    2,
  )
}

fn clock(p: Point, level: Int) -> Int {
  case studio_anim() == 1 {
    True -> { abs(p.x) + abs(p.y) } / 30
    False -> level * 5
  }
}
"
