# 여러 언어로 텍스트 표시 (튜토리얼)

EmEditor는 메뉴를 여러 언어로 표시할 수 있으며, 플러그 인도 그렇게 할 수 있습니다. 텍스트는 언어마다 하나씩 있는 작은 DLL 파일에 넣습니다. {{win}}

## 폴더

EmEditor는 언어의 번호를 폴더 이름으로 사용합니다. 예를 들어 영어는 1033, 일본어는 1041입니다.

```
MyPlugin.dll
mui\1033\MyPlugin_loc.dll
mui\1041\MyPlugin_loc.dll
```

파일의 이름은 플러그 인의 이름에 `_loc.dll`을 붙인 것이어야 합니다. EmEditor의 언어에 해당하는 폴더가 없으면 프레임워크는 영어를 사용합니다.

## 리소스 DLL

언어마다 텍스트와 대화 상자가 있는 리소스 파일만 포함하는 프로젝트를 만듭니다. **링커 > 고급 > 진입점 없음** 설정을 **예(/NOENTRY)** 값으로 변경합니다. 모든 언어에서 같은 번호를 사용해야 하므로 모든 프로젝트에 하나의 `resource.h`를 사용하십시오. 그림은 플러그 인 자체에 둡니다.

## 플러그 인

클래스에서 다음 상수를 변경합니다.

```cpp
		_USE_LOC_DLL = LOC_USE_LOC_DLL,
```

텍스트는 `EEGetLocaleInstanceHandle` 함수를 사용하여 읽습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[200];
	LoadStringW( EEGetLocaleInstanceHandle(), IDS_HELLO, sz, _countof( sz ) );
	Editor_InsertW( hwndView, sz );
}
```

[속성 대화 상자 (튜토리얼)](dialog)에서처럼 대화 상자에도 같은 핸들을 사용하십시오. 이름, 메뉴 텍스트, 도구 설명은 해당 언어의 DLL에서 자동으로 읽습니다. `_IDS_NAME`과 `_IDS_VER`의 문자열은 플러그 인 자체에도 두십시오. 플러그 인이 꺼져 있는 동안에는 **플러그 인 사용자 지정** 대화 상자가 이 문자열을 플러그 인에서 읽습니다. 여기서 `_IDS_STATUS`의 문자열은 두 부분과 `\n`을 합하여 최대 79문자까지 가능합니다. 나머지는 잘립니다.

## 사용자가 언어를 변경하면

EmEditor가 `UI_CHANGED_LANGUAGE`와 함께 `EVENT_UI_CHANGED`를 보냅니다. 프레임워크는 `OnEvents`를 호출하기 전에 새 DLL을 로드합니다. 모음이 열려 있으면 여기서 모음의 텍스트를 변경하십시오.

## 참조

- [이름, 아이콘 및 메뉴 텍스트 (튜토리얼)](appearance)
- [이벤트](../event/index)
- [언어 사용자 지정 명령](../../cmd/tools/customize_lang)
