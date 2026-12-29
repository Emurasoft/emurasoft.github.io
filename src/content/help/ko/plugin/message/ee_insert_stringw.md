# EE\_INSERT\_STRINGW

현재 커서 위치에 유니코드 문자열을 삽입합니다. 이 메시지를 명시적으로 보내거나 [Editor\_InsertStringW 인라인 함수](../macro/editor_insertstringw), [Editor\_InsertW 인라인 함수](../macro/editor_insertw) 또는 [Editor\_OverwriteW](../macro/editor_overwritew) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_INSERT_STRINGW
wParam = nInsertType;
lParam = (LPARAM) (LPCWSTR) szString;
```

## 매개 변수

`nInsertType`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| OVERWRITE\_PER\_PROP | 현재 삽입/덮어쓰기 상태에 따라 삽입하거나 덮어씁니다. |
| OVERWRITE\_INSERT | 항상 삽입하며, 기존 문자열을 덮어쓰지 않습니다. |
| OVERWRITE\_OVERWRITE | 커서 뒤의 문자를 문자열의 문자 수만큼, 줄의 끝까지만 덮어씁니다. 텍스트가 선택되어 있으면 먼저 선택 영역을 삭제한 다음 그 뒤의 문자를 덮어씁니다. 세로 선택과 다중 선택은 바꾸기만 합니다. |
| KEEP\_SOURCE\_RETURN\_TYPE | szString 매개 변수에 지정된 개행 유형(CR만, LF만 또는 CR과 LF 모두)을 유지합니다. |
| KEEP\_DEST\_RETURN\_TYPE | 대상의 개행 유형(CR만, LF만 또는 CR과 LF 모두)을 유지합니다. |
| INSERT\_STRING\_BSTR | `szString`은 BSTR입니다. 길이를 `SysStringLen`에서 가져오므로 문자열에 null 문자가 포함될 수 있습니다. 버전 23.1 이상에서 지원됩니다. |

`szString`

삽입할 문자열을 지정합니다.

## 반환 값

반환 값은 S\_OK이며, 문서가 읽기 전용이어서 아무것도 삽입되지 않은 경우에도 마찬가지입니다. 빠른 보기 모드에서는 편집을 사용하도록 설정하지 않은 경우 반환 값이 E\_NOTIMPL이고, 문자열을 삽입할 수 없으면 다른 오류 값입니다. INSERT\_STRING\_BSTR을 지정했고 문서가 이진 인코딩으로 열려 있지 않은데 문자열에 null 문자가 포함되어 있으면 아무것도 삽입하지 않고 반환 값은 E\_NULL\_FOUND입니다.

## 버전

KEEP\_SOURCE\_RETURN\_TYPE 및 KEEP\_DEST\_RETURN\_TYPE 플래그는 EmEditor 버전 7.00 이상에서 지원됩니다.
