# EE\_GET\_SEL\_TEXTW

선택한 유니코드 텍스트를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetSelTextW](../macro/editor_getseltextw) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 매개 변수

`nBufferSize`

NULL 문자를 포함하여 버퍼에 복사할 최대 문자 수를 워드 단위로 지정합니다.

`szBuffer`

텍스트를 받을 버퍼에 대한 포인터입니다. 버퍼는 전체 텍스트가 들어갈 만큼 커야 합니다. 그렇지 않으면 텍스트가 완전하지 않습니다.

## 반환 값

`nBufferSize`가 0이면 반환 값은 텍스트를 받을 수 있는 버퍼에 필요한 크기(워드 단위)입니다. `nBufferSize`가 0이 아니면 반환 값은 사용되지 않습니다. 필요한 크기는 실제로 필요한 것보다 클 수 있습니다. 예를 들어 개행이 LF만인 경우입니다. 텍스트의 길이를 가져오려면 [Editor\_GetSelLength](../macro/editor_getsellength)를 사용하거나, 텍스트를 가져온 후 `wcslen`을 사용하십시오. 아무것도 선택되지 않은 경우 필요한 크기는 1입니다. 빠른 보기 모드에서 67,108,864개를 넘는 문자가 선택되어 있으면 반환 값은 0입니다.

다중 선택이 있으면 모든 선택 영역의 텍스트가 이어집니다. [**다중 선택을 복사할 때 항상 개행 문자 삽입** 확인란](../../dlg/customize/edit/index)이 선택되어 있으면 각 텍스트의 뒤에 개행이 하나씩 추가됩니다.
