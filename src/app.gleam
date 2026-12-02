//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import fractals
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}
import studio

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://abdulm5.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

// The last option in the drawing menu. Choosing it asks for a name; it is not
// itself a drawing, so a saved drawing cannot use this name.
const new_drawing = "__new__"

// A drawing created from the menu, before the user has written their own.
const new_drawing_source =
  "fn draw(shape_slider: Int) -> List(Path) {
  [Path(Line(Point(-80, 0), Point(80, 0)), 0, 10, 3)]
}
"

// shape_slider is an Int in [0, 100] (see the built-in reference).
const shape_min = 0

const shape_max = 100

const shape_default = 50

// Speed is a multiple of normal: 1 plays forward, 0 pauses, and a negative
// rate plays the drawing backward. The slider covers both signs.
const speed_min = -3.0

const speed_max = 3.0

const speed_default = 1.0

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // Every named drawing, including which one is open.
    library: data.Library,
    // The code in the editor. This is the open drawing's source.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // A message when the open code failed to parse or draw; "" when it drew.
    output: String,
    // The Int passed to draw.
    shape_slider: Int,
    // The slider's rate. Pause holds the canvas at 0 without moving this.
    speed: Float,
    paused: Bool,
    // Fractal Studio. Draw code reads these through the studio_* built-ins.
    depth: Int,
    angle: Int,
    symmetry: Int,
    scale: Int,
    // 0 rainbow, 1 depth, 2 monochrome, 3 palette.
    color_mode: Int,
    // 0 draw on, 1 grow out, 2 spin.
    anim_mode: Int,
  )
}

pub type Msg {
  SetCode(String)
  // Layout controls
  ToggleCode
  // The drawing menu. `new_drawing` asks for a name instead of opening one.
  SelectDrawing(String)
  // The name from the new-drawing prompt. "" means the user cancelled.
  NameDrawing(String)
  SetShape(String)
  SetSpeed(String)
  Play
  Pause
  ResetClock
  SetDepth(String)
  SetAngle(String)
  SetSymmetry(String)
  SetScale(String)
  SetColorMode(String)
  SetAnimMode(String)
  SelectPreset(String)
  Randomize
  ExportPng
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.merge_missing(data.load(), fractal_entries())
  let source = data.current_source(library)
  let model =
    Model(
      library:,
      source:,
      code_open: True,
      output: "",
      shape_slider: shape_default,
      speed: speed_default,
      paused: False,
      depth: 5,
      angle: 28,
      symmetry: 5,
      scale: 60,
      color_mode: 0,
      anim_mode: 0,
    )
  // The clock already starts at 0, so the first drawing plays from the start.
  let #(output, drawn) = present(model, source, False)
  #(
    Model(..model, output:),
    effect.batch([editor.mount(source, SetCode), drawn]),
  )
}

fn fractal_entries() -> List(data.Drawing) {
  list.map(fractals.all(), fn(preset) {
    let #(name, source) = preset
    data.Drawing(name:, source:)
  })
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// Evaluate source and describe what the canvas should do. The string is the
// error to show, or "" when the drawing is valid. `restart` plays a successful
// drawing from the beginning; the shape slider leaves the clock where it is.
fn present(
  model: Model,
  source: String,
  restart: Bool,
) -> #(String, Effect(Msg)) {
  // Built-ins read this on the next evaluation, including the one just below.
  studio.apply(studio_of(model))
  let spin = model.anim_mode == 2
  case run_source(model.shape_slider, source) {
    Ok(paths) -> #(
      "",
      effect.from(fn(_) {
        render.set_drawing(
          list.index_map(paths, fn(path, index) {
            render.render_path(path, path_color(index))
          }),
        )
        render.set_spin(spin)
        case restart {
          True -> render.reset_clock()
          False -> Nil
        }
      }),
    )
    // A drawing that does not parse or evaluate draws nothing.
    Error(message) -> #(
      message,
      effect.from(fn(_) {
        render.set_drawing([])
        render.set_spin(False)
      }),
    )
  }
}

