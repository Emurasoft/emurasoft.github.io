# EE\_EDIT\_COLUMN

현재 CSV 문서의 지정한 열을 이동, 복사, 삭제, 결합 또는 선택합니다. 이 메시지를 명시적으로 보내거나 [Editor\_EditColumn](../macro/editor_editcolumn) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_EDIT_COLUMN
wParam = (WPARAM)(EDIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[EDIT\_COLUMN\_INFO](../structure/edit_column_info) 구조체에 대한 포인터를 지정합니다. 동작은 이 구조체의 플래그로 지정하며, 비어 있지 않은 첫 번째 값을 사용한 열 결합(COLUMN\_COALESCE)과 열 선택(COLUMN\_SELECT 또는 COLUMN\_SELECT\_NO\_HEADINGS)도 지정할 수 있습니다.

## 반환 값

반환 값은 메시지가 성공하면 S\_OK, 열을 이동하거나 복사하지 않았으면(예: `iColumnTo`가 범위 안에 있는 경우) S\_FALSE, 실패하면 오류 값입니다.

빠른 보기 모드에서는 편집을 사용하도록 설정했거나 작업이 열을 선택하는 것인 경우를 제외하고 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 19.7 이상에서 지원됩니다.
