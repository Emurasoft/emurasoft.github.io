# FileDialog 메서드 (Editor 개체)

사용자가 열 파일의 드라이브, 디렉터리 및 이름을 지정할 수 있는 열기 또는 다른 이름으로 저장 대화 상자를 표시합니다.

### \[JavaScript\]

```javascript
strFileName = editor.FileDialog( nType [, nFlags [, strTitle [, strFilter [, nDefFilterIndex [, strDefPath [, strDefFolder [, strDefExt ]]]]]]] );
```

### \[VBScript\]

```vbscript
strFileName = editor.FileDialog( nType [, nFlags [, strTitle [, strFilter [, nDefFilterIndex [, strDefPath [, strDefFolder [, strDefExt ]]]]]]] )
```

## 매개 변수

`nType`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeFileDialogOpen | 열기 대화 상자를 만듭니다. |
| eeFileDialogSaveAs | 다른 이름으로 저장 대화 상자를 만듭니다. |

`nFlags`

선택 사항입니다. 다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeFileDialogCreatePrompt | 사용자가 존재하지 않는 파일을 지정하면 대화 상자가 파일을 만들지 사용자에게 묻도록 합니다. |
| eeFileDialogDontAddToRecent | 사용자가 가장 최근에 사용한 문서가 들어 있는 파일 시스템 디렉터리에 시스템이 선택한 파일에 대한 링크를 추가하지 않도록 합니다. |
| eeFileDialogFileMustExist | 사용자가 **파일 이름** 입력란에 기존 파일의 이름만 입력할 수 있도록 지정합니다. 이 플래그를 지정했을 때 사용자가 잘못된 이름을 입력하면 대화 상자 프로시저가 메시지 상자에 경고를 표시합니다. 이 플래그를 지정하면 eeFileDialogPathMustExist 플래그도 사용됩니다. |
| eeFileDialogNoChangeDir | 사용자가 파일을 찾는 동안 디렉터리를 변경한 경우 현재 디렉터리를 원래 값으로 복원합니다. |
| eeFileDialogNoDereferenceLinks | 대화 상자가 선택한 바로 가기(.LNK) 파일의 경로와 파일 이름을 반환하도록 합니다. 이 값을 지정하지 않으면 대화 상자는 바로 가기가 참조하는 파일의 경로와 파일 이름을 반환합니다. |
| eeFileDialogNoNetworkButton | **네트워크** 버튼을 숨기고 사용하지 않도록 설정합니다. |
| eeFileDialogNoReadOnlyReturn | 반환되는 파일에 **읽기 전용** 체크 박스가 선택되어 있지 않고 쓰기 금지된 디렉터리에 있지 않도록 지정합니다. |
| eeFileDialogNoTestFileCreate | 대화 상자가 닫히기 전에는 파일이 만들어지지 않도록 지정합니다. |
| eeFileDialogNoValidate | 공용 대화 상자가 반환되는 파일 이름에 잘못된 문자를 허용하도록 지정합니다. |
| eeFileDialogOverwritePrompt | 선택한 파일이 이미 존재하면 **다른 이름으로 저장** 대화 상자가 메시지 상자를 표시하도록 합니다. |
| eeFileDialogPathMustExist | 사용자가 올바른 경로와 파일 이름만 입력할 수 있도록 지정합니다. |
| eeFileDialogShareAware | 네트워크 공유 위반으로 함수가 실패하면 오류를 무시하고 대화 상자가 선택한 파일 이름을 반환하도록 지정합니다. |

`strTitle`

선택 사항입니다. 대화 상자의 제목을 지정합니다. 빈 문자열이면 기본 제목(**열기** 또는 **다른 이름으로 저장**)이 사용됩니다.

`strFilter`

선택 사항입니다. 필터를 지정합니다. 문자열은 다음 형식이어야 합니다.

"Text Files\|\*.txt\|All Files\|\*.\*\|\|"

빈 문자열이면 필터가 사용되지 않습니다. 이 문자열은 최대 259자까지 지정할 수 있습니다.

`nDefFilterIndex`

선택 사항입니다. 처음에 선택되는 필터의 1부터 시작하는 인덱스를 지정합니다.

`strDefPath`

선택 사항입니다. 처음에 선택되는 경로를 지정합니다.

`strDefFolder`

선택 사항입니다. 처음에 선택되는 폴더를 지정합니다.

`strDefExt`

선택 사항입니다. 기본 파일 확장명을 지정합니다.

## 반환 값

성공하면 선택한 파일의 전체 경로와 이름을 반환합니다. 사용자가 **취소** 버튼을 선택하면 빈 문자열을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 사용자가 텍스트 파일을 선택하게 하고 그 파일을 엽니다.

```javascript
strFile = editor.FileDialog( eeFileDialogOpen, eeFileDialogFileMustExist, "", "Text Files|*.txt|All Files|*.*||" );
if( strFile != "" ) {
	editor.OpenFile( strFile );
}
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