fn studio_of(model: Model) -> studio.Params {
  studio.Params(
    depth: model.depth,
    angle: model.angle,
    symmetry: model.symmetry,
    scale: model.scale,
    color: model.color_mode,
    anim: model.anim_mode,
  )
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // Each keystroke is saved with the open drawing and animated from the start,
    // so editing a finished drawing plays the new one. Repeating the same text
    // does nothing, which keeps a duplicate event from restarting the clock.
    SetCode(text) ->
      case text == model.source {
        True -> #(model, effect.none())
        False -> {
          let library = data.update_source(model.library, text)
          let #(output, drawn) = present(model, text, True)
          #(
            Model(..model, library:, source: text, output:),
            effect.batch([save(library), drawn]),
          )
        }
      }

    SelectDrawing(name) ->
      case name == new_drawing {
        True -> #(model, ask_drawing_name())
        False ->
          case name == model.library.current {
            True -> #(model, effect.none())
            False -> open_drawing(model, name)
          }
      }

    NameDrawing(raw) ->
      case string.trim(raw) {
        "" -> #(model, effect.none())
        name ->
          case name == new_drawing {
            True -> #(
              Model(..model, output: "Pick a different name."),
              effect.none(),
            )
            False ->
              case data.has_name(model.library, name) {
                // Naming an existing drawing opens it, rather than replacing it.
                True -> open_drawing(model, name)
                False ->
                  open_library(
                    model,
                    data.add(model.library, name, new_drawing_source),
                  )
              }
          }
      }

    SetShape(raw) ->
      case int.parse(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(value) -> {
          let shape_slider = int.clamp(value, shape_min, shape_max)
          case shape_slider == model.shape_slider {
            True -> #(model, effect.none())
            False -> {
              // Coming back from an error restarts; otherwise dragging a
              // finished drawing shows the new shape complete.
              let restart = model.output != ""
              let next = Model(..model, shape_slider:)
              let #(output, drawn) = present(next, model.source, restart)
              #(Model(..next, output:), drawn)
            }
          }
        }
      }

    SetSpeed(raw) ->
      case parse_rate(raw) {
        Error(Nil) -> #(model, effect.none())
        Ok(rate) -> {
          let speed = clamp_speed(rate)
          case speed == model.speed && !model.paused {
            True -> #(model, effect.none())
            False -> #(
              Model(..model, speed:, paused: False),
              effect.from(fn(_) { render.set_speed(speed) }),
            )
          }
        }
      }

    // Resume at the slider's rate. A slider left at 0 would stay paused, so
    // play from there starts at normal speed.
    Play -> {
      let speed = case model.speed == 0.0 {
        True -> speed_default
        False -> model.speed
      }
      #(
        Model(..model, speed:, paused: False),
        effect.from(fn(_) { render.set_speed(speed) }),
      )
    }

    Pause -> #(
      Model(..model, paused: True),
      effect.from(fn(_) { render.set_speed(0.0) }),
    )

    ResetClock -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SetDepth(raw) ->
      tune_int(model, raw, 1, 8, model.depth, fn(n) { Model(..model, depth: n) })
    SetAngle(raw) ->
      tune_int(model, raw, 0, 120, model.angle, fn(n) {
        Model(..model, angle: n)
      })
    SetSymmetry(raw) ->
      tune_int(model, raw, 1, 12, model.symmetry, fn(n) {
        Model(..model, symmetry: n)
      })
    SetScale(raw) ->
      tune_int(model, raw, 20, 100, model.scale, fn(n) {
        Model(..model, scale: n)
      })

    SetColorMode(raw) ->
      tune_int(model, raw, 0, 3, model.color_mode, fn(n) {
        Model(..model, color_mode: n)
      })

    SetAnimMode(raw) ->
      tune_int(model, raw, 0, 2, model.anim_mode, fn(n) {
        Model(..model, anim_mode: n)
      })

    SelectPreset(name) ->
      case name == "" {
        True -> #(model, effect.none())
        False -> open_preset(model, name)
      }

    // New slider values, and a preset when the open code does not read them.
    Randomize -> {
      let next =
        Model(
          ..model,
          depth: studio.roll(2, 7),
          angle: studio.roll(18, 90),
          symmetry: studio.roll(3, 8),
          scale: studio.roll(40, 90),
          color_mode: studio.roll(0, 3),
          anim_mode: studio.roll(0, 2),
        )
      case string.contains(model.source, "studio_depth") {
        True -> {
          let #(output, drawn) = present(next, next.source, True)
          #(Model(..next, output:), drawn)
        }
        False -> open_preset(next, fractals.pick(studio.roll(0, 3)))
      }
    }

    ExportPng -> #(model, effect.from(fn(_) { render.export_png() }))
  }
}

