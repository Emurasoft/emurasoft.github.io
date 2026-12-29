# Editor\_DocSaveFileW

지정한 문서의 텍스트를 지정한 파일에 저장합니다. 파일 이름은 유니코드 문자열로 지정합니다. 이 인라인 함수를 사용하거나 [EE\_SAVE\_FILEW](../message/ee_save_filew) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`bReplace`

텍스트를 지정한 이름으로 저장하려면 TRUE를 지정합니다. 이 경우 EmEditor가 보유한 파일 이름과 EmEditor 창에 표시되는 제목이 변경됩니다. 텍스트의 복사본을 저장하려면 FALSE를 지정합니다. 이 경우 EmEditor가 보유한 파일 이름은 변경되지 않습니다.

`szFileName`

전체 경로 파일 이름을 지정합니다. 이 매개 변수가 NULL이면 **다른 이름으로 저장** 대화 상자를 표시하여 사용자에게 파일 이름을 묻습니다.

## 반환 값

성공하면 반환 값은 0이 아닌 값입니다. 성공하지 못하면 반환 값은 0입니다.

## 예시

다음 예시는 모든 탭에 있는 문서의 복사본을 `Temp` 폴더에 `copy1.txt`, `copy2.txt` 등으로 저장합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szPath[MAX_PATH], szName[40];
		GetTempPathW( _countof( szPath ), szPath );
		swprintf_s( szName, L"copy%d.txt", i + 1 );
		wcscat_s( szPath, szName );
		Editor_DocSaveFileW( hwndView, i, FALSE, szPath );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
