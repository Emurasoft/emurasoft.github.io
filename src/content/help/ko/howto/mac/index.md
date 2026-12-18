# EmEditor for Mac

EmEditor for Mac은 EmEditor의 macOS 버전입니다. EmEditor for Windows와 문서 엔진을 공유하므로 대용량 파일, 빠른 보기 모드, CSV, 찾기 및 바꾸기, 필터, 정렬, 비교, 매크로 등 대부분의 기능이 두 플랫폼에서 같은 방식으로 작동합니다. 이 도움말의 나머지 부분은 EmEditor for Windows에 대해 설명하며, 이 섹션의 페이지에서는 Mac에서 다른 점을 설명합니다.

```{toctree}
:maxdepth: 1
mac_differences
mac_shortcuts
mac_commandline
mac_files_permissions
mac_settings
mac_macros
mac_registration
```

## 시스템 요구 사항

- macOS 26 이상
- Apple 실리콘을 탑재한 Mac

## EmEditor를 설치하려면

1. [EmEditor 다운로드 페이지](https://www.emeditor.com/download/)에서 디스크 이미지(`emeditor-<version>.dmg`)를 다운로드합니다.
2. 디스크 이미지를 열고 **EmEditor**를 **응용 프로그램** 폴더로 드래그합니다.
3. **응용 프로그램** 폴더에서 **EmEditor**를 엽니다.

터미널에서 `emeditor` 명령을 사용하려면 [터미널에서 emeditor 명령을 사용하려면](mac_commandline)을 참조하십시오.

## EmEditor를 업데이트하려면

EmEditor는 자동으로 업데이트를 확인합니다. EmEditor를 두 번째로 시작할 때 이 기능을 사용할지 묻습니다. 지금 확인하려면 **EmEditor** 메뉴에서 **업데이트 확인**을 선택합니다.

**사용자 지정** 대화 상자의 [**업데이트** 페이지](../../dlg/customize/update/index)에는 **자동으로 업데이트 확인**, **종료 시 자동 설치**, **프리뷰 버전 포함**, **확인 주기** 옵션이 있습니다. 다운로드 폴더와 로그 파일에 관한 옵션은 Mac에서 사용할 수 없습니다.

## 설정을 열려면

**EmEditor** 메뉴에서 **설정**(⌘,)을 선택하거나 **도구** 메뉴에서 **사용자 지정**을 선택합니다. 둘 다 **사용자 지정** 대화 상자를 엽니다. 구성의 설정을 변경하려면 **도구** 메뉴에서 **현재 구성 속성**(⌥⌘,)을 선택합니다.

## 언어

EmEditor는 macOS의 선호하는 언어 중 EmEditor가 지원하는 첫 번째 언어를 사용하며, 없으면 영어를 사용합니다. 다른 언어를 사용하려면 **사용자 지정** 대화 상자의 [**언어/아이콘** 페이지](../../dlg/customize/lang/index)나 시작 창에서 언어를 선택하고 EmEditor를 다시 시작합니다.

## EmEditor를 제거하려면

1. 이 Mac이 등록되어 있으면 다른 장치에서 라이선스를 사용할 수 있도록 **도움말** 메뉴에서 **등록 정보**를 선택하고 **등록 취소**를 클릭합니다.
2. EmEditor를 종료하고 **응용 프로그램** 폴더의 **EmEditor**를 휴지통으로 이동합니다.

설정은 `~/Library/Containers/com.emurasoft.emeditor` 폴더에 남아 있습니다. 더 이상 필요하지 않으면 이 폴더를 삭제하십시오.
