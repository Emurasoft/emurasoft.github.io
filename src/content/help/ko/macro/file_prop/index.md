# FileProp 개체

이 개체에는 **구성 속성**의 [**파일** 페이지](../../dlg/properties/file/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`File`](../config/file) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **다른 프로그램에 의해 변경됨** 드롭다운 목록 상자에 해당합니다. |
| [`DetectAll`](detect_all) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **모두 감지** 체크 박스에 해당합니다. |
| [`DetectCharset`](detect_charset) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **HTML/XML 문자 집합 감지** 체크 박스에 해당합니다. |
| [`DetectCSV`](detect_csv) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **감지할 CSV 파일** 목록 상자의 첫 번째 CSV 형식에 해당합니다. |
| [`DetectDSV`](detect_dsv) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **감지할 CSV 파일** 목록 상자의 세 번째 CSV 형식에 해당합니다. |
| [`DetectTSV`](detect_tsv) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **감지할 CSV 파일** 목록 상자의 두 번째 CSV 형식에 해당합니다. |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **유니코드 서명 감지 (BOM)** 체크 박스에 해당합니다. |
| [`DetectUTF8`](detect_utf8) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **UTF-8 감지** 체크 박스에 해당합니다. |
| [`Encoding`](encoding) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **여는 인코딩** 드롭다운 목록 상자에 해당합니다. |
| [`MonitorInterval`](monitor_interval) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **모니터링 간격** 텍스트 상자에 해당합니다. |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **활성화 중이 아닐 경우 전체 경로 제외** 체크 박스에 해당합니다. |
| [`NotepadDiary`](notepad_diary) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **메모장 호환 가능 다이어리** 체크 박스에 해당합니다. |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **일관되지 않은 개행 문자 확인** 체크 박스에 해당합니다. |
| [`PromptInvalid`](prompt_invalid) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **잘못된 문자가 있으면 확인** 체크 박스에 해당합니다. |
| [`PromptNull`](prompt_null) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **Null 문자가 있으면 확인** 체크 박스에 해당합니다. |
| [`ShowFullPath`](show_full_path) | 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **전체 경로와 함께 파일 이름 보이기** 체크 박스에 해당합니다. |

## 예시

### \[JavaScript\]

다음 예시는 파일을 열 때 EmEditor가 UTF-8과 다른 인코딩을 감지하게 합니다.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
check_file_changed
detect_all
detect_charset
detect_csv
detect_dsv
detect_tsv
detect_unicode_signature
detect_utf8
encoding
monitor_interval
no_full_path_if_not_active
notepad_diary
prompt_inconsistent_returns
prompt_invalid
prompt_null
show_full_path
```
