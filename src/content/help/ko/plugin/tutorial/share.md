# 플러그 인 공유 (튜토리얼)

플러그 인은 DLL 파일 하나이므로 다른 사람에게 쉽게 제공할 수 있습니다. {{win}}

## 공유하기 전에

1. x64용 릴리스 버전을 빌드합니다. [빌드 및 디버그 (튜토리얼)](build_debug)을 참조하십시오.
2. Visual Studio가 없는 컴퓨터나 새 사용자 계정에서 테스트합니다.
3. 큰 파일, 여러 탭, 여러 창에서 테스트합니다.
4. 플러그 인에 창이 있으면 어두운 테마에서도 테스트합니다.
5. 버전 번호(`_IDS_VER`)를 올립니다.

EmEditor Free는 플러그 인을 로드하지 않으므로 사용자에게는 EmEditor Professional이 필요합니다.

## 설치

사용자는 DLL을 폴더에 복사하고 [**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)에서 추가합니다. 자세한 단계는 [플러그 인을 설치하려면](../../howto/plugin/plugin_install) 페이지를 참조하십시오. EmEditor는 파일을 복사하지 않으므로 파일을 그 폴더에 그대로 두어야 합니다.

자체 설치 프로그램으로 플러그 인을 설치하려면 먼저 EmEditor를 닫으십시오. EmEditor가 DLL을 열어 두기 때문입니다.

## 서명

코드 서명 인증서가 있으면 DLL에 서명하십시오. Windows와 바이러스 백신 프로그램은 서명된 파일을 더 신뢰합니다.

## EmEditor의 버전

새 함수는 이전 버전의 EmEditor에서 작동하지 않습니다. 많은 참조 페이지의 "버전" 섹션에서 지원하는 첫 번째 버전을 확인할 수 있습니다. 새 함수를 사용하는 경우에는 버전을 확인하십시오.

다음 예시는 EmEditor의 버전을 표시하고 26.5 이상인지 확인합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 버전 26.5.3이면 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

버전별 함수 목록은 [버전별 새 함수](../versions)에 있습니다.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [여러 언어로 텍스트 표시 (튜토리얼)](localized)
- [샘플 플러그 인](../samples)
- [명령 줄에서 빌드 (튜토리얼)](command_line)
