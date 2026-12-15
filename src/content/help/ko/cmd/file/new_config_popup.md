# 새로 만들기(팝업 메뉴) 명령
## 요약

지정된 구성으로 새 파일을 생성하려면 팝업 메뉴를 보입니다.

## 설명

이 명령은 새 EmEditor 창을 표시하고 새 문서 작성을 준비합니다. 이 명령은 디스크에 파일을 바로 만들지 않습니다. 내용을 작성한 후 [**저장** 명령](file_save) 또는 [**다른 이름으로 저장** 명령](file_save_as)을 선택해야 파일이 만들어집니다.

이 명령은 팝업 메뉴를 표시하며, 시작할 구성(Text, HTML, VBScript 등)을 선택할 수 있습니다. 지정한 구성에 템플릿 파일이 설정되어 있으면 그 템플릿이 시작 문서로 사용됩니다. 템플릿 파일, 새 파일의 인코딩, 개행 문자 및 글꼴 범주는 [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)에서 설정할 수 있습니다. 이 대화 상자를 열려면 [**현재 구성 속성** 버튼](../tools/customize)을 클릭하고(또는 ALT + ENTER를 누르고) [**파일** 페이지](../../dlg/properties/file/index)를 선택한 다음 **새 파일** 버튼을 클릭하십시오.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **새로 만들기** \> **새로 만들기(팝업 메뉴)**
- 도구 모음: ![새 텍스트](../../images/filenew.webp) (화살표 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_NEW_CONFIG_POPUP (4281)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4281);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4281
```
