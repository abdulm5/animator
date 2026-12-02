//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const storage_key = "animator.drawings";

function first_name(drawings) {
  if (drawings instanceof $Empty) {
    return "";
  } else {
    let first = drawings.head;
    return first.name;
  }
}

/**
 * The drawings a browser with nothing saved starts from: `examples.all`, with
 * the first one open.
 */
export function examples_library() {
  let drawings = $list.map(
    $examples.all,
    (pair) => {
      let name = pair[0];
      let source = pair[1];
      return new Drawing(name, source);
    },
  );
  return new Library(drawings, first_name(drawings));
}

function named(name) {
  return (drawing) => { return drawing.name === name; };
}

function unique_drawings(loop$drawings, loop$seen) {
  while (true) {
    let drawings = loop$drawings;
    let seen = loop$seen;
    if (drawings instanceof $Empty) {
      return seen;
    } else {
      let drawing = drawings.head;
      let rest = drawings.tail;
      let name = $string.trim(drawing.name);
      let skip = (name === "") || $list.any(seen, named(name));
      if (skip) {
        loop$drawings = rest;
        loop$seen = seen;
      } else {
        loop$drawings = rest;
        loop$seen = $list.append(
          seen,
          listPrepend(new Drawing(name, drawing.source), $List$Empty$const),
        );
      }
    }
  }
}

function normalize(library) {
  let drawings = unique_drawings(library.drawings, $List$Empty$const);
  if (drawings instanceof $Empty) {
    return examples_library();
  } else {
    let first = drawings.head;
    let _block;
    let $ = $list.find(drawings, named(library.current));
    if ($ instanceof Ok) {
      _block = library.current;
    } else {
      _block = first.name;
    }
    let current = _block;
    return new Library(drawings, current);
  }
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success(new Drawing(name, source)); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
}

/**
 * The saved library, or the examples when nothing usable is stored.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = $json.parse(raw, library_decoder());
    if ($1 instanceof Ok) {
      let library = $1[0];
      return normalize(library);
    } else {
      return examples_library();
    }
  } else {
    return examples_library();
  }
}

function encode_drawing(drawing) {
  return $json.object(
    listPrepend(
      ["name", $json.string(drawing.name)],
      listPrepend(["source", $json.string(drawing.source)], $List$Empty$const),
    ),
  );
}

function encode(library) {
  return $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        ["drawings", $json.array(library.drawings, encode_drawing)],
        $List$Empty$const,
      ),
    ),
  );
}

/**
 * Replace the saved library. Each drawing's source is written as text, so a
 * later read of localStorage still contains the code the user typed.
 */
export function save(library) {
  return storage_set(storage_key, $json.to_string(encode(library)));
}

/**
 * The open drawing's source, or "" when the library is empty.
 */
export function current_source(library) {
  let $ = $list.find(library.drawings, named(library.current));
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.source;
  } else {
    return "";
  }
}

/**
 * Replace the open drawing's source, leaving the other drawings as they are.
 */
export function update_source(library, source) {
  let drawings = $list.map(
    library.drawings,
    (drawing) => {
      let $ = drawing.name === library.current;
      if ($) {
        return new Drawing(drawing.name, source);
      } else {
        return drawing;
      }
    },
  );
  return new Library(drawings, library.current);
}

/**
 * Open the drawing with this name.
 */
export function select(library, name) {
  let $ = $list.find(library.drawings, named(name));
  if ($ instanceof Ok) {
    return new Ok(new Library(library.drawings, name));
  } else {
    return $;
  }
}

/**
 * Whether a drawing with this name is already in the library.
 */
export function has_name(library, name) {
  return $list.any(library.drawings, named(name));
}

/**
 * Append any drawing whose name is not already saved. The open drawing stays put.
 */
export function merge_missing(library, extra) {
  return $list.fold(
    extra,
    library,
    (library, drawing) => {
      let $ = has_name(library, drawing.name);
      if ($) {
        return library;
      } else {
        return new Library(
          $list.append(
            library.drawings,
            listPrepend(drawing, $List$Empty$const),
          ),
          library.current,
        );
      }
    },
  );
}

/**
 * Append a drawing and open it. The caller trims the name and checks it is new.
 */
export function add(library, name, source) {
  return new Library(
    $list.append(
      library.drawings,
      listPrepend(new Drawing(name, source), $List$Empty$const),
    ),
    name,
  );
}
