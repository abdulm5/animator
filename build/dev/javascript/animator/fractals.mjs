//# sourceMappingURL=fractals.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  remainderInt,
} from "./gleam.mjs";

const mandala = "fn draw(shape_slider: Int) -> List(Path) {\n  let radius = studio_scale() * 4\n  let twist = studio_angle() + shape_slider / 5\n  [\n    Path(Ink(Circle(Point(0, 0), radius / 8), paint(0, 0)), 0, 8, 3),\n    ..rings(studio_depth(), radius, twist)\n  ]\n}\n\nfn rings(level: Int, radius: Int, twist: Int) -> List(Path) {\n  case level < 1 {\n    True -> []\n    False ->\n      list.append(\n        petals(studio_symmetry(), radius, twist * level, level),\n        rings(level - 1, radius * 3 / 4, twist),\n      )\n  }\n}\n\nfn petals(k: Int, radius: Int, twist: Int, level: Int) -> List(Path) {\n  case k < 1 {\n    True -> [polygon(radius, level, twist)]\n    False -> {\n      let c = turn(radius / 2, 0, twist + 360 * k / studio_symmetry())\n      [\n        Path(\n          Ink(Arc(c, radius / 3, twist, studio_angle()), paint(k + level * 5, level)),\n          clock(c, level),\n          clock(c, level) + 8,\n          2,\n        ),\n        ..petals(k - 1, radius, twist, level)\n      ]\n    }\n  }\n}\n\nfn polygon(radius: Int, level: Int, twist: Int) -> Path {\n  Path(\n    Ink(Polygon(Point(0, 0), radius, studio_symmetry(), twist), paint(level, level)),\n    clock(Point(0, 0), level),\n    clock(Point(0, 0), level) + 10,\n    2,\n  )\n}\n\nfn clock(p: Point, level: Int) -> Int {\n  case studio_anim() == 1 {\n    True -> { abs(p.x) + abs(p.y) } / 30\n    False -> level * 5\n  }\n}\n";

const koch = "fn draw(shape_slider: Int) -> List(Path) {\n  let n = case studio_depth() > 6 {\n    True -> 4\n    False -> 1 + studio_depth() / 2\n  }\n  let radius = studio_scale() * 4\n  let bend = studio_angle() + shape_slider / 8\n  let sides = case n > 3 {\n    True -> case studio_symmetry() > 6 {\n      True -> 6\n      False -> studio_symmetry()\n    }\n    False -> studio_symmetry()\n  }\n  bloom(0, sides, radius, n, bend)\n}\n\nfn bloom(k: Int, sides: Int, radius: Int, n: Int, bend: Int) -> List(Path) {\n  case k == sides {\n    True -> []\n    False -> {\n      let spin = bend / 10\n      let a = turn(radius, 0, 360 * k / sides + spin)\n      let b = turn(radius, 0, 360 * { k + 1 } / sides + spin)\n      list.append(\n        koch(a, b, n, k * 20, bend),\n        bloom(k + 1, sides, radius, n, bend),\n      )\n    }\n  }\n}\n\nfn koch(a: Point, b: Point, n: Int, i: Int, bend: Int) -> List(Path) {\n  case n == 0 {\n    True -> [stem(a, b, i)]\n    False -> {\n      let dx = { b.x - a.x } / 3\n      let dy = { b.y - a.y } / 3\n      let p = Point(a.x + dx, a.y + dy)\n      let r = Point(a.x + dx * 2, a.y + dy * 2)\n      let peak = turn(dx, dy, 0 - bend)\n      let q = Point(p.x + peak.x, p.y + peak.y)\n      list.append(\n        koch(a, p, n - 1, i, bend),\n        list.append(\n          koch(p, q, n - 1, i + 1, bend),\n          list.append(\n            koch(q, r, n - 1, i + 2, bend),\n            koch(r, b, n - 1, i + 3, bend),\n          ),\n        ),\n      )\n    }\n  }\n}\n\nfn stem(a: Point, b: Point, i: Int) -> Path {\n  let t = clock(a, i)\n  Path(Ink(Line(a, b), paint(i, i / 4)), t, t + 4, 2)\n}\n\nfn clock(p: Point, i: Int) -> Int {\n  case studio_anim() == 1 {\n    True -> { abs(p.x) + abs(p.y) } / 22\n    False -> i\n  }\n}\n";

