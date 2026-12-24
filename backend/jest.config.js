/** @type {import("jest").Config} */
export default {
  testEnvironment: "node",

  // Practice code lives in jesting/practice and is not part of the real test run
  testPathIgnorePatterns: ["/node_modules/", "/dist/", "/jesting/practice/"],

  // The backend uses ES modules, so compile .ts files to ESM
  extensionsToTreatAsEsm: [".ts"],
  transform: {
    "^.+\\.ts$": ["ts-jest", { useESM: true, tsconfig: "<rootDir>/jesting/tsconfig.json" }],
  },

  // src imports "./db/db.js", but the file on disk is db.ts
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};
