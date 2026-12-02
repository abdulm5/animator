//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $fractals from "./fractals.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import * as $studio from "./studio.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, source, code_open, output, shape_slider, speed, paused, depth, angle, symmetry, scale, color_mode, anim_mode) {
    super();
    this.library = library;
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.depth = depth;
    this.angle = angle;
    this.symmetry = symmetry;
    this.scale = scale;
    this.color_mode = color_mode;
    this.anim_mode = anim_mode;
  }
}
export const Model$Model = (library, source, code_open, output, shape_slider, speed, paused, depth, angle, symmetry, scale, color_mode, anim_mode) =>
  new Model(library,
  source,
  code_open,
  output,
  shape_slider,
  speed,
  paused,
  depth,
  angle,
  symmetry,
  scale,
  color_mode,
  anim_mode);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$source = (value) => value.source;
export const Model$Model$1 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$3 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$6 = (value) => value.paused;
export const Model$Model$depth = (value) => value.depth;
export const Model$Model$7 = (value) => value.depth;
export const Model$Model$angle = (value) => value.angle;
export const Model$Model$8 = (value) => value.angle;
export const Model$Model$symmetry = (value) => value.symmetry;
export const Model$Model$9 = (value) => value.symmetry;
export const Model$Model$scale = (value) => value.scale;
export const Model$Model$10 = (value) => value.scale;
export const Model$Model$color_mode = (value) => value.color_mode;
export const Model$Model$11 = (value) => value.color_mode;
export const Model$Model$anim_mode = (value) => value.anim_mode;
export const Model$Model$12 = (value) => value.anim_mode;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NameDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NameDrawing = ($0) => new NameDrawing($0);
export const Msg$isNameDrawing = (value) => value instanceof NameDrawing;
export const Msg$NameDrawing$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Play extends $CustomType {}
export const Msg$Play$const = new Play();
export const Msg$Play = () => Msg$Play$const;
export const Msg$isPlay = (value) => value instanceof Play;

export class Pause extends $CustomType {}
export const Msg$Pause$const = new Pause();
export const Msg$Pause = () => Msg$Pause$const;
export const Msg$isPause = (value) => value instanceof Pause;

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class SetDepth extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDepth = ($0) => new SetDepth($0);
export const Msg$isSetDepth = (value) => value instanceof SetDepth;
export const Msg$SetDepth$0 = (value) => value[0];

export class SetAngle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetAngle = ($0) => new SetAngle($0);
export const Msg$isSetAngle = (value) => value instanceof SetAngle;
export const Msg$SetAngle$0 = (value) => value[0];

export class SetSymmetry extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSymmetry = ($0) => new SetSymmetry($0);
export const Msg$isSetSymmetry = (value) => value instanceof SetSymmetry;
export const Msg$SetSymmetry$0 = (value) => value[0];

export class SetScale extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetScale = ($0) => new SetScale($0);
export const Msg$isSetScale = (value) => value instanceof SetScale;
export const Msg$SetScale$0 = (value) => value[0];

export class SetColorMode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetColorMode = ($0) => new SetColorMode($0);
export const Msg$isSetColorMode = (value) => value instanceof SetColorMode;
export const Msg$SetColorMode$0 = (value) => value[0];

export class SetAnimMode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetAnimMode = ($0) => new SetAnimMode($0);
export const Msg$isSetAnimMode = (value) => value instanceof SetAnimMode;
export const Msg$SetAnimMode$0 = (value) => value[0];

export class SelectPreset extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectPreset = ($0) => new SelectPreset($0);
export const Msg$isSelectPreset = (value) => value instanceof SelectPreset;
export const Msg$SelectPreset$0 = (value) => value[0];

export class Randomize extends $CustomType {}
export const Msg$Randomize$const = new Randomize();
export const Msg$Randomize = () => Msg$Randomize$const;
export const Msg$isRandomize = (value) => value instanceof Randomize;