const dragon = "fn draw(shape_slider: Int) -> List(Path) {\n  let step = studio_scale() * 8\n  let dir = turn(step, 0, shape_slider * 2)\n  let n = case studio_depth() > 7 {\n    True -> 7\n    False -> studio_depth()\n  }\n  let copies_n = case n > 6 {\n    True -> case studio_symmetry() > 8 {\n      True -> 8\n      False -> studio_symmetry()\n    }\n    False -> studio_symmetry()\n  }\n  copies(copies_n, dir, n, studio_angle())\n}\n\nfn copies(k: Int, dir: Point, n: Int, bend: Int) -> List(Path) {\n  case k < 1 {\n    True -> []\n    False -> {\n      let spun = turn(dir.x, dir.y, 360 * k / studio_symmetry())\n      list.append(\n        dragon(Point(0, 0), spun, n, bend, 1),\n        copies(k - 1, dir, n, bend),\n      )\n    }\n  }\n}\n\nfn dragon(p: Point, d: Point, n: Int, bend: Int, i: Int) -> List(Path) {\n  case n == 0 {\n    True -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      [stem(p, q, i)]\n    }\n    False -> {\n      let left = turn(d.x * 5 / 7, d.y * 5 / 7, 0 - bend)\n      let mid = Point(p.x + left.x, p.y + left.y)\n      let right = turn(d.x * 5 / 7, d.y * 5 / 7, bend)\n      list.append(\n        dragon(p, left, n - 1, bend, i * 2),\n        dragon(mid, right, n - 1, bend, i * 2 + 1),\n      )\n    }\n  }\n}\n\nfn stem(a: Point, b: Point, i: Int) -> Path {\n  let t = clock(a, i)\n  Path(Ink(Line(a, b), paint(i, i / 6)), t, t + 3, 2)\n}\n\nfn clock(p: Point, i: Int) -> Int {\n  case studio_anim() == 1 {\n    True -> { abs(p.x) + abs(p.y) } / 20\n    False -> i / 3\n  }\n}\n";

const tree = "fn draw(shape_slider: Int) -> List(Path) {\n  let spread = studio_angle() + shape_slider / 12\n  let len = studio_scale() * 5\n  let n = case studio_depth() > 7 {\n    True -> 7\n    False -> studio_depth()\n  }\n  let copies = case n > 6 {\n    True -> case studio_symmetry() > 8 {\n      True -> 8\n      False -> studio_symmetry()\n    }\n    False -> studio_symmetry()\n  }\n  grove(copies, n, spread, len)\n}\n\nfn grove(k: Int, n: Int, spread: Int, len: Int) -> List(Path) {\n  case k < 1 {\n    True -> []\n    False -> {\n      let dir = turn(0, 0 - len, 360 * k / studio_symmetry())\n      list.append(\n        branch(Point(0, 40), dir, 0, n, spread),\n        grove(k - 1, n, spread, len),\n      )\n    }\n  }\n}\n\nfn branch(p: Point, d: Point, level: Int, n: Int, spread: Int) -> List(Path) {\n  case level == n {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = turn(d.x * 2 / 3, d.y * 2 / 3, 0 - spread)\n      let right = turn(d.x * 2 / 3, d.y * 2 / 3, spread)\n      [\n        stem(p, q, level),\n        ..list.append(\n          branch(q, left, level + 1, n, spread),\n          branch(q, right, level + 1, n, spread),\n        )\n      ]\n    }\n  }\n}\n\nfn stem(a: Point, b: Point, level: Int) -> Path {\n  let t = clock(a, level)\n  let w = case level > 5 {\n    True -> 2\n    False -> 7 - level\n  }\n  Path(Ink(Line(a, b), paint(level * 3, level)), t, t + 6, w)\n}\n\nfn clock(p: Point, level: Int) -> Int {\n  case studio_anim() == 1 {\n    True -> { abs(p.x) + abs(p.y) } / 25\n    False -> level * 4\n  }\n}\n";

export function all() {
  return listPrepend(
    ["tree of trees", tree],
    listPrepend(
      ["dragon spiral", dragon],
      listPrepend(
        ["koch bloom", koch],
        listPrepend(["arc mandala", mandala], $List$Empty$const),
      ),
    ),
  );
}

export function source(name) {
  return $list.key_find(all(), name);
}

function wrap(index, count) {
  let m = remainderInt(index, count);
  let $ = m < 0;
  if ($) {
    return m + count;
  } else {
    return m;
  }
}

/**
 * The preset at this index, wrapping around the list.
 */
export function pick(index) {
  let names = $list.map(all(), (preset) => { return preset[0]; });
  if (names instanceof $Empty) {
    return "arc mandala";
  } else {
    let first = names.head;
    let $ = $list.drop(names, wrap(index, $list.length(names)));
    if ($ instanceof $Empty) {
      return first;
    } else {
      let name = $.head;
      return name;
    }
  }
}
