# SendKeys 메서드 (Shell 개체)

활성 창에 하나 이상의 키 입력을 (키보드로 입력한 것처럼) 보냅니다. SendKeys 메서드는 마우스 동작도 에뮬레이트할 수 있습니다. 이 메서드는 모든 마우스 작업을 어떤 창에나 보낼 수 있지만, 매크로가 시작된 EmEditor 창에 마우스 작업을 보내는 것은 권장하지 않습니다.

### \[JavaScript\]

```javascript
shell.SendKeys( str );
```

### \[VBScript\]

```vbscript
shell.SendKeys str
```

## 매개 변수

`str`

보낼 키 입력을 나타내는 문자열을 지정합니다. 마우스 동작도 포함할 수 있습니다. 특수 문자나 마우스 동작을 보내려면 다음 표를 사용합니다.

|     |     |
| --- | --- |
| **키** | **매개 변수** |
| ALT | % |
| ALT DOWN | {ALT DOWN} |
| ALT UP | {ALT UP} |
| APPS | {APPS} |
| BACKSPACE | {BACKSPACE}, {BS} 또는 {BKSP} |
| BREAK | {BREAK} |
| CAPS LOCK | {CAPSLOCK} |
| CLEAR | {CLEAR} |
| CTRL | ^ |
| CTRL DOWN | {CTRL DOWN} |
| CTRL UP | {CTRL UP} |
| CONVERT | {CONVERT} |
| DEL 또는 DELETE | {DELETE} 또는 {DEL} |
| DOWN ARROW | {DOWN} |
| END | {END} |
| ENTER | {ENTER} 또는 ~ |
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
| INS 또는 INSERT | {INSERT} 또는 {INS} |
| LEFT ARROW | {LEFT} |
| LEFT WINDOWS | {LWIN} |
| 마우스 누르기 | {BTNDOWN button, x, y} |
| 마우스 놓기 | {BTNUP button, x, y} |
| 마우스 클릭 | {CLICK button, x, y} |
| 마우스 두 번 클릭 | {DBLCLICK button, x, y} |
| 마우스 이동 | {MOVETO, x, y} |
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
| [가상 키 코드](https://docs.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes) #nnn | {VKnnn} |

button: LEFT, RIGHT, MIDDLE

x: 화면의 X 좌표 값

y: 화면의 Y 좌표 값

SHIFT를 누른 상태에서 A와 B를 모두 누르려면 "+(ab)"를 사용합니다.

SHIFT를 누른 상태에서 A를 누른 다음 (SHIFT 없이) B만 누르려면 "+ab"를 사용합니다.

## 예시

### \[JavaScript\]

```javascript
shell.SendKeys( "{CLICK LEFT, 10 , 20}" );  // Click Left Mouse Button at screen coordinate (10,20).
shell.SendKeys( "{MOVETO, 30 , 40}" );      // Move Mouse to screen coordinate (30,40).
shell.SendKeys( "abc~" );                   // Type "abc" and then press Enter.
shell.SendKeys( "%fo" );                    // While ALT is held down, press F, and then press O without ALT.
shell.SendKeys( "{~}~" );                   // Type "~" and then press Enter.
shell.SendKeys( "{VK25}" );                 // Press the KANJI key (VK\KANJI = 25).
shell.SendKeys( "{VK65 DOWN}" );            // Press the A key, and hold it down (A key = 65).
```

### \[VBScript\]

```vbscript
shell.SendKeys "{CLICK LEFT, 10 , 20}"      // Click Left Mouse Button at screen coordinate (10,20).
shell.SendKeys "{MOVETO, 30 , 40}"          // Move Mouse to screen coordinate (30,40).
shell.SendKeys "abc~"                       // Type "abc" and then press Enter.
shell.SendKeys "%fo"                        // While ALT is held down, press F, and then press O without ALT.
shell.SendKeys "{~}~"                       // Type "~" and then press Enter.
shell.SendKeys "{VK25}"                     // Press the KANJI key (VK\KANJI = 25).
shell.SendKeys "{VK65 DOWN}"                // Press the A key, and hold it down (A key = 65).
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