export class ExportPng extends $CustomType {}
export const Msg$ExportPng$const = new ExportPng();
export const Msg$ExportPng = () => Msg$ExportPng$const;
export const Msg$isExportPng = (value) => value instanceof ExportPng;

const speed_default = 1.0;

const shape_default = 50;

const speed_max = 3.0;

const speed_min = -3.0;

const shape_max = 100;

const shape_min = 0;

const new_drawing_source = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(-80, 0), Point(80, 0)), 0, 10, 3)]\n}\n";

const new_drawing = "__new__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://abdulm5.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function pad_hex(loop$digits) {
  while (true) {
    let digits = loop$digits;
    let $ = $string.length(digits) >= 6;
    if ($) {
      return $string.drop_start(digits, $string.length(digits) - 6);
    } else {
      loop$digits = "0" + digits;
    }
  }
}

function path_color(index) {
  let color = $studio.paint(index, index);
  let _block;
  let $ = color < 0;
  if ($) {
    _block = 0;
  } else {
    _block = color;
  }
  let color$1 = _block;
  return "#" + pad_hex($int.to_base16(color$1));
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function studio_of(model) {
  return new $studio.Params(
    model.depth,
    model.angle,
    model.symmetry,
    model.scale,
    model.color_mode,
    model.anim_mode,
  );
}

function present(model, source, restart) {
  $studio.apply(studio_of(model));
  let spin = model.anim_mode === 2;
  let $ = run_source(model.shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      "",
      $effect.from(
        (_) => {
          $render.set_drawing(
            $list.index_map(
              paths,
              (path, index) => {
                return $render.render_path(path, path_color(index));
              },
            ),
          );
          $render.set_spin(spin);
          if (restart) {
            return $render.reset_clock();
          } else {
            return undefined;
          }
        },
      ),
    ];
  } else {
    let message = $[0];
    return [
      message,
      $effect.from(
        (_) => {
          $render.set_drawing($List$Empty$const);
          return $render.set_spin(false);
        },
      ),
    ];
  }
}

function fractal_entries() {
  return $list.map(
    $fractals.all(),
    (preset) => {
      let name = preset[0];
      let source = preset[1];
      return new $data.Drawing(name, source);
    },
  );
}

export function init(_) {
  let library = $data.merge_missing($data.load(), fractal_entries());
  let source = $data.current_source(library);
  let model = new Model(
    library,
    source,
    true,
    "",
    shape_default,
    speed_default,
    false,
    5,
    28,
    5,
    60,
    0,
    0,
  );
  let $ = present(model, source, false);
  let output = $[0];
  let drawn = $[1];
  return [
    new Model(
      model.library,
      model.source,
      model.code_open,
      output,
      model.shape_slider,
      model.speed,
      model.paused,
      model.depth,
      model.angle,
      model.symmetry,
      model.scale,
      model.color_mode,
      model.anim_mode,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(drawn, $List$Empty$const),
      ),
    ),
  ];
}

function save(library) {
  return $effect.from((_) => { return $data.save(library); });
}

