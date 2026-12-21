const os = require("node:os");

function snapshot() {
  return {
    message: "ndyTest 已在这台机器上运行",
    hostname: os.hostname(),
    platform: os.platform(),
    release: os.release(),
    arch: os.arch(),
    node: process.version,
  };
}

function main() {
  const info = snapshot();
  console.log(info.message);
  console.log(`主机: ${info.hostname}`);
  console.log(`系统: ${info.platform} ${info.release} ${info.arch}`);
  console.log(`Node: ${info.node}`);
}

if (require.main === module) {
  main();
}

module.exports = { snapshot };
