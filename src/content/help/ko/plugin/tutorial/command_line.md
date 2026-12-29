# 명령 줄에서 빌드 (튜토리얼)

Visual Studio의 창을 열지 않고도 플러그 인을 빌드할 수 있습니다. EmEditor나 Visual Studio Code에서 코드를 작성하는 경우, AI 앱이 프로젝트에서 작업하는 경우, 또는 서버가 각 버전을 빌드하는 경우에 유용합니다. {{win}}

모든 예시에서는 [첫 번째 플러그 인 (튜토리얼)](first_plugin)의 파일인 `MyPlugin.cpp`, `MyPlugin.h`, `MyPlugin.rc`, `resource.h`, `icon.bmp`, `plugin.h`, `etlframe.h`, `exports.def`를 사용합니다.

## 필요한 것

Visual Studio를 설치하거나 **Build Tools for Visual Studio**만 설치하고, **C++를 사용한 데스크톱 개발** 워크로드를 선택합니다. 컴파일러, MSBuild 및 CMake가 여기에 포함되어 있습니다.

그런 다음 시작 메뉴에서 **x64 Native Tools Command Prompt**를 엽니다. 이 창에서는 컴파일러의 명령을 사용할 수 있습니다. 일반 명령 프롬프트에서는 명령을 사용할 수 없거나, EmEditor가 로드할 수 없는 32비트 DLL이 빌드됩니다.

## 컴파일러로 빌드하려면

프로젝트 폴더에서 다음 두 명령을 실행하면 `MyPlugin.dll`이 만들어집니다. 프로젝트 파일은 필요 없습니다.

```text
rc MyPlugin.rc
cl /LD /MT /O2 /EHsc /std:c++17 /utf-8 /DUNICODE /D_UNICODE MyPlugin.cpp MyPlugin.res user32.lib advapi32.lib shell32.lib /link /DEF:exports.def
```

| 옵션 | 의미 |
| --- | --- |
| /LD | DLL을 만듭니다. |
| /MT | Visual C++ 재배포 가능 패키지가 없는 다른 컴퓨터에서도 DLL이 작동합니다. |
| /O2 | 빠른 코드를 만듭니다. |
| /EHsc | C++ 예외를 사용할 수 있게 합니다. |
| /utf-8 | 파일이 UTF-8로 되어 있음을 나타냅니다. |
| /DUNICODE /D\_UNICODE | 유니코드 문자 집합 |
| /DEF:exports.def | EmEditor가 호출하는 함수를 내보냅니다. |

플러그 인이 다른 Windows 함수도 사용하면 링커에 `gdi32.lib`와 같은 파일이 더 필요할 수 있습니다. 파일의 이름은 Microsoft Learn에 있는 해당 함수의 페이지에서 확인할 수 있습니다.

## Visual Studio 프로젝트로 빌드하려면

Visual Studio 프로젝트가 이미 있으면 MSBuild로 빌드합니다.

```text
msbuild MyPlugin.sln /p:Configuration=Release /p:Platform=x64
```

솔루션이 새 형식이면 파일의 이름은 `MyPlugin.slnx`입니다. DLL은 `x64\Release` 폴더에 만들어집니다.

## CMake로 빌드하려면

CMake는 짧은 텍스트 파일로 프로젝트를 만듭니다. 다음 텍스트를 프로젝트 폴더에 `CMakeLists.txt`로 저장합니다.

```cmake
cmake_minimum_required( VERSION 3.20 )
project( MyPlugin LANGUAGES CXX RC )

add_library( MyPlugin SHARED MyPlugin.cpp MyPlugin.rc exports.def )
target_compile_features( MyPlugin PRIVATE cxx_std_17 )
target_compile_definitions( MyPlugin PRIVATE UNICODE _UNICODE )
target_compile_options( MyPlugin PRIVATE /utf-8 )
set_target_properties( MyPlugin PROPERTIES MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>" )
```

그런 다음 아래의 명령을 실행합니다.

```text
cmake -S . -B build -A x64
cmake --build build --config Release
```

첫 번째 명령은 `build` 폴더에 Visual Studio 프로젝트를 만듭니다. 이 명령은 한 번만 실행하면 됩니다. 두 번째 명령은 `build\Release\MyPlugin.dll`을 빌드합니다. 코드를 변경할 때마다 이 명령을 실행하십시오. 디버그 버전을 빌드하려면 `Release`를 `Debug`로 바꿉니다.

`.cpp` 파일을 추가하면 `add_library` 줄에도 추가하고 다시 빌드하십시오.

## Visual Studio Code에서 빌드하려면

1. Microsoft의 확장 **C/C++** 및 **CMake Tools**를 설치합니다.
2. `CMakeLists.txt`가 있는 폴더를 엽니다.
3. 명령 팔레트에서 **CMake: Build**를 실행합니다. 키트를 선택하라는 메시지가 나타나면 이름이 **amd64**로 끝나는 키트를 선택합니다.

F5 키로 디버거에서 EmEditor를 시작하려면 다음 텍스트를 `.vscode\launch.json`으로 저장합니다.

```json
{
	"version": "0.2.0",
	"configurations": [
		{
			"name": "EmEditor",
			"type": "cppvsdbg",
			"request": "launch",
			"program": "C:\\Program Files\\EmEditor\\EmEditor.exe",
			"args": [ "/sp" ],
			"cwd": "${workspaceFolder}"
		}
	]
}
```

[**플러그 인 사용자 지정**](../../cmd/tools/customize_plug_ins)에서 디버그 버전의 DLL을 한 번 추가합니다. 이 EmEditor가 DLL을 사용하므로 다시 빌드하기 전에 닫으십시오.

## 빌드와 테스트를 한 번에 하려면

배치 파일을 사용하면 플러그 인을 빌드한 다음 [플러그 인 자동 테스트 (튜토리얼)](auto_test)의 테스트 매크로를 실행할 수 있습니다. `&&`는 앞의 명령이 성공한 경우에만 다음 명령을 실행합니다.

```text
cmake --build build --config Release && "C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

각 버전을 자동으로 빌드하는 서버에서도 Build Tools가 설치되어 있으면 위의 CMake 명령 두 개를 사용할 수 있습니다. 테스트하려면 그 컴퓨터에 EmEditor Professional이 필요합니다.

## 참조

- [빌드 및 디버그 (튜토리얼)](build_debug)
- [플러그 인 자동 테스트 (튜토리얼)](auto_test)
- [플러그 인 공유 (튜토리얼)](share)
- [AI로 플러그 인 작성 (튜토리얼)](with_ai)
