import { describe, it } from "vitest";

import { inspectNpmPack } from "vis-dev-utils";

describe("package", function () {
  it(
    "exported files",
    function ({ expect }) {
      expect(inspectNpmPack()).toMatchSnapshot();
    },
    5 * 60 * 1000,
  );
});
