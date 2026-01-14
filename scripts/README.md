# Scripts Directory

Automation scripts for building, testing, and deploying the RadioFusion Global project.

## Available Scripts

### Build Scripts
- **`build.sh`** (Linux/Mac) - Build all project components
- **`build.ps1`** (Windows) - Build all project components

### Development Scripts
- **`start.sh`** (Linux/Mac) - Start all development servers
- **`start.ps1`** (Windows) - Start all development servers

## Usage

### Windows (PowerShell)
```powershell
# Build project
.\scripts\build.ps1

# Start development servers
.\scripts\start.ps1
```

### Linux/Mac (Bash)
```bash
# Make scripts executable
chmod +x scripts/*.sh

# Build project
./scripts/build.sh

# Start development servers
./scripts/start.sh
```

## Adding New Scripts

When adding new automation scripts:
1. Create both `.sh` (Linux/Mac) and `.ps1` (Windows) versions
2. Add proper error handling
3. Include clear console output
4. Document the script in this README
5. Make shell scripts executable: `chmod +x script-name.sh`

## Script Naming Convention

- Use lowercase with hyphens: `deploy-prod.sh`
- Use descriptive names: `backup-database.ps1`
- Group related scripts with prefixes: `test-unit.sh`, `test-integration.sh`
