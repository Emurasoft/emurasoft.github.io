# EE\_LINE\_INDEX

EmEditor에서 지정한 줄의 첫 문자의 문자 인덱스를 가져옵니다. 문자 인덱스는 텍스트의 시작부터 센 문자의 0부터 시작하는 인덱스입니다. 이 메시지를 명시적으로 보내거나 [Editor\_LineIndex](../macro/editor_lineindex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_LINE_INDEX
wParam = (WPARAM) (BOOL) bLogical;
lParam = (LPARAM) (UINT_PTR) yLine;
```

## 매개 변수

`bLogical`

줄 번호가 논리 좌표이면 TRUE를 지정합니다. 줄 번호가 표시 좌표이면 FALSE를 지정합니다.

`yLine`

0부터 시작하는 줄 번호를 지정합니다. -1은 현재 줄 번호(커서가 있는 줄)를 지정합니다. -1을 지정하면 `bLogical`과 관계없이 커서가 있는 논리 줄이 사용됩니다.

## 반환 값

반환 값은 `yLine` 매개 변수에 지정한 줄의 문자 인덱스입니다. 버전 26.5.3 이하에서는 빠른 보기 모드에서 표시 좌표를 사용해도 필터로 숨겨진 줄이 포함됩니다.
