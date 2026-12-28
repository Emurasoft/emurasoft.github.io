# 지원되는 파일 형식

EmEditor는 `.txt`, `.log`, `.csv`, `.html`, 소스 코드 등 모든 텍스트 파일을 최대 16 TB까지 크기에 관계없이 열 수 있습니다.

## 인코딩

EmEditor는 UTF-8, UTF-16LE, UTF-16BE, UTF-7뿐만 아니라 서유럽어, 일본어(Shift-JIS), 중국어 간체(GBK), 한국어 등 컴퓨터에서 사용할 수 있는 다른 모든 인코딩을 지원합니다. 인코딩 목록을 변경하려면 [인코딩을 정의하려면](../customize/usage_code_page)을 참조하십시오.

## 개행 문자

파일에는 CR+LF(Windows), LF(Linux 및 macOS) 또는 CR을 사용할 수 있습니다. 한 파일에 두 종류 이상의 개행 문자가 있어도 됩니다.

## 이진 파일

텍스트가 아닌 파일을 보려면 **파일** 메뉴에서 **다시 로드**를 선택한 다음 [**이진 (16진수 보기)**](../../cmd/file/file_reload_hex) 또는 [**이진 (ASCII 보기)**](../../cmd/file/file_reload_binary)를 선택합니다. 바이트를 찾거나 변경하려면 [이진 파일을 보거나 편집하려면](file_binary)을 참조하십시오.

EmEditor는 Word, Excel, PDF 파일의 내용을 표시하지 않습니다.

## 참고

- [null 문자](../../glossary/nullcharacter)가 포함된 파일을 텍스트로 열면 EmEditor가 null 문자를 공백으로 바꿉니다. 속성의 [**파일** 페이지](../../dlg/properties/file/index)에서 **Null 문자가 있으면 확인**이 선택되어 있으면 EmEditor가 이를 경고합니다. null 문자를 유지하려면 파일을 이진 보기로 엽니다.
- 일부 문자가 네모로 표시되면 해당 언어를 지원하는 [글꼴](../view/view_font)을 선택합니다.
- 아랍어와 히브리어처럼 오른쪽에서 왼쪽으로 쓰는 언어에서는 커서가 예상과 다르게 이동할 수 있습니다.

## 참조

- [파일의 인코딩을 변경하려면](file_encoding)
- [빠른 보기 모드에서 대용량 파일을 열고 편집하려면](file_fast_view)
- [이진 파일을 보거나 편집하려면](file_binary)
