//// The library of saved drawings. A drawing is a name and the source of its draw
//// function. The whole library is one JSON string in localStorage, so each
//// drawing's source is stored as text and reloading the page restores it.

import examples
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/string

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── Library ───────────────────────────────────────────────────────────────────

/// One named drawing. `source` is the draw-function code, kept verbatim.
pub type Drawing {
  Drawing(name: String, source: String)
}

/// Every saved drawing, and the name of the one that is open.
pub type Library {
  Library(drawings: List(Drawing), current: String)
}

// One key holds the whole library: `{"current": name, "drawings": [{name, source}]}`.
const storage_key = "animator.drawings"

/// The drawings a browser with nothing saved starts from: `examples.all`, with
/// the first one open.
pub fn examples_library() -> Library {
  let drawings =
    list.map(examples.all, fn(pair) {
      let #(name, source) = pair
      Drawing(name:, source:)
    })
  Library(drawings:, current: first_name(drawings))
}

/// The saved library, or the examples when nothing usable is stored.
pub fn load() -> Library {
  case storage_get(storage_key) {
    Error(Nil) -> examples_library()
    Ok(raw) ->
      case json.parse(raw, library_decoder()) {
        Ok(library) -> normalize(library)
        Error(_) -> examples_library()
      }
  }
}

/// Replace the saved library. Each drawing's source is written as text, so a
/// later read of localStorage still contains the code the user typed.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, json.to_string(encode(library)))
}

/// The open drawing's source, or "" when the library is empty.
pub fn current_source(library: Library) -> String {
  case list.find(library.drawings, named(library.current)) {
    Ok(drawing) -> drawing.source
    Error(Nil) -> ""
  }
}

/// Replace the open drawing's source, leaving the other drawings as they are.
pub fn update_source(library: Library, source: String) -> Library {
  let drawings =
    list.map(library.drawings, fn(drawing) {
      case drawing.name == library.current {
        True -> Drawing(..drawing, source:)
        False -> drawing
      }
    })
  Library(..library, drawings:)
}

/// Open the drawing with this name.
pub fn select(library: Library, name: String) -> Result(Library, Nil) {
  case list.find(library.drawings, named(name)) {
    Ok(_) -> Ok(Library(..library, current: name))
    Error(Nil) -> Error(Nil)
  }
}

/// Whether a drawing with this name is already in the library.
pub fn has_name(library: Library, name: String) -> Bool {
  list.any(library.drawings, named(name))
}

/// Append any drawing whose name is not already saved. The open drawing stays put.
pub fn merge_missing(library: Library, extra: List(Drawing)) -> Library {
  list.fold(extra, library, fn(library, drawing) {
    case has_name(library, drawing.name) {
      True -> library
      False ->
        Library(..library, drawings: list.append(library.drawings, [drawing]))
    }
  })
}

/// Append a drawing and open it. The caller trims the name and checks it is new.
pub fn add(library: Library, name: String, source: String) -> Library {
  Library(
    drawings: list.append(library.drawings, [Drawing(name:, source:)]),
    current: name,
  )
}

fn named(name: String) -> fn(Drawing) -> Bool {
  fn(drawing: Drawing) { drawing.name == name }
}

fn first_name(drawings: List(Drawing)) -> String {
  case drawings {
    [first, ..] -> first.name
    [] -> ""
  }
}

// Drop blank or repeated names, and point `current` at a drawing that exists.
// An empty result means the saved value was unusable, so start over.
fn normalize(library: Library) -> Library {
  let drawings = unique_drawings(library.drawings, [])
  case drawings {
    [] -> examples_library()
    [first, ..] -> {
      let current = case list.find(drawings, named(library.current)) {
        Ok(_) -> library.current
        Error(Nil) -> first.name
      }
      Library(drawings:, current:)
    }
  }
}

fn unique_drawings(
  drawings: List(Drawing),
  seen: List(Drawing),
) -> List(Drawing) {
  case drawings {
    [] -> seen
    [drawing, ..rest] -> {
      let name = string.trim(drawing.name)
      let skip = name == "" || list.any(seen, named(name))
      case skip {
        True -> unique_drawings(rest, seen)
        False ->
          unique_drawings(
            rest,
            list.append(seen, [
              Drawing(name:, source: drawing.source),
            ]),
          )
      }
    }
  }
}

fn encode(library: Library) -> json.Json {
  json.object([
    #("current", json.string(library.current)),
    #("drawings", json.array(library.drawings, encode_drawing)),
  ])
}

fn encode_drawing(drawing: Drawing) -> json.Json {
  json.object([
    #("name", json.string(drawing.name)),
    #("source", json.string(drawing.source)),
  ])
}

fn library_decoder() -> decode.Decoder(Library) {
  use current <- decode.field("current", decode.string)
  use drawings <- decode.field("drawings", decode.list(drawing_decoder()))
  decode.success(Library(drawings:, current:))
}

fn drawing_decoder() -> decode.Decoder(Drawing) {
  use name <- decode.field("name", decode.string)
  use source <- decode.field("source", decode.string)
  decode.success(Drawing(name:, source:))
}
