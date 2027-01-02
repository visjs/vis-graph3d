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

  it("keeps event listeners isolated between instances", function ({ expect }) {
    const data = [
      { x: 0, y: 0, z: 10 },
      { x: 0, y: 1, z: 20 },
      { x: 1, y: 0, z: 30 },
      { x: 1, y: 1, z: 40 },
    ];
    const options = { style: "dot" };

    const firstContainer = document.createElement("div");
    const secondContainer = document.createElement("div");
    document.body.appendChild(firstContainer);
    document.body.appendChild(secondContainer);

    const first = new Graph3d(firstContainer, data, options);
    const second = new Graph3d(secondContainer, data, options);
    let firstCalls = 0;
    let secondCalls = 0;

    first.on("test", () => firstCalls++);
    second.on("test", () => secondCalls++);

    // Emitting on one instance must not trigger the other instance's listeners.
    second.emit("test");
    expect(firstCalls).toBe(0);
    expect(secondCalls).toBe(1);

    first.emit("test");
    expect(firstCalls).toBe(1);
    expect(secondCalls).toBe(1);

    // Removing listeners on one instance must not affect the other instance.
    first.off("test");
    first.emit("test");
    second.emit("test");
    expect(firstCalls).toBe(1);
    expect(secondCalls).toBe(2);
  });
});
