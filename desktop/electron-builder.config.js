const { version } = require("../app.json").expo;

/** Windows installer. The version always follows app.json. */
module.exports = {
  appId: "com.contrasafe.app",
  productName: "ContraSafe",
  extraMetadata: { version },
  directories: { output: "release", buildResources: "build" },
  files: ["main.js", "preload.js", "package.json"],
  // Copied outside the asar: Expo exports fonts under assets/node_modules, which
  // the `files` patterns treat as dependencies and drop.
  extraResources: [{ from: "web", to: "web", filter: ["**/*"] }],
  electronLanguages: ["en-US"],
  win: { target: "nsis", icon: "../public/icons/icon-512.png" },
  nsis: {
    // Lets the person choose "only me" (no admin rights) or "all users".
    // IT can deploy silently with: ContraSafe-Setup-x.y.z.exe /S /allusers
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    artifactName: "ContraSafe-Setup-${version}.${ext}",
  },
};
