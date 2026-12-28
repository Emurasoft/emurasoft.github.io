# SendKeys 方法 (Shell 物件)

向使用中的視窗傳送一個或多個按鍵 (如同在鍵盤上輸入一樣)。此方法還能模擬滑鼠操作。雖然此方法可以向任何視窗傳送滑鼠操作，但不建議向啟動該巨集的同一個 EmEditor 視窗傳送滑鼠操作。

### \[JavaScript\]

```javascript
shell.SendKeys( str );
```

### \[VBScript\]

```vbscript
shell.SendKeys str
```

## 參數

`str`

指定表示要傳送的按鍵的字串。它還可以包括滑鼠操作。要傳送特殊字元或滑鼠操作，請使用下表：

|     |     |
| --- | --- |
| **鍵** | **參數** |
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
| 滑鼠按下 | {BTNDOWN button, x, y} |
| 放開滑鼠 | {BTNUP button, x, y} |
| 按一下滑鼠 | {CLICK button, x, y} |
| 按兩下滑鼠 | {DBLCLICK button, x, y} |
| 移動滑鼠到 | {MOVETO, x, y} |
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

x: X 螢幕坐標值

y: Y 螢幕坐標值

按下 SHIFT 時，同時按下 A 和 B,用 "+(ab)".

按下 SHIFT 時，同時按下 A，然後再按一個 B (這時不按 SHIFT)，用 "+ab".

## 範例

### \[JavaScript\]

```javascript
shell.SendKeys( "{CLICK LEFT, 10 , 20}" );  // 在螢幕座標 (10,20) 處點擊滑鼠左鍵。
shell.SendKeys( "{MOVETO, 30 , 40}" );      // 把滑鼠移到螢幕座標 (30,40) 處。
shell.SendKeys( "abc~" );                   // 輸入 "abc" 並按 Enter。
shell.SendKeys( "%fo" );                    // 按住 ALT 不放的同時，按下 F，然後放開 ALT，按下 O。
shell.SendKeys( "{~}~" );                   // 輸入 "~" 然後按 Enter。
shell.SendKeys( "{VK25}" );                 // 按下 KANJI 鍵 (VK_KANJI = 25)。
shell.SendKeys( "{VK65 DOWN}" );            // 按下 A 鍵，並按住不放 （A 鍵 = 65）。
```

### \[VBScript\]

```vbscript
shell.SendKeys "{CLICK LEFT, 10 , 20}"      ' 在螢幕座標 (10,20) 處點擊滑鼠左鍵。
shell.SendKeys "{MOVETO, 30 , 40}"          ' 把滑鼠移到螢幕座標 (30,40) 處。
shell.SendKeys "abc~"                       ' 輸入 "abc" 並按 Enter。
shell.SendKeys "%fo"                        ' 按住 ALT 不放的同時，按下 F，然後放開 ALT，按下 O。
shell.SendKeys "{~}~"                       ' 輸入 "~" 然後按 Enter。
shell.SendKeys "{VK25}"                     ' 按下 KANJI 鍵 (VK_KANJI = 25)。
shell.SendKeys "{VK65 DOWN}"                ' 按下 A 鍵，並按住不放 （A 鍵 = 65）。
```

## 版本

支援 EmEditor 7.00 或之後的版本。