function open_library(model, library) {
  let source = $data.current_source(library);
  let $ = present(model, source, true);
  let output = $[0];
  let drawn = $[1];
  return [
    new Model(
      library,
      source,
      model.code_open,
      output,
      model.shape_slider,
      model.speed,
      model.paused,
      model.depth,
      model.angle,
      model.symmetry,
      model.scale,
      model.color_mode,
      model.anim_mode,
    ),
    $effect.batch(
      listPrepend(
        save(library),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(drawn, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function open_drawing(model, name) {
  let $ = $data.select(model.library, name);
  if ($ instanceof Ok) {
    let library = $[0];
    return open_library(model, library);
  } else {
    return [model, $effect.none()];
  }
}

function open_preset(model, name) {
  let $ = $data.has_name(model.library, name);
  if ($) {
    return open_drawing(model, name);
  } else {
    let $1 = $fractals.source(name);
    if ($1 instanceof Ok) {
      let source = $1[0];
      return open_library(model, $data.add(model.library, name, source));
    } else {
      return [model, $effect.none()];
    }
  }
}

function tune_int(model, raw, min, max, current, set) {
  let $ = $int.parse(raw);
  if ($ instanceof Ok) {
    let value = $[0];
    let value$1 = $int.clamp(value, min, max);
    let $1 = value$1 === current;
    if ($1) {
      return [model, $effect.none()];
    } else {
      let next = set(value$1);
      let restart = model.output !== "";
      let $2 = present(next, next.source, restart);
      let output = $2[0];
      let drawn = $2[1];
      return [
        new Model(
          next.library,
          next.source,
          next.code_open,
          output,
          next.shape_slider,
          next.speed,
          next.paused,
          next.depth,
          next.angle,
          next.symmetry,
          next.scale,
          next.color_mode,
          next.anim_mode,
        ),
        drawn,
      ];
    }
  } else {
    return [model, $effect.none()];
  }
}

function clamp_speed(rate) {
  let rate$1 = $int.to_float($float.round(rate * 10.0)) / 10.0;
  let $ = rate$1 < speed_min;
  if ($) {
    return speed_min;
  } else {
    let $1 = rate$1 > speed_max;
    if ($1) {
      return speed_max;
    } else {
      return rate$1;
    }
  }
}

function parse_rate(raw) {
  let $ = $float.parse(raw);
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = $int.parse(raw);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return new Ok($int.to_float(n));
    } else {
      return $1;
    }
  }
}

function ask_drawing_name() {
  return $effect.from(
    (dispatch) => {
      return dispatch(new NameDrawing($data.prompt_drawing_name()));
    },
  );
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let $ = text === model.source;
    if ($) {
      return [model, $effect.none()];
    } else {
      let library = $data.update_source(model.library, text);
      let $1 = present(model, text, true);
      let output = $1[0];
      let drawn = $1[1];
      return [
        new Model(
          library,
          text,
          model.code_open,
          output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          model.symmetry,
          model.scale,
          model.color_mode,
          model.anim_mode,
        ),
        $effect.batch(
          listPrepend(save(library), listPrepend(drawn, $List$Empty$const)),
        ),
      ];
    }
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.library,
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.paused,
        model.depth,
        model.angle,
        model.symmetry,
        model.scale,
        model.color_mode,
        model.anim_mode,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === new_drawing;
    if ($) {
      return [model, ask_drawing_name()];
    } else {
      let $1 = name === model.library.current;
      if ($1) {
        return [model, $effect.none()];
      } else {
        return open_drawing(model, name);
      }
    }
  } else if (msg instanceof NameDrawing) {
    let raw = msg[0];
    let $ = $string.trim(raw);
    if ($ === "") {
      return [model, $effect.none()];
    } else {
      let name = $;
      let $1 = name === new_drawing;
      if ($1) {
        return [
          new Model(
            model.library,
            model.source,
            model.code_open,
            "Pick a different name.",
            model.shape_slider,
            model.speed,
            model.paused,
            model.depth,
            model.angle,
            model.symmetry,
            model.scale,
            model.color_mode,
            model.anim_mode,
          ),
          $effect.none(),
        ];
      } else {
        let $2 = $data.has_name(model.library, name);
        if ($2) {
          return open_drawing(model, name);
        } else {
          return open_library(
            model,
            $data.add(model.library, name, new_drawing_source),
          );
        }
      }
    }
  } else if (msg instanceof SetShape) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let shape_slider = $int.clamp(value, shape_min, shape_max);
      let $1 = shape_slider === model.shape_slider;
      if ($1) {
        return [model, $effect.none()];
      } else {
        let restart = model.output !== "";
        let next = new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          model.symmetry,
          model.scale,
          model.color_mode,
          model.anim_mode,
        );
        let $2 = present(next, model.source, restart);
        let output = $2[0];
        let drawn = $2[1];
        return [
          new Model(
            next.library,
            next.source,
            next.code_open,
            output,
            next.shape_slider,
            next.speed,
            next.paused,
            next.depth,
            next.angle,
            next.symmetry,
            next.scale,
            next.color_mode,
            next.anim_mode,
          ),
          drawn,
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let $ = parse_rate(raw);
    if ($ instanceof Ok) {
      let rate = $[0];
      let speed = clamp_speed(rate);
      let $1 = (speed === model.speed) && !model.paused;
      if ($1) {
        return [model, $effect.none()];
      } else {
        return [
          new Model(
            model.library,
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            speed,
            false,
            model.depth,
            model.angle,
            model.symmetry,
            model.scale,
            model.color_mode,
            model.anim_mode,
          ),
          $effect.from((_) => { return $render.set_speed(speed); }),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Play) {
    let _block;
    let $ = model.speed === 0.0;
    if ($) {
      _block = speed_default;
    } else {
      _block = model.speed;
    }
    let speed = _block;
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        speed,
        false,
        model.depth,
        model.angle,
        model.symmetry,
        model.scale,
        model.color_mode,
        model.anim_mode,
      ),
      $effect.from((_) => { return $render.set_speed(speed); }),
    ];
  } else if (msg instanceof Pause) {
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        true,
        model.depth,
        model.angle,
        model.symmetry,
        model.scale,
        model.color_mode,
        model.anim_mode,
      ),
      $effect.from((_) => { return $render.set_speed(0.0); }),
    ];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SetDepth) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      1,
      8,
      model.depth,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          n,
          model.angle,
          model.symmetry,
          model.scale,
          model.color_mode,
          model.anim_mode,
        );
      },
    );
  } else if (msg instanceof SetAngle) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      0,
      120,
      model.angle,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          n,
          model.symmetry,
          model.scale,
          model.color_mode,
          model.anim_mode,
        );
      },
    );
  } else if (msg instanceof SetSymmetry) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      1,
      12,
      model.symmetry,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          n,
          model.scale,
          model.color_mode,
          model.anim_mode,
        );
      },
    );
  } else if (msg instanceof SetScale) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      20,
      100,
      model.scale,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          model.symmetry,
          n,
          model.color_mode,
          model.anim_mode,
        );
      },
    );
  } else if (msg instanceof SetColorMode) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      0,
      3,
      model.color_mode,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          model.symmetry,
          model.scale,
          n,
          model.anim_mode,
        );
      },
    );
  } else if (msg instanceof SetAnimMode) {
    let raw = msg[0];
    return tune_int(
      model,
      raw,
      0,
      2,
      model.anim_mode,
      (n) => {
        return new Model(
          model.library,
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          model.depth,
          model.angle,
          model.symmetry,
          model.scale,
          model.color_mode,
          n,
        );
      },
    );
  } else if (msg instanceof SelectPreset) {
    let name = msg[0];
    let $ = name === "";
    if ($) {
      return [model, $effect.none()];
    } else {
      return open_preset(model, name);
    }
  } else if (msg instanceof Randomize) {
    let next = new Model(
      model.library,
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.paused,
      $studio.roll(2, 7),
      $studio.roll(18, 90),
      $studio.roll(3, 8),
      $studio.roll(40, 90),
      $studio.roll(0, 3),
      $studio.roll(0, 2),
    );
    let $ = $string.contains(model.source, "studio_depth");
    if ($) {
      let $1 = present(next, next.source, true);
      let output = $1[0];
      let drawn = $1[1];
      return [
        new Model(
          next.library,
          next.source,
          next.code_open,
          output,
          next.shape_slider,
          next.speed,
          next.paused,
          next.depth,
          next.angle,
          next.symmetry,
          next.scale,
          next.color_mode,
          next.anim_mode,
        ),
        drawn,
      ];
    } else {
      return open_preset(next, $fractals.pick($studio.roll(0, 3)));
    }
  } else {
    return [model, $effect.from((_) => { return $render.export_png(); })];
  }
}

