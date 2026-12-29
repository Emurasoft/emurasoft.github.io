# FileProp 개체

이 개체에는 **구성 속성**의 [**파일** 페이지](../../dlg/properties/file/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`File`](../config/file) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`CheckFileChanged`](check_file_changed) | 열려 있는 파일을 다른 프로그램이 변경했을 때 EmEditor가 수행할 동작을 지정합니다. |
| [`DetectAll`](detect_all) | 파일을 열 때 사용 가능한 모든 인코딩 중에서 인코딩을 추측할지 여부를 지정합니다. 특히 작은 파일에서는 추측이 틀릴 수 있습니다. |
| [`DetectCharset`](detect_charset) | HTML의 charset= 또는 XML의 encoding=과 같이 파일에 쓰여 있는 인코딩을 사용할지 여부를 지정합니다. |
| [`DetectCSV`](detect_csv) | 파일이 첫 번째 CSV 형식이면 첫 번째 CSV 모드로 열지 여부를 지정합니다. |
| [`DetectDSV`](detect_dsv) | 파일이 세 번째 CSV 형식이면 세 번째 CSV 모드로 열지 여부를 지정합니다. |
| [`DetectTSV`](detect_tsv) | 파일이 두 번째 CSV 형식이면 두 번째 CSV 모드로 열지 여부를 지정합니다. |
| [`DetectUnicodeSignature`](detect_unicode_signature) | 파일의 유니코드 서명(BOM)을 사용하여 인코딩을 선택할지 여부를 지정합니다. |
| [`DetectUTF8`](detect_utf8) | 파일이 UTF-8인지 확인할지 여부를 지정합니다. |
| [`Encoding`](encoding) | 파일을 열 때 사용할 인코딩을 지정합니다. EmEditor가 다른 인코딩을 감지하지 않으면 이 인코딩이 사용됩니다. |
| [`MonitorInterval`](monitor_interval) | 버전 22.5 이상에서는 효과가 없습니다. |
| [`NoFullPathIfNotActive`](no_full_path_if_not_active) | 창이 활성 상태가 아닐 때 제목에 파일 이름만 표시할지 여부를 지정합니다. |
| [`NotepadDiary`](notepad_diary) | .LOG로 시작하는 파일을 열 때마다 끝에 날짜와 시간을 추가할지 여부를 지정합니다. |
| [`PromptInconsistentReturns`](prompt_inconsistent_returns) | 파일에 서로 다른 개행 문자가 섞여 있으면 메시지를 표시할지 여부를 지정합니다. |
| [`PromptInvalid`](prompt_invalid) | 파일에 인코딩에서 유효하지 않은 문자가 있으면 메시지를 표시할지 여부를 지정합니다. |
| [`PromptNull`](prompt_null) | 파일에 널 문자가 있으면 메시지를 표시할지 여부를 지정합니다. |
| [`ShowFullPath`](show_full_path) | 창의 제목에 파일의 전체 경로를 표시할지 여부를 지정합니다. |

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
