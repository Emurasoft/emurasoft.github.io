# FileSaveProp 개체

이 개체에는 **구성 속성**의 [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`FileSave`](../config/file_save) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **항상 저장 활성화** 체크 박스에 해당합니다. |
| [`DefaultExtension`](default_extension) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **기본 확장자** 텍스트 상자에 해당합니다. |
| [`DeleteEmpty`](delete_empty) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **저장 시 비어 있는 파일 삭제** 체크 박스에 해당합니다. |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **줄의 마지막에서 공백 삭제** 체크 박스에 해당합니다. |
| [`Encoding`](encoding) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **인코딩** 드롭다운 목록 상자에 해당합니다. |
| [`InsertReturns`](insert_returns) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **저장 시 개행 문자 삽입** 체크 박스에 해당합니다. |
| [`NamedEntity`](named_entity) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **명명된 엔터티 참조 사용** 체크 박스에 해당합니다. |
| [`NameUntitled`](name_untitled) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **제목 없음 문서 자동 이름 지정** 체크 박스에 해당합니다. |
| [`NumericEntity`](numeric_entity) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **유니코드를 HTML/XML 문자 참조로 저장** 체크 박스에 해당합니다. |
| [`PromptRename`](prompt_rename) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **이름을 바꿀 때 이전 파일을 삭제하기 전에 확인** 체크 박스에 해당합니다. |
| [`PromptUnicode`](prompt_unicode) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **유니코드를 ANSI로 저장할 때 확인** 체크 박스에 해당합니다. |
| [`ReturnMethod`](return_method) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **개행 문자** 드롭다운 목록 상자에 해당합니다. |
| [`TabsAsSpaces`](tabs_as_spaces) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **탭을 공백으로 저장** 체크 박스에 해당합니다. |
| [`UnicodeSignature`](unicode_signature) | [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **유니코드 서명(BOM) 추가** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 파일을 저장할 때마다 줄 끝의 공백을 삭제하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
always_enabled
default_extension
delete_empty
delete_spaces_at_end
encoding
insert_returns
name_untitled
named_entity
numeric_entity
prompt_rename
prompt_unicode
return_method
tabs_as_spaces
unicode_signature
```
