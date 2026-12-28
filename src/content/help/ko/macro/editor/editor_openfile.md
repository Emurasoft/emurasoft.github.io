# OpenFile 메서드 (Editor 개체)

기존 파일을 엽니다.

### \[JavaScript\]

```javascript
editor.OpenFile( strFileName[, nEncoding[, nFlags]] );
```

### \[VBScript\]

```vbscript
editor.OpenFile strFileName[, nEncoding[, nFlags]]
```

## 매개 변수

`strFileName`

열 파일의 전체 경로와 이름을 지정합니다.

`nEncoding`

[**인코딩 상수**](../const/const_encoding)에서 선택하거나
Windows 운영 체제에서 사용되는 인코딩을 지정합니다. 0을 지정하거나 생략하면 이 메서드는 속성에 미리 정의된 인코딩으로 파일을 엽니다.

`nFlags`

다음 값의 조합을 지정합니다. nEncoding이 0이거나 생략되면 eeOpenDetectUnicode, eeOpenDetectUTF8, eeOpenDetectCharset, eeOpenDetectAll은 무시됩니다.

|     |     |
| --- | --- |
| eeOpenAllowNewWindow | 현재 문서에 제목이 있거나 수정된 경우 새 창으로 엽니다. |
| eeOpenDetectUnicode | 유니코드 서명(BOM)을 감지합니다. |
| eeOpenDetectUTF8 | UTF-8을 감지합니다. |
| eeOpenDetectCharset | HTML/XML 문자 집합을 감지합니다. |
| eeOpenDetectAll | 모든 인코딩을 감지합니다. |
| eeUseDiskMode | 파일을 열 때 디스크 기반 모드를 사용합니다. |
| eeDontUseDiskMode | 파일을 열 때 디스크 기반 모드를 사용하지 않습니다. eeUseDiskMode와 eeDontUseDiskMode 중 어느 것도 지정하지 않으면 EmEditor는 열려는 파일의 크기에 따라 디스크 기반 모드의 사용 여부를 자동으로 선택합니다. |

## 참고

파일을 열 수 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 파일을 UTF-8로 엽니다.

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingUTF8, eeOpenAllowNewWindow );
```

다음 예시는 파일을 열고, EmEditor가 UTF-8과 서명(BOM)을 감지하게 합니다.

```javascript
editor.OpenFile( "C:\\Test\\file.txt", eeEncodingSystemDefault, eeOpenAllowNewWindow | eeOpenDetectUnicode | eeOpenDetectUTF8 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다. 단, nEncoding 및 nFlags 매개 변수는 버전 5.00 이상에서 생략할 수 있습니다.
