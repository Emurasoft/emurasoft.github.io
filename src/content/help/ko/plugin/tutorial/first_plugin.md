# 첫 번째 플러그 인 (튜토리얼)

이 튜토리얼에서는 텍스트에 "Hello World!"를 삽입하는 플러그 인을 만듭니다. **C++를 사용한 데스크톱 개발** 워크로드가 설치된 Visual Studio가 필요합니다. 무료인 Community 버전으로 충분합니다. {{win}}

## 프로젝트를 만들려면

1. Visual Studio에서 C++용 **빈 프로젝트** 템플릿으로 새 프로젝트를 만듭니다. 이름은 `MyPlugin`으로 합니다.
2. [GitHub의 플러그 인 라이브러리](https://github.com/Emurasoft/emeditor-plugin-library)에서 `plugin.h`, `etlframe.h`, `exports.def` 파일을 프로젝트 폴더에 복사합니다.
3. 도구 모음에서 플랫폼을 **x64**로 변경합니다. EmEditor는 32비트 플러그 인을 로드할 수 없습니다.
4. **프로젝트** 메뉴에서 **속성**을 선택합니다. 위쪽에서 **모든 구성**과 **x64**를 선택합니다. 그런 다음 아래의 설정을 변경합니다.

| 페이지 | 설정 | 값 |
| --- | --- | --- |
| 일반 | 구성 형식 | 동적 라이브러리(.dll) |
| 일반 | C++ 언어 표준 | ISO C++17 표준 이상 |
| 고급 | 문자 집합 | 유니코드 문자 집합 사용 |
| 링커 > 입력 | 모듈 정의 파일 | `exports.def` |

빈 프로젝트 대신 **DLL(동적 연결 라이브러리)** 템플릿을 사용하는 경우에는 `dllmain.cpp` 파일을 삭제하십시오. `etlframe.h`에 이미 `DllMain` 함수가 들어 있기 때문입니다.

## 파일을 추가하려면

그림판으로 16 x 16픽셀의 작은 그림을 만들고, 프로젝트 폴더에 `icon.bmp`로 저장합니다. 흰색 부분은 투명해집니다. 그런 다음 아래의 네 파일을 프로젝트에 추가합니다.

`resource.h`:

```cpp
#define IDS_NAME     101
#define IDS_VERSION  102
#define IDB_ICON     103
```

`MyPlugin.rc`:

```
#include "resource.h"

IDB_ICON BITMAP "icon.bmp"

STRINGTABLE
BEGIN
	IDS_NAME     "My Plug-in"
	IDS_VERSION  "1.0"
END
```

`MyPlugin.h`:

```cpp
#pragma once

#include <windows.h>
#include <windowsx.h>
#include <crtdbg.h>
#include <stdio.h>
#include <string>
#include <vector>
#include "resource.h"

#pragma comment( lib, "shlwapi.lib" )

#ifdef _DEBUG
#define VERIFY(f) _ASSERTE(f)
#else
#define VERIFY(f) ((void)(f))
#endif

#define ETL_FRAME_CLASS_NAME CMyFrame
#include "etlframe.h"

class CMyFrame : public CETLFrame<CMyFrame>
{
public:
	enum {
		_IDS_NAME = IDS_NAME,
		_IDS_MENU = IDS_NAME,
		_IDS_STATUS = IDS_NAME,
		_IDS_VER = IDS_VERSION,
		_USE_LOC_DLL = LOC_USE_PLUGIN_DLL,
		_IDB_BITMAP = IDB_ICON,
		_IDB_16C_24 = IDB_ICON,
		_IDB_TRUE_16_DEFAULT = IDB_ICON,
		_IDB_TRUE_16_HOT = IDB_ICON,
		_IDB_TRUE_16_BW = IDB_ICON,
		_IDB_TRUE_24_DEFAULT = IDB_ICON,
		_IDB_TRUE_24_HOT = IDB_ICON,
		_IDB_TRUE_24_BW = IDB_ICON,
		_MASK_TRUE_COLOR = RGB( 255, 255, 255 ),
		_ALLOW_OPEN_SAME_GROUP = TRUE,
		_ALLOW_MULTIPLE_INSTANCES = TRUE,
		_SUPPORT_EE_PRO = TRUE,
		_USE_CUSTOM_BAR = FALSE,
	};

	void OnCommand( HWND hwndView );
	void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam );
	BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked );

	BOOL QueryUninstall( HWND hDlg ) { return FALSE; }
	BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam ) { return UNINSTALL_FALSE; }
	BOOL QueryProperties( HWND hDlg ) { return FALSE; }
	BOOL SetProperties( HWND hDlg ) { return FALSE; }
	BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg ) { return FALSE; }
	BOOL UseDroppedFiles( HWND hwndView ) { return FALSE; }
	BOOL DisableAutoComplete( HWND hwndView ) { return FALSE; }
	LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam ) { return 0; }
};
```

`MyPlugin.cpp`:

```cpp
#include "MyPlugin.h"

_ETL_IMPLEMENT

void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Hello World!" );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return TRUE;
}
```

## 코드 설명

- `etlframe.h`는 작은 프레임워크입니다. [EmEditor가 호출하는 함수](../exports/index)를 내보내고, 호출을 클래스에 전달합니다. 매크로 `_ETL_IMPLEMENT`는 `.cpp` 파일 하나에만 있어야 합니다.
- 프레임워크는 창마다 `CMyFrame` 클래스의 개체를 하나씩 만듭니다. [플러그 인과 여러 창 (튜토리얼)](windows)을 참조하십시오.
- `OnCommand`는 사용자가 플러그 인을 선택하면 실행됩니다. `hwndView`는 텍스트 보기의 창 핸들입니다. 대부분의 [인라인 함수](../macro/index)에 이 핸들이 필요합니다.
- `OnEvents`는 EmEditor에서 어떤 일이 일어나면 실행됩니다. [이벤트 처리 (튜토리얼)](events)을 참조하십시오.
- `QueryStatus`는 플러그 인을 사용할 수 있는지, 체크 표시를 할지를 EmEditor에 알려 줍니다.
- `enum`의 상수는 플러그 인의 이름, 아이콘 및 다른 속성입니다. [이름, 아이콘 및 메뉴 텍스트 (튜토리얼)](appearance)을 참조하십시오.
- 다른 함수들은 반드시 있어야 하지만 비워 두어도 됩니다.

`VERIFY`의 정의는 중요합니다. 모든 구성에서 `_ASSERTE(f)`로 정의하면 릴리스 빌드에서 설정을 저장하는 함수가 아무 일도 하지 않습니다.

## 빌드하고 실행하려면

1. **빌드** 메뉴에서 **솔루션 빌드**를 선택합니다. Visual Studio가 `MyPlugin.dll`을 만듭니다.
2. EmEditor의 **플러그 인** 메뉴에서 [**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)을 선택합니다.
3. **추가**를 클릭하고 `MyPlugin.dll`을 선택한 다음 **확인**을 클릭합니다.
4. **플러그 인** 메뉴에서 **My Plug-in**을 선택합니다. 커서 위치에 "Hello World!"가 나타납니다.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [텍스트 읽기 및 변경 (튜토리얼)](text)
- [플러그 인과 매크로 비교](../plugin_or_macro)
- [이전 플러그 인 업데이트 (튜토리얼)](update_plugin)
- [매크로에서 플러그 인으로 (튜토리얼)](from_macro)
- [샘플 플러그 인](../samples)
- [프레임워크 없이 플러그 인 만들기 (튜토리얼)](no_framework)
- [플러그 인 참조의 용어](../terms)
- [플러그 인에 대해 자주 묻는 질문](../faq)
- [유용한 짧은 플러그 인 (튜토리얼)](recipes)
- [명령 줄에서 빌드 (튜토리얼)](command_line)
- [AI로 플러그 인 작성 (튜토리얼)](with_ai)
