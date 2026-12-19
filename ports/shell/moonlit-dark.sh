#!/usr/bin/env sh
# Moonlit (dark) for the terminal.
# Sets the 16 ANSI colours, foreground, background and cursor with OSC escape
# sequences. Works in terminals that support them (kitty, Alacritty, WezTerm,
# foot, iTerm2, GNOME Terminal, Windows Terminal, most xterm-compatible ones).
#
# Usage:  sh moonlit-dark.sh        (or add `. /path/to/moonlit-dark.sh` to your shell rc)
# Note:   the change lasts for the current terminal window only.

__ml_set() { printf '\033]%s\033\\' "$1"; }
# Inside tmux, wrap the sequence so it reaches the outer terminal.
if [ -n "$TMUX" ]; then
  __ml_set() { printf '\033Ptmux;\033\033]%s\033\033\\\033\\' "$1"; }
fi

__ml_color() { __ml_set "4;$1;$2"; }

__ml_color 0  '#1B1D22'   # black
__ml_color 1  '#C97A7E'   # red
__ml_color 2  '#86A888'   # green
__ml_color 3  '#C9B27C'   # yellow
__ml_color 4  '#829EB8'   # blue
__ml_color 5  '#9E86B5'   # magenta
__ml_color 6  '#74A3AD'   # cyan
__ml_color 7  '#C4C9D2'   # white
__ml_color 8  '#3B4049'   # bright black
__ml_color 9  '#DC9A9E'   # bright red
__ml_color 10 '#A4C1A6'   # bright green
__ml_color 11 '#DBC89B'   # bright yellow
__ml_color 12 '#A2B9CE'   # bright blue
__ml_color 13 '#B8A4CB'   # bright magenta
__ml_color 14 '#95BDC6'   # bright cyan
__ml_color 15 '#F4F6F9'   # bright white

__ml_set '10;#F4F6F9'     # foreground
__ml_set '11;#0A0A0A'     # background
__ml_set '12;#E0DDD8'     # cursor

unset -f __ml_set __ml_color 2>/dev/null || true
