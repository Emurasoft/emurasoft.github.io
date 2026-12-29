# FileNewProp 개체

이 개체에는 **구성 속성**의 [**새 파일 상세 정보** 대화 상자](../../dlg/properties/file/new_details/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`FileNew`](../config/file_new) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Encoding`](encoding) | 새 파일의 인코딩을 지정합니다. |
| [`InitialFolder`](initial_folder) | 새 파일을 저장할 때 다른 이름으로 저장 대화 상자에 표시할 폴더를 지정합니다. [`SetInitialFolder`](set_initial_folder) 속성이 true일 때만 사용됩니다. |
| [`ReturnMethod`](return_method) | 새 파일의 개행 문자를 지정합니다. |
| [`SetInitialFolder`](set_initial_folder) | 새 파일을 저장할 때 다른 이름으로 저장 대화 상자에 [`InitialFolder`](initial_folder) 속성의 폴더를 표시할지 여부를 지정합니다. |
| [`TemplateFile`](template_file) | 새 파일에 처음부터 넣을 텍스트가 있는 파일을 지정합니다. [`UseTemplate`](use_template) 속성이 true일 때만 사용됩니다. |
| [`UnicodeSignature`](unicode_signature) | UTF-8 또는 UTF-16으로 된 새 파일에 유니코드 서명(BOM)을 추가할지 여부를 지정합니다. |
| [`UseTemplate`](use_template) | 새 파일을 서식 파일의 텍스트로 시작할지 여부를 지정합니다. |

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