// A studio slider or menu. The picture updates at the current clock, so a
// finished drawing shows the new setting immediately.
fn tune_int(
  model: Model,
  raw: String,
  min: Int,
  max: Int,
  current: Int,
  set: fn(Int) -> Model,
) -> #(Model, Effect(Msg)) {
  case int.parse(raw) {
    Error(Nil) -> #(model, effect.none())
    Ok(value) -> {
      let value = int.clamp(value, min, max)
      case value == current {
        True -> #(model, effect.none())
        False -> {
          let next = set(value)
          let restart = model.output != ""
          let #(output, drawn) = present(next, next.source, restart)
          #(Model(..next, output:), drawn)
        }
      }
    }
  }
}

fn open_preset(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case data.has_name(model.library, name) {
    True -> open_drawing(model, name)
    False ->
      case fractals.source(name) {
        Error(Nil) -> #(model, effect.none())
        Ok(source) -> open_library(model, data.add(model.library, name, source))
      }
  }
}

// Open a drawing that is already in the library and animate it from the start.
fn open_drawing(model: Model, name: String) -> #(Model, Effect(Msg)) {
  case data.select(model.library, name) {
    Error(Nil) -> #(model, effect.none())
    Ok(library) -> open_library(model, library)
  }
}

fn open_library(model: Model, library: data.Library) -> #(Model, Effect(Msg)) {
  let source = data.current_source(library)
  let #(output, drawn) = present(model, source, True)
  #(
    Model(..model, library:, source:, output:),
    effect.batch([
      save(library),
      // Mounting a new editor does not change the animation; `drawn` does.
      editor.mount(source, SetCode),
      drawn,
    ]),
  )
}

fn ask_drawing_name() -> Effect(Msg) {
  effect.from(fn(dispatch) { dispatch(NameDrawing(data.prompt_drawing_name())) })
}

fn save(library: data.Library) -> Effect(Msg) {
  effect.from(fn(_) { data.save(library) })
}

// A range input reports whole numbers as "1" or "-2" and fractions as "0.5".
// float.parse only accepts a decimal point, so whole numbers go through int.parse.
fn parse_rate(raw: String) -> Result(Float, Nil) {
  case float.parse(raw) {
    Ok(rate) -> Ok(rate)
    Error(Nil) ->
      case int.parse(raw) {
        Ok(n) -> Ok(int.to_float(n))
        Error(Nil) -> Error(Nil)
      }
  }
}

// Snap a rate onto the slider's steps and keep it inside the slider's range.
fn clamp_speed(rate: Float) -> Float {
  let rate = int.to_float(float.round(rate *. 10.0)) /. 10.0
  case rate <. speed_min {
    True -> speed_min
    False ->
      case rate >. speed_max {
        True -> speed_max
        False -> rate
      }
  }
}

// Cycle a light palette so neighbouring paths stay distinct on the dark canvas.
// Lines without an Ink colour follow the studio colour mode, so the menu
// recolours the examples as well as a preset.
fn path_color(index: Int) -> String {
  let color = studio.paint(index, index)
  let color = case color < 0 {
    True -> 0
    False -> color
  }
  "#" <> pad_hex(int.to_base16(color))
}

fn pad_hex(digits: String) -> String {
  case string.length(digits) >= 6 {
    True -> string.drop_start(digits, string.length(digits) - 6)
    False -> pad_hex("0" <> digits)
  }
}

fn format_rate(rate: Float) -> String {
  let tenths = float.round(rate *. 10.0)
  let sign = case tenths < 0 {
    True -> "-"
    False -> ""
  }
  let magnitude = case tenths < 0 {
    True -> 0 - tenths
    False -> tenths
  }
  sign <> int.to_string(magnitude / 10) <> "." <> int.to_string(magnitude % 10)
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and the animation on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode, view_library(model)),
    ]),
    view_anim(model),
  ])
}

