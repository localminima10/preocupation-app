#!/bin/bash
#===============================================================================
# RALPH LOOP ORCHESTRATOR
#===============================================================================

#-------------------------------------------------------------------------------
# CONFIGURATION
#-------------------------------------------------------------------------------

# Optional config file (relative to this script directory):
# - loop.config
# You can override with env var RALPH_CONFIG_FILE.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_FILE="${RALPH_CONFIG_FILE:-loop.config}"

# Defaults (can be overridden by loop.config)
PROJECT_NAME="${PROJECT_NAME:-YourProject}"
SOURCE_DIR="${SOURCE_DIR:-..}"
PRIMARY_MODEL="${PRIMARY_MODEL:-opus}"
AUTO_PUSH="${AUTO_PUSH:-false}"
VERBOSE="${VERBOSE:-true}"
OUTPUT_FORMAT="${OUTPUT_FORMAT:-text}"
CLAUDE_EXTRA_ARGS="${CLAUDE_EXTRA_ARGS:-}"

# Load optional config overrides
if [ -f "$SCRIPT_DIR/$CONFIG_FILE" ]; then
    # shellcheck source=/dev/null
    source "$SCRIPT_DIR/$CONFIG_FILE"
fi

#-------------------------------------------------------------------------------
# ARGUMENT PARSING
#-------------------------------------------------------------------------------

if [ "$1" = "plan" ]; then
    MODE="plan"
    PROMPT_FILE="PROMPT_plan.md"
    MAX_ITERATIONS=${2:-0}
elif [[ "$1" =~ ^[0-9]+$ ]]; then
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=$1
else
    MODE="build"
    PROMPT_FILE="PROMPT_build.md"
    MAX_ITERATIONS=0
fi

#-------------------------------------------------------------------------------
# INITIALIZATION
#-------------------------------------------------------------------------------

ITERATION=0
CURRENT_BRANCH=$(git branch --show-current 2>/dev/null || echo "unknown")
START_TIME=$(date +%s)

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

#-------------------------------------------------------------------------------
# HELPERS
#-------------------------------------------------------------------------------

log_header() {
    echo -e "\n${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  RALPH LOOP - $PROJECT_NAME${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "  Mode:      ${GREEN}$MODE${NC}"
    echo -e "  Prompt:    $PROMPT_FILE"
    echo -e "  Branch:    $CURRENT_BRANCH"
    echo -e "  Model:     $PRIMARY_MODEL"
    [ $MAX_ITERATIONS -gt 0 ] && echo -e "  Max Tasks: ${YELLOW}$MAX_ITERATIONS${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"
}

log_iteration() {
    local elapsed=$(($(date +%s) - START_TIME))
    local mins=$((elapsed / 60))
    local secs=$((elapsed % 60))
    echo -e "\n${GREEN}══════════════════════════════════════════════════════════${NC}"
    echo -e "${GREEN}  ITERATION $ITERATION COMPLETE  │  Elapsed: ${mins}m ${secs}s${NC}"
    echo -e "${GREEN}══════════════════════════════════════════════════════════${NC}\n"
}

log_error() {
    echo -e "${RED}ERROR: $1${NC}" >&2
}

#-------------------------------------------------------------------------------
# PRE-FLIGHT
#-------------------------------------------------------------------------------

cd "$SCRIPT_DIR" || { log_error "Cannot change to script directory"; exit 1; }

if [ ! -f "$PROMPT_FILE" ]; then
    log_error "$PROMPT_FILE not found in $SCRIPT_DIR"
    exit 1
fi

if [ ! -f "AGENTS.md" ]; then
    log_error "AGENTS.md not found in $SCRIPT_DIR"
    exit 1
fi

if [ ! -d "$SOURCE_DIR" ]; then
    log_error "SOURCE_DIR does not exist: $SOURCE_DIR"
    exit 1
fi

if [ ! -d "specs" ]; then
    log_error "specs directory not found in $SCRIPT_DIR"
    exit 1
fi

if ! command -v claude &> /dev/null; then
    log_error "Claude CLI not found. Please install Claude Code."
    exit 1
fi

#-------------------------------------------------------------------------------
# MAIN LOOP
#-------------------------------------------------------------------------------

log_header

while true; do
    if [ $MAX_ITERATIONS -gt 0 ] && [ $ITERATION -ge $MAX_ITERATIONS ]; then
        echo -e "\n${YELLOW}Reached max iterations: $MAX_ITERATIONS${NC}"
        break
    fi

    CLAUDE_CMD="claude -p --dangerously-skip-permissions"

    [ "$VERBOSE" = "true" ] && CLAUDE_CMD="$CLAUDE_CMD --verbose"
    [ -n "$OUTPUT_FORMAT" ] && CLAUDE_CMD="$CLAUDE_CMD --output-format=$OUTPUT_FORMAT"
    [ -n "$PRIMARY_MODEL" ] && CLAUDE_CMD="$CLAUDE_CMD --model $PRIMARY_MODEL"
    [ -n "$CLAUDE_EXTRA_ARGS" ] && CLAUDE_CMD="$CLAUDE_CMD $CLAUDE_EXTRA_ARGS"

    echo -e "${BLUE}Starting iteration $((ITERATION + 1))...${NC}"
    cat "$PROMPT_FILE" | $CLAUDE_CMD

    EXIT_STATUS=$?
    if [ $EXIT_STATUS -ne 0 ]; then
        log_error "Claude exited with status $EXIT_STATUS"
        echo "Continuing to next iteration..."
    fi

    if [ "$AUTO_PUSH" = "true" ]; then
        git push origin "$CURRENT_BRANCH" 2>/dev/null || {
            git push -u origin "$CURRENT_BRANCH" 2>/dev/null || {
                log_error "Failed to push changes"
            }
        }
    fi

    ITERATION=$((ITERATION + 1))
    log_iteration
done

#-------------------------------------------------------------------------------
# SUMMARY
#-------------------------------------------------------------------------------

TOTAL_TIME=$(($(date +%s) - START_TIME))
TOTAL_MINS=$((TOTAL_TIME / 60))
TOTAL_SECS=$((TOTAL_TIME % 60))

echo -e "\n${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}  RALPH LOOP COMPLETE${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "  Total Iterations: $ITERATION"
echo -e "  Total Time:       ${TOTAL_MINS}m ${TOTAL_SECS}s"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"
