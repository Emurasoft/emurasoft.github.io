# 빌드 및 디버그 (튜토리얼)

EmEditor는 플러그 인을 사용하는 동안 DLL 파일을 열어 둡니다. 이 페이지에서는 이런 상태에서 개발하는 방법과 디버거에서 플러그 인을 중지하는 방법을 보여 줍니다. {{win}}

## 빌드하기 전에 EmEditor 닫기

EmEditor가 DLL을 사용하고 있으면 Visual Studio는 DLL을 쓸 수 없으며 오류 LNK1104("파일을 열 수 없습니다")를 표시합니다. EmEditor의 모든 창을 닫으십시오. 작업 표시줄의 알림 영역에 EmEditor 아이콘이 있으면 마우스 오른쪽 단추로 클릭하여 거기서도 끝내십시오.

## Visual Studio에서 EmEditor를 시작하려면

1. **프로젝트** 메뉴에서 **속성**을 선택하고 **디버깅** 페이지를 선택합니다.
2. **명령**에 EmEditor의 경로를 입력합니다. 예를 들면 `C:\Program Files\EmEditor\EmEditor.exe`입니다.
3. **명령 인수**에 `/sp`를 입력하고, 필요하면 열 파일도 입력합니다. 예: `/sp "C:\Projects\test.txt"`
4. [**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)에서 디버그 버전의 DLL을 한 번 추가합니다.
5. F5 키를 누릅니다. EmEditor가 시작되고, Visual Studio가 중단점에서 멈춥니다.

`/sp` 스위치를 사용하면 EmEditor가 별도의 프로세스로 시작됩니다. 이 스위치가 없으면 이미 실행 중인 EmEditor가 파일을 열고 새 프로세스는 끝나므로 디버거도 함께 끝납니다. `/sp`를 사용하면 여러 창이나 탭에서 작동하는 일부 기능을 사용할 수 없습니다.

이미 실행 중인 EmEditor를 디버그하려면 **디버그** 메뉴의 **프로세스에 연결**을 사용하고 `EmEditor.exe`를 선택합니다.

## 테스트하는 동안 값을 표시하려면

`OutputDebugStringW()`는 Visual Studio의 **출력** 창에 씁니다. EmEditor의 출력 모음에 쓸 수도 있습니다.

```cpp
WCHAR sz[80];
swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
```

[`OnEvents`](events)에 메시지 상자를 남겨 두지 마십시오. 메시지 상자 자체가 포커스를 변경하므로, 메시지 상자가 열려 있는 동안 EmEditor가 이벤트를 더 보냅니다.

## 릴리스 버전

다른 사람에게는 릴리스 버전만 제공하십시오. 디버그 버전에는 Visual Studio에서만 설치되는 파일이 필요합니다. 릴리스 버전에서는 **C/C++ > 코드 생성 > 런타임 라이브러리** 설정에 따라 다른 컴퓨터에 필요한 것이 달라집니다.

- **다중 스레드(/MT)**: 다른 파일 없이 DLL이 작동합니다.
- **다중 스레드 DLL(/MD)**: 컴퓨터에 Visual C++ 재배포 가능 패키지가 필요합니다.

## 참조

- [플러그 인이 작동하지 않으면 (튜토리얼)](troubleshoot)
- [플러그 인 공유 (튜토리얼)](share)
- [플러그 인 자동 테스트 (튜토리얼)](auto_test)
- [명령 줄에서 빌드 (튜토리얼)](command_line)
- [플러그 인에서 오류가 발생하면 (튜토리얼)](crash)