fn view_library(model: Model) -> Element(Msg) {
  html.label([attr.class("library")], [
    html.span([attr.class("library-label")], [html.text("Drawing")]),
    html.select(
      [
        attr.class("drawing-select"),
        attr.attribute("data-test-id", "drawing-select"),
        attr.value(model.library.current),
        event.on_change(SelectDrawing),
      ],
      list.append(
        list.map(model.library.drawings, fn(drawing) {
          html.option(
            [
              attr.value(drawing.name),
              attr.selected(drawing.name == model.library.current),
            ],
            drawing.name,
          )
        }),
        [html.option([attr.value(new_drawing)], "New drawing…")],
      ),
    ),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_studio(model),
    view_error(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_controls(model),
  ])
}

fn view_studio(model: Model) -> Element(Msg) {
  html.div([attr.class("studio")], [
    html.div([attr.class("studio-row")], [
      html.span([attr.class("studio-title")], [html.text("Fractal Studio")]),
      html.label([attr.class("library")], [
        html.span([attr.class("library-label")], [html.text("Preset")]),
        html.select(
          [
            attr.class("drawing-select"),
            attr.value(preset_value(model)),
            event.on_change(SelectPreset),
          ],
          [
            html.option(
              [attr.value(""), attr.selected(preset_value(model) == "")],
              "Custom code",
            ),
            ..list.map(fractals.all(), fn(preset) {
              let #(name, _) = preset
              html.option(
                [attr.value(name), attr.selected(name == preset_value(model))],
                name,
              )
            })
          ],
        ),
      ]),
      mode_select("Colour", model.color_mode, SetColorMode, [
        #("0", "Rainbow"),
        #("1", "Depth"),
        #("2", "Monochrome"),
        #("3", "Palette"),
      ]),
      mode_select("Motion", model.anim_mode, SetAnimMode, [
        #("0", "Draw on"),
        #("1", "Grow out"),
        #("2", "Spin"),
      ]),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Randomize the studio"),
          event.on_click(Randomize),
        ],
        [html.text("Random")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Save a PNG"),
          event.on_click(ExportPng),
        ],
        [html.text("PNG")],
      ),
    ]),
    html.div([attr.class("studio-row")], [
      slider(
        "Depth",
        "depth-slider",
        "1",
        "8",
        "1",
        int.to_string(model.depth),
        int.to_string(model.depth),
        SetDepth,
      ),
      slider(
        "Angle",
        "angle-slider",
        "0",
        "120",
        "1",
        int.to_string(model.angle),
        int.to_string(model.angle) <> "°",
        SetAngle,
      ),
      slider(
        "Symmetry",
        "symmetry-slider",
        "1",
        "12",
        "1",
        int.to_string(model.symmetry),
        int.to_string(model.symmetry),
        SetSymmetry,
      ),
      slider(
        "Scale",
        "scale-slider",
        "20",
        "100",
        "1",
        int.to_string(model.scale),
        int.to_string(model.scale),
        SetScale,
      ),
    ]),
  ])
}

fn preset_value(model: Model) -> String {
  case fractals.source(model.library.current) {
    Ok(_) -> model.library.current
    Error(Nil) -> ""
  }
}

fn mode_select(
  label: String,
  current: Int,
  on_change: fn(String) -> Msg,
  options: List(#(String, String)),
) -> Element(Msg) {
  html.label([attr.class("library")], [
    html.span([attr.class("library-label")], [html.text(label)]),
    html.select(
      [
        attr.class("drawing-select"),
        attr.value(int.to_string(current)),
        event.on_change(on_change),
      ],
      list.map(options, fn(option) {
        let #(value, name) = option
        html.option(
          [attr.value(value), attr.selected(value == int.to_string(current))],
          name,
        )
      }),
    ),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.output {
    "" -> element.none()
    message ->
      html.div([attr.class("error-banner"), attr.attribute("role", "alert")], [
        html.text(message),
      ])
  }
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    slider(
      "Shape",
      "shape-slider",
      int.to_string(shape_min),
      int.to_string(shape_max),
      "1",
      int.to_string(model.shape_slider),
      int.to_string(model.shape_slider),
      SetShape,
    ),
    slider(
      "Speed",
      "speed-slider",
      format_rate(speed_min),
      format_rate(speed_max),
      "0.1",
      format_rate(model.speed),
      format_rate(model.speed) <> "×",
      SetSpeed,
    ),
    html.div([attr.class("playback")], [
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Play"),
          event.on_click(Play),
        ],
        [html.text("▶")],
      ),
      html.button(
        [
          attr.classes([#("icon-btn", True), #("is-on", model.paused)]),
          attr.attribute("title", "Pause"),
          event.on_click(Pause),
        ],
        [html.text("⏸")],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Restart animation"),
          event.on_click(ResetClock),
        ],
        [html.text("↺")],
      ),
    ]),
  ])
}

fn slider(
  label: String,
  test_id: String,
  min: String,
  max: String,
  step: String,
  value: String,
  readout: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  html.label([attr.class("control")], [
    html.span([attr.class("control-label")], [html.text(label)]),
    html.input([
      attr.type_("range"),
      attr.min(min),
      attr.max(max),
      attr.step(step),
      attr.value(value),
      attr.attribute("data-test-id", test_id),
      event.on_input(on_input),
      event.on_change(on_input),
    ]),
    html.span([attr.class("control-value")], [html.text(readout)]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
