# Moonlit for the shell

`moonlit-dark.sh` sets the ANSI colours, foreground, background and cursor of the current terminal window using OSC escape sequences. It works in most modern terminals and inside tmux.

```sh
sh moonlit-dark.sh
```

To apply it to every new terminal, add this to your `.bashrc` or `.zshrc`:

```sh
. /path/to/moonlit-dark.sh
```

The change lasts only for that window. For a permanent theme, use the kitty or Alacritty port.
