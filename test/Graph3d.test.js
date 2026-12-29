import { Validator } from "vis-util/esnext";
import { afterAll, beforeAll, describe, it } from "vitest";

import Graph3d from "../lib/graph3d/Graph3d.js";
import { allOptions } from "../lib/graph3d/options.js";
import { canvasMockify } from "./canvas-mock.js";

describe("Graph3d", function () {
  let cleanupCanvasMock;
  let container;

  beforeAll(function () {
    cleanupCanvasMock = canvasMockify("<div id='mygraph'></div>");
    container = document.getElementById("mygraph");
  });

  afterAll(function () {
    cleanupCanvasMock();
  });

  it("should pass validation for the default options", function ({ expect }) {
    expect(Graph3d.DEFAULTS).not.toBeUndefined();

    const errorFound = Validator.validate(Graph3d.DEFAULTS, allOptions);

    expect(errorFound, "DEFAULTS options object does not pass validation").toBe(
      false,
    );
  });

  it("accepts new option values on defined instance", function ({ expect }) {
    expect(container, "Container div not found").not.toBeNull();

    const BAR_STYLE = 0; // from var STYLE in Settings.js
    const DOT_STYLE = 3; // idem

    const data = [
      { x: 0, y: 0, z: 10 },
      { x: 0, y: 1, z: 20 },
      { x: 1, y: 0, z: 30 },
      { x: 1, y: 1, z: 40 },
    ];

    const options = {
      style: "dot",
    };

    const graph = new Graph3d(container, data, options);
    expect(graph.style, "Style not set to expected 'dot'").toBe(DOT_STYLE);

    graph.setOptions({ style: "bar" });
    expect(graph.style, "Style not set to expected 'bar'").toBe(BAR_STYLE);
  });
});
