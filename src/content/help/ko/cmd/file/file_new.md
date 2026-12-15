# 새 텍스트 명령

## 요약

새 텍스트 파일을 만듭니다.

## 설명

이 명령은 새 EmEditor 창을 표시하고 새 문서 작성을 준비합니다. 이 명령은 디스크에 파일을 바로 만들지 않습니다. 내용을 작성한 후 [**저장** 명령](file_save) 또는 [**다른 이름으로 저장** 명령](file_save_as)을 선택해야 파일이 만들어집니다.

기본적으로 이 명령은 Text 구성을 사용합니다. 기본 구성은 [**구성 정의** 대화 상자](../../dlg/configurations/index)에서 변경할 수 있습니다. 기본적으로 Text 구성은 [시스템 기본 인코딩](../../glossary/index)을 사용하고, 개행 문자로 CR+LF(Windows)를 사용하며, 영어판 Windows에서는 보통 글꼴 범주로 서유럽어를 사용하고, 템플릿을 사용하지 않습니다. 기본 설정은 [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)에서 변경할 수 있습니다. 이 대화 상자를 열려면 [**현재 구성 속성** 버튼](../tools/customize)을 클릭하고(또는 ALT + ENTER를 누르고) [**파일** 페이지](../../dlg/properties/file/index)를 선택한 다음 **새 파일** 버튼을 클릭하십시오.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 새 문서가 새 탭이나 창에서 열리지 않고 현재 창에서 현재 문서를 대체합니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(현재 문서 대체)"가 표시됩니다. 현재 문서가 비어 있는 새 문서이면 어차피 새 문서가 그 문서를 대체하므로 메뉴에 이 표시가 나타나지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **새로 만들기** \> **새 텍스트**
- 도구 모음: ![새 텍스트](../../images/filenew.webp) (화살표가 아닌 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+N
- 기본 바로 가기 키 (Mac): ⌘N

## 플러그인 명령 ID

```
EEID_FILE_NEW (4096)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4096);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4096
```
