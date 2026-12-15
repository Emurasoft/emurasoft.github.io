# OutputBar 개체

## 속성

|     |     |
| --- | --- |
| [`CurrentDirectory`](current_directory) | 출력 모음의 현재 디렉터리를 설정합니다. |
| [`Visible`](visible) | 출력 모음을 표시하거나 숨깁니다. |
| [`Text`](text) | 출력 모음의 전체 텍스트를 검색합니다. |

## 메서드

|     |     |
| --- | --- |
| [`Clear`](clear) | 출력 모음의 내용을 지웁니다. |
| [`SetFocus`](set_focus) | 키보드 포커스를 출력 모음으로 설정합니다. |
| [`write`](write) | 출력 모음에 문자열을 추가합니다. |
| [`writeln`](writeln) | 출력 모음에 문자열과 개행 문자를 추가합니다. |

## 예시

### \[JavaScript\]

```javascript
OutputBar.Clear();
OutputBar.writeln( "Hello!" );
OutputBar.Visible = true;
OutputBar.SetFocus();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
OutputBar.writeln "Hello!"
OutputBar.Visible = True
OutputBar.SetFocus
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
clear
current_directory
set_focus
text
visible
write
writeln
```
