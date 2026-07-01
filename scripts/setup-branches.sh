#!/usr/bin/env bash
set -euo pipefail

project_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$project_root"

if ! command -v git >/dev/null 2>&1; then
  echo "Git is not installed or not on your PATH. Install Git, then run this script again."
  exit 1
fi

copy_branch_files() {
  local template_name="$1"
  shift
  local template_root="$project_root/_branch-templates/$template_name"

  for relative_path in "$@"; do
    local source_path="$template_root/$relative_path"
    local target_path="$project_root/$relative_path"

    if [[ ! -f "$source_path" ]]; then
      echo "Missing template file: $source_path"
      exit 1
    fi

    mkdir -p "$(dirname "$target_path")"
    cp "$source_path" "$target_path"
  done
}

exercise_files=(
  "README.md"
  "src/App.jsx"
  "src/components/TodoApp.jsx"
  "src/components/TodoInput.jsx"
  "src/components/TodoList.jsx"
  "src/components/TodoItem.jsx"
)

advanced_files=(
  "README.md"
  "src/App.jsx"
  "src/context/TodoContext.jsx"
  "src/components/TodoApp.jsx"
  "src/components/TodoInput.jsx"
  "src/components/TodoList.jsx"
  "src/components/TodoItem.jsx"
)

if [[ ! -d .git ]]; then
  git init
fi

if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git add .
  git commit -m "Add demo branch: complete React todo reference implementation"
  git branch -M demo
  echo "Created demo branch."
else
  git checkout demo 2>/dev/null || git branch -M demo
  echo "demo branch already exists."
fi

if ! git show-ref --verify --quiet refs/heads/exercise; then
  git checkout -b exercise
  copy_branch_files exercise "${exercise_files[@]}"
  git add .
  git commit -m "Add exercise branch: starter files with TODO hints"
  echo "Created exercise branch."
else
  echo "exercise branch already exists."
fi

git checkout demo

if ! git show-ref --verify --quiet refs/heads/advanced; then
  git checkout -b advanced
  copy_branch_files advanced "${advanced_files[@]}"
  git add .
  git commit -m "Add advanced branch: Context, useRef, useCallback, Enter key"
  echo "Created advanced branch."
else
  echo "advanced branch already exists."
fi

git checkout demo

echo ""
echo "All branches are ready:"
echo "  git checkout demo      # reference implementation"
echo "  git checkout exercise  # learner starter"
echo "  git checkout advanced  # part 2 patterns"
