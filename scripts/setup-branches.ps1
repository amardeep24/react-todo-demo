# Creates demo, exercise, and advanced branches from the current project files.
# Run once after cloning or when setting up locally for the first time.

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

function Require-Git {
  $git = Get-Command git -ErrorAction SilentlyContinue
  if (-not $git) {
    throw "Git is not installed or not on your PATH. Install Git, then run this script again."
  }
}

function Copy-BranchFiles {
  param(
    [string]$TemplateName,
    [string[]]$RelativePaths
  )

  $templateRoot = Join-Path $projectRoot "_branch-templates\$TemplateName"

  foreach ($relativePath in $RelativePaths) {
    $sourcePath = Join-Path $templateRoot $relativePath
    $targetPath = Join-Path $projectRoot $relativePath

    if (-not (Test-Path $sourcePath)) {
      throw "Missing template file: $sourcePath"
    }

    $targetDirectory = Split-Path -Parent $targetPath
    if ($targetDirectory -and -not (Test-Path $targetDirectory)) {
      New-Item -ItemType Directory -Path $targetDirectory -Force | Out-Null
    }

    Copy-Item -Path $sourcePath -Destination $targetPath -Force
  }
}

Require-Git

$exerciseFiles = @(
  "README.md",
  "src/App.jsx",
  "src/components/TodoApp.jsx",
  "src/components/TodoInput.jsx",
  "src/components/TodoList.jsx",
  "src/components/TodoItem.jsx"
)

$advancedFiles = @(
  "README.md",
  "src/App.jsx",
  "src/context/TodoContext.jsx",
  "src/components/TodoApp.jsx",
  "src/components/TodoInput.jsx",
  "src/components/TodoList.jsx",
  "src/components/TodoItem.jsx"
)

if (-not (Test-Path (Join-Path $projectRoot ".git"))) {
  git init | Out-Null
}

$hasCommits = (git rev-parse --verify HEAD 2>$null; $LASTEXITCODE -eq 0)
if (-not $hasCommits) {
  git add .
  git commit -m "Add demo branch: complete React todo reference implementation"
  git branch -M demo
  Write-Host "Created demo branch."
} else {
  git checkout demo 2>$null
  if ($LASTEXITCODE -ne 0) {
    git branch -M demo
  }
  Write-Host "demo branch already exists."
}

if (-not (git show-ref --verify --quiet refs/heads/exercise)) {
  git checkout -b exercise
  Copy-BranchFiles -TemplateName "exercise" -RelativePaths $exerciseFiles
  git add .
  git commit -m "Add exercise branch: starter files with TODO hints"
  Write-Host "Created exercise branch."
} else {
  Write-Host "exercise branch already exists."
}

git checkout demo | Out-Null

if (-not (git show-ref --verify --quiet refs/heads/advanced)) {
  git checkout -b advanced
  Copy-BranchFiles -TemplateName "advanced" -RelativePaths $advancedFiles
  git add .
  git commit -m "Add advanced branch: Context, useRef, useCallback, Enter key"
  Write-Host "Created advanced branch."
} else {
  Write-Host "advanced branch already exists."
}

git checkout demo | Out-Null

Write-Host ""
Write-Host "All branches are ready:"
Write-Host "  git checkout demo      # reference implementation"
Write-Host "  git checkout exercise  # learner starter"
Write-Host "  git checkout advanced  # part 2 patterns"
