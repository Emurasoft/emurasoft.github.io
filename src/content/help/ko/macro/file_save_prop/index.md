# FileSaveProp 개체

이 개체에는 **구성 속성**의 [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`FileSave`](../config/file_save) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 문서가 변경되지 않았어도 저장 명령을 사용할 수 있게 할지 여부를 지정합니다. |
| [`DefaultExtension`](default_extension) | 다른 이름으로 저장 대화 상자에서 확장자를 입력하지 않으면 EmEditor가 추가할 확장자를 지정합니다. |
| [`DeleteEmpty`](delete_empty) | 비어 있는 문서를 저장하면 파일을 삭제할지 여부를 지정합니다. |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | 파일을 저장할 때마다 줄 끝의 공백을 삭제할지 여부를 지정합니다. |
| [`Encoding`](encoding) | 파일을 저장할 때 사용할 인코딩을 지정합니다. |
| [`InsertReturns`](insert_returns) | 파일을 저장할 때 줄이 바뀌는 위치에 개행 문자를 삽입할지 여부를 지정합니다. |
| [`NamedEntity`](named_entity) | 인코딩에 없는 문자를 \&copy;와 같은 HTML 이름으로 저장할지 여부를 지정합니다. |
| [`NameUntitled`](name_untitled) | 제목 없는 문서의 첫 번째 줄을 파일 이름으로 사용할지 여부를 지정합니다. |
| [`NumericEntity`](numeric_entity) | 인코딩에 없는 문자를 \&\#10070;과 같은 번호로 저장할지 여부를 지정합니다. |
| [`PromptRename`](prompt_rename) | 파일의 이름을 변경할 때 이전 파일을 삭제하기 전에 메시지를 표시할지 여부를 지정합니다. |
| [`PromptUnicode`](prompt_unicode) | 문서에 인코딩에 없는 문자가 있으면 메시지를 표시할지 여부를 지정합니다. |
| [`ReturnMethod`](return_method) | 파일을 저장할 때 사용할 개행 문자를 지정합니다. |
| [`TabsAsSpaces`](tabs_as_spaces) | 파일을 저장할 때 탭을 공백으로 변환할지 여부를 지정합니다. |
| [`UnicodeSignature`](unicode_signature) | UTF-8 또는 UTF-16으로 파일을 저장할 때 유니코드 서명(BOM)을 추가할지 여부를 지정합니다. |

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
