// Ambient declarations for side-effect style imports (e.g. `import "./globals.css"`).
// Next.js handles CSS at the bundler level; this keeps the TS language server
// from flagging the side-effect import under `moduleResolution: "bundler"`.
declare module "*.css";
declare module "*.scss";