function format_rate(rate) {
  let tenths = $float.round(rate * 10.0);
  let _block;
  let $ = tenths < 0;
  if ($) {
    _block = "-";
  } else {
    _block = "";
  }
  let sign = _block;
  let _block$1;
  let $1 = tenths < 0;
  if ($1) {
    _block$1 = 0 - tenths;
  } else {
    _block$1 = tenths;
  }
  let magnitude = _block$1;
  return ((sign + $int.to_string(globalThis.Math.trunc(magnitude / 10))) + ".") + $int.to_string(
    magnitude % 10,
  );
}

function slider(label, test_id, min, max, step, value, readout, on_input) {
  return $html.label(
    listPrepend($attr.class$("control"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.min(min),
              listPrepend(
                $attr.max(max),
                listPrepend(
                  $attr.step(step),
                  listPrepend(
                    $attr.value(value),
                    listPrepend(
                      $attr.attribute("data-test-id", test_id),
                      listPrepend(
                        $event.on_input(on_input),
                        listPrepend(
                          $event.on_change(on_input),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("control-value"), $List$Empty$const),
            listPrepend($html.text(readout), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      slider(
        "Shape",
        "shape-slider",
        $int.to_string(shape_min),
        $int.to_string(shape_max),
        "1",
        $int.to_string(model.shape_slider),
        $int.to_string(model.shape_slider),
        (var0) => { return new SetShape(var0); },
      ),
      listPrepend(
        slider(
          "Speed",
          "speed-slider",
          format_rate(speed_min),
          format_rate(speed_max),
          "0.1",
          format_rate(model.speed),
          format_rate(model.speed) + "×",
          (var0) => { return new SetSpeed(var0); },
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("playback"), $List$Empty$const),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Play"),
                    listPrepend(
                      $event.on_click(Msg$Play$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("▶"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.classes(
                      listPrepend(
                        ["icon-btn", true],
                        listPrepend(["is-on", model.paused], $List$Empty$const),
                      ),
                    ),
                    listPrepend(
                      $attr.attribute("title", "Pause"),
                      listPrepend(
                        $event.on_click(Msg$Pause$const),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend($html.text("⏸"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $attr.attribute("title", "Restart animation"),
                        listPrepend(
                          $event.on_click(Msg$ResetClock$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend($html.text("↺"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.div(
      listPrepend(
        $attr.class$("error-banner"),
        listPrepend($attr.attribute("role", "alert"), $List$Empty$const),
      ),
      listPrepend($html.text(message), $List$Empty$const),
    );
  }
}

function mode_select(label, current, on_change, options) {
  return $html.label(
    listPrepend($attr.class$("library"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("library-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.class$("drawing-select"),
            listPrepend(
              $attr.value($int.to_string(current)),
              listPrepend($event.on_change(on_change), $List$Empty$const),
            ),
          ),
          $list.map(
            options,
            (option) => {
              let value = option[0];
              let name = option[1];
              return $html.option(
                listPrepend(
                  $attr.value(value),
                  listPrepend(
                    $attr.selected(value === $int.to_string(current)),
                    $List$Empty$const,
                  ),
                ),
                name,
              );
            },
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function preset_value(model) {
  let $ = $fractals.source(model.library.current);
  if ($ instanceof Ok) {
    return model.library.current;
  } else {
    return "";
  }
}

function view_studio(model) {
  return $html.div(
    listPrepend($attr.class$("studio"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("studio-row"), $List$Empty$const),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("studio-title"), $List$Empty$const),
            listPrepend($html.text("Fractal Studio"), $List$Empty$const),
          ),
          listPrepend(
            $html.label(
              listPrepend($attr.class$("library"), $List$Empty$const),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("library-label"), $List$Empty$const),
                  listPrepend($html.text("Preset"), $List$Empty$const),
                ),
                listPrepend(
                  $html.select(
                    listPrepend(
                      $attr.class$("drawing-select"),
                      listPrepend(
                        $attr.value(preset_value(model)),
                        listPrepend(
                          $event.on_change(
                            (var0) => { return new SelectPreset(var0); },
                          ),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.option(
                        listPrepend(
                          $attr.value(""),
                          listPrepend(
                            $attr.selected(preset_value(model) === ""),
                            $List$Empty$const,
                          ),
                        ),
                        "Custom code",
                      ),
                      $list.map(
                        $fractals.all(),
                        (preset) => {
                          let name = preset[0];
                          return $html.option(
                            listPrepend(
                              $attr.value(name),
                              listPrepend(
                                $attr.selected(name === preset_value(model)),
                                $List$Empty$const,
                              ),
                            ),
                            name,
                          );
                        },
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              mode_select(
                "Colour",
                model.color_mode,
                (var0) => { return new SetColorMode(var0); },
                listPrepend(
                  ["0", "Rainbow"],
                  listPrepend(
                    ["1", "Depth"],
                    listPrepend(
                      ["2", "Monochrome"],
                      listPrepend(["3", "Palette"], $List$Empty$const),
                    ),
                  ),
                ),
              ),
              listPrepend(
                mode_select(
                  "Motion",
                  model.anim_mode,
                  (var0) => { return new SetAnimMode(var0); },
                  listPrepend(
                    ["0", "Draw on"],
                    listPrepend(
                      ["1", "Grow out"],
                      listPrepend(["2", "Spin"], $List$Empty$const),
                    ),
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $attr.attribute("title", "Randomize the studio"),
                        listPrepend(
                          $event.on_click(Msg$Randomize$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                    listPrepend($html.text("Random"), $List$Empty$const),
                  ),
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $attr.class$("icon-btn"),
                        listPrepend(
                          $attr.attribute("title", "Save a PNG"),
                          listPrepend(
                            $event.on_click(Msg$ExportPng$const),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      listPrepend($html.text("PNG"), $List$Empty$const),
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("studio-row"), $List$Empty$const),
          listPrepend(
            slider(
              "Depth",
              "depth-slider",
              "1",
              "8",
              "1",
              $int.to_string(model.depth),
              $int.to_string(model.depth),
              (var0) => { return new SetDepth(var0); },
            ),
            listPrepend(
              slider(
                "Angle",
                "angle-slider",
                "0",
                "120",
                "1",
                $int.to_string(model.angle),
                $int.to_string(model.angle) + "°",
                (var0) => { return new SetAngle(var0); },
              ),
              listPrepend(
                slider(
                  "Symmetry",
                  "symmetry-slider",
                  "1",
                  "12",
                  "1",
                  $int.to_string(model.symmetry),
                  $int.to_string(model.symmetry),
                  (var0) => { return new SetSymmetry(var0); },
                ),
                listPrepend(
                  slider(
                    "Scale",
                    "scale-slider",
                    "20",
                    "100",
                    "1",
                    $int.to_string(model.scale),
                    $int.to_string(model.scale),
                    (var0) => { return new SetScale(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_studio(model),
        listPrepend(
          view_error(model),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend($attr.class$("canvas"), $List$Empty$const),
              ),
            ),
            listPrepend(view_controls(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

function view_library(model) {
  return $html.label(
    listPrepend($attr.class$("library"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("library-label"), $List$Empty$const),
        listPrepend($html.text("Drawing"), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.class$("drawing-select"),
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $attr.value(model.library.current),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $list.append(
            $list.map(
              model.library.drawings,
              (drawing) => {
                return $html.option(
                  listPrepend(
                    $attr.value(drawing.name),
                    listPrepend(
                      $attr.selected(drawing.name === model.library.current),
                      $List$Empty$const,
                    ),
                  ),
                  drawing.name,
                );
              },
            ),
            listPrepend(
              $html.option(
                listPrepend($attr.value(new_drawing), $List$Empty$const),
                "New drawing…",
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $editor.view_panel(Msg$ToggleCode$const, view_library(model)),
          $List$Empty$const,
        ),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      801,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 23170,
        end: 23219,
        pattern_start: 23181,
        pattern_end: 23186
      }
    )
  }
  return undefined;
}
