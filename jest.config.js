module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src/tests"],
  testMatch: ["**/?(*.)+(test).ts"],
  maxWorkers: 4,
  collectCoverage: true,
  coverageDirectory: "<rootDir>/coverage",
  coverageReporters: ["text", "lcov", "json"],
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/tests/**",
    "!src/server.ts",
    "!src/cli.ts",
    "!src/index.ts",
  ],
  coverageThreshold: {
    global: {
      lines: 97,
      statements: 97,
      branches: 93,
      functions: 89,
    },
  },
  verbose: false,
};
