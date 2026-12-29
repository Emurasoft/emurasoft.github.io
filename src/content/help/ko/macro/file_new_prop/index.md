# FileNewProp 개체

이 개체에는 **구성 속성**의 [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`FileNew`](../config/file_new) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Encoding`](encoding) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **인코딩** 드롭다운 목록 상자에 해당합니다. |
| [`InitialFolder`](initial_folder) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **초기 폴더** 텍스트 상자에 해당합니다. |
| [`ReturnMethod`](return_method) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **개행 문자** 드롭다운 목록 상자에 해당합니다. |
| [`SetInitialFolder`](set_initial_folder) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **초기 폴더 설정** 체크 박스에 해당합니다. |
| [`TemplateFile`](template_file) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **서식 파일** 텍스트 상자에 해당합니다. |
| [`UnicodeSignature`](unicode_signature) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **유니코드 서명(BOM) 추가** 체크 박스에 해당합니다. |
| [`UseTemplate`](use_template) | [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index)의 **서식 파일 사용** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 새 파일의 인코딩을 UTF-8로 설정합니다.

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
encoding
initial_folder
return_method
set_initial_folder
template_file
unicode_signature
use_template
```
