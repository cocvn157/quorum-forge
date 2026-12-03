/// <reference types="vite/client" />

declare module '*.gno?raw' {
  const content: string;
  export default content;
}

declare module '*.toml?raw' {
  const content: string;
  export default content;
}
