/**
 * EAS runs this after prebuild ("eas-build-post-install" in package.json).
 *
 * In local builds, Gradle does not copy libworklets.so into the folder where
 * react-native-reanimated links it from, and the build stops with "libworklets.so
 * ... missing and no known rule to make it". This adds the missing copy to the
 * temporary android project. Cloud builds are left alone.
 */
const fs = require("fs");
const path = require("path");

const buildGradle = path.join(process.cwd(), "android", "build.gradle");

if (process.env.EAS_BUILD_RUNNER !== "local-build-plugin" || !fs.existsSync(buildGradle)) {
  process.exit(0);
}

fs.appendFileSync(
  buildGradle,
  `
// Added by scripts/fix-local-android-build.js
subprojects { sub ->
  if (sub.name == "react-native-worklets") {
    sub.tasks.configureEach { task ->
      if (task.name == "externalNativeBuildRelease") {
        task.doLast {
          def intermediates = new File(sub.projectDir, "build/intermediates")
          sub.fileTree(new File(intermediates, "cxx/RelWithDebInfo")) {
            include "*/obj/*/libworklets.so"
          }.each { lib ->
            def target = new File(intermediates, "cmake/release/obj/\${lib.parentFile.name}/libworklets.so")
            target.parentFile.mkdirs()
            target.bytes = lib.bytes
          }
        }
      }
    }
  }
  if (sub.name == "react-native-reanimated") {
    sub.tasks.configureEach { task ->
      if (task.name.startsWith("buildCMakeRelWithDebInfo")) {
        task.dependsOn(":react-native-worklets:externalNativeBuildRelease")
      }
    }
  }
}
`
);
console.log("Added the libworklets.so copy step for this local build");
