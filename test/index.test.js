const test = require("node:test");
const assert = require("node:assert/strict");
const { snapshot } = require("../src/index.js");

test("snapshot reports this machine", () => {
  const info = snapshot();
  assert.equal(info.message, "ndyTest 已在这台机器上运行");
  assert.ok(info.hostname.length > 0);
  assert.ok(info.platform.length > 0);
  assert.ok(info.arch.length > 0);
  assert.match(info.node, /^v\d+/);
});
