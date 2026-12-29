# Editor\_ConvertCsv

현재 문서의 CSV 형식을 변환합니다. 이 인라인 함수를 사용하거나 [EE\_CONVERT\_CSV](../message/ee_convert_csv) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_ConvertCsv( HWND hwnd, int iDestMode, UINT nFlags = 0, int nSepCount = 0, const int* pcxSepWidths = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDestMode`

현재 문서를 변환할 CSV 형식의 인덱스를 지정합니다. 0은 고정 너비 열 형식(CSV 아님)을 의미합니다. 1은 **사용자 지정** 대화 상자의 **CSV 형식** 페이지에서 첫 번째로 정의된 형식(기본값은 쉼표 구분)을 의미합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| CSV\_HALF\_WIDTH | 속도를 높이기 위해 모든 문자를 반각 문자로 간주합니다. |
| CSV\_DISCARD\_UNDO | 속도를 높이기 위해 실행 취소 정보를 버립니다. |
| CSV\_TRUNCATE\_UNFIT | 문자열 길이가 열 너비를 넘으면 문자열을 자릅니다. 버전 23.0 이상에서 지원됩니다. |
| CSV\_PROMPT\_INVALID | 잘못된 형식이 감지되면 경고합니다. 버전 23.0 이상에서 지원됩니다. |

`nSepCount`

현재 문서가 CSV 문서가 아니고 고정 너비 열의 현재 문서를 CSV 문서로 변환하려는 경우, 이 매개 변수는 구분 기호의 개수를 지정하며 `pcxSepWidths` 매개 변수에 지정한 배열의 크기와 같아야 합니다. 현재 문서가 CSV 문서이면 이 매개 변수는 무시됩니다.

`pcxSepWidths`

`nSepCount` 매개 변수가 0이 아니면 구분 기호 사이의 너비를 나타내는 정수 배열을 지정합니다.

## 반환 값

반환 값은 HRESULT입니다. 메시지가 성공하면 S\_OK (0)이고, 실패하면 오류 값입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 CSV 문서를 탭으로 구분된 값(TSV)으로 변환합니다. 기본 설정에서 첫 번째 형식은 쉼표로 구분, 두 번째 형식은 탭으로 구분입니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ConvertCsv( hwndView, 2 );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 19.8 이상에서 지원됩니다.
