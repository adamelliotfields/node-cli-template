Output demo.gif

Set Shell "bash"
Set FontFamily "Ubuntu Sans Mono"
Set FontSize 16
Set Width 960
Set Height 540
Set Theme "Builtin Tango Dark"
Set WindowBar Colorful
Set Padding 20
Set TypingSpeed 50ms
Set CursorBlink false

# Clear and show message
Sleep 250ms
Type "node src/main.ts 'You can just do things'"
Sleep 500ms
Enter
Wait+Screen /You/
Sleep 4s

# Show help
Ctrl+L
Sleep 250ms
Type "node src/main.ts --help"
Sleep 500ms
Enter
Wait+Screen /Usage/
Sleep 3s
