# EE\_INSERT\_STRINGA

현재 커서 위치에 ANSI 문자열을 삽입합니다. 이 메시지를 명시적으로 보내거나 [Editor\_InsertStringA 매크로](../macro/editor_insertstringa), [Editor\_InsertA 매크로](../macro/editor_inserta) 또는 [Editor\_OverwriteA](../macro/editor_overwritea) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_INSERT_STRINGA
wParam = nInsertType;
lParam = (LPARAM) (LPCSTR) szString;
```

## 매개 변수

`nInsertType`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| OVERWRITE\_PER\_PROP | 현재 삽입/덮어쓰기 상태에 따라 삽입하거나 덮어씁니다. |
| OVERWRITE\_INSERT | 항상 삽입하며, 기존 문자열을 덮어쓰지 않습니다. |
| OVERWRITE\_OVERWRITE | 항상 기존 문자열을 덮어씁니다. |
| KEEP\_SOURCE\_RETURN\_TYPE | szString 매개 변수에 지정된 줄 바꿈 유형(CR만, LF만 또는 CR과 LF 모두)을 유지합니다. |
| KEEP\_DEST\_RETURN\_TYPE | 대상의 줄 바꿈 유형(CR만, LF만 또는 CR과 LF 모두)을 유지합니다. |

`szString`

삽입할 문자열을 지정합니다. 이 문자열은 문서의 코드 페이지를 사용하여 유니코드로 변환됩니다.

## 반환 값

반환 값은 S\_OK입니다.

## 버전

KEEP\_SOURCE\_RETURN\_TYPE 및 KEEP\_DEST\_RETURN\_TYPE 플래그는 EmEditor 버전 7.00 이상에서 지원됩니다.
