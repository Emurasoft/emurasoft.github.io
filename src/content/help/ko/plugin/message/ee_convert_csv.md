# EE\_CONVERT\_CSV

현재 문서의 CSV 형식을 변환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_ConvertCsv](../macro/editor_convertcsv) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CONVERT_CSV
wParam = (WPARAM)(CONVERT_CSV_INFO*)pInfo;
lParam = 0;
```

## 매개 변수

`pInfo`

[CONVERT\_CSV\_INFO](../structure/convert_csv_info) 구조체에 대한 포인터를 지정합니다.

## 반환 값

성공하면 반환 값은 S\_OK입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 버전

버전 19.8 이상에서 지원됩니다.
