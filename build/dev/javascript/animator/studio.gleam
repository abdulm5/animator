//// The Fractal Studio controls. The app writes them before each evaluation, and
//// draw code reads them back through the built-ins in builtins.gleam.

/// One setting of the studio. `color` is 0 rainbow, 1 depth, 2 monochrome, or
/// 3 palette. `anim` is 0 progressive, 1 outward, or 2 spin.
pub type Params {
  Params(
    depth: Int,
    angle: Int,
    symmetry: Int,
    scale: Int,
    color: Int,
    anim: Int,
  )
}

/// Replace the values the built-ins will report.
@external(javascript, "./studio_ffi.mjs", "setStudio")
pub fn apply(params: Params) -> Nil

@external(javascript, "./studio_ffi.mjs", "depth")
pub fn depth() -> Int

@external(javascript, "./studio_ffi.mjs", "angle")
pub fn angle() -> Int

@external(javascript, "./studio_ffi.mjs", "symmetry")
pub fn symmetry() -> Int

@external(javascript, "./studio_ffi.mjs", "scale")
pub fn scale() -> Int

@external(javascript, "./studio_ffi.mjs", "colorMode")
pub fn color_mode() -> Int

@external(javascript, "./studio_ffi.mjs", "animMode")
pub fn anim_mode() -> Int

/// A colour integer, 0xRRGGBB, chosen from the current colour mode.
@external(javascript, "./studio_ffi.mjs", "paint")
pub fn paint(index: Int, level: Int) -> Int

/// `(x, y)` rotated by `degrees`, with each coordinate rounded to an int.
@external(javascript, "./studio_ffi.mjs", "rotate")
pub fn rotate(x: Int, y: Int, degrees: Int) -> #(Int, Int)

/// A random int in `min` through `max`, inclusive.
@external(javascript, "./studio_ffi.mjs", "roll")
pub fn roll(min: Int, max: Int) -> Int
