
<h1 style="text-align: center;">npm workspaces</h1>


## **Key Features**
- Single `node_modules` folder at the root
- Shared `package-lock.json`
- Automatic symlinking between workspace packages
- Scoped commands for specific packages


### Project Structure
```
my-monorepo/
├── package.json
├── packages/
│   ├── ui/
│   │   └── package.json
│   ├── utils/
│   │   └── package.json
│   └── api/
│       └── package.json
└── apps/
    ├── web/
    │   └── package.json
    └── mobile/
        └── package.json
```

## Root package.json Configuration
```json
{
  "name": "my-monorepo",
  "version": "1.0.0",
  "private": "true",
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "build": "npm run build --workspaces",
    "test": "npm run test --workspaces"
  }
}
```


### Internal Package References
```json
// packages/ui/package.json
{
  "name": "@my-project/ui",
  "version": "1.0.0",
  "dependencies": {
    "@my-project/utils": "^1.0.0",  // Internal package
    "react": "^18.0.0"              // External package
  }
}
```

### Automatic Linking
- Internal packages are automatically linked
- No need for `npm link` or file:// dependencies
- Symlinks created in root `node_modules`


### Installing Dependencies
```bash
# Install all dependencies across all workspaces
npm install

# Add dependency to specific workspace
npm install lodash --workspace=packages/utils

# Add internal package as dependency
npm install @my-project/utils --workspace=packages/ui
```

### Running Scripts
```bash
# Run script in all workspaces
npm run build --workspaces

# Run script in specific workspace
npm run dev --workspace=apps/web

# Run script in multiple specific workspaces
npm run test --workspace=packages/ui --workspace=packages/utils
```

### **Best Practices**
- Keep the root `package.json` **private**
- Use consistent versions for shared dependencies
- Leverage **workspace protocols** (`workspace:*`) for local linking

### Documentation
- [npm Workspaces Docs](https://docs.npmjs.com/cli/v7/using-npm/workspaces)
- [npm CLI Commands](https://docs.npmjs.com/cli/v7/commands)

### Tools to Explore
- **lerna**: Advanced version management
- **nx**: Smart builds and affected projects
- **turborepo**: High-performance build system