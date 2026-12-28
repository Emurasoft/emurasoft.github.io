# ShowTip 메서드 (Window 개체)

도구 설명을 표시합니다.

### \[JavaScript\]

```javascript
ShowTip( strTip, flags );
```

### \[VBScript\]

```vbscript
ShowTip strTip, flags
```

## 매개 변수

`strTip`

도구 설명에 표시할 텍스트를 지정합니다. 텍스트의 길이는 3,999자를 넘을 수 없습니다. 문자열에는 "\<a href="url"\>clickable text\</a\>" 형식으로 지정한 클릭 가능한 텍스트를 포함할 수 있습니다.

`flags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeShowTipActiveString | 마우스 포인터가 놓여 있는 활성 문자열 위치에 도구 설명을 표시합니다. |
| eeShowTipCurrentCaret | 캐럿 위치에 도구 설명을 표시합니다. |
| eeShowTipCurrentMouse | 마우스 포인터 위치에 도구 설명을 표시합니다. |
| eeShowTipHide | 도구 설명이 이미 표시되어 있으면 숨깁니다. |

## 예시

### \[JavaScript\]

다음 예시는 선택 영역의 글자 수를 커서 위치에 도구 설명으로 표시합니다.

```javascript
ShowTip( document.selection.Text.length + " characters", eeShowTipCurrentCaret );
```

## 버전

EmEditor Professional 버전 16.9 이상에서 지원됩니다.
