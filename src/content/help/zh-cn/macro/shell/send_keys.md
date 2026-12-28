# SendKeys 方法 (Shell 对象)

向活动窗口发送一个或多个按键 (如同在键盘上键入一样)。此方法还能模拟鼠标操作。虽然此方法可以向任何窗口发送鼠标操作，但不建议向启动该宏的同一个 EmEditor 窗口发送鼠标操作。

### \[JavaScript\]

```javascript
shell.SendKeys( str );
```

### \[VBScript\]

```vbscript
shell.SendKeys str
```

## 参数

`str`

指定表示要发送的按键的字符串。它还可以包括鼠标操作。要发送特殊字符或鼠标操作，请使用下表：

|     |     |
| --- | --- |
| **键** | **参数** |
| ALT | % |
| ALT DOWN | {ALT DOWN} |
| ALT UP | {ALT UP} |
| APPS | {APPS} |
| BACKSPACE | {BACKSPACE}，{BS}，或 {BKSP} |
| BREAK | {BREAK} |
| CAPS LOCK | {CAPSLOCK} |
| CLEAR | {CLEAR} |
| CTRL | ^ |
| CTRL DOWN | {CTRL DOWN} |
| CTRL UP | {CTRL UP} |
| CONVERT | {CONVERT} |
| DEL 或 DELETE | {DELETE} 或 {DEL} |
| DOWN ARROW | {DOWN} |
| END | {END} |
| ENTER | {ENTER} 或 ~ |
| ESC | {ESC} |
| F1 | {F1} |
| F2 | {F2} |
| F3 | {F3} |
| F4 | {F4} |
| F5 | {F5} |
| F6 | {F6} |
| F7 | {F7} |
| F8 | {F8} |
| F9 | {F9} |
| F10 | {F10} |
| F11 | {F11} |
| F12 | {F12} |
| F13 | {F13} |
| F14 | {F14} |
| F15 | {F15} |
| F16 | {F16} |
| HELP | {HELP} |
| HOME | {HOME} |
| INS 或 INSERT | {INSERT} 或 {INS} |
| LEFT ARROW | {LEFT} |
| LEFT WINDOWS | {LWIN} |
| 鼠标按下 | {BTNDOWN button, x, y} |
| 鼠标弹起 | {BTNUP button, x, y} |
| 单击鼠标 | {CLICK button, x, y} |
| 双击鼠标 | {DBLCLICK button, x, y} |
| 移动鼠标到 | {MOVETO, x, y} |
| NONCONVERT | {NONCONVERT} |
| NUM LOCK | {NUMLOCK} |
| NUMPAD \* | {NUMPAD\*} |
| NUMPAD + | {NUMPAD+} |
| NUMPAD - | {NUMPAD-} |
| NUMPAD . | {NUMPAD.} |
| NUMPAD / | {NUMPAD/} |
| NUMPAD 0 | {NUMPAD0} |
| NUMPAD 1 | {NUMPAD1} |
| NUMPAD 2 | {NUMPAD2} |
| NUMPAD 3 | {NUMPAD3} |
| NUMPAD 4 | {NUMPAD4} |
| NUMPAD 5 | {NUMPAD5} |
| NUMPAD 6 | {NUMPAD6} |
| NUMPAD 7 | {NUMPAD7} |
| NUMPAD 8 | {NUMPAD8} |
| NUMPAD 9 | {NUMPAD9} |
| PAGE DOWN | {PGDN} |
| PAGE UP | {PGUP} |
| PRINT SCREEN | {PRTSC} |
| RIGHT ARROW | {RIGHT} |
| RIGHT WINDOWS | {RWIN} |
| SCROLL LOCK | {SCROLLLOCK} |
| SHIFT | + |
| SHIFT DOWN | {SHIFT DOWN} |
| SHIFT UP | {SHIFT UP} |
| TAB | {TAB} |
| UP ARROW | {UP} |
| [Virtual-Key Code](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes) #nnn | {VKnnn} |

button: LEFT, RIGHT, MIDDLE

x: X 屏幕坐标值

y: Y 屏幕坐标值

当按下 SHIFT 时，同时按下 A 和 B,用 "+(ab)".

当按下 SHIFT 时，同时按下 A，然后再按一个 B (这时不按 SHIFT)，用 "+ab".

## 示例

### \[JavaScript\]

```javascript
shell.SendKeys( "{CLICK LEFT, 10 , 20}" );  // 在屏幕坐标 (10,20) 处点击鼠标左键。
shell.SendKeys( "{MOVETO, 30 , 40}" );      // 把鼠标移到屏幕坐标 (30,40) 处。
shell.SendKeys( "abc~" );                   // 输入 "abc" 并按 Enter。
shell.SendKeys( "%fo" );                    // 按住 ALT 不放的同时，按下 F，然后放开 ALT，按下 O。
shell.SendKeys( "{~}~" );                   // 输入 "~" 然后按 Enter。
shell.SendKeys( "{VK25}" );                 // 按下 KANJI 键 (VK_KANJI = 25)。
shell.SendKeys( "{VK65 DOWN}" );            // 按下 A 键，并按住不放 （A 键 = 65）。
```

### \[VBScript\]

```vbscript
shell.SendKeys "{CLICK LEFT, 10 , 20}"      ' 在屏幕坐标 (10,20) 处点击鼠标左键。
shell.SendKeys "{MOVETO, 30 , 40}"          ' 把鼠标移到屏幕坐标 (30,40) 处。
shell.SendKeys "abc~"                       ' 输入 "abc" 并按 Enter。
shell.SendKeys "%fo"                        ' 按住 ALT 不放的同时，按下 F，然后放开 ALT，按下 O。
shell.SendKeys "{~}~"                       ' 输入 "~" 然后按 Enter。
shell.SendKeys "{VK25}"                     ' 按下 KANJI 键 (VK_KANJI = 25)。
shell.SendKeys "{VK65 DOWN}"                ' 按下 A 键，并按住不放 （A 键 = 65）。
```

## 版本

支持 EmEditor 7.00 或之后的版本。
